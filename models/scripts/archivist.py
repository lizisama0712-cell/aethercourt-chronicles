"""宛暗慧的月相帷幕、月牙胸针和分段绑定的无尽卷轴。"""
from math import cos, pi, sin
from random import Random

from court import jewel, torso
from decor import veil
from geometry import TAU, V, mix, patch, ring, rounded, smooth, star, tube, weights
from palette import LIT
from regalia import drop, gild
from skeleton import arm

AQUA = "7fe4d8"
OCHRE = "c3a165"
INK = "233548"


def moon(center, bone, r, color, sign=1, depth=.005, slope=0):
    path = []
    x, y, z = center
    for j in range(25):
        t = j / 24
        angle = -2.04 + t * 4.08
        path.append((x - sign * r * cos(angle), y + slope * r * sin(angle), z + r * sin(angle),
                     .276 * r * max(.018, sin(pi * t))**1.27))
    tube("Metal", bone, path, None, color, 9)
    star("Metal", bone, (x + .43 * r * sign, y + depth, z + .19 * r), r * .37, r * .61, LIT, thick=depth)
    star("Glow", bone, (x + .43 * r * sign, y + depth * 2, z + .19 * r), r * .14, r * .29, AQUA, thick=.003)


def mantle(a, point, deployed):
    # 内层半透感青绸用色阶表达，避免额外透明排序。
    def cut(u, v):
        angle = (2 * u - 1) * (.33 + .24 * v)
        t = v * (.929 - .138 * abs(2 * u - 1)**1.26)
        return angle, t

    def front(u, v):
        return point(*cut(u, v), .026)

    def k(u, v):
        return deployed(*cut(u, v))
    patch("Fabric", k, 14, 17, front,
          lambda u, v: mix("367785", "102639", .5 + .18 * cos(5 * pi * u) + .23 * v), reverse=True)
    for u in (.0, .048, .952, 1):
        tube("Metal", lambda t: k(u, t), [front(u, j / 20) for j in range(21)], .0024, a.metal, 5)
    for v in (1, .961):
        tube("Metal", lambda t: k(t, v), [front(j / 24, v) for j in range(25)], .0028, a.metal, 5)
    path = []
    pieces = []
    for j in range(9):
        u = .50 + .294 * sin(2.46 * j)
        v = .089 + .093 * j
        x, y, z = front(u, v)
        b = k(u, v)
        path.append((x, y + .008, z))
        pieces.append(b)
        star("Metal", b, (x, y + .009, z), .010, .017, a.metal, thick=.004)
        star("Glow", b, (x, y + .014, z), .005, .009, a.jewel, thick=.002)
    tube("Metal", lambda v: pieces[round(8 * v)], path, .0015, a.metal, 5)
    x, y, z = front(.50, .823)
    moon((x, y + .019, z), k(.5, .823), .038, gild(a))
    # 长斗篷从肩胛垂至裙摆后方，避免与内层衣裙共面。

    def cape(u, v):
        angle = (u * 2 - 1) * (1.18 + .25 * v)
        fold = .018 * v * cos(12 * angle)
        x = (.184 + .238 * v + fold) * sin(angle)
        y = -.058 - (.118 + .221 * v + fold) * cos(angle)
        z = 1.181 - .905 * v + .12 * v * abs(2 * u - 1)**2 + .028 * v * v * cos(6 * angle)
        return x, y, z

    def weight(u, v):
        return weights("chest", "train", smooth((v - .09) / .31))
    patch("Fabric", weight, 52, 13, cape,
          lambda u, v: mix("174052", "0f213c", .41 + .12 * v + .26 * cos(9 * u * TAU)), reverse=False)
    for v in (1, .971):
        tube("Metal", "train", [cape(j / 96, v) for j in range(97)], .0036, a.metal, 5)
    for u in (.0, .04, .96, 1):
        tube("Metal", lambda t: weight(u, t), [cape(u, j / 24) for j in range(25)], .003, a.metal, 5)
    for j in range(11):
        u = .075 + .085 * j
        x, y, z = cape(u, .914)
        star("Metal", "train", (x * 1.011, y - .006, z), .009, .021, LIT, thick=.005)
    x, y, z = cape(.5, .67)
    moon((x, y - .007, z), "train", .084, gild(a), sign=-1, depth=-.009, slope=.24)


