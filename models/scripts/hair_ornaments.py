"""额冠、发夹、簪花与发带。所有金属、花布和发束共用角色现有骨架。"""
from math import cos, pi, sin

from court import jewel
from decor import flower
from geometry import (
    TAU, grad, interpolate, mix, patch, ring, rounded, shade, smooth, star, tube, weights,
)
from hair import hair_weight, strand
from hair_back import braid_path
from palette import LIT
from regalia import gild

HEAD = "head"
METAL = "Metal"
SILK = "Fabric"
PEARL = "fff8ee"


def _bead(p, r=.003, c=PEARL, bone=HEAD):
    rounded(METAL, bone, p, (r, .92 * r, r),
            lambda u, v: grad([(0, shade(c, .52)), (.56, c), (.83, "fffbe8"), (1, c)], v), 6, 4)


def _pendant(a, s, scale=.85, c=None, start=None, tilt=.0):
    x, y, z = start or (s * .094, .027, 1.421)
    d = .047 * scale
    line = [(.095 * s, -.012, 1.422), (.098 * s, .012, 1.417), (x, y, z),
            (x - .004 * s + tilt * .5, y + .020, z - d * .62)]
    tube(METAL, HEAD, line, .0011, gild(a), 5, steps=3)
    _bead((x, y, z), .0038, a.metal)
    ring(METAL, HEAD, (x + tilt * .23, y + .004, z - .012 * scale),
         .0047 * scale, .007 * scale, .0011, a.metal, n=11, sides=4)
    jewel((x - .005 * s + tilt * .6, y + .021, z - d), HEAD, a, .46 * scale, center=c)


def _tie(a, i, s):
    x, y, z, w = braid_path(i, s)[-1]
    bone = hair_weight(z * .001, s)
    r = (w + 2) * .001
    tube(METAL, bone, [(x * .001, y * .001, (z + k) * .001) for k in (-6, 5)], r,
         gild(a), 12)
    jewel((x * .001, y * .001 + r, z * .001), bone, a, .28)


def _crown(a):
    """量衡冠的主尖、双拱及内卷纹与额前水滴。"""
    def arc(theta, lift=.0, ahead=.0):
        x = .119 * sin(theta)
        y = -.012 + .117 * cos(theta) + ahead
        z = 1.566 + .019 * cos(2 * theta) - .014 * cos(theta * 5) + lift
        return x, y, z

    for s in (-1, 1):
        path = [arc(s * 2.08 * j / 42) for j in range(43)]
        tube(METAL, HEAD, path, .0029, gild(a), 6)
        tube(METAL, HEAD, [arc(s * 1.74 * j / 40, .012 + .005 * cos(j * .23), -.002)
                           for j in range(41)], .0015, gild(a), 5)
        for k in range(3):
            curve = []
            for j in range(17):
                v = j / 16
                theta = .27 + .424 * k - .192 * cos(1.22 * TAU * v) * (1 - .78 * v)
                h = .009 + .009 * sin(1.22 * TAU * v) * (1 - .78 * v)
                curve.append((*arc(s * theta, h, .001), .0022 - .001 * v))
            tube(METAL, HEAD, curve, None, gild(a), 5)
        for theta, rise, scale in ((.44, .024, .57), (1.02, .052, 1.0), (1.5, .022, .55)):
            x, y, z = arc(theta * s)
            pts = [(x - .014 * s, y + .012, z + .009, .0024),
                   (x, y, z + .018 * scale, .0055 * scale),
                   (x + .005 * s, y - .003, z + rise, .00025)]
            tube(METAL, HEAD, pts, None, gild(a), 6, steps=4)
            jewel((x, y + .004, z + .012 * scale), HEAD, a, .315 * scale)
        arch = [(0, .107, 1.575, .0028), (s * .015, .107, 1.604, .0027),
                (s * .04, .098, 1.614, .0021), (s * .073, .081, 1.604, .0019),
                (s * .097, .062, 1.581, .0013)]
        tube(METAL, HEAD, arch, None, gild(a), 6, steps=5)
        tube(METAL, HEAD, [(0, .102, 1.581, .0031), (s * .014, .1, 1.616, .0022),
                           (s * .011, .095, 1.63, .0018), (0, .092, 1.644, .00032)],
             None, gild(a), 5, steps=4)
        _pendant(a, s, .73, start=(s * .092, .056, 1.42), tilt=-.012 * s)
        _tie(a, 0, s)
    tube(METAL, HEAD, [(0, .101, 1.552, .0018), (0, .109, 1.575, .0031),
                       (0, .104, 1.609, .0037), (0, .091, 1.665, .00026)], None, gild(a), 7, steps=4)
    star(METAL, HEAD, (0, .106, 1.605), .012, .029, a.metal, bright=LIT)
    jewel((0, .111, 1.576), HEAD, a, .40)
    jewel((0, .105, 1.544), HEAD, a, .47)


