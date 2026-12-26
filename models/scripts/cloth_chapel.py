"""圣堂双席。灰数的刻度法衣与灯墟的铃兰罩裙采用不同的剪裁。"""
from math import cos, pi, sin

from cloth_pattern import (
    FABRIC, METAL, PEARL, Gown, bead, bell, collar, cover, front, inlay, inset, ruffle,
    seam, torso_path, trim, waist,
)
from decor import flower, petal
from geometry import TAU, V, grad, lathe, lerp, mix, patch, ring, rounded, shade, smooth, star, tube
from palette import LIT
from skeleton import torso_weight

IVORY = "fff8e9"
SHADOW = "a9a0ca"
NIGHT = "252545"
LAVENDER = "705e90"
JADE = "20b2ae"
VEIL = "fffaf3"
MIST = "a0c6cc"
DEW = "4db6a6"


def bishop(a):
    """金箔日轮、垂直的司铎领带、羽状副摆，白金外层包住紫色内袍。"""
    cover(0, a, IVORY, SHADOW)
    collar(a, NIGHT, 1.326)
    for side in (-1, 1):
        # 肩后覆至胸前的披带，两侧用细金线沿外切口回折。
        def band(u, v):
            angle = side * lerp(.17 + .20 * v, pi, u)
            x = lerp(.055, .180 + .026 * sin(2 * pi * u), v)
            y = lerp(.052, .136, v)
            z = 1.312 - (.157 - .113 * sin(pi * u) - .034 * u) * v
            z -= .023 * v * cos(4 * pi * u)
            return V((x * sin(angle), y * cos(angle) - .004, z))
        patch(FABRIC, "chest", 22, 10, band,
              lambda u, v: mix(NIGHT, "63528a", .21 + .19 * cos(u * 4 * pi)), reverse=side > 0)
        for v, tint in ((1., a.metal), (.913, LIT)):
            seam("chest", lambda u: band(u, v), tint, .0029 if v == 1 else .0016, 26)
        seam("chest", lambda v: band(0, v), a.metal, .0031, 12)
        for j in range(4):
            q = band(.054 + j * .048, .836)
            star(METAL, "chest", q + V((0, .003, .0)), .008, .012, a.metal,
                 thick=.003, bright=PEARL)
        torso_path([(side * x, z) for x, z in ((.014, .972), (.038, 1.029),
                   (.072, 1.090), (.076, 1.163), (.097, 1.201))], a.metal, .0037)

    inlay(lambda v: (-.019 - .027 * v, .019 + .027 * v, .985 + .291 * v),
          NIGHT, LAVENDER, .011, .002, 8, 4, a.metal)
    for j in range(3):
        z = 1.148 - j * .051
        inset(torso_weight(z), front(0, z, .014), a, .43, LIT)
    waist(a, NIGHT, 1.016, .923, shine=.014)
    for x, y, z, r in ((0., .118, 1.225, .036), (0., .097, .967, .032)):
        b = torso_weight(z)
        ring(METAL, b, (x, y + .005, z), r, r, .0031, a.metal, n=22, sides=5)
        rounded(FABRIC, b, (x, y - .009, z), (r * .99, .024, r * .99), NIGHT, 14, 8)
        for j in range(8):
            th = j * TAU / 8
            h = r * (.52 if j % 2 == 0 else .30)
            star(METAL, b, (x + r * sin(th), y, z + r * cos(th)), .006, h,
                 a.metal, twist=th, thick=.004, bright=PEARL)
        inset(b, (x, y + .012, z), a, r / .036, JADE)

    skirt = Gown(0, a, NIGHT, "50386b", .281, .355, .182, 15, .010, .0, .072, .015)
    skirt.lining()
    underskirt = skirt.layer("332858", "1d1c3e", lambda u, v: (TAU * u, .968 * v),
                             offset=.017, cols=76, closed=True)
    trim(underskirt, a.metal, .0033, (.965, 1.), count=76)
    for side in (-1, 1):
        def outer(u, v):
            th = side * lerp(.218 + .549 * smooth(v), pi, u)
            bottom = .867 + .107 * u + .078 * cos(6 * pi * u + .87)
            return th, v * bottom

        robe = skirt.layer(IVORY, SHADOW, outer, .034, 35, 14, reverse=side > 0)
        trim(robe, a.metal, .0043, (1.,), (0.,), 39)
        trim(robe, LAVENDER, .0017, (.967,), (.039,), 39, FABRIC)
        p, w = robe
        for u in (.189, .495, .839):
            seam(lambda t: w(u, t), lambda t: p(u, t), a.metal, .0018, 16)
            for t in (.710, .820, .915):
                q = p(u, t)
                star(METAL, w(u, t), q, .014, .028, a.metal, thick=.005)
        p0, b = skirt.chains(side, .0, 1.689, .049, .146, 9)
        inset(b, p0, a, .82, JADE)

    # 居中的法衣带与金嵌刻度。中袖投影内保持高对比，方便远景识别。
    def design(u, v):
        return (2 * u - 1) * (.287 - .08 * sin(v * pi) + .045 * v), v * (.950 - .163 * abs(u * 2 - 1))
    strip = skirt.layer(IVORY, SHADOW, design, .048, 16, 18)
    trim(strip, a.metal, .0044, (1,), (0, 1), 16)
    trim(strip, a.metal, .0019, (.950,), (.119, .881), 16)
    p, w = strip
    for side in (-1, 1):
        def axis(t):
            v = .110 + .738 * t
            u = .5 + .242 * side * sin(t * pi * 2) ** 2
            return u, v
        seam(lambda t: w(*axis(t)), lambda t: p(*axis(t)) + V((0, .003, 0)), a.metal, .0027, 27)
    for j in range(3):
        v = .113 + .365 * j
        inset(w(.5, v), p(.5, v) + V((0, .006, 0)), a, .73, JADE if j == 1 else NIGHT)
    for j in range(9):
        v = .213 + .058 * j
        span = .104 if j % 3 == 0 else .05
        seam(w(.5, v), lambda u: p(.5 + span * (2 * u - 1), v) + V((0, .004, 0)), NIGHT, .0016, 4)


