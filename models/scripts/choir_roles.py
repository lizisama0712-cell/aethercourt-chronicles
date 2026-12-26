"""圣光合唱团的职业服饰、头饰与道具。"""
from math import cos, pi, sin

from choir import BODY, BONE, GOLD, HEAD, IVORY, LEATHER, LIGHT, METAL, PROP, STEEL
from decor import box, petal
from geometry import TAU, V, lathe, mix, patch, ring, rounded, star, tube
from skeleton import arm, side, torso_weight
from station import mourner, student


def badge(a, p, r=.022, b="chest"):
    ring(METAL, b, p, r, r, .0035, a.trim, n=8, sides=5)
    star(LIGHT, b, V(p) + V((0, .005, 0)), r * .55, r * .83, a.light, thick=.005)


def gem(p, color, radius=.022, b=HEAD):
    x, y, z = p
    r = radius
    lathe(METAL, b, [(z - r, .001, .001, y, x), (z, r, r, y, x),
                     (z + .55 * r, .81 * r, .81 * r, y, x), (z + r, .001, .001, y, x)],
          lambda q, t: mix(color, IVORY, .28 * t + .12 * sin(q)), n=7, flat=True)


def handbag(a):
    # 沈女士的酒红丝绒宽檐帽、双色羽饰和珍珠披肩。
    lathe(BODY, HEAD, [
        (1.590, .186, .182, -.01), (1.609, .215, .203, -.01),
        (1.645, .203, .193, -.01), (1.698, .177, .163, -.010),
        (1.723, .132, .133, -.021), (1.738, .008, .008, -.023)
    ], lambda q, t: mix(a.coat, a.dark, .18 + .40 * t + .1 * sin(7 * q)), n=22)

    def brim(u, v):
        th = u * TAU
        r = .171 + .131 * v
        return r * sin(th), r * .91 * cos(th), 1.617 + .035 * v * sin(th + .4) + .012 * v * cos(3 * th)
    patch(BODY, HEAD, 36, 3, brim, lambda u, v: mix(a.dark, a.coat, .46 * v), closed=True)
    tube(METAL, HEAD, [brim(j / 36, 1) for j in range(36)], .005, GOLD, 5, loop=True)
    ring(METAL, HEAD, (0, -.008, 1.656), .205, .194, .013, a.mark, n=24, sides=5, tilt=pi / 2)
    for s in (-1, 1):
        for j in range(3):
            rounded(BODY, HEAD, (s * (.126 + .007 * j), -.100, 1.464 - .053 * j),
                    (.075, .083, .066), mix(a.hair, a.coat, .09 * j), 9, 6, roll=s * .44)
        gem((s * .163, .076, 1.376), IVORY, .020)
        tube(METAL, HEAD, [(.155 * s, .071, 1.441), (.163 * s, .076, 1.377)], .003, a.trim, 5)
        # 毛领、金扣与垂链。
        tube(BODY, "chest", [(s * x, y, z, r) for x, y, z, r in (
            (.18, -.038, 1.232, .052), (.146, .047, 1.239, .052),
            (.093, .087, 1.225, .042), (.0, .11, 1.184, .028)
        )], None, lambda t, v: mix(a.mark, IVORY, .44 + .29 * cos(v * 5)), 9)
        path = []
        for j in range(8):
            t = j / 7
            p = (s * .134 * t, .129 - .055 * t * t, 1.081 + .118 * t * t)
            rounded(METAL, "chest", p, (.009, .009, .009), IVORY, 6, 4)
            path.append(p)
        tube(METAL, "chest", path, .0028, a.trim, 4)
    for j in range(5):
        petal(METAL, HEAD, (-.160, .133, 1.634), -.44 - j * .208, .153 - .012 * j, .016,
              a.mark if j % 2 == 0 else a.coat, detail=4)
    gem((-.167, .139, 1.636), "b54373", .031)
    badge(a, (0, .140, 1.164), .027)
    x, y, z = arm(0, 1)[-1]
    ring(PROP, BONE, (x, y, z - .062), .082, .067, .010, GOLD, n=18, sides=6)
    box(PROP, BONE, (x, y, z - .175), (.240, .092, .162), a.dark, .014)
    box(PROP, BONE, (x, y + .04, z - .145), (.224, .032, .089), a.coat, .010)
    box(PROP, BONE, (x - .013, y + .061, z - .151), (.139, .010, .074), a.trim, .004)
    badge(a, (x - .047, y + .072, z - .152), .023, BONE)
    for t in (-.013, .0, .013):
        tube(METAL, BONE, [(x - .011, y + .069, z - .149 + t),
             (x + .042, y + .069, z - .149 + t)], .002, LEATHER, 5)
    for s in (-1, 1):
        tube(METAL, BONE, [(x + s * .104, y + .052, z - .115),
             (x + s * .104, y + .052, z - .244)], .004, GOLD, 5)