def _veil(a):
    """白花压住短帷纱的金边，纱尾跟随后发轻摆。"""
    folds = [
        (0, .002, .002, -.032, 1.632, 2.35), (.15, .092, .106, -.022, 1.611, 2.25),
        (.32, .139, .161, -.02, 1.52, 2.15), (.53, .159, .18, -.041, 1.411, 1.92),
        (.76, .192, .203, -.061, 1.325, 1.90), (1, .235, .199, -.101, 1.199, 1.85),
    ]

    def position(u, v):
        rx, ry, y, z, span = interpolate(folds, v)
        phi = (2 * u - 1) * span
        r = .011 * cos(24 * pi * u) * v
        return ((rx + r) * sin(phi), y - (ry + r) * cos(phi),
                z + .06 * (2 * u - 1) ** 2 * v + .009 * cos(u * 24 * pi) * v ** 3)

    def dye(u, v):
        return mix("fff8ee", "ad9fc4", .1 + .11 * v + .21 * cos(u * 24 * pi + .43))

    def weight(u, v):
        return weights("head", "mane", smooth((v - .40) / .55))

    patch(SILK, weight, 64, 17, position, dye, reverse=True)
    for side in (0, 1):
        for edge, r, c in ((side, .0021, a.metal), (abs(side - .018), .0011, PEARL)):
            tube(METAL, lambda t: weight(edge, t),
                 [position(edge, j / 34) for j in range(35)], r, c, 5)
    for v, r, c in ((1, .0019, a.metal), (.974, .0012, PEARL)):
        tube(METAL, lambda t: weight(t, v),
             [position(j / 72, v) for j in range(73)], r, c, 5)
    for j in range(13):
        u = j / 12
        p = position(u, .99)
        _bead(p, .0032, PEARL, weight(u, .99))
    for x, y, z, r, angle in ((.088, .083, 1.57, .024, -.21), (.107, .063, 1.543, .019, .3),
                             (.068, .076, 1.596, .016, .59), (.111, .044, 1.508, .011, -.54)):
        flower(HEAD, (x, y, z), r, angle=angle, leaf=True)
    path = braid_path(1, 1)
    for k in (2, 4, 6):
        x, y, z, r = path[k]
        flower(hair_weight(z * .001, 1), (x * .001, (y + r * 1.16) * .001, z * .001),
               .018 - (k - 2) * .0017, angle=k * .21)
    _tie(a, 1, 1)
    _pendant(a, -1, .7, start=(-.093, .05, 1.421))


