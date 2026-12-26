"""圣光合唱团。服装、身形、面罩点阵和道具因职业而异。"""
from dataclasses import dataclass
from math import cos, pi, sin

from geometry import TAU, V, grad, group, lathe, mix, patch, ring, rounded, shade, smooth, star, tube, weights
from skeleton import arm, leg, side, torso_weight

METAL = "Metal"
BODY = "Fabric"
LIGHT = "Glow"
PROP = "Heirloom"
HEAD = "head"
BONE = "prop.L"
IVORY = "fff1d5"
GOLD = "eab861"
STEEL = "aec4d0"
BRASS = "bb723d"
INK = "17192d"
LEATHER = "563344"


@dataclass(frozen=True)
class Citizen:
    name: str
    coat: str
    dark: str
    trim: str
    mark: str
    hair: str
    light: str
    width: float
    hem: float


CITIZENS = [
    Citizen("沈女士", "973952", "43233f", "e7bf75", "ffe1ca", "48293a", "ffddc9", 1.01, .326),
    Citizen("贺师傅", "424f63", "232642", "e3a24e", "fa7f35", "563727", "ffd176", 1.20, 0),
    Citizen("梨梨", "79ccbf", "214f63", "ebbf76", "fff0d5", "a4503b", "84ffec", .94, .476),
    Citizen("青石", "a87340", "392f36", "edbf68", "365068", "754531", "ffdb77", 1.10, 0),
    Citizen("唐宜", "645c92", "2e2749", "eac994", "e5e2ef", "433856", "dec3ff", .96, .577),
    Citizen("简叔", "324661", "192638", "ebbc65", "75c6d3", "67627a", "a0e6ff", 1.21, 0),
    Citizen("许先生", "435864", "232c42", "b99565", "9eccc9", "373341", "b0dedf", 1.11, 0),
    Citizen("阿苇", "b75248", "412940", "efb468", "ffc083", "412438", "ffc5a3", .96, .534),
]


def gesture(i, clip, t, pose):
    """基于通用动作调整市民的待机和出示物品动作。"""
    wave = sin(TAU * t)
    pulse = sin(pi * t)**2
    bow = (1.5, 3.1, -1.2, 2.4, 4., -.4, 4.6, .3)[i]
    tilt = (-3.7, 1., 4.1, -2.8, 2.4, -.8, -3.3, 3.1)[i]
    head, roll, look = pose["head"]
    pose["head"] = (head + bow, roll + tilt * (1 - .33 * wave), look + 3.1 * wave)
    upper, out, turn = pose["arm.L"]
    if clip in ("walk", "run"):
        out -= 15
    if clip in ("idle", "speak"):
        upper += (3., 6., 4., 5., 7., 2., 1.2, 4.5)[i] * pulse
        out += 3 * wave
    if clip == "skill":
        upper += (3., 12., 10., 3., -6., 1., 18., 5.)[i] * pulse
        if i == 6:
            out *= .61
            bend, roll, turn_elbow = pose["elbow.L"]
            pose["elbow.L"] = (bend + 7 * pulse, roll, turn_elbow)
    pose["arm.L"] = (upper, out, turn)
    p, q, r = pose[BONE]
    if i in (2, 3):
        q *= .34
        r *= .28
    pose[BONE] = (p - .14 * upper, q, r)


