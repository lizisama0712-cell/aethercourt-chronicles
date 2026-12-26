"""狂燧的侧马尾、铆钉衣、手持扩音器与霓虹电缆。"""
from math import cos, pi, sin

from court import torso
from decor import box, link
from geometry import TAU, V, lathe, lerp, mix, patch, ring, rounded, smooth, star, tube
from hair import lock
from regalia import gild
from skeleton import arm, leg, side, torso_weight

STEEL = "bdc8e4"
PINK = "ff2377"
ROSE = "ff79ac"
BLACK = "201729"
BROWN = "663244"


def fringe(a):
    # 高马尾从左颞后束起，额前向右扫，发际线有少量反向碎发。
    for j in range(4):
        v = j / 3
        lock(a, [
            (.009 - .047 * v, .036, 1.696, .005, .004),
            (.034 - .042 * v, .097, 1.681 - .013 * v, .034, .017),
            (.057 - .030 * v, .143, 1.634 - .015 * v, .033, .016),
            (.052 - .045 * v, .164, 1.570 - .011 * v, .024, .011),
            (.038 - .041 * v, .174, 1.516 + .022 * v, .011, .006),
            (.010 - .020 * v, .166, 1.481 + .043 * v, .00045, .0004),
        ], high=.49, end=mix(a.hair, a.shadow, .13), width=1.0 - .13 * j, line=j in (0, 3))
    lock(a, [
        (.022, .023, 1.695, .008, .005), (.084, .060, 1.662, .052, .026),
        (.122, .113, 1.593, .049, .021), (.154, .110, 1.529, .033, .018),
        (.185, .066, 1.473, .017, .009), (.210, .008, 1.477, .0004, .0003),
    ], (.42, 1, 0), high=.43, end="ffbc7c")
    lock(a, [
        (.065, .077, 1.665, .005, .004), (.099, .132, 1.605, .023, .012),
        (.127, .119, 1.542, .033, .014), (.137, .115, 1.448, .020, .010),
        (.166, .089, 1.393, .0004, .0004),
    ], high=.48, end="ffa283")
    for j in range(3):
        v = j / 2
        lock(a, [
            (.030 - .044 * v, .086 - .041 * v, 1.656 + .032 * v, .004, .003),
            (-.033, .137 - .052 * v, 1.625 + .045 * v, .037, .017),
            (-.096, .109 - .033 * v, 1.580 + .043 * v, .037, .015),
            (-.159, .041 - .031 * v, 1.566 + .032 * v, .021, .014),
            (-.174, -.041, 1.584 + .032 * v, .001, .001),
        ], (-.43, 1, .45), high=.45, end="e8a274")
    lock(a, [
        (-.109, .061, 1.641, .003, .004), (-.157, .074, 1.561, .016, .009),
        (-.137, .105, 1.477, .011, .008), (-.118, .126, 1.434, .006, .004),
        (-.118, .118, 1.398, .0004, .0003),
    ], high=.39, end="ffab75")
    lock(a, [
        (.014, .072, 1.678, .005, .003), (.050, .064, 1.721, .009, .006),
        (.088, .032, 1.716, .005, .003), (.109, .003, 1.694, .0003, .0003),
    ], high=.42, end="ffd392", line=False, sides=8)