def _cuff(a):
    """黑革发扣包住高马尾，反扣、铆钉和耳环用同色搪瓷。"""
    path = [(-.096, -.078, 1.563), (-.113, -.091, 1.582), (-.124, -.096, 1.595)]
    tube(METAL, HEAD, path, .042, "271532", 18, steps=3)
    for t, c in ((.08, "969db5"), (.58, "ff2089"), (.91, "ffc3d8")):
        p = tuple((1 - t) * x + t * y for x, y in zip(path[0], path[-1]))
        q = (p[0] - .002, p[1] - .001, p[2] + .003)
        tube(METAL, HEAD, [p, q], .0433, c, 18)
    star(METAL, HEAD, (-.132, -.044, 1.599), .018, .025, a.jewel,
         twist=.26, bright="ffd0dd")
    for j in range(3):
        x = -.099 - j * .009
        tube(METAL, HEAD, [(x, .064 - j * .011, 1.536 - j * .008),
                           (x + .019, .084 - j * .009, 1.554 - j * .008)],
             .0024, "282035" if j != 1 else "fa2b7b", 6)
    for s in (-1, 1):
        x = .103 * s
        tube(METAL, HEAD, [(.096 * s, -.016, 1.422), (x, .023, 1.421)], .0014, a.metal, 5)
        _bead((x, .023, 1.421), .004, "ff4293")
        ring(METAL, HEAD, (x, .024, 1.392), .014, .032, .0026,
             "ff2b8a", n=26, sides=5, roll=-.15 * s)
        ring(METAL, HEAD, (x - .004 * s, .021, 1.395), .012, .027, .0012,
             a.metal, n=24, sides=4, roll=.18 * s)
    for j in range(3):
        z = 1.433 + .011 * j
        tube(METAL, HEAD, [(-.1, .024, z, .004), (-.12 - j * .004, .028, z + .005, .0002)],
             None, gild(a), 6)


def _orbit(a):
    """交错的轨道簪把三个不同大小的星头钉连在一起。"""
    tube(METAL, HEAD, [(.053, .074, 1.550), (.076, .093, 1.554),
                       (.096, .084, 1.557), (.114, .018, 1.545)], .0018, gild(a), 5, steps=4)
    for angle, c in ((-.3, a.metal), (.41, "c8bdff")):
        ring(METAL, HEAD, (.081, .092, 1.555), .052, .018, .0012, c,
             n=34, sides=4, tilt=.21, roll=angle)
    for x, y, z, r in ((.058, .104, 1.549, .014), (.084, .094, 1.574, .011),
                       (.108, .096, 1.529, .009)):
        star(METAL, HEAD, (x, y, z), r, r * 1.7, a.metal, bright=PEARL, thick=.003)
        star(METAL, HEAD, (x, y + .003, z), r * .67, r * 1.13, "ede5ff",
             bright="fffaff", thick=.002)
    for j in range(7):
        _bead((.063 + j * .009, .090, 1.53 + .0028 * j), .00165, PEARL)
    for s in (-1, 1):
        _pendant(a, s, .85, c="bb95ef", start=(s * .096, .053, 1.418))


def _bow(a, x, y, z, size, high, low):
    """有厚薄变化的两片蝶翼与折回的织带。"""
    for s in (-1, 1):
        def wing(u, v):
            h = size * (.27 + .79 * u) * (v - .5)
            xx = size * (u + .11 * sin(pi * v) * u - .14 * v * u)
            yy = size * (.21 * sin(pi * u) - .14 * cos(2 * pi * v) + .15 * u)
            return x + s * xx, y + yy, z + .38 * xx + h

        def color(u, v):
            return mix(low, high, .18 + .65 * sin(pi * u) + .22 * cos(3 * pi * v))

        patch(SILK, HEAD, 7, 8, wing, color, reverse=s > 0)
        tube(SILK, HEAD, [wing(.93, j / 9) for j in range(10)], .0012, high, 4)

        def tail(u, v):
            h = size * (1.97 + .2 * s) * v - size * .3 * sin(pi * u) * v ** 4
            xx = size * (.42 * v + (.14 + .19 * v) * (2 * u - 1) + .18 * sin(pi * v))
            yy = size * (.37 * sin(pi * v) + .16 * cos(2 * pi * u))
            return x + s * xx, y + yy - .03 * v, z - h

        patch(SILK, HEAD, 5, 9, tail, lambda u, v: color(u, 1 - v), reverse=s < 0)
        tube(SILK, HEAD, [tail(.87, j / 11) for j in range(12)], .001, high, 4)
    rounded(SILK, HEAD, (x, y + .007, z), (size * .28, size * .24, size * .34), low, 10, 6)
    jewel((x, y + .015, z), HEAD, a, size * 10, center=high)


