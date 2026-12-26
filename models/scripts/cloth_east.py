"""余千询的紫绣交领与宛暗慧的暗青月帷。"""
from math import cos, pi, sin

from archivist import moon
from cloth_pattern import (
    FABRIC, METAL, PEARL, Gown, bead, bell, collar, cover, drape,
    front, inlay, inset, seam, trim, waist,
)
from decor import flower, petal
from geometry import (
    TAU, V, grad, interpolate, lerp, mix, patch, ring, rounded, shade, smooth, star, tube, weights,
)
from palette import LIT
from skeleton import torso_weight

PLUM = "743784"
WINE = "452450"
ROUGE = "af537a"
LILAC = "d099cd"
JADE = "6be1b9"
TEAL = "1d5b64"
MINT = "71e7d4"
DEEP = "101d35"


def duchess(a):
    """斜襟、紫绫双燕裙与海棠纹。前襟内外两道平行织带各自贴合胸前。"""
    cover(5, a, PLUM, WINE)
    collar(a, "eeb9d3", 1.313)
    inlay(lambda v: (-.052 * v, .052 * v, 1.161 + .124 * v),
          "e7add7", "905584", .004, .001, 10, 6)
    for sign in (-1, 1):
        def cross(u, v):
            # 交领的右片止于左襟下方，颈口两道线从后颈绕前，不在胸前突然截断。
            t = v if sign < 0 else lerp(.51, 1., v)
            inner = -.090 + .167 * t - .029 * smooth((t - .71) / .28)
            width = .024 + .018 * sin(pi * t)
            x = sign * (inner + width * u)
            z = 1.036 + .250 * t - (.014 + .003 * t) * u
            return front(x, z, (.018 if sign < 0 else .008) * smooth((z - 1.027) / .044)
                         + .002 * cos(2 * pi * u))
        w = lambda u, v: torso_weight(cross(u, v)[2])
        patch(FABRIC, w, 8, 18, cross, lambda u, v: mix("f6d8ea", ROUGE, .24 + .41 * u), reverse=sign < 0)
        trim((cross, w), a.metal, .0027, (), (.0, 1.))
        trim((cross, w), WINE, .0016, (), (.679,), material=FABRIC)
        for j in range(3):
            z = 1.085 + .030 * j
            x = .062 - .015 * j
            p = front(x, z, .015)
            ring(METAL, torso_weight(z), p + V((sign * .010, 0, 0)), .010, .0043, .0019,
                 a.metal, 11, 4, roll=-.33)
            if sign > 0:
                bead(torso_weight(z), p, .0062, JADE)
        flower("chest", front(.092 * sign, 1.197, .017), .022, color="f7afc1", angle=.16)
        for j in range(3):
            petal(METAL, "chest", front(.092 * sign, 1.193, .013), sign * (2.77 - .51 * j),
                  .027 - .003 * j, .004, a.metal)
    for z, radius in ((1.203, .46), (1.237, .57)):
        inset("chest", front(0., z, .011), a, radius, JADE)
    waist(a, "391846", 1.049, .935, shine=.019)
    waist(a, "ad425a", 1.004, .961, shine=.030, angle=.017)
    inset("pelvis", (0, .116, .971), a, 1.29, JADE)
    for s in (-1, 1):
        p = (.066 * s, .095, .972 + s * .017)
        bead("pelvis", p, .012, a.metal)

    skirt = Gown(5, a, "d489af", "742e63", .241, .328, .134, 13, .008, .051, .070, .009)
    skirt.lining()
    foundation = skirt.layer("552352", "2d1c38", lambda u, v: (u * TAU, .944 * v),
                              .017, 72, 12, closed=True)
    trim(foundation, a.metal, .0031, (.932, .989), count=72)
    for s in (-1, 1):
        def wrap(u, v):
            th = lerp(-.49 + (1.01 + .16 * s) * smooth(v), pi, u)
            length = .771 + .171 * u + .087 * cos(4 * pi * u + 1.1) + .052 * s
            return s * th, v * length

        panel = skirt.layer(PLUM if s < 0 else "86418c", "341c47", wrap, .037 + .006 * s,
                            38, 13, reverse=s > 0, accent=.37)
        trim(panel, a.metal, .0036, (1.,), (.0,), 38)
        trim(panel, LILAC, .0031, (.957,), (.036,), 38, FABRIC)
        p, w = panel
        for j in range(6):
            u = .069 + j * .157
            def spray(t):
                return u + .035 * sin(t * 7), .642 + .282 * t
            seam(lambda t: w(*spray(t)), lambda t: p(*spray(t)), a.metal, .00185, 18)
            for v in (.724, .869):
                q = p(u, v)
                star(METAL, w(u, v), q, .019, .027, LILAC, points=5, inner=.51,
                     twist=.27 + .29 * j, thick=.005, bright=LIT)
                star(METAL, w(u, v), q, .007, .008, a.metal, inner=.8, thick=.007)
        if s > 0:
            q, b = skirt.chains(s, .096, 1.819, .059, .172, 7)
            inset(b, q, a, .91, JADE)

    # 绣带下端的玉珏和多股流苏。
    for j in range(2):
        def strip(u, v):
            return .13 + j * .14 + (.049 + .105 * j) * v + (u - .5) * .167, (.67 - j * .14) * v
        ribbon = skirt.layer(ROUGE if not j else LILAC, "552145", strip, .058 + .006 * j, 5, 12)
        p, w = ribbon
        trim(ribbon, a.metal, .0021, (1.,), (0., 1.), 8)
        q, b = p(.5, 1.), w(.5, 1.)
        inset(b, q, a, .73, JADE)
        for k in range(7):
            dx = (k - 3) * .0038
            end = q + V((dx * 1.77 + .012, .024, -.085 - .013 * cos(1.3 * k)))
            tube(FABRIC, b, [q + V((dx * .33, .002, -.009)), q + V((dx, .018, -.037)), end],
                 .0019, "ec8599" if k % 2 else "c25979", 4, 2)


