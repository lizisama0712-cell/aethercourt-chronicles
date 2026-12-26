"""狂燧、极墨和智乐美。机车夹克、棱镜燕尾和学院短上衣。"""
from math import cos, pi, sin

from cloth_pattern import (
    FABRIC, METAL, PEARL, Gown, bead, bell, collar, cover, drape, front,
    inlay, inset, seam, torso_path, trim, waist,
)
from decor import box, link
from geometry import TAU, V, grad, lathe, lerp, mix, patch, ring, rounded, shade, smooth, star, tube
from skeleton import leg, side, torso_weight

PINK = "ff2c77"
STEEL = "b7b1d2"
BLACK = "161326"
PLUM = "553b61"
WHITE = "fff5e1"
GREEN = "1b655e"
INDIGO = "343575"
CELESTE = "86efff"


def biker(a):
    cover(2, a, "29213b", "0f1023")
    collar(a, BLACK, 1.315, PINK, .0035)
    # 交叠皮革翻领，非对称开合。亮面沿翻折方向变色。
    for s in (-1, 1):
        def lapel(u, v):
            outside = .145 - .106 * (1 - v) ** 2 - .029 * smooth((v - .87) / .13)
            inside = -.014 * s + .053 * v ** 1.5
            x = s * lerp(inside, outside, u)
            z = 1.045 + .226 * v + .035 * u * v * sin(v * TAU)
            return front(x, z, .011 + .012 * u * v + .004 * sin(v * pi))

        def tint(u, v):
            return grad([(0, "111120"), (.45, "342a42"), (.83, "645874"), (1, BLACK)],
                        .42 * v + .55 * u)
        w = lambda u, v: torso_weight(lapel(u, v)[2])
        patch(FABRIC, w, 9, 14, lapel, tint, reverse=s < 0)
        seam(lambda v: w(.965, v), lambda v: lapel(.965, v), STEEL, .0018, 18)
        seam(lambda v: w(.08, v), lambda v: lapel(.08, v), PINK, .0031, 18, "Glow")
        for j in range(3):
            p = lapel(.72, .672 + j * .110)
            bead(torso_weight(p.z), p, .0055, STEEL)
        # 肩前的小型均衡器。背部采用更大的断谱纹，便于动作远读。
        for j in range(5):
            z = 1.094 + .006 * j
            x = s * (.042 + .0095 * j)
            p = front(x, z, .024)
            height = .027 - .012 * cos(j * 2)
            tube("Glow", torso_weight(z), [p, p + V((0, .006, height))],
                 .0024, PINK if j < 3 else "ffa6bb", 5)
    torso_path([(-.032, .958), (-.022, 1.041), (.006, 1.092), (.033, 1.170), (.056, 1.25)],
               STEEL, .0037, .020)
    for j in range(9):
        x, z = -.030 + .006 * j, .972 + .018 * j
        tube(METAL, torso_weight(z), [front(x - .007, z, .021), front(x + .007, z, .021)],
             .0022, STEEL, 4)
    ring(METAL, "chest", front(.041, 1.214, .024), .011, .014, .0026, STEEL, 12, 4)
    inset("chest", front(.033, 1.179, .029), a, .54, PINK)
    # 戏服后背的一道折闪。
    bolt = [(.027, -.082, 1.242), (-.043, -.102, 1.160), (-.007, -.103, 1.165),
            (-.037, -.095, 1.078), (.055, -.102, 1.188), (.012, -.098, 1.181), (.027, -.082, 1.242)]
    tube("Glow", lambda t: torso_weight(bolt[round(6 * t)][2]), bolt, .0034, PINK, 5)
    for j in range(3):
        tube(FABRIC, "chest", [(-.094, -.074, 1.134 + .022 * j), (.080, -.086, 1.181 + .022 * j)],
             .003, STEEL, 4)

    # 连体裤的臀腰裁片只在上沿与夹克叠合，两条裤腿分别受大腿驱动。
    def pants(u, v):
        th = u * TAU
        z = .954 - v * (.126 + .021 * abs(cos(th)) ** 4)
        q = sin(v * pi * .86)
        return (.128 + .025 * q) * sin(th), -.004 + (.094 + .014 * q) * cos(th), z
    patch(FABRIC, "pelvis", 40, 9, pants,
          lambda u, v: mix("141128", "433454", .36 + .30 * cos(4 * TAU * u)), closed=True, reverse=True)
    # 不对称夹克下摆盖过裤腰，右髋单侧挂一个拉链袋。
    def flap(u, v):
        th = lerp(-.61 + .29 * v, 5.68 + .19 * v, u)
        rx = lerp(.128, .176, smooth(v * 1.25))
        ry = lerp(.096, .116, smooth(v * 1.25))
        z = .949 - v * (.145 + .041 * sin(th + .84) + .009 * sin(3. * th))
        return rx * sin(th), -.002 + ry * cos(th), z
    patch(FABRIC, "pelvis", 52, 8, flap,
          lambda u, v: mix("15142a", "564964", .27 + .21 * cos(u * 10.)), reverse=True)
    trim((flap, lambda u, v: "pelvis"), STEEL, .0026, (1,), (.0, 1.), 52)
    trim((flap, lambda u, v: "pelvis"), PINK, .0019, (.917,), count=52, material="Glow")
    box(FABRIC, "pelvis", (.096, .096, .853), (.093, .034, .085), BLACK, .011, rotation=.35)
    box(METAL, "pelvis", (.099, .114, .879), (.081, .008, .012), STEEL, .003, rotation=.35)
    star("Glow", "pelvis", (.110, .117, .847), .016, .021, PINK, thick=.004)
    waist(a, BLACK, .993, .933, STEEL, angle=-.021, shine=.015)
    for j in range(5):
        x = (j - 2) * .044
        y = .101 - .037 * (x / .091) ** 2
        if not j % 2:
            box(METAL, "pelvis", (x, y, .960 - .131 * x), (.015, .014, .057), STEEL, .003)
        else:
            seam("pelvis", lambda t: (x, y, .963 - .15 * x + t * .006), PINK, .006, 1, "Glow")
    box(METAL, "pelvis", (0, .111, .959), (.078, .021, .049), STEEL, .006)
    box(METAL, "pelvis", (0, .121, .959), (.066, .010, .037), BLACK, .005)
    star("Glow", "pelvis", (0, .129, .959), .019, .019, PINK, inner=.49, twist=.27)
    for s in (-1, 1):
        hip, knee, _, _ = leg(s)
        bone = "thigh" + side(s)
        for f, r in ((.132, .078), (.208, .076)):
            p = hip.lerp(knee, f)
            tube(FABRIC, bone, [p + V((0, 0, -.011)), p + V((0, 0, .011))], (r, r + .006),
                 BLACK, 20, axis=(1., 0., 0.), caps=False)
            ring(METAL, bone, p + V((0, 0, .006)), r, r + .006, .0024, PINK, 20, 4, tilt=pi / 2)
            box(METAL, bone, p + V((.02 * s, r + .005, 0)), (.023, .009, .023), STEEL, .004)
    # 斜挎短链沿髋线下垂。
    path = [(-.008 - .154 * t, .117 + .018 * sin(pi * t) - .074 * t ** 2,
             .928 - .088 * sin(t * pi) - .047 * t)
            for t in [j / 14 for j in range(15)]]
    tube(METAL, "pelvis", path, .0023, STEEL, 4)
    for j, p in enumerate(path[1:-1]):
        link(METAL, "pelvis", p, .005, .011, .0018, STEEL,
             tilt=1.52 - .96 * cos(pi * (j + 1) / 14), twist=.80 * (j % 2), segments=8)


