"""余千询的龙角簪、盘扣、十叶折扇、权重轴与算力分配盘。"""
from math import cos, pi, sin

from court import jewel, torso
from decor import flower
from geometry import TAU, V, grad, lathe, lerp, mix, patch, ring, rounded, shade, star, tube, weights
from hair import lock
from palette import LIT
from regalia import drop, gild
from skeleton import arm, side, torso_weight

JADE = "6fd5b7"
PLUM = "672f77"
PINK = "f7a9cb"


def brocade(a, point, deployed):
    def center(u, v):
        width = (.215 + .24 * (1 - v))
        t = .94 * v - .059 * v**5 * abs(2 * u - 1)
        return (2 * u - 1) * width, t

    def pos(u, v):
        return point(*center(u, v), .021)

    def weight(u, v):
        return deployed(*center(u, v))
    patch("Fabric", weight, 14, 17, pos, lambda u, v: mix(
        "9960b9", a.dark, .32 + .31 * cos(u * TAU * 2)), reverse=True)
    for u in (0, .08, .92, 1):
        tube("Metal", lambda v: weight(u, v), [pos(u, j / 28) for j in range(29)],
             .0035 if u in (0, 1) else .0017, a.metal, 5)
    for v in (.96, 1):
        tube("Metal", lambda u: weight(u, v), [pos(j / 16, v) for j in range(17)], .003, a.metal, 5)
    # 云气回纹，以同一曲面坐标嵌入裙褶。
    for j in range(5):
        def curve(t):
            r = 1 - t * .93
            return .5 + .29 * r * cos(TAU * t * 1.5), .26 + .13 * j + .051 * r * sin(TAU * t * 1.5)
        pts = []
        for k in range(26):
            x, y, z = pos(*curve(k / 25))
            pts.append((x, y + .005, z))
        tube("Metal", lambda t: weight(*curve(t)), pts, .00185, a.metal, 5)
    for s in (-1, 1):
        for j in range(2):
            def belt(u, v):
                th = s * (.573 + .338 * j + .156 * (2 * u - 1) + .133 * sin(4 * v))
                t = v * (.79 - .1 * j) - .035 * sin(u * pi) * v**7
                return th, t

            def band(u, v):
                return point(*belt(u, v), .027 + .036 * v * v)

            def w(u, v):
                return deployed(*belt(u, v))
            patch("Fabric", w, 7, 14, band,
                  lambda u, v: mix("ea9ac6" if j == 0 else "bd8adc", a.dark, .46 * u + .15),
                  reverse=s > 0)
            tube("Metal", lambda v: w(.91, v), [band(.91, jj / 28) for jj in range(29)], .002, a.metal, 5)
            x, y, z = band(.5, .85)
            star("Metal", w(.5, .85), (x, y + .008, z), .014, .027, a.metal, thick=.004, bright=LIT)
            jewel((x, y + .013, z), w(.5, .85), a, .31, center=JADE)


def dragon(a):
    b = "head"
    for s in (-1, 1):
        # 盘发、龙首簪与分叉金角。
        rounded("Hair", b, (.167 * s, -.083, 1.553), (.075, .074, .078),
                lambda u, v: mix(a.shadow, a.hair, .47 + .29 * cos(7 * u * TAU + v * 6)), 14, 10)
        for j in range(3):
            ring("Hair", b, (.17 * s, -.08, 1.51 + .030 * j), .066, .072, .015,
                 mix(a.tip, a.hair, .33 * j), n=17, sides=6, tilt=pi / 2)
        lock(a, [(.165 * s, -.074, 1.590, .014, .009),
                 (.227 * s, -.071, 1.471, .037, .023), (.222 * s, -.132, 1.373, .028, .021),
                 (.267 * s, -.125, 1.243, .022, .014),
                 (.259 * s, -.088, 1.155, .009, .007), (.234 * s, -.087, 1.139, .0003, .0003)],
             (s * .78, .72, 0), s, base=a.hair, end=a.tip, high=.39)

        def tip(x, y, z, r):
            return x * s, y, z, r
        for pts in (
            [tip(.153, .104, 1.548, .011), tip(.180, .110, 1.591, .015),
             tip(.210, .104, 1.642, .012), tip(.193, .074, 1.712, .008), tip(.215, .040, 1.757, .0004)],
            [tip(.204, .091, 1.653, .009), tip(.246, .081, 1.682, .008),
             tip(.258, .062, 1.713, .0003)],
            [tip(.198, .071, 1.695, .008), tip(.165, .073, 1.721, .005), tip(.158, .068, 1.746, .0004)],
            [tip(.167, .107, 1.583, .009), tip(.221, .091, 1.603, .008),
             tip(.243, .098, 1.624, .0003)],
        ):
            tube("Metal", b, pts, None, gild(a), 8, steps=3)
        rounded("Metal", b, (.152 * s, .124, 1.558), (.039, .019, .023), a.metal, 10, 6, roll=.56 * s)
        rounded("Metal", b, (.120 * s, .139, 1.547), (.024, .012, .012), a.metal, 9, 6)
        star("Metal", b, (.150 * s, .143, 1.562), .009, .006, "5b272e", inner=.63, thick=.003)
        tube("Metal", b, [(.111 * s, .150, 1.545, .003), (.126 * s, .148, 1.533, .0023),
                          (.168 * s, .137, 1.534, .002), (.178 * s, .148, 1.519, .0003)],
             None, gild(a), 5, steps=3)
        flower(b, (.179 * s, .105, 1.613), .031, color="ffe0dd", leaf=False)
        flower(b, (.201 * s, .094, 1.579), .019, color="ffdced", angle=-.13)
        for j in range(5):
            rounded("Metal", b, (.196 * s, .107, 1.543 - j * .019), (.006, .006, .009), a.metal, 7, 5)
        ring("Metal", b, (.196 * s, .107, 1.439), .022, .022, .006, JADE, n=16, sides=6)
        for j in range(5):
            x = .196 * s + .004 * (j - 2)
            tube("Metal", b, [(x, .107, 1.420, .003), (x, .108, 1.393, .0038),
                              (x + .003 * (j - 2), .112, 1.313 - .001 * j, .002)], None, gild(a), 5)
        drop(a, b, (.139 * s, .130, 1.419), .78, center=PINK)