def wrench(a):
    # 反光肩带、带状护膝和有纵向加强筋的工地安全帽。
    yellow = "f69836"
    lathe(BODY, HEAD, [
        (1.565, .189, .188), (1.589, .194, .197), (1.613, .192, .192),
        (1.670, .167, .166), (1.713, .119, .118), (1.744, .054, .053),
        (1.747, .002, .002)
    ], lambda q, t: mix(yellow, "ffd66a", t * .61 + .13 * cos(6 * q)), n=20)
    lathe(BODY, HEAD, [(1.57, .197, .218, .025), (1.589, .199, .219, .024)], yellow, n=20)
    ring(METAL, HEAD, (0, .024, 1.574), .198, .217, .005, "ffcd69", n=20, sides=5, tilt=pi / 2)
    for s in (-1, 1):
        path = []
        for j in range(16):
            th = (j / 15 - .5) * pi
            path.append((s * .074, .170 * sin(th), 1.592 + .144 * cos(th)))
        tube(BODY, HEAD, path, .013, "ffc34b", 6)
        # 胸前反光带、肩带和扣具。
        pts = [(s * x, y, z) for x, y, z in ((.11, .09, .943), (.122, .118, 1.102),
                                             (.136, .096, 1.229), (.135, 0, 1.272),
                                             (.120, -.112, 1.215), (.102, -.122, .949))]
        tube(BODY, "chest", pts, (.025, .009), a.mark, 8, axis=(1, 0, 0))
        tube(METAL, "chest", [(x, y + .011 * (1 if y > 0 else -1), z) for x, y, z in pts], .006, IVORY, 5)
        box(BODY, "chest", (s * .124, .120, 1.124), (.058, .025, .041), a.dark, .006)
        box(METAL, "chest", (s * .124, .136, 1.124), (.041, .009, .016), STEEL, .003)
        tube(BODY, "shin" + side(s), [(s * .09, .023, .418), (s * .09, .026, .453)], .070, "ee8538", 10)
    rounded(BODY, HEAD, (0, .172, 1.641), (.039, .019, .039), a.dark, 12, 6)
    badge(a, (0, .19, 1.641), .029, HEAD)
    box(BODY, "chest", (0, .127, 1.073), (.176, .026, .106), "2a3852", .009)
    box(METAL, "chest", (0, .142, 1.093), (.141, .009, .013), a.mark, .003)
    # 开口扳手的两片钳口与后端六角环。
    p = arm(0, 1)[-1]

    def rod(x, z, y=0):
        return p + V((x + .090 * z, y, z))
    tube(PROP, BONE, [(*rod(0, h), r) for h, r in
                      ((-.142, .021), (-.112, .015), (.106, .015), (.184, .024))],
         None, STEEL, 9)
    tube(PROP, BONE, [rod(0, -.081), rod(0, .062)], .018, LEATHER, 9)
    ring(PROP, BONE, rod(0, -.162), .044, .043, .013, STEEL, n=6, sides=6)
    for s in (-1, 1):
        path = [
            (*rod(0, .160), .027), (*rod(.047 * s, .181), .027),
            (*rod(.060 * s, .211), .022), (*rod(.056 * s, .269), .009),
        ]
        tube(PROP, BONE, path, None, lambda t, u: mix("748698", "d0e3de", .54 + .43 * sin(u)), 8)
    star(METAL, BONE, rod(0, .157, .025), .014, .019, a.mark, thick=.004)