def pony(a):
    for j in range(9):
        angle = TAU * j / 9
        phase = sin(angle)
        height = .070 * cos(angle) + .023 * sin(3 * angle)

        def P(x, y, z, w, h):
            return -x, y, z, w, h
        end = .822 + .182 * (.5 + .5 * cos(angle)) + .029 * phase
        ctrl = [
            P(.136, -.092, 1.605, .022, .015),
            P(.202, -.117 + .035 * phase, 1.672 + height * .46, .043, .030),
            P(.268 + .022 * phase, -.135 + .068 * phase, 1.607 + height, .041, .026),
            P(.302 + .043 * cos(angle), -.141 + .085 * phase, 1.468 + height, .040, .026),
            P(.288 + .054 * cos(angle), -.158 + .089 * phase, 1.358 + height, .047, .028),
            P(.356 + .046 * cos(angle), -.187 + .094 * phase, 1.191 + height, .048, .028),
            P(.354 + .077 * cos(angle), -.210 + .105 * phase, lerp(1.14, end, .35), .038, .022),
            P(.305 + .075 * cos(angle), -.186 + .103 * phase, end + .045, .022, .012),
            P(.323 + .092 * cos(angle), -.145 + .119 * phase, end, .0004, .0003),
        ]
        if j in (2, 6):
            ctrl = ctrl[:5] + [
                P(.369 + .04 * phase, -.124, 1.244, .019, .010),
                P(.393 + .03 * phase, -.072, 1.300, .0004, .0002)]
        lock(a, ctrl, (-.72 * cos(angle), phase, .13), -1, high=.37,
             base=mix(a.hair, "ffa26b", .13 * j), end=mix(a.tip, "ef267c", j * .061),
             line=j % 2 == 0, sides=9)
    for j in (-1, 1):
        lock(a, [(-.196, -.072, 1.649, .006, .005), (-.261, -.049, 1.699, .012, .007),
                 (-.335, -.04 + j * .06, 1.648, .012, .007), (-.375, -.060, 1.517, .007, .005),
                 (-.358, -.064, 1.445, .0004, .0002)], (-.35, 1, .4), -1, high=.5, sides=7, line=False)
    rounded("Metal", "head", (-.164, -.096, 1.613), (.044, .078, .072), BLACK, 13, 8)
    tube("Metal", "head", [(-.137, .079, 1.677), (-.211, .082, 1.565)], .0091, BLACK, 9)
    tube("Glow", "head", [(-.137, .088, 1.679), (-.211, .089, 1.565)], .0041, PINK, 7)
    star("Glow", "head", (-.156, .091, 1.659), .028, .039, ROSE, thick=.005)
    for j in range(3):
        tube("Metal", "head", [(-.157, .085, 1.481 - .027 * j, .010),
                               (-.208, .091, 1.494 - .031 * j, .0003)], None, gild(a), 7)
    for j in range(2):
        ring("Glow", "head", (-.175, .106, 1.385 + .017 * j), .024 - .006 * j, .050 - .011 * j,
             .0028, PINK, n=26, sides=6, roll=-.21)