def painter(a):
    cover(3, a, "292652", "131434")
    collar(a, "6353b6", high=1.321)
    # 胸前以四个光谱色阶组出硬折扇领。
    shades = ("69eff3", "85a9ff", "bb8bff", "ff91b9")
    for s in (-1, 1):
        inlay(lambda v: (.012 + .031 * v, .066 + .081 * v, .967 + .280 * v),
              INDIGO, "18173b", .010, .003, 10, 5, a.metal, s)
        for j, c in enumerate(shades):
            def shard(u, v):
                x = .019 + .028 * j + .022 * u
                z = 1.26 - v * (.149 - .021 * j) - .015 * abs(2 * u - 1) * (1 - v)
                return front(s * (x - v * .026), z, .021 + .005 * sin(u * pi))
            patch(FABRIC, "chest", 5, 8, shard,
                  lambda u, v: mix(c, "4a327e", .22 + .60 * u + .12 * v), reverse=s > 0)
            seam("chest", lambda v: shard(.0, v), a.metal, .0016, 10)
    for k in range(2):
        z = 1.240 - .056 * k
        inset("chest", front(0, z, .025), a, 1.03 - .22 * k, CELESTE)
    waist(a, "211845", 1.028, .913, shine=.017)
    for j in range(5):
        x = (j - 2) * .044
        y = .108 - .039 * (x / .09) ** 2
        inset("pelvis", (x, y, .956 + .017 * abs(j - 2)), a, 1.07 - .185 * abs(j - 2), shades[j % 4])

    skirt = Gown(3, a, "45397c", "20183d", .226, .622, .450, 15, .008, .029, .03)
    skirt.lining()
    short = skirt.layer(INDIGO, "1a1d4f", lambda u, v: (TAU * u, v * .945),
                        .022, 74, 12, closed=True, accent=.95)
    trim(short, "77ddeb", .0026, (.944, 1.), count=74)
    # 不同折角的镜翼合为燕尾，后片明显长于前片。
    for j in range(8):
        th = (j + .5) * TAU / 8

        def petal(u, v):
            start = th + .11 * v + (u - .50) * (.775 - .08 * v)
            factor = .72 + .19 * (1. - cos(th)) + (.224 if j in (3, 4) else 0.)
            return start, v * factor * (1 - .302 * abs(2 * u - 1))
        wing = skirt.layer("30245e", "35205f", petal, .043, 9, 14, accent=.73)
        p, w = wing
        trim(wing, a.metal, .0026, (1.,), (.0,), 12)
        trim(wing, shades[j % 4], .0021, (.951,), (.073,), 11, FABRIC)
        for fringe in (.61, .788):
            center = p(.5, fringe)
            star(METAL, w(.5, fringe), center, .011, .024,
                 shades[j % 4] if fringe > .7 else a.metal, thick=.007, bright="f7feff")
        seam(lambda v: w(.5, v), lambda v: p(.5, v), shades[j % 4], .0017, 14, FABRIC)