def vial(a):
    # 梨梨将卷发盘成两团，青绿围裙用白色十字背带收束。
    lathe(BODY, HEAD, [(1.562, .177, .167, -.01), (1.604, .187, .182, -.017),
                       (1.653, .162, .159, -.011), (1.699, .098, .095, -.013), (1.714, .001, .001)],
          lambda q, t: mix(a.hair, "dc8953", .45 + .24 * cos(11 * q) + .17 * t), n=25)
    for s in (-1, 1):
        p = V((.172 * s, -.062, 1.641))
        rounded(BODY, HEAD, p, (.091, .091, .090),
                lambda u, v: mix(a.hair, "e58e62", .39 + .24 * cos(7 * u * TAU) + .14 * v), 13, 8)
        ring(METAL, HEAD, p, .090, .078, .012, a.coat, n=14, sides=5, tilt=.47, roll=s * .36)
        tube(BODY, HEAD, [(s * .086, .140, 1.615, .026), (s * .134, .127, 1.576, .033),
                          (s * .161, .091, 1.523, .026), (s * .156, .115, 1.491, .003)], None, a.hair, 7)
        for k in range(5):
            petal(BODY, HEAD, (s * .163, .104, 1.603), k * TAU / 5, .044, .014, IVORY, detail=3)
        gem((s * .163, .112, 1.603), a.coat, .014)
        for j in range(3):
            gem((s * .158, .084, 1.424 - .023 * j), mix(a.coat, IVORY, .33 * j), .012)
        path = [(s * x, y, z) for x, y, z in ((.071, .107, 1.19), (.097, .070, 1.243),
                                              (.100, .0, 1.276), (.083, -.093, 1.233),
                                              (.014, -.116, 1.122), (-.076, -.111, .952))]
        tube(BODY, "chest", path, (.020, .011), IVORY, 6, axis=(1, 0, 0))
        gem((.074 * s, .121, 1.189), GOLD, .013, "chest")

    def bib(u, v):
        return .192 * (u - .50), .115 - .020 * abs(2 * u - 1)**2 + .010 * sin(v * pi), .956 + .244 * v
    patch(BODY, lambda u, v: torso_weight(bib(u, v)[2]), 6, 8, bib, IVORY)
    badge(a, (0, .129, 1.096), .034)
    # 宝石切面玻璃瓶通过明暗分带表现，不用带深度排序的透明表面。
    x, y, z = arm(0, 1)[-1]
    profile = [(-.187, .005), (-.184, .064), (-.161, .077), (-.095, .083),
               (-.063, .067), (-.036, .027), (-.018, .018), (.064, .018), (.068, .030), (.086, .030), (.089, .008)]

    def glass(th, t):
        c = mix("1485a9", "94fae9", .45 + .52 * cos(3 * th + .8))
        return mix(c, "f4f4d6", .10 + .50 * (t > .45) + .24 * max(0., sin(6 * th)))
    lathe(PROP, BONE, [(z + h, r, r, y, x) for h, r in profile], glass, n=12, flat=True)
    for h, r in ((.076, .032), (-.049, .044), (-.164, .077)):
        ring(PROP, BONE, (x, y, z + h), r, r, .005, a.trim, n=12, sides=5, tilt=pi / 2)
    gem((x, y, z + .111), "58dfc7", .031, BONE)
    for j, (dx, dz) in enumerate(((-.039, -.11), (.026, -.138), (.009, -.083))):
        star(LIGHT, BONE, (x + dx, y + .079, z + dz), .011, .017, IVORY, thick=.003)