def _whale(a):
    """蓝白绉褶与鲸尾珐琅别针。"""
    def puff(u, v):
        theta = (2 * u - 1) * 1.36
        r = .118 + .026 * v + .008 * v * sin(13 * pi * u) ** 2
        yy = .013 - .026 * v + .014 * v * cos(TAU * 13 * u)
        return r * sin(theta), yy, 1.518 + r * cos(theta)

    patch(SILK, HEAD, 78, 6, puff,
          lambda u, v: mix("fff9ff", "a59dd1", .25 + .29 * cos(TAU * 13 * u + .7)))
    for v, r, c in ((0, .007, "182660"), (.13, .002, "fefaff"), (1, .0016, "fdfaff")):
        tube(SILK, HEAD, [puff(j / 91, v) for j in range(92)], r, c, 5)
    for s in (-1, 1):
        tube(SILK, HEAD, [(s * .109, .012, 1.556), (s * .118, .026, 1.518),
                          (s * .129, .059, 1.476)], .007, "314583", 6, steps=4)
        _bow(a, .129 * s, .062, 1.476, .039 if s < 0 else .030, "b3e5ff", "4163bf")
        _pendant(a, s, .79, c="fffbfe", start=(.092 * s, .068, 1.422))
        x, y, z = puff(.5 + .274 * s, .24)
        _bead((x, y + .006, z), .0037)
    x, y, z = -.079, .097, 1.529
    for s in (-1, 1):
        def fluke(u, v):
            dx = s * .027 * u
            dh = .031 * u - .009 * u ** 2 + .014 * sin(pi * u) * (v - .64)
            return x + dx, y + .005 * sin(pi * u) * sin(pi * v), z + dh + dx * .23

        patch(METAL, HEAD, 10, 4, fluke,
              lambda u, v: mix("fff9ed", "61aceb", .69 * (1 - v)), reverse=s < 0)
        tube(METAL, HEAD, [fluke(j / 11, 1) for j in range(12)], .0013, PEARL, 5)
    ring(METAL, HEAD, (x, y, z - .004), .004, .006, .001, a.metal, n=11, sides=4)
    jewel((x, y, z - .018), HEAD, a, .34, center="4bdfff")


def _coil(a, s, x, y, z, radius):
    """盘发底团外单独绕出几道扭转的发绺。"""
    rounded("Hair", HEAD, (x * .001, y * .001, z * .001),
            (radius * .00092, radius * .001, radius * .00112),
            lambda u, v: mix(a.shadow, a.hair, .48 + .25 * cos(6 * TAU * u + 7 * v)), 16, 10)
    for j in range(4):
        path = []
        for k in range(9):
            t = k / 8
            phi = pi * (1.32 * t - .4) + j * .36
            r = radius * (.85 + .10 * sin(pi * t))
            xx, yy, zz = s * r * cos(phi), r * sin(phi), (.5 - .35 * j) * r
            path.append((x + xx, y + yy, z + zz + .22 * xx * s - .44 * yy,
                         2 + .32 * radius * sin(pi * t), 2 + .17 * radius * sin(pi * t)))
        strand(a, path, normal=(s, .25, .1), steps=2, size=1, tone=.09 * j)