def hood(a):
    # 从后中线沿头部环绕，两侧在眉上闭合，在耳前让出面部与短发。
    rows = (
        (.00, .001, .002, -.026, 1.664, pi),
        (.05, .072, .085, -.029, 1.649, pi),
        (.13, .116, .131, -.021, 1.604, pi),
        (.20, .130, .149, -.019, 1.557, pi),
        (.27, .136, .153, -.020, 1.514, 2.398),
        (.38, .143, .166, -.026, 1.437, 2.258),
        (.51, .159, .182, -.044, 1.355, 2.280),
        (.62, .179, .197, -.048, 1.284, 2.206),
        (.73, .224, .171, -.038, 1.232, 1.798),
        (.86, .231, .136, -.054, 1.161, 1.507),
        (1.0, .219, .112, -.066, 1.089, 1.392),
    )

    def pos(u, v):
        rx, ry, cy, z, angle = interpolate(rows, v)
        th = (u * 2 - 1) * min(pi, angle)
        fold = .009 * cos(8 * th + v * TAU) * smooth((v - .21) * 1.39)
        x = (rx + fold) * sin(th)
        drape_depth = .097 * smooth((v - .660) / .313)
        y = cy - drape_depth * (.52 + .48 * cos(th)) - (ry + fold) * cos(th)
        rise = .050 * v ** 3 * cos(4 * th) + .020 * sin(pi * v) * abs(2 * u - 1) ** 3
        return V((x, y, z + rise))

    def w(u, v):
        return weights("head", "chest", smooth((v - .487) / .265))

    def dye(u, v):
        c = mix("18394e", "101b35", .18 + .18 * cos(u * TAU * 7 + .5) + .15 * v)
        bright = .211 * sin(u * TAU * 3) + .19 * cos(8 * pi * v)
        return mix(c, "347575", .24 + bright)
    patch(FABRIC, w, 42, 31, pos, dye)
    for s in (-1, 1):
        for margin, color, radius in ((.0, a.metal, .0034), (.022, TEAL, .0048), (.034, MINT, .00165)):
            edge = .5 + s * (.5 - margin)
            seam(lambda t: w(edge, .193 + .807 * t), lambda t: pos(edge, .193 + .807 * t),
                 color, radius, 44)
        for j in range(6):
            v = .284 + .091 * j
            u = .5 + s * .474
            q = pos(u, v)
            star(METAL, w(u, v), q + V((.002 * s, .001, .0)), .008,
                 .012 + .002 * j, a.metal, thick=.0036, bright=LIT)
    trim((pos, w), a.metal, .0028, (1.,), count=50)
    trim((pos, w), MINT, .0015, (.955,), count=50)
    jewel = V((0, .132, 1.568))
    moon(jewel, "head", .023, a.metal, sign=-1)
    star(METAL, "head", jewel + V((0, .001, .030)), .010, .015, a.metal, thick=.003, bright=PEARL)
    # 肩帷下继续延伸的深色短斗篷。
    def cloak(u, v):
        th = (u * 2 - 1) * (1.37 - .224 * v)
        r = .009 * sin(11 * th)
        x = (.183 + .134 * v + r) * sin(th)
        y = -.063 - .096 * v - (.098 + .123 * v + r) * cos(th)
        z = 1.236 - .659 * v + (.132 * abs(2 * u - 1) - .052 * cos(8 * pi * u)) * v ** 4
        return V((x, y, z))
    back = lambda u, v: weights("chest", "train", smooth((v - .088) / .609))
    patch(FABRIC, back, 34, 15, cloak,
          lambda u, v: mix(DEEP, TEAL, .21 + .36 * v + .12 * cos(7 * TAU * u)))
    trim((cloak, back), a.metal, .0034, (1,), (0., 1.), 43)
    trim((cloak, back), MINT, .0017, (.960,), (.021, .979), 43)
    for j in range(9):
        u = .10 + .1 * j
        q = cloak(u, .86)
        b = back(u, .86)
        seam(b, lambda t: cloak(u, .716 + t * .144), a.metal, .0014, 8)
        star(METAL, b, q, .015, .027, a.metal, thick=.007, bright=PEARL)
    # 背后的月相轨迹分段贴合帷幔，避免刚性大圆穿模。
    for ratio, width in ((.197, .0033), (.233, .0016)):
        def orbit(t):
            return .5 + ratio * sin(t * TAU), .604 + .92 * ratio * cos(t * TAU)
        seam(lambda t: back(*orbit(t)), lambda t: cloak(*orbit(t)) + V((0, -.008, 0)),
             a.metal, width, 40, loop=True)
    q = cloak(.50, .60) + V((0, -.018, .0))
    moon(q, back(.5, .60), .059, a.metal, depth=-.006, slope=.37)