def leather(a):
    # 机车夹克翻领、交叉束带、落针和铆钉。
    for s in (-1, 1):
        def lapel(u, v):
            x = lerp(.146, .022, v) * s
            x += s * (.068 * sin(pi * v) - .025) * (u - .5)
            z = lerp(1.262, 1.043, v) + .024 * (1 - u)
            return torso(x, z, .015 + .012 * sin(pi * u))
        patch("Fabric", lambda u, v: torso_weight(lerp(1.262, 1.043, v)), 7, 14,
              lapel, lambda u, v: mix("302b43", "141321", u * .8), reverse=s > 0)
        for u in (0, 1):
            tube("Metal", lambda v: torso_weight(lerp(1.262, 1.043, v)),
                 [lapel(u, j / 16) for j in range(17)], .0026, STEEL, 5)
        for v in (.11, .43):
            p = lapel(.65, v)
            rounded("Metal", torso_weight(p[2]), p, (.008, .006, .008), STEEL, 7, 5, flat=True)
        arm_bone = "arm" + side(s)
        shoulder, elbow, wrist, _, _ = arm(2, s)
        for phase in (.188, .245, .633, .892):
            p = shoulder.lerp(elbow, phase)
            d = (elbow - shoulder).normalized()
            r = .057 if phase < .3 else .047
            tube("Metal", arm_bone, [p - d * .005, p + d * .005], r,
                 STEEL if phase == .188 else PINK, 14)
        # 大腿皮环与短裤。
        hip, knee, ankle, toe = leg(s)
        thigh = "thigh" + side(s)
        tube("Fabric", thigh, [(*hip, .081), (*hip.lerp(knee, .20), .087),
                               (*hip.lerp(knee, .34), .079), (*hip.lerp(knee, .42), .084)],
             None, lambda t, w: mix("32273c", BLACK, .48 + .37 * sin(w)), sides=19)
        for ratio, rr, ww, c in ((.383, .083, .011, BLACK), (.420, .086, .0045, PINK),
                                 (.620, .068, .013, BLACK), (.681, .065, .003, STEEL)):
            p = hip.lerp(knee, ratio)
            tube("Metal", thigh, [p + V((0, 0, ww)), p - V((0, 0, ww))], rr, c, sides=20)
        box("Metal", thigh, (.102 * s, .080, .610), (.035, .009, .024), STEEL, .003)
        box("Metal", thigh, (.102 * s, .086, .610), (.022, .005, .014), BLACK, .002)
        for j in range(3):
            z = .371 - .052 * j
            box("Fabric", "shin" + side(s), (.096 * s, .068, z), (.079, .012, .021), BLACK, .004)
            box("Metal", "shin" + side(s), (.131 * s, .074, z), (.020, .012, .020),
                STEEL if j != 1 else PINK, .002)
    lathe("Fabric", "pelvis", [(.800, .161, .109), (.846, .176, .125), (.912, .161, .112), (.946, .142, .106)],
          lambda th, t: mix(BLACK, "494052", .28 + .20 * cos(th * 5)), n=30)
    lathe("Fabric", "pelvis", [(.863, .180, .129), (.877, .177, .128), (.925, .165, .116),
                               (.954, .150, .109)], "2a1d31", n=24)
    for j in range(8):
        ang = lerp(-1.47, 1.46, j / 7)
        rounded("Metal", "pelvis", (.174 * sin(ang), .132 * cos(ang), .895), (.007, .006, .007), STEEL, 6, 4)
    box("Metal", "pelvis", (-.051, .131, .898), (.086, .020, .065), STEEL, .006)
    box("Metal", "pelvis", (-.051, .142, .898), (.064, .011, .045), BLACK, .004)
    star("Glow", "pelvis", (-.051, .151, .898), .016, .024, PINK, thick=.004)
    chain = []
    for j in range(23):
        t = j / 22
        x = lerp(-.158, .047, t)
        y = .063 + .089 * sin(t * pi * .73)
        z = .886 - .092 * sin(pi * t)
        chain.append((x, y, z))
        link("Metal", "pelvis", (x, y, z), .007, .0105, .0022, STEEL, twist=.83 * (j % 2),
             tilt=pi * .5 + .85 * cos(t * pi), segments=10)
    tube("Metal", "pelvis", chain, .00175, "89899f", 5)
    # 侧腰非对称流苏，亮边与电缆呼应。
    for j in range(2):
        def tail(u, v):
            x = (.145 + .100 * v + .032 * sin(4 * v + j) * smooth(v * 4)) + .038 * (2 * u - 1)
            y = .034 * j - .076 * v + .029 * sin(5 * v + j)
            z = .929 - (.374 - .064 * j) * v - .048 * (1 - u) * v**4
            return x, y, z
        patch("Fabric", "flap.L", 5, 13, tail,
              lambda u, v: mix(a.dark, PINK, (.14 + .11 * j) * v), reverse=True)
        tube("Glow", "flap.L", [tail(.75, jj / 16) for jj in range(17)], .0029, PINK, 5)
    for j in range(6):
        z = 1.067 + .025 * j
        tube("Metal", torso_weight(z), [torso(-.008, z, .009), torso(.008, z, .009)],
             .0018, STEEL, 5)
    # 铆钉项圈。
    box("Metal", "chest", (0, .050, 1.297), (.026, .010, .019), STEEL, .002)
    box("Metal", "chest", (0, .057, 1.297), (.017, .005, .010), BLACK, .001)
    # 背后压印一枚断开的声波环与异步波形，采用原创几何标记。
    from court import BODY
    from geometry import interpolate

    def back(x, z):
        rx, ry, cy = interpolate(BODY, z)
        return x, cy - ry * max(.0, 1 - (x / rx)**2)**.5 - .009, z

    def body_rib(points, r, col):
        tube("Glow", lambda v: torso_weight(points[round(v * (len(points) - 1))][2]), points, r, col, 5)
    for s in (-1, 1):
        path = [back(.082 * cos(.14 + j * .103), 1.146 + s * .081 * sin(.14 + j * .103)) for j in range(29)]
        body_rib(path, .0035, STEEL)
    body_rib([back(x, 1.146 + z) for x, z in [
        (-.101, 0), (-.063, 0), (-.045, .024), (-.022, -.031), (.005, .051),
        (.017, -.046), (.031, .023), (.046, -.014), (.063, 0), (.101, 0)
    ]], .0041, PINK)