def led(i, a):
    """每个发光像素具有四个顶点。根据表情形态缩进面罩内部。"""
    pixels = group("Face")
    eyes = {
        "": ("010", "111", "111", "111", "010"),
        "smile": ("00000", "01110", "11011", "10001", "00000"),
        "angry": ("11000", "01100", "00111", "00110", "00110"),
        "sad": ("00001", "00110", "01100", "01100", "01100"),
        "surprise": ("01110", "11011", "11011", "11011", "01110"),
        "blink": ("00000", "00000", "11111", "00000", "00000"),
    }
    eyes[""] = (
        ("111", "011", "011", "011", "010"),
        ("00000", "11110", "00110", "00110", "00000"),
        ("01110", "11111", "11111", "01110", "00000"),
        ("0110", "1111", "1111", "1111", "0110"),
        ("11111", "00110", "00110", "00110", "00110"),
        ("00000", "11110", "01110", "00100", "00000"),
        ("00001", "01111", "00110", "00110", "00000"),
        ("01110", "11111", "11011", "11111", "01110"),
    )[i]
    eyes["mouth"] = eyes[""]
    mouths = {
        "": ("0000000", "0111110", "0000000"),
        "smile": ("1000001", "0100010", "0011100"),
        "angry": ("0011100", "0110110", "1000001"),
        "sad": ("0011100", "0100010", "0000000"),
        "surprise": ("0011100", "0010100", "0011100"),
        "mouth": ("0111110", "0100010", "0111110"),
    }
    if i in (0, 2, 4, 7):
        mouths[""] = ("0000000", "0100010", "0011100")
    elif i == 6:
        mouths[""] = ("0000000", "0011100", "0000000")
    mouths["blink"] = mouths[""]

    def dot(px, pz, on, scale):
        row = []
        for dx, dz in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
            def position(key):
                lit = key in on
                half = scale * (.446 if lit else .04)
                x = px + dx * half
                z = pz + dz * half
                return (x, mask_depth(x, z) + (.005 if lit else -.014), z)
            row.append(pixels.vertex(position, a.light, HEAD))
        pixels.polygon(row)

    def screen(patterns, x, z, sign, step, width):
        cells = {}
        for state, rows in patterns.items():
            for k, row in enumerate(rows):
                for j, ch in enumerate(row):
                    if ch != "1":
                        continue
                    col = j + (width - len(row)) // 2
                    cells.setdefault((col, k), []).append(state)
        for (col, k), active in cells.items():
            dot(x + sign * step * (col - (width - 1) * .5), z - step * k, active, step)
    for s in (-1, 1):
        screen(eyes, .062 * s, 1.527, -s, .0126, 5)
    screen(mouths, 0, 1.447, 1, .010, 7)


def mask_depth(x, z):
    return .177 - 1.94 * x * x - 1.47 * (z - 1.488)**2


def mask(i, a):
    # 头盔的内衬与后壳。
    lathe(BODY, HEAD, [
        (1.311, .038, .060, -.006), (1.333, .093, .094, -.002),
        (1.388, .138, .130, -.003), (1.472, .156, .153, -.003),
        (1.560, .163, .153, -.015), (1.625, .143, .133, -.016),
        (1.655, .093, .092, -.010), (1.677, .006, .006, -.010),
    ], lambda q, t: mix(shade(a.hair, .57), a.hair, .66 + .17 * cos(8 * q) + .23 * t), n=20)

    def glass(u, v):
        dz = (v - .5) * .219
        x = (u * 2 - 1) * (.144 - .045 * abs(2 * v - 1)**2.8)
        z = 1.486 + dz + .019 * (abs(2 * u - 1)**3) * (1 - 2 * v)
        return x, mask_depth(x, z), z

    def tint(u, v):
        return grad([(0, "13203b"), (.26, "0c192c"), (.6, "102238"), (.93, "324962"), (1, "8094a0")], v)
    patch(BODY, HEAD, 14, 10, glass, tint)
    for v in (0, 1):
        tube(METAL, HEAD, [glass(j / 16, v) for j in range(17)], .006, a.trim, 5)
    for s in (-1, 1):
        u = 0 if s < 0 else 1
        tube(METAL, HEAD, [glass(u, j / 16) for j in range(17)], .006, a.trim, 5)
        rounded(BODY, HEAD, (s * .142, .080, 1.47), (.030, .056, .084), a.dark, 9, 6)
        # 面具的瞳孔饰灯与耳侧卡扣。
        for j in range(3):
            x = s * (.099 + .008 * j)
            z = 1.438 + .008 * j
            y = mask_depth(x, z)
            tube(LIGHT, HEAD, [(x - .003 * s, y + .004, z + .004), (x + .003 * s, y + .004, z - .003)],
                 .0019, a.light, 4)
        tube(METAL, HEAD, [(s * .145, .054, 1.498), (s * .177, .054, 1.498)], .040, a.trim, 10)
        tube(BODY, HEAD, [(s * .177, .054, 1.498), (s * .181, .054, 1.498)], .031, a.dark, 10)
        tube(LIGHT, HEAD, [(s * .180, .054, 1.498), (s * .183, .054, 1.498)], .013, a.light, 8)
        tube(BODY, HEAD, [(s * .160, .054, 1.497), (s * .168, -.035, 1.500),
                          (s * .138, -.111, 1.488)], (.017, .013), a.trim, 6)
    led(i, a)