def cowl(a):
    veil(7, a)
    for s in (-1, 1):
        drop(a, "head", (.149 * s, .122, 1.411), .989, center=AQUA)
        # 首饰链绕过交领。
        for h in (0, .028):
            pts = []
            for j in range(22):
                t = j / 21
                x = s * .141 * t
                z = 1.137 + h + .102 * t * t
                px, py, pz = torso(x, z, .024)
                pts.append((px, py, pz))
            tube("Metal", "chest", pts, .0021, a.metal, 5)

        def cape(u, v):
            x = s * (.019 + .232 * u + .028 * v)
            y = .137 - .090 * u + .021 * sin(pi * u)
            z = 1.269 + .033 * u - .074 * v - .053 * v * sin(pi * u)
            return x, y, z
        patch("Fabric", "chest", 14, 4, cape,
              lambda u, v: mix("155068", "14324b", .42 + .21 * cos(7 * pi * u)), reverse=s > 0)
        tube("Metal", "chest", [cape(j / 26, 1) for j in range(27)], .0032, gild(a), 6)
        for j in range(6):
            x, y, z = cape(.20 + .12 * j, .55)
            star("Metal", "chest", (x, y + .008, z), .008, .012, a.metal, thick=.003)
    ring("Metal", "chest", (0, .157, 1.220), .047, .047, .0034, gild(a), n=28, sides=5)
    rounded("Fabric", "chest", (0, .150, 1.220), (.044, .008, .044), a.dark, n=16, m=8)
    moon((0, .167, 1.220), "chest", .033, gild(a))
    jewel((0, .160, 1.108), "chest", a, .74, center=AQUA)


def scroll(a):
    g = "Heirloom"
    b = "prop.L"
    x, y, z = arm(7, 1)[-1]
    cx = x + .124

    def k(t):
        if t < .44:
            return weights(b, "trail", smooth((t - .156) / .273))
        return weights("trail", "curl", smooth((t - .48) / .290))
    # 长卷沿深度作 S 形展开，上下保留双轴，纸面连到夹持的卷架。

    def p(u, t):
        radius = .104 + .004 * sin(3 * pi * t)
        return V((cx + (2 * u - 1) * radius + .019 * sin(TAU * t) + .052 * smooth((t - .25) / .6),
                  y + .009 + .059 * sin(3.54 * pi * t) + .006 * cos(u * pi * 2) * sin(pi * t),
                  z + .244 - .856 * t + .002 * sin(14 * pi * t + u)))

    def ink(u, v):
        return p(u, v) + V((0, .0075, 0))
    patch(g, lambda u, v: k(v), 10, 44, p,
          lambda u, v: mix("eed4a3", "fff1ca", .59 - .29 * cos(u * TAU) + .14 * sin(7 * pi * v)), reverse=True)
    for u in (.027, .045, .954, .973):
        tube(g, k, [ink(u, j / 75) for j in range(76)], .00195, INK, 5)
    # 章节轨道与按时间排列的节点，反映记录法师的身份。
    line = []
    for j in range(18):
        v = .053 + .052 * j
        line.append(ink(.156, v))
        if j % 4 == 0:
            star("Metal", k(v), ink(.156, v), .009, .014, "864745", thick=.003)
        else:
            rounded(g, k(v), ink(.156, v), (.004, .003, .005), "315a5a", 7, 4)
    tube(g, lambda t: k(.053 + .884 * t), line, .0012, INK, 5)
    rng = Random(712)
    for j in range(36):
        v = .052 + .0253 * j
        if .29 < v < .541:
            continue
        c = "925039" if j % 6 == 0 else INK
        pts = [ink(.24, v), ink(.79 + rng.random() * .106, v)]
        tube(g, k(v), pts, .0023 if j % 6 == 0 else .0016, c, 4)
        if j % 3 == 0:
            tube(g, k(v), [ink(.24, v + .009), ink(.51, v + .009)], .0014, "45736f", 4)
    for r, col in ((.063, "b77c47"), (.055, "548786"), (.038, "b77c47")):
        def band(t):
            return .55 + r * sin(t) / .21, .414 - r * cos(t) / .856
        pts = [ink(*band(TAU * j / 36)) for j in range(36)]
        tube(g, lambda v: k(band(v * TAU * 35 / 36)[1]), pts, .0027, col, 6, loop=True)
    moon(ink(.56, .414) + V((0, .007, 0)), k(.414), .028, gild(a))
    for t in (0, 1):
        bone = k(t)
        c = p(.5, t)
        tube(g, bone, [c - V((.137, 0, 0)), c + V((.137, 0, 0))], .011, gild(a), 9)
        tube(g, bone, [c - V((.108, 0, 0)), c + V((.108, 0, 0))], .022, "ddbc8b", 13)
        for sign in (-1, 1):
            tube(g, bone, [c + V((sign * .105, 0, 0)), c + V((sign * .119, 0, 0))],
                 .024, gild(a), 11)
            rounded("Glow", bone, c + V((sign * .134, 0, 0)), (.014, .014, .014), AQUA, 8, 5)
    tube(g, b, [(x, y, z - .060, .008), (x, y, z - .047, .015), (x, y, z + .061, .014),
                (x - .017, y, z + .142, .009), (x - .012, y + .008, z + .244, .009)], None, gild(a), 9, steps=3)
    jewel((x, y, z - .067), b, a, .61, center=AQUA)


def build(i, a):
    cowl(a)
    scroll(a)
