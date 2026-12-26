"""蔚湛思的深蓝褶裥、鲸尾发簪、钢盆与可单独移除的米饭。"""
from math import cos, pi, sin, sqrt
from random import Random

from court import jewel, torso
from decor import bow
from geometry import TAU, grad, lathe, mix, patch, ring, rounded, tube
from hair import lock
from regalia import drop
from skeleton import arm, side, torso_weight

IVORY = "fff5e9"
COBALT = "214187"
PEARL = "c3cbe7"


def fluke(center, bone, scale, cream=IVORY):
    x, y, z = center
    for s in (-1, 1):
        def P(u, v):
            dx = s * scale * (.064 * u)
            dh = scale * (.069 * u - .022 * u * u + .028 * sin(pi * u) * (v - .65))
            return x + dx, y + .010 * scale * sin(pi * u) * sin(pi * v), z + dh
        patch("Metal", bone, 10, 4, P, lambda u, v: mix(cream, "79c3ef", .57 * (1 - v)), reverse=s < 0)
        tube("Metal", bone, [P(j / 11, 1) for j in range(12)], .0018 * scale, IVORY, 5)


def cap(a):
    # 波浪花边发箍。前后缘分别缝白线与藏蓝嵌条。
    def cloth(u, v):
        angle = (u * 2 - 1) * 1.37
        r = .196 + .044 * v + .011 * v * sin(13 * pi * u)**2
        return (r * sin(angle), .005 + .024 * v * cos(26 * pi * u) - .022 * v,
                1.518 + r * cos(angle))
    patch("Fabric", "head", 91, 6, cloth,
          lambda u, v: mix(IVORY, "a397c7", .28 + .25 * cos(26 * pi * u + .85)))
    for v, r, col in ((0, .011, COBALT), (.159, .004, IVORY), (1, .0023, PEARL)):
        tube("Fabric", "head", [cloth(j / 117, v) for j in range(118)], r, col, 6)
    for s in (-1, 1):
        bow((.192 * s, .038, 1.524), "head", a, .058,
            color="6697df", tails=.173, swing=.27 * s)
        jewel((.192 * s, .062, 1.519), "head", a, .64, center="8ff4ff")
        drop(a, "head", (.147 * s, .113, 1.415), .70, center="f8f7ff")
        lock(a, [(.137 * s, -.105, 1.561, .026, .022), (.201 * s, -.118, 1.489, .039, .030),
                 (.217 * s, -.091, 1.365, .034, .028), (.230 * s, -.056, 1.307, .021, .016),
                 (.258 * s, -.058, 1.319, .0004, .0002)],
             (.48 * s, 1, .2), s, high=.4, base="1d3880")
    fluke((-.117, .160, 1.557), "head", .77)
    jewel((-.117, .164, 1.545), "head", a, .40)


def apron(a, point, deployed):
    def angle(u, v):
        return (u * 2 - 1) * (.97 - .22 * v + .12 * sin(pi * v))

    def length(u, v):
        return .803 * v * (1 - .288 * abs(2 * u - 1)**4)

    def skirt(u, v):
        theta, t = angle(u, v), length(u, v)
        return point(theta, t, .016 + .005 * v)

    def w(u, v):
        return deployed(angle(u, v), length(u, v))
    patch("Fabric", w, 36, 13, skirt,
          lambda u, v: mix(IVORY, "afbedf", .16 + .13 * cos(9 * pi * u)), reverse=True)

    def frill(u, v):
        x, y, z = skirt(u, 1.0)
        x += .033 * v * (2 * u - 1)
        z -= .042 * v + .012 * v * sin(22 * pi * u)
        y += .006 + .012 * cos(22 * pi * u) * v
        return x, y, z
    patch("Fabric", lambda u, v: w(u, 1), 77, 3, frill,
          lambda u, v: mix("fff6eb", "9aadd3", .28 + .26 * cos(22 * pi * u)), reverse=True)
    for v, r, c in ((0, .0032, COBALT), (1, .0024, IVORY)):
        tube("Fabric", lambda u: w(u, 1), [frill(j / 110, v) for j in range(111)], r, c, 5)
    for v, c in ((.902, "5491c9"), (.949, "89afd4")):
        tube("Fabric", lambda u: w(u, v), [skirt(j / 60, v) for j in range(61)], .0028, c, 5)
    for s in (-1, 1):
        u = .5 + .332 * s
        x, y, z = skirt(u, .480)
        b = w(u, .48)
        rounded("Fabric", b, (x, y + .020, z), (.034, .013, .024), "2b659c", 11, 7, roll=-s * .40)
        rounded("Fabric", b, (x, y + .028, z - .008), (.026, .009, .013), "a7def4", 11, 7)
        rounded("Fabric", b, (x - .014 * s, y + .035, z + .004), (.003, .002, .003), COBALT, 6, 4)
        fluke((x + .026 * s, y + .025, z + .007), b, .36, "73c4f3")

        def sash(u, v):
            angle = pi + s * (.22 + .34 * sin(4 * v) + .112 * (2 * u - 1))
            t = .089 + .767 * v - .077 * (v**5) * abs(2 * u - 1)
            return point(angle, t, .026)
        patch("Fabric", lambda u, v: deployed(pi, .089 + .767 * v), 7, 18, sash,
              lambda u, v: mix(IVORY, PEARL, .34 + .25 * sin(4 * pi * u)), reverse=s > 0)
        tube("Metal", "train", [sash(j / 10, 1) for j in range(11)], .0027, COBALT, 5)