def monocle(a):
    b = "head"
    p = V((.040, .089, 1.454))
    ring(METAL, b, p, .032, .0285, .00225, a.metal, n=8, sides=6, roll=pi / 8)
    ring(METAL, b, p + V((0, .0006, 0)), .0285, .0253, .00091, "ffe0a1", n=8, sides=4, roll=pi / 8)
    tube(METAL, b, [(.011, .089, 1.461), (.005, .092, 1.466),
                    (-.001, .092, 1.467), (-.007, .087, 1.460)], .0017, a.metal, 5, 2)
    tube(METAL, b, [(.068, .089, 1.456), (.081, .087, 1.456), (.089, .046, 1.454),
                    (.097, .014, 1.449)], .0019, a.metal, 5, 2)
    star(METAL, b, (.071, .090, 1.451), .005, .008, a.metal, thick=.003, bright=WHITE)
    for j in range(3):
        x = .059 - j * .007
        tube(METAL, b, [(x, .092, 1.473), (x + .004, .092, 1.466)], .00084, "f0fff7", 4)

    def chain(t):
        return .081 - .011 * cos(t * pi), .089 - .053 * t, 1.447 - .088 * sin(t * pi) - .018 * t
    seam(b, chain, a.metal, .00092, 20)
    for j in range(6):
        bead(b, chain((j + .5) / 6), .0022, "a7e6b2" if j % 2 else a.metal)


