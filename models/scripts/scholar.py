"""智乐美的学院服、八角单片镜和双语校勘打印机。"""
from math import cos, pi, sin
from random import Random

from court import jewel, torso
from decor import bow, box, link
from geometry import TAU, V, mix, patch, ring, rounded, star, tube
from hair import lock
from palette import LIT
from regalia import drop, gild
from skeleton import arm, side, torso_weight

JADE = "206257"
GREEN = "68dfb9"
BLACK = "17142b"
WHITE = "fff8ea"


def fringe(a):
    def base(u, v):
        q = u * 2 - 1
        return .119 * q, .151 - .039 * q * q - .026 * v * v, 1.534 + .006 * (1 - q * q) + .099 * v
    patch("Hair", "head", 23, 6, base, lambda u, v: mix(a.hair, a.shadow, .33 + .18 * cos(16 * u * pi)))
    for j in range(9):
        x = (j - 4) * .0270
        q = x / .12
        z1 = 1.537 - .005 * q * q + .002 * cos(1.372 * j)
        w = .016 if j != 6 else .012
        lock(a, [
            (.22 * x, .020, 1.695, .006, .005),
            (.62 * x, .091, 1.677 - .015 * q * q, .019, .012),
            (.86 * x, .143 - .018 * q * q, 1.628, .024, .013),
            (x, .165 - .029 * q * q, 1.572, .021, .011),
            (x - .003, .166 - .037 * q * q, z1 + .006, w, .006),
            (x - .005, .163 - .038 * q * q, z1, w * .91, .0008),
        ], (q * .26, 1, .23), line=j % 2 == 1, high=.63, end="393752")
    for s in (-1, 1):
        lock(a, [
            (.020 * s, .026, 1.699, .003, .004),
            (.104 * s, .082, 1.662, .041, .020),
            (.148 * s, .071, 1.588, .044, .023),
            (.144 * s, .097, 1.473, .032, .015),
            (.148 * s, .104, 1.341, .019, .011),
            (.139 * s, .127, 1.262, .010, .007),
            (.125 * s, .157, 1.171, .0004, .0003),
        ], (.44 * s, 1, .31), s, high=.31, base="2e2c4a")
        for j in range(2):
            lock(a, [
                (.016 * s, -.01 - .015 * j, 1.700, .005, .004),
                (.094 * s, .027, 1.665 - .021 * j, .032, .016),
                (.154 * s, .038, 1.609 - .028 * j, .035, .016),
                (.174 * s, .008, 1.548 - .030 * j, .027, .014),
                (.189 * s, -.069, 1.514 - .022 * j, .014, .009),
                (.166 * s, -.131, 1.530 - .023 * j, .0004, .0004),
            ], (.70 * s, .86, .3), line=True, high=.43)
    rounded("Hair", "head", (-.163, -.121, 1.507), (.090, .080, .092),
            lambda u, v: mix(a.shadow, a.hair, .47 + .27 * sin(7 * u * TAU + v * 4)), 16, 12)
    for j in range(4):
        ring("Hair", "head", (-.168, -.117, 1.466 + .028 * j), .073, .068, .018,
             mix(a.hair, a.tip, .21 * j), n=18, sides=7, tilt=pi * .29 + .31 * j, roll=.16 * j)
    ring("Metal", "head", (-.169, -.113, 1.510), .085, .084, .0025,
         a.metal, n=25, sides=6, tilt=pi * .36)
    jewel((-.171, .105, 1.571), "head", a, 1.11, center=GREEN)
    chain = []
    for j in range(18):
        theta = j / 17 * pi
        c = (-.168 + .019 * cos(theta), .106 + .006 * sin(theta), 1.542 - .081 * sin(theta))
        chain.append(c)
        link("Metal", "head", c, .0046, .008, .0015, a.metal, twist=.62 * (j % 2),
             tilt=-theta, segments=8)
    tube("Metal", "head", chain, .00091, a.metal, 4)