def _dragon(a):
    """双侧穿花龙簪，各有分叉的金角、玉环和错落的金丝流苏。"""
    for s in (-1, 1):
        _coil(a, s, 104 * s, -52, 1539, 47)

        def horn(pts):
            tube(METAL, HEAD, [(s * x * .001, y * .001, z * .001, r * .001)
                               for x, y, z, r in pts], None, gild(a), 7, steps=4)

        horn([(100, -44, 1545, 3.1), (120, 13, 1557, 4.1),
              (126, 65, 1554, 4.1), (107, 81, 1550, 4.3)])
        horn([(87, 86, 1541, 4), (105, 78, 1557, 8), (127, 62, 1581, 6),
              (123, 45, 1621, 4), (131, 26, 1651, .15)])
        horn([(124, 57, 1583, 4.9), (149, 52, 1601, 4.1), (156, 43, 1624, .18)])
        horn([(124, 49, 1611, 4.4), (109, 51, 1629, 2.9), (104, 45, 1645, .14)])
        horn([(107, 78, 1554, 4.8), (143, 63, 1566, 3.9), (158, 48, 1582, .16)])
        horn([(122, 70, 1556, 1.8), (98, 91, 1544, 2.1), (78, 103, 1541, 2.8),
              (66, 103, 1534, .14)])
        horn([(112, 79, 1550, 1.3), (90, 94, 1534, 1.7), (68, 107, 1530, .11)])
        rounded(METAL, HEAD, (.099 * s, .084, 1.548), (.019, .008, .011),
                a.metal, 10, 6, roll=-s * .56)
        star(METAL, HEAD, (.095 * s, .094, 1.551), .005, .0034,
             "57152e", inner=.73, thick=.0015)
        for x, y, z, r, angle in ((.104, .086, 1.572, .016, -.46),
                                 (.128, .081, 1.544, .014, .23),
                                 (.113, .074, 1.594, .009, .39)):
            flower(HEAD, (x * s, y, z), r, color="ffebe5", angle=s * angle)
        for j in range(6):
            _bead(((.13 - .002 * sin(pi * j / 5)) * s, .078, 1.527 - j * .011),
                  .0037, PEARL if j % 2 else a.metal)
        tube(METAL, HEAD, [(.13 * s, .078, 1.541), (.13 * s, .078, 1.469)], .001, a.metal, 4)
        ring(METAL, HEAD, (.13 * s, .078, 1.457), .013, .013, .0032,
             "50be9a", n=22, sides=6)
        _bead((.13 * s, .078, 1.44), .005, a.metal)
        for j in range(5):
            x = (.13 + .0024 * (j - 2)) * s
            tube(METAL, HEAD, [(x, .078, 1.437, .0013), (x, .079, 1.418, .0019),
                               (x + .002 * (j - 2), .082, 1.357 - .003 * j, .0007)],
                 None, gild(a), 5)
        _pendant(a, s, .91, c="f8bf8e", start=(s * .092, .049, 1.42))


def _jade(a):
    _coil(a, -1, -95, -58, 1536, 44)
    for j in range(2):
        path = []
        for k in range(17):
            t = k / 16
            x = -.106 - .032 * sin(t * pi) - .006 * j
            y = .036 - t * .095
            z = 1.533 - (.084 + .015 * j) * sin(.84 * t * pi) - .041 * t
            path.append((x, y, z))
            if k % 2 == 0:
                _bead((x, y, z), .002, a.metal)
        tube(METAL, HEAD, path, .0011, gild(a), 4)
    for k in range(3):
        y = .039 + .013 * k
        x = -.109 + k * .004
        tube(METAL, HEAD, [(x - .024, y - .04, 1.517), (x + .009, y, 1.55)],
             .0019, gild(a), 5)
    star(METAL, HEAD, (-.106, .061, 1.535), .013, .024, a.metal, bright=LIT)
    jewel((-.106, .064, 1.534), HEAD, a, .39, center="31d89b")
    for j in range(6):
        _bead((-.109 - .0012 * j, .064, 1.516 - j * .008), .0026, a.metal)
    jewel((-.116, .064, 1.462), HEAD, a, .32, center="49dabe")
    for s in (-1, 1):
        _pendant(a, s, .85, c="2cd9aa", start=(.096 * s, .044, 1.42))


def _meteor(a):
    for s in (-1, 1):
        p = (.086 * s, .087, 1.415)
        _pendant(a, s, 1.02, c="88effb", start=p, tilt=s * .012)
        star(METAL, HEAD, (p[0], p[1] + .005, 1.404), .009, .014,
             a.metal, bright=LIT, thick=.0024)


def ornaments(i, a):
    styles = (_crown, _veil, _cuff, _orbit, _whale, _dragon, _jade, _meteor)
    styles[i](a)