def lantern(a):
    # 皮革飞行帽、黄铜护目镜、灯芯工具与方形格栅灯。
    lathe(BODY, HEAD, [(1.553, .183, .165, -.023), (1.594, .190, .181, -.024),
                       (1.665, .165, .161, -.023), (1.702, .101, .113, -.028), (1.714, .004, .004)],
          lambda q, t: mix(LEATHER, a.coat, .31 + .14 * cos(5 * q)), n=18)
    ring(BODY, HEAD, (0, -.022, 1.615), .184, .182, .020, a.dark, n=20, sides=7, tilt=pi / 2)
    for s in (-1, 1):
        x = .079 * s
        p = (x, .156, 1.628)
        rounded(BODY, HEAD, p, (.061, .031, .058), "1f3f53", 12, 7)
        ring(METAL, HEAD, (x, .171, 1.628), .058, .056, .011, GOLD, n=16, sides=6)
        tube(LIGHT, HEAD, [(x - .036, .185, 1.621), (x - .007, .187, 1.662)], .005, "95d0d8", 5)
        rounded(BODY, HEAD, (s * .148, -.026, 1.421), (.035, .064, .075), LEATHER, 8, 6)
        gem((s * .166, .041, 1.405), GOLD, .017)
    tube(METAL, HEAD, [(-.019, .170, 1.627), (.019, .170, 1.627)], .009, GOLD, 6)
    # 交叉斜挎背带。
    for sign in (-1, 1):
        path = [(sign * x, y, z) for x, y, z in ((.154, .069, 1.229), (.079, .118, 1.14),
                                                 (0, .125, 1.05), (-.121, .084, .924))]
        tube(BODY, "chest", path, (.024, .008), LEATHER, 7, axis=(.7, -.12, -sign * .7))
        rear = [(sign * x, y, z) for x, y, z in ((.154, .067, 1.229), (.145, .003, 1.265),
                                                 (.103, -.099, 1.214), (.02, -.127, 1.110), (-.102, -.101, .915))]
        tube(BODY, "chest", rear, (.022, .010), LEATHER, 7, axis=(.7, -.12, -sign * .7))
    ring(METAL, "chest", (0, -.137, 1.082), .034, .029, .005, GOLD, n=10, sides=5)
    badge(a, (0, .140, 1.062), .033)
    for j in range(3):
        box(BODY, "pelvis", ((j - 1) * .107, .124, .884), (.094, .051, .101), LEATHER, .011)
        gem(((j - 1) * .107, .155, .899), a.trim, .011, "pelvis")
    x, y, z = arm(0, 1)[-1]
    ring(PROP, BONE, (x, y, z - .054), .061, .063, .009, GOLD, n=16, sides=6)
    for j in range(4):
        t = .25 * pi + j * .5 * pi
        p = V((x + .106 * sin(t), y + .106 * cos(t), z - .158))
        tube(PROP, BONE, [p, p - V((0, 0, .170))], .009, a.trim, 6)
    for h in (-.327, -.154):
        box(PROP, BONE, (x, y, z + h), (.186, .176, .025), LEATHER, .005)
        box(PROP, BONE, (x, y, z + h + .007), (.193, .183, .010), a.trim, .003)
    lathe(PROP, BONE, [(z - .15, .132, .132, y, x), (z - .099, .042, .042, y, x),
                       (z - .094, .010, .010, y, x)], a.trim, n=4, distort=lambda p, q, t: (
        x + (p[0] - x) * .707 + (p[1] - y) * .707,
        y + (p[1] - y) * .707 - (p[0] - x) * .707, p[2]), flat=True)
    lathe(LIGHT, BONE, [(z + h, r, r, y, x) for h, r in
                        ((-.309, .003), (-.286, .054), (-.249, .066), (-.198, .047), (-.164, .006))],
          lambda q, t: mix("ffad3d", "fff3a8", .83 * sin(pi * t)), n=12)
    for s in (-1, 1):
        tube(METAL, BONE, [(x - .075 * s, y + .076, z - .159),
             (x + .075 * s, y + .076, z - .320)], .004, a.trim, 4)