def monocle(a):
    b = "head"
    p = V((.071, .163, 1.468))
    ring("Metal", b, p, .055, .049, .0036, gild(a), n=8, sides=7, roll=.392699)
    ring("Metal", b, p, .050, .044, .0015, a.metal, n=8, sides=5, roll=.392699)
    tube("Metal", b, [(.019, .163, 1.477), (.008, .165, 1.486), (-.002, .161, 1.484),
                      (-.008, .158, 1.475)], .0029, gild(a), 6, steps=3)
    tube("Metal", b, [(.123, .165, 1.464), (.136, .157, 1.464), (.151, .110, 1.459),
                      (.154, .054, 1.454)], .003, gild(a), 7, steps=2)
    star("Metal", b, (.129, .165, 1.463), .007, .012, a.metal, thick=.004, bright=LIT)
    chain = []
    for j in range(23):
        t = pi * j / 22
        center = (.142 - .018 * cos(t), .159 - .075 * j / 22, 1.455 - .120 * sin(t) - .023 * j / 22)
        chain.append(center)
        link("Metal", b, center, .0035, .0063, .0014, a.metal, twist=.65 * (j % 2), tilt=-t,
             segments=8)
    tube("Metal", b, chain, .00105, a.metal, 4)
    for s in (-1, 1):
        drop(a, b, (.165 * s, .113, 1.421), .94, center=GREEN)


def academy(a):
    # 百褶领、白色衬衫与森林绿领结。
    def collar(u, v):
        t = TAU * u
        r = .052 + .012 * v + .004 * cos(22 * t) * v
        return r * sin(t), r * cos(t), 1.283 + .046 * v + .003 * cos(22 * t)
    patch("Fabric", "chest", 88, 4, collar,
          lambda u, v: mix(WHITE, "bfc2cc", .36 + .28 * cos(22 * u * TAU)), closed=True)

    def bib(u, v):
        return torso((u * 2 - 1) * (.034 + .062 * v), 1.017 + .220 * v, .012)
    patch("Fabric", lambda u, v: torso_weight(1.017 + .220 * v), 14, 14, bib,
          lambda u, v: mix(WHITE, "bbbed4", .22 + .14 * cos(7 * pi * u)))
    for s in (-1, 1):
        def front(u, v):
            x = s * (.023 + .062 * v + .031 * u + .022 * sin(pi * v) * u)
            z = 1.023 + .224 * v + .007 * u
            return torso(x, z, .019)
        patch("Fabric", lambda u, v: torso_weight(1.023 + .224 * v), 5, 14, front,
              lambda u, v: mix(a.dark, "4b4b63", .24 + .46 * u), reverse=s < 0)
        tube("Metal", lambda v: torso_weight(1.023 + .224 * v),
             [front(.14, j / 21) for j in range(22)], .0023, a.metal, 6)
        for z in (1.017, 1.057, 1.097):
            rounded("Metal", torso_weight(z), torso(.071 * s, z, .015),
                    (.007, .006, .008), a.metal, 7, 5)
        b = "arm" + side(s)
        shoulder, joint, wrist, _, _ = arm(6, s)
        for ratio in (.34, .39):
            p = shoulder.lerp(joint, ratio)
            d = (joint - shoulder).normalized()
            tube("Fabric", b, [p - d * .003, p + d * .003], .055, WHITE, sides=16)
        d = (wrist - joint).normalized()
        tube("Fabric", "elbow" + side(s), [wrist - d * .060, wrist - d * .007], .043,
             WHITE, sides=16)
        ring("Metal", b, (.185 * s, .070, 1.207), .023, .022, .0023, a.metal, n=18, sides=5)
        star("Metal", b, (.185 * s, .073, 1.207), .020, .020, a.metal, points=6, thick=.004)
    bow((0, .142, 1.215), "chest", a, .087, color=JADE, tails=.128)
    jewel((0, .160, 1.218), "chest", a, 1.03, center=GREEN)
    for j in range(2):
        h = .90 - .055 * j
        ring("Metal", "pelvis", (0, 0, h), .165 + .036 * j, .125 + .025 * j,
             .003, a.metal, n=27, sides=5, tilt=pi / 2)