def boots(i, a, s):
    hip, knee, ankle, toe = leg(s)
    up, low, foot = [name + side(s) for name in ("thigh", "shin", "foot")]
    trouser = a.dark if i != 3 else "34435a"
    size = 1 if a.hem else 1.19
    # 靴子与长裤随着膝盖和踝关节弯曲。
    data = [
        (*hip, .075 * size), (*hip.lerp(knee, .35), .073 * size), (*hip.lerp(knee, .82), .061 * size),
        (*knee, .055 * size), (*knee.lerp(ankle, .24), .052 * size), (*knee.lerp(ankle, .78), .031 * size),
        (*ankle, .028 * size),
    ]
    tube(BODY, lambda t: weights(up, low, smooth((t - .35) / .32)), data, None,
         lambda t, v: shade(trouser, .86 + .14 * cos(v)), 10)
    high = (.280, .361, .256, .320, .352, .262, .234, .293)[i]
    x = ankle.x
    c = LEATHER if i in (0, 1, 3) else "212437"
    wide = .064 * size
    lathe(BODY, low, [(.094, .038, .040, -.010, x), (.144, .046, .048, -.007, x),
                      (.16, .049 * size, .052 * size, -.007, x),
                      (high - .031, wide, wide, .006, x), (high, wide + .004, wide + .005, .006, x)],
          lambda th, t: mix(c, a.coat, .12 + .08 * sin(4 * th)), n=12)
    lathe(METAL, low, [(high - .016, wide + .006, wide + .007, .006, x),
                       (high - .005, wide + .007, wide + .008, .006, x)], a.trim, n=12)
    star(METAL, low, (x, .012 + wide, high - .014), .013, .021, a.trim, thick=.003)
    # 鞋底在绑定姿态下与 Y=0 接触。
    lathe(BODY, foot, [
        (.000, .058 * size, .108, .044, x), (.029, .059 * size, .111, .044, x),
        (.039, .057 * size, .109, .044, x), (.071, .055 * size, .107, .043, x),
        (.091, .052 * size, .080, .020, x), (.108, .049 * size, .057, .002, x),
        (.141, .050 * size, .055, -.007, x),
    ], lambda q, t: INK if t < .24 else mix(c, a.coat, .12 + .21 * t), n=14)
    lathe(METAL, foot, [(.035, .060 * size, .111, .044, x), (.042, .060 * size, .111, .044, x)],
          a.trim, n=14)
    lathe(BODY, low, [(.135, .053 * size, .055 * size, -.007, x), (.167, .054 * size, .056 * size, -.007, x)],
          shade(c, .74), n=14)


def sleeves(i, a, s):
    k = side(s)
    upper, lower, hand = ["arm" + k, "elbow" + k, "hand" + k]
    start, joint, wrist, palm, grip = arm(0, s)
    w = a.width
    cuff = (wrist - joint).normalized()
    sleeve = IVORY if i == 2 else a.coat

    def sleeve_tone(t, v):
        return mix(sleeve, a.dark, .13 + .11 * cos(v))

    points = [(*start.lerp(joint, -.092), .045 * w), (*start, .061 * w),
              (*start.lerp(joint, .18), .071 * w), (*start.lerp(joint, .51), .056 * w),
              (*start.lerp(joint, .92), .050 * w), (*joint, .049 * w),
              (*joint.lerp(wrist, .18), .047 * w), (*joint.lerp(wrist, .75), .037 * w),
              (*wrist, .035 * w)]
    tube(BODY, lambda t: weights(upper, lower, smooth((t - .505) / .206)), points, None, sleeve_tone, 11)
    if i in (0, 2):
        puff = a.mark if i == 0 else IVORY
        tube(BODY, upper, [(*start.lerp(joint, t), r * w) for t, r in
                           ((-.16, .026), (.003, .080), (.20, .092), (.38, .089), (.467, .065))],
             None, lambda t, q: mix(puff, a.coat, .08 + .12 * (1 + cos(8 * q))), 14)
    if i in (1, 3, 5):
        for t in (.278, .368):
            tube(METAL, upper, [start.lerp(joint, t), start.lerp(joint, t + .043)],
                 (.071 if t < .31 else .068) * w, a.mark, 14, caps=False)
    tube(BODY, lower, [wrist - cuff * .077, wrist], .046 * w, a.dark, 11, caps=False)
    for d in (.006, .062):
        p = wrist - cuff * d
        tube(METAL, lower, [p, p + cuff * .006], .048 * w, a.trim, 11, caps=False)
    glove = a.mark if i in (0, 2, 4, 7) else "40313b"
    if s > 0:
        p = grip
        rounded(BODY, hand, p + V((-.018, -.019, -.009)), (.031, .042, .044), glove, 8, 6)
        for j in range(4):
            z = .015 - j * .016
            tube(BODY, hand, [p + V((x, y, z)) for x, y in
                              ((-.030, -.010), (-.023, .018), (.004, .026), (.024, .014), (.020, .003))],
                 .0093, glove, 6)
        tube(BODY, hand, [p + V((dx, dy, dz)) for dx, dy, dz in
                          ((-.026, -.036, -.013), (.017, -.021, .011), (.017, .007, .015))], .012, glove, 6)
    else:
        p = palm
        tube(BODY, hand, [(*wrist, .026), (*p, .034), (*(p + V((0, .008, -.025))), .028)], None, glove, 9)
        for j in range(4):
            d = V(((j - 1.5) * .015, .011, -.017))
            length = .060 - .005 * abs(j - 1)
            tube(BODY, hand, [(*(p + d), .010), (*(p + d + V((.006, 0, -length * .78))), .008),
                              (*(p + d + V((.009, -.006, -length))), .004)], None, glove, 5)
        tube(BODY, hand, [p + V((.009, .013, .011)), p + V((.043, .006, -.024))], .012, glove, 6)


