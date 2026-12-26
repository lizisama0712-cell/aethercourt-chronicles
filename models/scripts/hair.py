"""发丝放样与发根。造型控制点使用毫米，写入网格时统一转回骨架的米制坐标。"""
from math import cos, exp, pi, sin

from geometry import (
    TAU, V, bases, group, mix, patch, shade, smooth, spline, weights,
)
from skeleton import side


# 亮面宽、暗面薄的杏仁截面。亮带和内侧暗线写入顶点色，随蒙皮连续变形。
_SECTION = (
    (0, 1, .0), (.39, .94, .0), (.64, .77, .0), (.87, .48, -.15),
    (1, .0, -.53), (.47, -.72, -.32), (-.33, -.65, -.34),
    (-1, 0, -.45), (-.8, .53, -.09), (-.55, .78, .0),
    (-.45, .85, .35), (-.36, .91, .02),
)
_SMALL = (
    (0, 1, .1), (.76, .53, -.01), (1, 0, -.39), (0, -.75, -.44),
    (-1, 0, -.41), (-.67, .75, .08),
)
_RIBBON = (
    (0, 1, .22), (1, .1, -.22), (0, -.6, -.41), (-1, .1, -.1),
)


def hair_weight(z, s, drape=True):
    """头部和侧发的权重在耳后交接，再过渡到能独立摆动的发尾。"""
    if z > 1.327:
        blend = weights("head", "hair" + side(s), smooth((1.477 - z) / .15))
    else:
        blend = weights("hair" + side(s), "tail" + side(s), smooth((1.327 - z) / .205))
    # 搭在肩上的发束轻靠躯干。抬头时发尾保留惯性，又不会整束随下巴抬起。
    if not drape or z >= 1.43:
        return blend
    k = smooth((1.43 - z) / .146) * (.42 - .21 * smooth((1.22 - z) / .24))
    if isinstance(blend, str):
        return weights(blend, "chest", k)
    return {bone: w * (1 - k) for bone, w in blend.items()} | {"chest": k}


def _weight(z, motion, y):
    if motion == "mane":
        return weights("head", "mane", smooth((1.483 - z) / .209))
    if motion:
        return hair_weight(z, motion, y > 24)
    return "head"


def strand(a, ctrl, motion=0, normal=(0, 1, 0), *, steps=3, size=2, root=None,
           tip=None, gloss=1., tone=.0, fade=None, braid=False):
    """闭合扁发束，以头部的实际高度和方位统一横向光带位置。"""
    pts = spline(ctrl, steps)
    base = root or a.hair
    end = tip or a.tip
    profile = (_RIBBON, _SMALL, _SECTION)[size]
    sign = -1 if ctrl[1][0] < 0 else 1
    offset = sin(.17 * ctrl[1][0] + .241 * ctrl[1][2] + ctrl[0][1])
    if fade is None:
        fade = {
            "狂燧": (1490, 1170), "蔚湛思": (1455, 1040),
            "极墨": (1430, 1025), "灯墟": (1365, 845),
        }.get(a.name, (1415, 865))

    g = group("Hair")
    rows = []
    for i, ((x, y, z, width, height), (u, v, _)) in enumerate(
        zip(pts, bases(pts, normal=normal))
    ):
        center = V((x, y, z))
        t = i / (len(pts) - 1)
        pigment = mix(base, end, smooth((fade[0] - z) / (fade[0] - fade[1])))
        # 发根、脖颈和内侧暗部的阴影分开处理，发梢保留角色自己的渐变色。
        neck = exp(-((z - 1394) / 58) ** 2)
        dark = tone + .13 * neck + .09 * smooth((z - 1578) / 50)
        dark += .055 * smooth((t - .84) / .15) + .025 * offset
        bone = _weight(z * .001, motion, y)
        row = []
        for f, out, tint in profile:
            p = center + u * (max(.09, width) * f) + v * (max(.08, height) * out)
            # 同一团高光横跨相邻发束，单束内部略有起伏，避免成排白点。
            projected = p.z + min(27, .00132 * p.x * p.x) + 4 * f * sign + offset * 3.7
            crown = exp(-((projected - 1550) / (17 + 6 * abs(f))) ** 2)
            secondary = exp(-((projected - 1244 - 38 * offset) / 53) ** 2)
            fine = exp(-((projected - 1548 - f * 5) / 7.8) ** 2)
            flash = (crown * .42 + secondary * .19 + fine * .29) * max(0, out)
            if braid:
                flash = max(0, out) ** 2 * (.11 + .09 * sin(2 * pi * t))
            edge = max(0, -tint)
            c = mix(pigment, a.shadow, dark + edge * (.92 - .32 * smooth((1350 - z) / 280)))
            c = shade(c, 1 - edge * .26)
            shine = max(0, tint) * (.44 + .38 * sin(pi * t)) + flash + .025 * out
            c = mix(c, a.gleam, shine * gloss)
            row.append(g.vertex(p * .001, c, bone))
        rows.append(row)
    g.grid(rows, cyclic_x=True)
    g.polygon(tuple(rows[0]))
    g.polygon(tuple(reversed(rows[-1])))


def lock(a, control, normal=(0, 1, 0), side_id=0, width=1., base=None, end=None,
         line=True, high=.45, steps=3, sides=10, depth=1., contrast=1., back=False):
    """沿用服装和配饰模块的米制接口。"""
    strand(a, [(x * 1000, y * 1000, z * 1000, w * width * 1000, h * depth * 1000)
               for x, y, z, w, h in control],
           "mane" if back else side_id, normal, root=base, tip=end,
           size=2 if line and sides >= 8 else 1, steps=steps, gloss=contrast * (.6 + high))


def wisp(a, path, motion=0, normal=(0, 1, 0), *, radius=1.9, light=.0, steps=4):
    """尖细挑发收放自然，在同组发束间留出可见空隙。"""
    ctrl = []
    for i, (x, y, z) in enumerate(path):
        t = i / (len(path) - 1)
        r = radius * (.06 + .94 * sin(pi * t ** 1.35) ** .7)
        ctrl.append((x, y, z, r, .55 * r))
    strand(a, ctrl, motion, normal, steps=steps, size=0, gloss=.82,
           root=mix(a.hair, a.gleam, light), tip=mix(a.tip, a.gleam, light))


def scalp(i, a):
    """贴近 VRoid 额头与耳根的内层发网，前缘藏入额发。"""
    rx, ry, rz = (103, 109, 126) if i == 7 else (104, 111, 131)

    def place(u, v):
        phi = u * TAU
        span = .87 + .32 * smooth((1 - cos(phi)) / .16)
        theta = .001 + (1 - v) * (span + 1.27 * smooth((.99 - cos(phi)) / 1.47))
        return (rx * sin(theta) * sin(phi) * .001,
                (-22 + ry * sin(theta) * cos(phi)) * .001,
                (1485 + rz * cos(theta)) * .001)

    def tint(u, v):
        return mix(a.hair, a.shadow, .34 + .14 * (1 - v) + .05 * sin(TAU * u * 14))

    patch("Hair", "head", 44, 13, place, tint, closed=True)


def build(i, a):
    from hair_back import mane
    from hair_front import fringe
    from hair_ornaments import ornaments

    scalp(i, a)
    mane(i, a)
    fringe(i, a)
    ornaments(i, a)