def archivist(a):
    cover(7, a, "163c51", "0e203b")
    collar(a, TEAL, 1.319, MINT)
    hood(a)
    for s in (-1, 1):
        def shawl(u, v):
            x = s * (.004 + .141 * u)
            z = 1.098 + .123 * u + .108 * v - .029 * u * v
            y = front(x, min(z, 1.247), .017 + .008 * sin(3 * pi * v)).y
            return V((x, y, z))
        patch(FABRIC, "chest", 16, 9, shawl,
              lambda u, v: mix(TEAL, DEEP, .21 + .24 * cos(4 * pi * v) + .22 * u), reverse=s < 0)
        seam("chest", lambda u: shawl(u, .0), a.metal, .003, 16)
        seam("chest", lambda u: shawl(u, .147), MINT, .0016, 16)
        for j in range(6):
            bead("chest", shawl(.179 + .124 * j, .089), .0035, a.metal)
    ring(METAL, "chest", (0, .143, 1.182), .045, .045, .0031, a.metal, 24, 5)
    rounded(FABRIC, "chest", (0, .128, 1.182), (.045, .026, .045), DEEP, 16, 7)
    moon((0, .155, 1.182), "chest", .030, a.metal)
    bell("chest", (0, .148, 1.138), a, .077, MINT)
    waist(a, "11273c", 1.023, .932, angle=.012, shine=.019)
    inset("pelvis", (0, .105, .976), a, .99, MINT)

    skirt = Gown(7, a, "162136", "0e1634", .268, .267, .147, 12, .008, -.038, .058, .006)
    skirt.lining()
    layer = skirt.layer("163245", "101831", lambda u, v: (TAU * u, .967 * v),
                        .018, 64, 13, closed=True, accent=.65)
    trim(layer, MINT, .0032, (1.,), count=64)
    trim(layer, a.metal, .0021, (.945,), count=64)
    for s in (-1, 1):
        def side(u, v):
            return s * lerp(.257 + .37 * smooth(v), pi, u), (.72 + .113 * sin(3 * pi * u) + .139 * u) * v
        panel = skirt.layer(TEAL, DEEP, side, .031, 33, 11, reverse=s > 0)
        trim(panel, a.metal, .0032, (1.,), (.0,), 33)
        trim(panel, MINT, .0017, (.956,), (.033,), 33)
        q, b = skirt.chains(s, .04, 1.49, .044, .15, 7)
        inset(b, q, a, .60)
        p, w = panel
        for j in range(5):
            u = .096 + .192 * j
            q = p(u, .82)
            star(METAL, w(u, .82), q, .011, .029, a.metal, thick=.006)
    p, w = layer
    for j in range(6):
        u, v = .054 * sin(1.5 * j), .223 + .119 * j
        q = p(u, v) + V((0., .007, 0.))
        star(METAL, w(u, v), q, .011, .019, MINT, thick=.006, bright=PEARL)
        if j < 5:
            seam(lambda t: w(.054 * sin(1.5 * (j + t)), v + .119 * t),
                 lambda t: p(.054 * sin(1.5 * (j + t)), v + .119 * t) + V((0., .004, 0.)),
                 a.metal, .0016, 12)