def dictionary(a):
    # 译校生的方帽、流苏、双层翻领、前襟与两册字典。
    lathe(BODY, HEAD, [(1.561, .177, .161, -.006), (1.670, .176, .163, -.016),
                       (1.682, .005, .005)], a.dark, n=18)
    box(BODY, HEAD, (0, -.019, 1.693), (.371, .352, .041), a.dark, .009, rotation=pi / 4)
    box(METAL, HEAD, (0, -.019, 1.703), (.374, .355, .008), a.trim, .001, rotation=pi / 4)
    gem((0, -.019, 1.725), a.trim, .019)
    path = [(0, -.019, 1.729), (-.106, .001, 1.727), (-.241, .016, 1.717), (-.242, .021, 1.563)]
    tube(METAL, HEAD, path, .004, a.trim, 5)
    tube(METAL, HEAD, [(-.242, .021, 1.566, .007), (-.242, .021, 1.541, .015),
                       (-.233, .031, 1.462, .023)], None, a.trim, 9)
    for s in (-1, 1):
        rounded(BODY, HEAD, (s * .123, -.078, 1.416), (.064, .084, .131), a.hair, 12, 8)
        ring(METAL, HEAD, (s * .152, .073, 1.397), .013, .024, .005, a.trim, n=9, sides=5)

        def points(u, v):
            return s * (.057 + .068 * u) * (1 - v), .088 + .032 * v - .015 * u * \
                (1 - v) + .020 * sin(pi * v), 1.272 - .027 * u - .204 * v
        patch(BODY, "chest", 3, 4, points, a.mark, reverse=s > 0)
        tube(METAL, "chest", [points(1, j / 8) for j in range(9)], .003, a.trim, 5)
    tube(BODY, "chest", [(0, .099, 1.244, .017), (0, .122, 1.203, .015),
                         (0, .136, 1.103, .026), (0, .130, 1.084, .001)], None, "763950", 6)
    badge(a, (0, .126, 1.229), .017)
    for j in range(3):
        gem((0, .104 - .004 * j, 1.050 - .035 * j), a.trim, .009, "spine")
    p = arm(0, 1)[-1]
    x, y, z = p
    tube(PROP, BONE, [(x, y, z - .069), (x, y, z + .073)], .016, LEATHER, 8)
    box(PROP, BONE, (x + .012, y - .024, z + .031), (.221, .128, .017), LEATHER, .005)
    box(PROP, BONE, (x + .012, y - .024, z + .038), (.225, .133, .007), a.trim, .003)
    for k in (0, 1):
        cy = y + .008 - .054 * k
        cx = x + .028 * k
        cz = z + .158 + .008 * k
        color = ("395473", "803746")[k]
        box(PROP, BONE, (cx, cy, cz), (.172, .046, .225), IVORY, .005)
        for s in (-1, 1):
            box(PROP, BONE, (cx, cy + .025 * s, cz), (.184, .009, .240), color, .004)
        box(PROP, BONE, (cx - .086, cy, cz), (.019, .056, .239), color, .006)
    for h in (.074, .241):
        tube(METAL, BONE, [(x - .063, y + .039, z + h), (x + .069, y + .039, z + h)], .0025, GOLD, 4)
    # 封面题签以几何笔画排成“文 A”。
    for row in (
        ((1, 3), (7, 3)), ((4, 1), (4, 2)), ((2, 4), (4, 7), (7, 9)), ((6, 4), (4, 7), (1, 9)),
        ((9, 9), (12, 1), (15, 9)), ((10, 6), (14, 6)),
    ):
        tube(METAL, BONE, [(x - .067 + px * .008, y + .039, z + .206 - pz * .009)
             for px, pz in row], .003, GOLD, 5)