def saint(a):
    cover(1, a, VEIL, "b4c5dc")
    collar(a, "e4f8ea", 1.308, "d0a970", .0017)
    # 绿松石过肩链与铃兰细叶。腕铐解除时仍有独立、完整的衣装。
    for s in (-1, 1):
        def panel(v):
            return (.024 + .047 * (1 - v), .068 + .077 * v, .941 + .317 * v)
        inlay(panel, "edfcfa", "a6cbd2", .007, .0015, 8, 4, a.metal, s)
        torso_path([(s * x, z) for x, z in ((.031, 1.275), (.074, 1.211), (.078, 1.168),
                   (.057, 1.121), (.0, 1.089))], "7a9ba4", .0022, .015)
        for j in range(5):
            z = 1.112 + j * .026
            x = (.042 + .034 * sin(.51 * j)) * s
            bead(torso_weight(z), front(x, z, .013), .0043, "fffadf")
        for j in range(3):
            z = 1.184 + j * .023
            p = front(s * (.031 + j * .019), z, .011)
            petal(METAL, "chest", p, .55 * s, .032, .007, a.metal, curl=.06)
        # 圆领两侧轻垂的花瓣。
        for j in range(3):
            p = front(s * (.010 + .026 * j), 1.269 - .005 * j, .019)
            petal(FABRIC, "chest", p, s * (2.85 - j * .32), .049, .017, VEIL,
                  curl=.473, base="99bcca")
    flower("chest", front(0, 1.234, .016), .035, angle=.08)
    inset("chest", front(0, 1.202, .012), a, .67, DEW)
    inset(torso_weight(1.089), front(0, 1.089, .015), a, .80, DEW)
    waist(a, "68b6b0", .995, .932, shine=.013)
    for s in (-1, 1):
        for j in range(3):
            x = .020 * j * s
            p = V((x, .093 - abs(x) * .21, .965 - .003 * j))
            petal(FABRIC, "pelvis", p, (1.13 + .46 * j) * s, .036, .009, VEIL, curl=.16, base="a7cabc")
    inset("pelvis", (0, .100, .965), a, 1.05, DEW)
    skirt = Gown(1, a, VEIL, "c4c4e3", .262, .171, .119, 18, .0095, -.013, .061, .008)
    skirt.lining()
    # 两片同色弧形薄纱，错开裙头和绣边。前面中留出连贯的纵向白褶。
    tulle = skirt.layer("f7faff", "abc8d1",
                        lambda u, v: (TAU * u, v * (.934 + .023 * cos(12 * pi * u))),
                        offset=.016, cols=108, rows=12, closed=True)
    trim(tulle, "c4a576", .0019, (.936, .993), count=108)
    ruffle(tulle, .054, 30, VEIL, "a3bcd8", count=150)
    for s in (-1, 1):
        def outer(u, v):
            th = lerp(.055 + .88 * smooth(v), pi, u)
            return s * th, (.572 + .259 * smooth(u) - .058 * sin(4 * pi * u)) * v
        layer = skirt.layer(VEIL, "bcd2dc", outer, .031, 40, 11, reverse=s > 0)
        trim(layer, a.metal, .0025, (1.,), (.0,), 40)
        trim(layer, "8bc7c1", .0029, (.961,), (.037,), 40, FABRIC)
        p, w = layer
        for j in range(6):
            u = .063 + j * .157
            x, y, z = p(u, .886)
            b = w(u, .886)
            star(METAL, b, (x, y, z), .010, .032, a.metal, thick=.004, bright=LIT)
        anchor, b = skirt.chains(s, .057, 1.472, .042, .138, 7)
        inset(b, anchor, a, .61, DEW)
    # 衬裙下端的祷灯弧纹，每个顶点依裙摆角度取骨权。
    p, w = tulle
    seam(lambda u: w(u, .83 + .04 * cos(u * TAU * 12)),
         lambda u: p(u, .83 + .04 * cos(u * TAU * 12)) * V((1.019, 1.019, 1.0)),
         "d9bc83", .0020, 144)
    for j in range(12):
        u = j / 12
        q = p(u, .881) * V((1.019, 1.019, 1.0))
        star(METAL, w(u, .881), q, .010, .017, DEW, thick=.005, bright=PEARL)

