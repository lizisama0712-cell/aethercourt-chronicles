"""衣装版型。造型坐标 x 横向、y 朝前、z 向上，长度单位为米。"""
from functools import lru_cache
from math import atan2, cos, hypot, pi, sin, sqrt
from pathlib import Path

from geometry import (
    TAU, V, clamp, grad, group, interpolate, lathe, lerp, mix, patch, ring,
    rounded, shade, smooth, star, tube, weights,
)
from palette import LIT
from skeleton import torso_weight

FABRIC = "Fabric"
METAL = "Metal"
PEARL = "fff6e9"
DOVE = "bebfdc"
WEAR = Path(__file__).resolve().parents[1] / "atelier" / "wear"


@lru_cache(None)
def original(part):
    """只解析本地 CC0 网格的顶点与三角索引。坐标转换由各版型分别执行。"""
    points, faces = [], []
    for line in (WEAR / f"toigo_{part}.obj").read_text(encoding="ascii").splitlines():
        if line.startswith("v "):
            points.append(tuple(map(float, line.split()[1:])))
        if line.startswith("f "):
            faces.append(tuple(int(s.split("/")[0]) - 1 for s in line.split()[1:]))
    if not faces or any(len(f) != 3 or min(f) < 0 or max(f) >= len(points) for f in faces):
        raise ValueError(f"版型 {part} 的三角索引无效")
    return points, faces


def tailor(part, deform):
    """保留 OBJ 三角拓扑。合并 UV 缝线位置重复的点，避免法线分裂。"""
    points, faces = original(part)
    surface = group(FABRIC)
    lookup, ids = {}, []
    for p in points:
        if p not in lookup:
            lookup[p] = surface.vertex(*deform(*p))
        ids.append(lookup[p])
    for face in faces:
        f = tuple(ids[index] for index in face)
        if len(set(f)) == 3:
            surface.polygon(f)


def seam(bone, fn, color, radius=.0021, count=14, material=METAL, loop=False):
    tube(material, bone, [fn(k / count) for k in range(count + (not loop))],
         radius, color, 4, loop=loop, caps=False)


def inset(bone, p, a, scale=1., center=None, angle=0):
    """金托、水晶切面与一点偏心窗光。"""
    x, y, z = p
    c = center or a.jewel
    for w, h, d, k, col, high in (
        (.019, .028, .006, 0, a.metal, LIT),
        (.014, .021, .006, .005, shade(c, .61), c),
        (.010, .015, .005, .010, c, mix(c, "ffffff", .75)),
    ):
        star(METAL, bone, (x, y + k * scale, z), w * scale, h * scale,
             col, inner=.708, twist=angle, thick=d * scale, bright=high)


def bead(bone, p, radius, c=PEARL):
    rounded(METAL, bone, p, (radius, radius * .88, radius),
            lambda u, v: grad([(0, shade(c, .57)), (.51, c), (.79, "fffbf2"), (1, c)], v),
            6, 4)


def bell(bone, p, a, length=.08, color=None):
    x, y, z = p
    seam(bone, lambda f: (x, y, z - length * f), a.metal, .0015, 2)
    bead(bone, (x, y, z), .006, a.metal)
    inset(bone, (x, y, z - length + .01), a, .65, color)


# 领围与肩宽单独设定。胸口至腰缝的中心线随前后凸量变化。
BODY = (
    (.810, .144, .101, -.004), (.862, .150, .104, -.005),
    (.912, .141, .099, -.004), (.958, .118, .085, -.004),
    (.994, .105, .072, -.003), (1.023, .101, .069, -.001),
    (1.056, .106, .075, .001), (1.092, .119, .089, .008),
    (1.122, .134, .101, .012), (1.154, .146, .108, .015),
    (1.179, .151, .101, .014), (1.208, .157, .088, .008),
    (1.229, .165, .082, .002), (1.247, .167, .073, -.001),
    (1.260, .153, .066, -.001), (1.274, .115, .058, -.002),
    (1.284, .074, .049, -.004), (1.292, .047, .043, -.005),
)


def front(x, z, d=.005):
    rx, ry, mid = interpolate(BODY, z)
    return V((x, mid + ry * sqrt(max(0., 1 - (x / rx) ** 2)) + d, z))


def torso_path(items, col, width=.0022, depth=.009, material=METAL):
    from geometry import spline
    data = spline([(x, z) for x, z in items], 3)
    tube(material, lambda t: torso_weight(data[round(t * (len(data) - 1))][1]),
         [front(x, z, depth) for x, z in data], width, col, 5)