def embroidered(a):
    # 交领、斜襟与三组盘扣。
    def bodice(u, v):
        x = lerp(.079, -.103, v) + (u - .5) * .067
        z = 1.273 - .249 * v
        return torso(x, z, .010 + .004 * sin(pi * u))
    patch("Fabric", lambda u, v: torso_weight(1.273 - .249 * v), 6, 17, bodice,
          lambda u, v: mix(a.dark, "86578f", u * .84), reverse=True)
    for u in (0, .11, 1):
        tube("Metal", lambda t: torso_weight(1.273 - .249 * t), [bodice(u, j / 26) for j in range(27)],
             .0022, a.metal, 5)
    for j in range(3):
        z = 1.224 - .052 * j
        center = torso(.033 - .034 * j, z, .025)
        jewel(center, torso_weight(z), a, .413, center=PINK)
        for s in (-1, 1):
            ring("Metal", torso_weight(z), (center[0] + s * .017, center[1], z),
                 .011, .005, .0024, a.metal, n=12, sides=5)
    # 宽袖从前臂下缘垂落，以织带收束。
    for s in (-1, 1):
        _, joint, wrist, _, _ = arm(5, s)
        bone = "elbow" + side(s)

        def panel(u, v):
            p = joint.lerp(wrist, u)
            x = p.x + s * (.043 + .069 * sin(pi * v))
            y = p.y + .027 * u * v + .021 * cos(5 * pi * u) * v
            z = p.z + .004 - .225 * v - .095 * v * sin(pi * u)
            return x, y, z
        for layer in (0, 1):
            def layer_pt(u, v):
                x, y, z = panel(u, v)
                return x - .069 * s * (1 - v) * layer, y, z
            patch("Fabric", bone, 22, 8, layer_pt,
                  lambda u, v: mix(a.dark, a.cloth, .55 + .26 * sin(5 * pi * u)), reverse=s < 0)
        for u in (0, 1):
            path = [panel(u, j / 12) for j in range(13)]
            tube("Metal", bone, path, .0032, gild(a), 5)
        for v in (1, .933):
            tube("Metal", bone, [panel(j / 33, v) for j in range(34)], .0029, a.metal, 5)
        # 玉扣沿垂袖的锦边缀合，和织物跟随同一段前臂。
        for j in range(4):
            x, y, z = panel(.10 + j * .26, .91)
            star("Metal", bone, (x, y + .006, z), .010, .014, a.metal, thick=.003)
    lathe("Fabric", "pelvis", [(.906, .165, .111), (.924, .156, .109), (.953, .146, .104), (.987, .127, .092)],
          lambda t, v: mix("694a70", "d181a6", .72 * v), 30)
    for h, rx, ry in ((.909, .164, .111), (.982, .131, .094)):
        ring("Metal", "pelvis", (0, 0, h), rx, ry, .003, a.metal, n=30, sides=5, tilt=pi / 2)