def academy(a):
    cover(6, a, "24263b", "13142b")
    collar(a, WHITE)
    monocle(a)
    # 翻驳领从腰际切入白衬衣，肩章与格纹裙使用同一青绿。
    inlay(lambda v: (-.008 - .091 * v, .008 + .091 * v, .994 + .277 * v),
          WHITE, "c5c6d6", .007, .0019, 12, 8)
    for s in (-1, 1):
        def edge(v):
            x = .012 + .060 * v
            return x, x + .013 + .048 * v, .997 + .271 * v
        inlay(edge, "245952", "142940", .013, .002, 8, 4, a.metal, s)
        def lapel(u, v):
            return front(s * (.008 + .060 * u + .021 * v), 1.277 - .088 * v + .058 * v * u, .023)
        patch(FABRIC, "chest", 8, 7, lapel, lambda u, v: mix(WHITE, "b8c1d1", v * .38), reverse=s > 0)
        seam("chest", lambda u: lapel(u, 1), a.metal, .002, 10)
        for j in range(3):
            x = s * (.045 + .017 * j)
            z = 1.003 + .051 * j
            bead(torso_weight(z), front(x, z, .013), .006, a.metal)

    def tie(u, v):
        x = (2 * u - 1) * (.009 + .010 * v)
        return front(x, 1.245 - .173 * v + .020 * abs(2 * u - 1) * v ** 5, .020 + .003 * sin(u * pi))
    patch(FABRIC, lambda u, v: torso_weight(tie(u, v).z), 5, 14, tie,
          lambda u, v: mix("143039", GREEN, .43 + .51 * sin(pi * u)), reverse=True)
    for v in (.77, .85):
        seam("spine", lambda u: tie(u, v + .05 * u), a.metal, .0028, 8)
    inset("chest", front(0, 1.245, .025), a, .84, "57d5ac")
    waist(a, "513542", .985, .934, shine=.014)
    box(METAL, "pelvis", (0, .104, .963), (.069, .015, .042), a.metal, .005)
    box(METAL, "pelvis", (0, .111, .963), (.054, .010, .027), GREEN, .004)
    inset("pelvis", (0, .117, .963), a, .62)

    skirt = Gown(6, a, "1c1f34", "141427", .207, .592, .532, 20, .010, .0, .026, .022)
    skirt.lining()
    plaid = skirt.layer("344358", "121930", lambda u, v: (u * TAU, .955 * v),
                        .020, 100, 14, closed=True)
    trim(plaid, GREEN, .0067, (.790, .934), count=100, material=FABRIC)
    trim(plaid, WHITE, .00165, (.840, .897, .985), count=100, material=FABRIC)
    p, w = plaid
    for j in range(20):
        u = j / 20
        seam(lambda t: w(u, t), lambda v: p(u, v), GREEN if j % 2 else "888ca1",
             .00135, 14, FABRIC)
    # 双排扣短燕尾只覆髋部，内衬露出学院格纹。
    for s in (-1, 1):
        def panel(u, v):
            return s * lerp(.094 + .27 * v, pi, u), (.336 + .071 * cos(pi * u * 4)) * v
        layer = skirt.layer("23273c", "101831", panel, .035, 31, 8, reverse=s > 0)
        trim(layer, a.metal, .0022, (1,), (0.,), 34)
    q, b = skirt.chains(-1, .09, 1.31, .050, .196, 10)
    ring(METAL, b, q, .020, .020, .0031, a.metal, 16, 5)
    rounded(METAL, b, q, (.017, .008, .017), WHITE, 12, 5)
    star(METAL, b, q + V((0, .009, 0)), .008, .011, GREEN, thick=.003)