def microphone(a):
    grip = arm(2, 1)[-1]
    bone = "prop.L"
    g = "Heirloom"

    def p(h):
        return grip + V((.208 * h, .0, h))
    tube(g, bone, [(*p(h), r) for h, r in ((-.096, .012), (-.073, .018), (.082, .016),
                                           (.111, .028), (.126, .030))], None,
         lambda t, a0: mix("231a2a", "655577", .38 + .27 * cos(a0)), 14)
    for h, r in ((-.076, .018), (-.065, .018), (.048, .019), (.063, .020), (.106, .029)):
        tube("Glow", bone, [p(h - .003), p(h + .003)], r, PINK, 14)
    head = p(.162)
    rounded(g, bone, head, (.047, .047, .060), lambda u, v: mix("120e22", "544461", .43 + .31 * sin(u * TAU)),
            20, 12, roll=.21)
    for j in range(7):
        h = (j - 3) * .013
        rr = .0475 * (1 - (h / .060)**2)**.5
        ring(g, bone, head + V((.208 * h, 0, h)), rr, rr, .00165, STEEL, n=21, sides=4, tilt=pi / 2)
    for j in range(8):
        angle = TAU * j / 8
        points = []
        for k in range(11):
            h = (k - 5) * .0105
            r = .048 * (1 - (h / .060)**2)**.5
            points.append(head + V((.208 * h + r * sin(angle), r * cos(angle), h)))
        tube(g, bone, points, .00175, "8e86a9", 4)
    tube("Glow", bone, [p(.159), p(.165)], .0505, PINK, 18)
    # 双芯带电软线，悬垂段有独立骨骼。
    wire = [
        (*p(-.096), .008), (.332, .271, .783, .009), (.496, .175, .681, .011),
        (.523, .057, .530, .010), (.397, .075, .416, .010), (.311, .196, .489, .009),
        (.372, .334, .602, .010), (.506, .356, .536, .009), (.490, .375, .328, .008),
        (.376, .310, .249, .008), (.295, .330, .265, .006),
    ]
    tube(g, "wire", wire, None, BLACK, 8, steps=5)
    for s in (-1, 1):
        tube("Glow", "wire", [(x + .003 * s, y + .006, z + .003 * s, r * .42)
                              for x, y, z, r in wire], None, PINK if s == 1 else "ff8ab2", 6, steps=5)
    tube("Glow", "wire", [(x, y - .0073, z, r * .35) for x, y, z, r in wire],
         None, PINK, 5, steps=5)
    tube(g, "wire", [(.311, .329, .263, .012), (.286, .330, .267, .012),
                     (.273, .330, .269, .004), (.248, .330, .272, .003)], None, gild(a), 8)
    star("Glow", "wire", (.246, .331, .276), .018, .029, "ffe891", thick=.003)


def build(i, a):
    pony(a)
    leather(a)
    microphone(a)