LOG = (
    ((0, 0), (0, 10), (8, 10), (8, 0), (0, 0)), ((0, 5), (8, 5)),
    ((13, 1), (14, 2.5)), ((12, 4), (14, 4), (14, 9), (16, 7)),
    ((17, 2), (24, 2)), ((20.5, 0), (20.5, 5)), ((18, 5), (23, 5)),
    ((17, 7), (16, 9)), ((18.5, 6.5), (18.5, 10), (22, 10), (22, 9)),
    ((20, 6), (21, 7)), ((23, 6.5), (24, 9)),
    ((28, 0), (28, 10), (34, 10)), ((37, 0), (43, 0), (43, 10), (37, 10), (37, 0)),
    ((53, 1), (51, 0), (47, 0), (46, 1), (46, 9), (47, 10), (53, 10), (53, 5), (50, 5)),
)


def printer(a):
    g = "Heirloom"
    b = "prop.L"
    x, y, z = arm(6, 1)[-1]
    z += .009
    box(g, b, (x, y, z + .017), (.228, .156, .034), "283043", .014)
    box(g, b, (x, y, z + .066), (.247, .173, .096), "e4e0d8", .017)
    box(g, b, (x, y, z + .106), (.250, .172, .048), "223c4a", .012)
    box(g, b, (x, y - .028, z + .133), (.211, .064, .023), a.metal, .007)
    box(g, b, (x, y - .028, z + .145), (.185, .029, .012), "182333", .004)
    box(g, b, (x, y + .084, z + .070), (.205, .015, .061), BLACK, .004)
    box(g, b, (x - .038, y + .096, z + .070), (.110, .013, .037), JADE, .003)
    for j in range(3):
        rounded("Glow", b, (x + .035 + j * .022, y + .096, z + .073), (.007, .005, .007),
                ("7dfcca", "ffdd7e", "95c8ff")[j], 8, 5)
    for j in range(6):
        box("Glow", b, (x - .079 + .016 * j, y + .105, z + .071), (.007, .003, .009 + .014 * abs(cos(4 * j))),
            GREEN, .001)
    for s in (-1, 1):
        tube(g, b, [(x + .120 * s, y, z + .063), (x + .137 * s, y, z + .063)], .025, gild(a), 12)
    # 纸面使用可编辑的几何笔画。标题为“日志 LOG”，中英两栏独立排版。
    k = "paper"

    def sheet(u, v):
        xx = x + .164 * (u - .5)
        yy = y - .028 - .062 * v * v + .010 * sin(2 * pi * v)
        zz = z + .143 + .199 * v + .002 * sin(34 * pi * u) * v**8
        return xx, yy, zz
    patch(g, k, 34, 14, sheet, lambda u, v: mix("edddd1", "fffbed", .71 + .18 * cos(3 * pi * v)))
    for u in (.042, .50, .958):
        tube(g, k, [V(sheet(u, .067 + j * .043)) + V((0, .001, 0)) for j in range(17)],
             .00089, "aab8b4", 4)
    for row in LOG:
        path = [V(sheet(.074 + .0158 * px, .937 - .013 * py)) + V((0, .002, 0)) for px, py in row]
        tube(g, k, path, .00117, BLACK, 5)
    rng = Random(605)
    for j in range(8):
        v = .738 - .079 * j
        for x0 in (.083, .544):
            x1 = x0 + .31 * rng.uniform(.68, 1.03)
            pts = [V(sheet(x0, v)) + V((0, .0037, 0)), V(sheet(x1, v)) + V((0, .0037, 0))]
            tube(g, k, pts, .0021, "6e7084" if j % 3 != 2 else JADE, 4)
    tube(g, k, [V(sheet(.061, .772))
                + V((0, .002, 0)), V(sheet(.938, .772))
                + V((0, .002, 0))], .00145, JADE, 5)


def build(i, a):
    monocle(a)
    academy(a)
    printer(a)