def mooring(a):
    # 简叔的船长帽、肩章、条纹针织衫与成束的缆绳。
    lathe(BODY, HEAD, [(1.564, .179, .173, -.004), (1.604, .194, .183, -.004),
                       (1.681, .223, .211, -.007), (1.701, .207, .191, -.010),
                       (1.715, .115, .112, -.014), (1.717, .001, .001)],
          lambda q, t: mix("b4c1cc", IVORY, .65 + .25 * cos(8 * q)) if t > .27 else a.dark, n=21)

    def visor(u, v):
        q = (2 * u - 1) * 1.42
        return sin(q) * (.177 + .027 * v), cos(q) * (.176 + .092 * v), 1.595 - .022 * v
    patch(BODY, HEAD, 22, 3, visor, a.dark)
    tube(METAL, HEAD, [visor(j / 24, 1) for j in range(25)], .005, GOLD, 5)
    ring(METAL, HEAD, (0, .0, 1.612), .201, .190, .006, a.trim, n=23, sides=5, tilt=pi / 2)
    ring(METAL, HEAD, (0, .208, 1.671), .011, .012, .004, a.trim, n=9, sides=5)
    tube(METAL, HEAD, [(0, .208, 1.661), (0, .208, 1.616)], .004, a.trim, 5)
    tube(METAL, HEAD, [(-.029, .208, 1.645), (.029, .208, 1.645)], .004, a.trim, 5)
    tube(METAL, HEAD, [(-.030, .208, 1.634), (-.025, .208, 1.620), (0, .208, 1.615),
                       (.025, .208, 1.620), (.030, .208, 1.634)], .004, a.trim, 5)
    for s in (-1, 1):
        tube(BODY, HEAD, [(.152 * s, -.052, 1.561, .046), (.147 * s, -.072, 1.435, .047),
                          (.140 * s, -.089, 1.386, .001)], None, a.hair, 9)
        box(BODY, "chest", (s * .165, 0, 1.264), (.116, .105, .035), a.dark, .012)
        for j in range(3):
            box(METAL, "chest", (s * (.132 + j * .026), .001, 1.282), (.011, .104, .009), a.trim, .002)

    def sweater(u, v):
        return (2 * u - 1) * .091, .131 - .014 * (2 * u - 1)**2 + .006 * sin(4 * v), .969 + .268 * v
    patch(BODY, lambda u, v: torso_weight(.969 + .268 * v), 7, 20, sweater,
          lambda u, v: IVORY if round(v * 20) % 4 in (0, 1) else "24577a")
    for s in (-1, 1):
        tube(BODY, "chest", [(s * .115, .025, 1.251, .043), (s * .084, .114, 1.244, .034),
                             (.0, .147, 1.169, .023)], None, a.mark, 7)
        tube(BODY, "chest", [(.0, .147, 1.170, .022), (s * .052, .149, 1.054, .007)], None, a.mark, 6)
    badge(a, (0, .163, 1.172), .020)
    x, y, z = arm(0, 1)[-1]
    for j in range(4):
        x0 = x + .011 * j
        y0 = y - .018 * j
        rad = .119 - .004 * j
        ring(PROP, BONE, (x0, y0, z - .153), rad, .151, .013,
             lambda u, v: mix("99613a", "e0ae6e", .51 + .28 * cos(22 * u * TAU + 3 * v)),
             n=32, sides=6, roll=.061 * j)
    tube(PROP, BONE, [(x + .060, y - .022, z - .237), (x + .156, y - .014, z - .305),
                      (x + .131, y + .006, z - .391), (x + .102, y + .036, z - .435)], .014, "d4a262", 7, steps=3)
    ring(METAL, BONE, (x + .065, y - .013, z - .020), .034, .039, .010,
         a.dark, n=12, sides=5, roll=.28, tilt=1.12)


ROLES = (handbag, wrench, vial, lantern, dictionary, mooring, mourner, student)