def fan(a):
    grip = arm(5, 1)[-1]
    pivot = grip + V((.009, 0, .046))
    start = grip + V((-.011, 0, -.062))
    tube("Heirloom", "prop.L", [start, pivot], .012, gild(a), 9)

    def node(t, r, d=0):
        f = .285 + (t - 5) * pi * .06
        return pivot + V((sin(f) * r, d, cos(f) * r))
    for j in range(10):
        def paper(u, v):
            r = lerp(.099, .270, v)
            return node(j + u, r, .009 * (1 - abs(2 * u - 1)))

        def tone(u, v):
            c = grad([(0, "673263"), (.13, "a65484"), (.57, "f3bb81"), (.91, "ffdfae"), (1, "94433e")], v)
            return shade(c, .73 + .27 * u)

        def w(u, v):
            return weights("fan" + str(j), "fan" + str(j + 1), u)
        patch("Heirloom", w, 4, 8, paper, tone)
        for v in (.095, .90, .97):
            tube("Metal", lambda t: w(t, v), [paper(t / 4, v) for t in range(5)], .0024, a.metal, 5)
        if j % 2 == 0:
            center = paper(.52, .59)
            star("Metal", w(.52, .59), center + V((0, .004, 0)), .012, .012, "ffece8", points=5,
                 thick=.003, bright=LIT)
    for j in range(11):
        bone = "fan" + str(j)
        radius = .0053 if j in (0, 10) else .0034
        tube("Heirloom", bone, [node(j, .001), node(j, .276)], radius, gild(a), 6)
        if j in (0, 10):
            tube("Heirloom", bone, [node(j, .005, .003), node(j, .274, .003)], .002, "552343", 5)
    rounded("Metal", "prop.L", pivot, (.018, .013, .018), a.metal, n=10, m=6)
    jewel(pivot + V((0, .014, 0)), "prop.L", a, .47, center=JADE)
    drop(a, "prop.L", start, 1.38, center=JADE)


def distribution(a):
    k = "pelvis"
    x, y, z = -.102, .154, .898
    rounded("Heirloom", k, (x, y, z), (.082, .021, .082), a.dark, 24, 12)
    for r, w, col in ((.081, .0046, gild(a)), (.069, .0026, JADE), (.037, .003, gild(a))):
        ring("Metal", k, (x, y + .017, z), r, r, w, col, n=32, sides=6)
    for j in range(12):
        ang = j * TAU / 12
        vx, vz = sin(ang), cos(ang)
        y0 = y + .020
        tube("Metal", k, [(x + r * vx, y0, z + r * vz) for r in (.037, .064)],
             .0027, a.metal, 5)
        t = ang + pi / 12
        tube("Glow", k, [(x + r * sin(t), y0, z + r * cos(t)) for r in (.042, .051 + .012 * cos(4 * t))],
             .0035, PINK if j % 3 == 0 else JADE, 5)
    jewel((x, y + .026, z), k, a, .80, center=JADE)


def weights_scroll(a):
    g = "Heirloom"
    k = "prop.R"
    p = arm(5, -1)[-1]
    x, y, z = p
    # 持柄上方展开两根卷杆之间的权重表。
    for s in (0, 1):
        cx = x - .201 * s
        tube(g, k, [(cx, y, z - .056 + .091 * s), (cx, y, z + .268)], .012, "583153", 9)
        tube(g, k, [(cx, y, z + .058), (cx, y, z + .244)], .020, "ffe2b0", 12)
        for h in (.057, .244):
            tube(g, k, [(cx, y, z + h - .007), (cx, y, z + h + .007)], .023, gild(a), 11)
            rounded(g, k, (cx, y, z + h + (-.020 if h < .2 else .020)), (.012, .012, .016), JADE, 8, 5)

    def page(u, v):
        return x - .201 * u, y + .014 + .025 * sin(pi * u), z + .060 + .181 * v - .005 * sin(pi * u)
    patch(g, k, 18, 7, page, lambda u, v: mix("c07b56", "ffeabe", .87 - .30 * cos(TAU * u)), reverse=True)
    for v in (.05, .113, .89, .95):
        tube(g, k, [page(j / 18, v) for j in range(19)], .00185, "8d4d49", 5)
    for j in range(6):
        u = .17 + .127 * j
        c = V(page(u, .24)) + V((0, .002, 0))
        h = .028 + .066 * (.49 + .47 * sin(4 * j + .5))
        tube(g, k, [c, c + V((0, 0, h))], .0061, "753961" if j % 2 else "267369", 6)
        star(g, k, c + V((0, .003, h + .007)), .007, .008, a.dark, thick=.002)


def build(i, a):
    dragon(a)
    embroidered(a)
    fan(a)
    distribution(a)
    weights_scroll(a)