def coat(i, a):
    w = a.width

    def material(th, t):
        return mix(a.coat, a.dark, .21 + .10 * cos(th * 8) + .09 * sin(t * 7))
    rings = [
        (.781, .157, .123), (.841, .168, .123), (.954, .128, .089),
        (1.022, .127, .092), (1.111, .158, .109), (1.170, .172, .111),
        (1.222, .170, .096), (1.245, .155, .085), (1.285, .061, .061),
    ]
    if not a.hem:
        rings = [(z, max(rx, .143) if z < 1.05 else rx, max(ry, .105) if z < 1.05 else ry)
                 for z, rx, ry in rings]
    else:
        rings[:2] = [(.785, .132, .100), (.859, .134, .099)]
    lathe(BODY, lambda q, t: torso_weight(rings[round(t * (len(rings) - 1))][0]),
          [(z, x * w, y * w) for z, x, y in rings], material, 18)
    lathe(BODY, "neck", [(1.245, .062, .06), (1.32, .068, .063), (1.36, .060, .060)], a.dark, n=13)
    for z in (1.270, 1.300):
        ring(METAL, "neck", (0, 0, z), .067, .069, .004, a.trim, n=16, sides=4, tilt=pi / 2)
    if a.hem:
        radius = (.318, 0, .314, 0, .277, 0, 0, .265)[i]

        def circle(u, v, extra=0):
            t = u * TAU
            r = .130 + (.025 + radius - .130) * v**.85 + .010 * cos(t * 14) * v + extra
            return r * sin(t), r * .810 * cos(t), .914 + v * (a.hem - .914) + .009 * v * v * cos(7 * t)

        def k(u, v):
            return weights("pelvis", "flap" + side(sin(TAU * u)),
                           smooth((v - .08) / .60) * (.53 + .39 * cos(TAU * u)))
        patch(BODY, k, 42, 8, circle, lambda u, v: mix(a.coat, a.dark, .27 + .16 * cos(TAU * 14 * u) + .20 * v),
              reverse=True, closed=True)
        for h in (.935, 1.):
            tube(METAL, lambda u: k(u, h), [circle(j / 56, h, .003) for j in range(56)],
                 .004, a.trim, 4, loop=True)
        if i == 2:
            def layer(u, v):
                return circle(.112 * (u * 2 - 1), v * .91, .016)
            patch(BODY, lambda u, v: k(.112 * (u * 2 - 1), v * .91), 12, 8, layer,
                  lambda u, v: mix(IVORY, a.coat, .095 + .110 * cos(u * 7 * pi)), reverse=True)
            for edge in (0, 1):
                tube(METAL, lambda t: k(.112 * (edge * 2 - 1), t * .91),
                     [layer(edge, j / 10) for j in range(11)], .004, a.trim, 5)
    belt = .156 * w if a.hem else .16 * w
    y0 = .121 if a.hem else .118 * w
    lathe(BODY, "pelvis", [(.899, belt + .011, y0), (.954, belt, y0 - .002)], a.dark, 18)
    ring(METAL, "pelvis", (0, y0 + .005, .929), .035, .027, .006, a.trim, n=8, sides=5)
    star(METAL, "pelvis", (0, y0 + .010, .929), .014, .020, a.mark, thick=.006)
    for s in (-1, 1):
        sleeves(i, a, s)
        boots(i, a, s)


def build(i, a):
    from choir_roles import ROLES
    coat(i, a)
    mask(i, a)
    ROLES[i](a)