def inlay(limits, c, shade_color, offset=.009, wrinkling=.003, count=12,
          folds=4, piping=None, sign=1):
    """沿胸前曲面裁片。limits(v) 给出内外横坐标和高度。"""
    def point(u, v):
        left, right, z = limits(v)
        return front(sign * lerp(left, right, u), z,
                     offset + wrinkling * (cos(u * folds * pi) + .12 * cos(4 * pi * v)))

    def color(u, v):
        return mix(c, shade_color, .18 + .18 * cos(u * folds * pi + .7) + .06 * sin(6 * pi * v))

    w = lambda u, v: torso_weight(limits(v)[2])
    patch(FABRIC, w, count, 14, point, color, reverse=sign < 0)
    if piping:
        for u in (0, 1):
            seam(lambda t: w(u, t), lambda t: point(u, t), piping, .0021, 16)
    return point


def cover(i, a, fabric, shade_color):
    def dye(theta, t):
        fold = .05 * cos(7 * theta + 1.7 * t) + .10 * cos(4 * theta)
        return mix(fabric, shade_color, .23 + fold + .12 * cos(1.5 * theta + 2 * t))

    profile = BODY[1:-1] if i == 2 else BODY[3:-1]
    lathe(FABRIC, lambda theta, v: torso_weight(profile[round(v * (len(profile) - 1))][0]),
          profile, dye, n=32)


def collar(a, c, high=1.312, edge=None, width=.0024):
    # 领口沿用上衣最后一圈坐标、分段数和权重，转头和抬臂时无重叠尖角。
    profile = [BODY[-2], (1.289, .052, .045, -.005),
               (1.293, .047, .044, -.005), (high - .004, .047, .044, -.005),
               (high, .049, .045, -.005)]
    lathe(FABRIC, lambda th, v: torso_weight(profile[round(v * 4)][0]), profile,
          lambda th, v: mix(c, shade(c, .64), .20 + .13 * cos(8 * th)), n=32)
    ring(METAL, torso_weight(high), (0, -.005, high), .049, .045, width, edge or a.metal, 32, 5, tilt=pi / 2)


def waist(a, color, high=1.016, low=.932, edge=None, angle=0., shine=.009):
    def p(u, t):
        th = TAU * u
        z = lerp(low, high, t) + angle * sin(th)
        rx, ry, cy = interpolate(BODY, z)
        rr = shine + .004 * sin(t * pi) + .0017 * cos(4 * t * pi + th)
        return (rx + rr) * sin(th), cy + (ry + rr) * cos(th), z

    def w(u, t):
        return torso_weight(p(u, t)[2])

    patch(FABRIC, w, 32, 5, p, lambda u, v: mix(color, shade(color, .61),
          .24 + .21 * sin(v * 4 * pi + u * 5)), closed=True)
    for t in (0, 1):
        seam(lambda u: w(u, t), lambda u: p(u, t), edge or a.metal, .0028, 32, loop=True)
    return p


def drape(theta, t):
    """里裙、外罩、描边共享相邻摆骨。腰部先随骨盆，再渐变到摆骨。"""
    fall = smooth(t * 2.85)
    if fall < .0001:
        return "pelvis"
    rear = smooth(.50 - 1.72 * cos(theta))
    side = smooth(.50 + 3.05 * sin(theta))
    w = {"pelvis": 1 - fall, "train": fall * rear,
         "flap.L": fall * (1 - rear) * side, "flap.R": fall * (1 - rear) * (1 - side)}
    return {k: v for k, v in w.items() if v > .00001}


# 上口与裙底采用原版型的截面曲线作归一基准，保留布料自身的不对称褶叠。
SHORT = ((.539, .269, .204, .036), (.601, .263, .193, .038),
         (.709, .239, .173, .035), (.800, .211, .152, .036),
         (.903, .169, .120, .041), (.940, .150, .102, .043), (.973, .143, .092, .054))
LONG = ((.107, .339, .260, .037), (.234, .334, .250, .035),
        (.450, .291, .213, .033), (.700, .231, .166, .036),
        (.839, .197, .138, .036), (.903, .170, .125, .038),
        (.940, .151, .103, .042), (.973, .143, .096, .050))