def bib(a):
    # 胸背系带、层叠围裙、蝴蝶结与珍珠纽扣。
    def front(u, v):
        x = (2 * u - 1) * (.091 + .012 * sin(pi * v))
        z = .952 + .249 * v + .010 * v * sin(8 * pi * u)
        return torso(x, z, .009)
    patch("Fabric", lambda u, v: torso_weight(.952 + .249 * v), 16, 12, front,
          lambda u, v: mix(IVORY, "aab4ce", .22 + .16 * cos(8 * pi * u)))
    for s in (-1, 1):
        def strap(u, v):
            x = s * (.069 + .070 * sin(v * 1.32) + .033 * u)
            z = 1.0 + .254 * v
            return torso(x, z, .012 + .011 * cos(14 * pi * v) * u * u)
        patch("Fabric", lambda u, v: torso_weight(1.0 + .254 * v), 5, 32, strap,
              lambda u, v: mix(IVORY, "aab4ce", .23 + .16 * cos(14 * pi * v)), reverse=s < 0)
        tube("Fabric", lambda v: torso_weight(1.0 + .254 * v), [strap(1, j / 42) for j in range(43)],
             .0035, IVORY, 6)
        # 泡袖上的肩花。
        b = "arm" + side(s)

        def pleat(u, v):
            angle = u * pi * 1.12 - .17
            x = .175 * s + .047 * s * v
            z = 1.222 + .075 * cos(angle) + .014 * v * cos(10 * pi * u)
            y = .081 * sin(angle) + .005
            return x, y, z
        patch("Fabric", b, 31, 4, pleat,
              lambda u, v: mix(IVORY, "aab4ce", .22 + .20 * cos(10 * pi * u)), reverse=s < 0)
        tube("Fabric", b, [pleat(j / 38, 1) for j in range(39)], .0031, IVORY, 5)
    bow((0, .129, 1.220), "chest", a, .082, color="4574cc", tails=.096)
    rounded("Metal", "chest", (0, .150, 1.216), (.024, .014, .025), a.metal, n=16, m=8)
    rounded("Metal", "chest", (0, .160, 1.218), (.018, .013, .019),
            lambda u, v: mix("adadcf", "fff9e5", v), n=14, m=8)
    for j in range(3):
        z = 1.105 - .038 * j
        rounded("Metal", torso_weight(z), torso(0, z, .021), (.006, .005, .006), a.metal, n=7, m=5)
    # 后腰结位于长发下方，可从背面读出两条水纹飘带。
    bow((0, -.141, .934), "pelvis", a, .126, color="fff7ed", tails=.069)


def bowl(a):
    g = "Heirloom"
    b = "prop.L"
    x, y, z = arm(4, 1)[-1]
    z += .009

    def p(q):
        return [(z + h, r, r, y, x) for h, r in q]

    def steel(theta, t):
        light = .5 + .5 * cos(4 * theta + .49 + 1.4 * t)
        return grad([(0, "373d58"), (.22, "5e718a"), (.56, "9cb6c4"), (.70, "bacbd3"),
                     (.80, "f0f9fa"), (.90, "96abbd"), (1, "596d8c")], light)
    outside = [(.000, .001), (.000, .075), (.008, .085), (.017, .101), (.036, .127),
               (.055, .143), (.077, .154), (.089, .158), (.094, .161), (.096, .161)]
    inside = [(.010, .001), (.010, .074), (.018, .089), (.036, .116), (.052, .135), (.076, .146),
              (.094, .153), (.096, .159)]
    lathe(g, b, p(outside), steel, n=44)
    lathe(g, b, list(reversed(p(inside))),
          lambda angle, t: mix("3d5069", "c8e1eb", .46 + .25 * sin(3 * angle) + .22 * t), n=44)
    for h, r, w, color in ((.088, .159, .004, "435371"), (.096, .159, .005, "d9ebfd"),
                           (.039, .132, .003, "a3c1d8"), (.011, .089, .002, "444865")):
        ring(g, b, (x, y, z + h), r, r, w, color, n=44, sides=6, tilt=pi / 2)
    # 可隐藏 Rice 展示分享后的空盆，保留盆内壁。
    cap = [(.074, .141), (.086, .149), (.096, .149), (.108, .139), (.120, .123),
           (.132, .093), (.141, .062), (.145, .028), (.147, .0004)]
    lathe("Rice", b, p(cap), lambda th, t: mix("e4d5c5", "fff9e8", .4 + .55 * t), n=32,
          distort=lambda pt, ang, t: (pt[0], pt[1], pt[2] + .003 * cos(8 * ang + t * 12) * sin(pi * t)))
    rng = Random(419)
    for j in range(78):
        r = .143 * sqrt(rng.random())
        theta = rng.random() * TAU
        h = .095 + .050 * sqrt(max(.0, 1 - (r / .149)**2)) + .003 * rng.random()
        center = (x + r * sin(theta), y + r * cos(theta), z + h)
        rounded("Rice", b, center, (.010, .005, .006),
                mix("eddfd5", "fff9e6", rng.random()), n=6, m=4,
                roll=rng.uniform(-1.2, 1.2), tilt=rng.random())


def build(i, a):
    cap(a)
    bib(a)
    bowl(a)