class Gown:
    def __init__(self, i, a, color, shadow, width, front_edge, back_edge, pleats=14,
                 amplitude=.012, bias=0., train=.044, bulge=.029, top=.961):
        self.i = i
        self.a = a
        self.color, self.shadow = color, shadow
        self.width = width
        self.height_front = front_edge
        self.height_back = back_edge
        self.pleats = pleats
        self.amplitude = amplitude
        self.bias = bias
        self.train = train
        self.bulge = bulge
        self.top = top
        self.short = i in (3, 4, 6)

    def point(self, th, t, offset=0.):
        spread = max(.0, t) ** .88
        swing = th + .042 * sin(th * 2 + 3 * t)
        fold = cos(swing * self.pleats) + .29 * cos(swing * self.pleats * 2)
        frill = self.amplitude * fold * smooth(t * 3.0)
        fullness = sin(pi * min(t, 1)) * self.bulge + .011 * smooth(t * 5)
        pinch = .009 * (1 - smooth((t - .037) * 11)) if self.i in (5, 7) else 0.
        rx = lerp(.124, self.width, spread) + frill + fullness + offset - pinch
        ry = lerp(.088, .754 * self.width, spread) + frill + fullness + offset - pinch
        hem = lerp(self.height_back, self.height_front, .5 + .5 * cos(th))
        hem += self.bias * sin(th + .27) + .011 * sin(self.pleats * swing + .55)
        z = lerp(self.top, hem, t)
        return V((rx * sin(th), -.003 - self.train * t * t + ry * cos(th), z))

    def lining(self):
        profile = SHORT if self.short else LONG

        def deform(x, h, forward):
            rx, ry, center = interpolate(profile, h)
            t = (profile[-1][0] - h) / (profile[-1][0] - profile[0][0])
            theta = atan2(x / rx, (forward - center) / ry)
            radius = hypot(x / rx, (forward - center) / ry)
            if self.i == 4:
                t *= .942
            pos = self.point(theta, t, clamp((radius - 1) * .16, -.017, .012) * smooth(t * 8.0))
            tone = .34 - .23 * cos(self.pleats * theta + .5) - .57 * (radius - 1)
            tone += .14 * smooth((t - .842) * 8) + .12 * sin(4 * theta)
            c = mix(self.color, self.shadow, tone)
            if self.short and t > .884:
                c = mix(c, self.shadow, .53)
            return pos, c, drape(theta, t)

        tailor("skirt_with_lace_ruffle" if self.short else "long_full_skirt", deform)

    def layer(self, c, shadow, pattern, offset=.024, cols=44, rows=12,
              reverse=True, closed=False, wave=.002, accent=0.):
        """裁片参数返回角度与纵向比例，可独立改变里外裙各层的下摆。"""
        def pos(u, v):
            th, t = pattern(u, v)
            return self.point(th, t, (offset + wave * cos(th * self.pleats + 2 * v)) * smooth(t * 8))

        def w(u, v):
            return drape(*pattern(u, v))

        def dye(u, v):
            th, t = pattern(u, v)
            light = .33 - .21 * cos(self.pleats * th + .55) + .11 * sin(th * 3)
            tone = mix(c, shadow, light)
            return mix(tone, self.a.jewel, max(0., t - .50) * accent)

        patch(FABRIC, w, cols, rows, pos, dye, reverse=reverse, closed=closed)
        return pos, w

    def chains(self, side, start, end, depth=.070, drop=.145, beads=8, below=.0):
        a = self.a

        def knot(t):
            return side * lerp(start, end, t), .073 + below + drop * sin(t * pi)

        def p(t):
            return self.point(*knot(t), .017 + (depth - .017) * smooth(min(t, 1. - t) * 9))
        seam(lambda t: drape(*knot(t)), p, a.metal, .0018, 18)
        for k in range(beads):
            t = (k + .5) / beads
            bead(drape(*knot(t)), p(t), .0041, a.metal)
        return p(.5), drape(*knot(.5))


def trim(layer, color, width=.0028, edges=(1,), sides=(), count=42, material=METAL):
    p, w = layer
    for v in edges:
        seam(lambda t: w(t, v), lambda t: p(t, v), color, width, count, material)
    for u in sides:
        seam(lambda t: w(u, t), lambda t: p(u, t), color, width, 17, material)


def ruffle(layer, size, folds, light=PEARL, dark=DOVE, edge=None, count=72, rise=0.):
    """外翻波浪边与缝合处共用骨权。"""
    p, w = layer

    def frill(u, v):
        x, y, z = p(u, 1.)
        a = TAU * folds * u
        r = .011 * cos(a) + .027
        th = atan2(x, y + .06)
        return x + r * v * sin(th), y + r * v * cos(th) + rise * v, z - size * v * (1 + .19 * sin(a))

    bone = lambda u, v: w(u, 1)
    patch(FABRIC, bone, count, 3, frill, lambda u, v: mix(light, dark, .27 + .26 * cos(u * TAU * folds)),
          reverse=True)
    if edge:
        seam(lambda t: bone(t, 1), lambda t: frill(t, 1), edge, .0015, count, FABRIC)

