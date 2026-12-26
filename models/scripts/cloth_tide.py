"""蔚湛思。解构式围裙、波纹立领、绸结、双骨鲸尾和靠盆安放的饭勺。"""
from math import cos, pi, sin

from cloth_pattern import (
    DOVE, FABRIC, METAL, PEARL, Gown, bead, collar, cover, drape, front,
    inlay, inset, ruffle, seam, trim, waist,
)
from geometry import TAU, V, grad, lerp, mix, patch, rounded, shade, smooth, star, tube, weights
from skeleton import arm, torso_weight

BLUE = "2455aa"
DEEP = "112857"
SEA = "47cfef"
ICE = "c4f6ff"
SILK = "fdfaff"
LACE = "a2c2ec"


def whale(a):
    # 腰背小结下方是整条尾柄。近段逐渐脱离骨盆，转折远段交给尾鳍骨。
    profile = [
        (.000, -.118, .936, .053, .035), (.000, -.154, .893, .087, .054),
        (.010, -.216, .793, .092, .062), (.015, -.267, .689, .089, .059),
        (-.015, -.313, .603, .080, .054), (-.080, -.341, .516, .071, .052),
        (-.151, -.369, .427, .067, .048), (-.233, -.388, .363, .060, .042),
        (-.295, -.417, .321, .048, .029), (-.323, -.440, .302, .019, .014),
    ]

    def scale(t):
        if t < .32:
            return weights("pelvis", "whale", smooth(t * 4.0))
        return weights("whale", "fin", smooth((t - .455) / .27))

    def skin(t, th):
        # 腹侧白斑沿尾线收束，背部由深海过渡到钴蓝。
        blue = grad([(0., DEEP), (.32, "143d85"), (.83, "2974c8"), (1., "2164ba")], t)
        bright = mix(mix(ICE, SILK, .65 + .25 * cos(7 * th)), blue, smooth((t - .65) / .31))
        turn = cos(th) + .23 * sin(9 * t) + .13 * cos(4 * th) + .85 * smooth((t - .69) / .27)
        return grad([(-1., bright), (-.49, ICE), (-.41, SEA), (-.31, blue),
                     (.5, blue), (1., mix(blue, "4976ba", .25))], turn)

    tube(FABRIC, scale, profile, None, skin, 24, 3, axis=(1., 0., 0.))
    # 截面前缘厚、末梢薄，两侧稍有俯仰差。前后共用曲线避免扁平圆片感。
    for s in (-1, 1):
        def point(u, v, face):
            x = -.319 + s * (.227 * u + .033 * sin(pi * u) * (v - .34))
            y = -.424 - .047 * u - .035 * v + .029 * sin(pi * u * 1.13)
            high = .353 + .106 * u + .035 * sin(pi * u * .94)
            low = .237 + .211 * u - .087 * sin(pi * u)
            z = lerp(low, high, v) - s * .029 * u + .012 * sin(u * 2 * pi)
            y += face * (1 - u ** 3) * (.001 + .035 * sin(v * pi) ** .78)
            return V((x, y, z))

        def color(u, v):
            edge = smooth((u - .34) * 1.48) + .18 * v
            c = grad([(0., DEEP), (.32, BLUE), (.73, "279bd9"), (1., SEA)], edge)
            gleam = .13 * sin(4 * pi * v + u * 3.) + .16 * sin(pi * v)
            return mix(c, ICE, gleam)

        for f in (-1, 1):
            patch(FABRIC, "fin", 20, 8, lambda u, v: point(u, v, f), color, reverse=s * f < 0)
        for v, r, c in ((0, .0032, SEA), (1., .002, ICE)):
            seam("fin", lambda t: point(t, v, 0), c, r, 20, FABRIC)
        for f in (-1, 1):
            for j in range(2):
                def stroke(t):
                    u = .072 + (.74 + .12 * j) * t
                    v = .15 + .102 * j + .38 * t
                    return point(u, v, f) + V((0, .0018 * f, 0))
                seam("fin", stroke, ICE if j else SEA, .0018 - .0005 * j, 16, FABRIC)
            for j in range(4):
                p = point(.34 + .107 * j, .70 + .11 * sin(4 * j), f)
                q = .0045 - .00056 * j
                star(METAL, "fin", p + V((0, .002 * f, 0)), q, q * 1.8, ICE, thick=.003)
    # 细金束环与主轴方向一致。
    lo = V(profile[6][:3])
    direction = (V(profile[7][:3]) - V(profile[5][:3])).normalized()
    for d in (.011, -.004):
        tube(METAL, scale(6 / 9), [lo + direction * (d - .002), lo + direction * (d + .003)],
             (.0685, .0495), a.metal, 20, axis=(1., 0., 0.), caps=False)


def bow(a):
    for s in (-1, 1):
        # 结环边缘翻起，内里蓝白双色；两条长带自然分叉，留出尾柄的运动空间。
        for f in (-1, 1):
            def loop(u, v):
                x = s * (.015 + .150 * u + .014 * sin(pi * v) * u)
                z = .945 + .035 * u + (.016 + .049 * u) * (v * 2 - 1)
                y = -.144 - .034 * cos(v * 2 * pi) * u - .011 * sin(u * pi)
                y -= .039 * f * sin(u * pi)
                return x, y, z
            patch(FABRIC, "pelvis", 10, 6, loop,
                  lambda u, v: mix(SILK if f > 0 else LACE, "96b4d9", .3 + .23 * cos(pi * 2 * v)),
                  reverse=s * f > 0)
            for v in (.05, .93):
                seam("pelvis", lambda t: loop(t, v), BLUE, .0023, 10, FABRIC)

        def sash(u, v):
            x = s * (.039 + .189 * v + .053 * sin(pi * v))
            x += (u - .5) * (.046 + .044 * v)
            y = -.163 - .144 * v - .051 * sin(1.7 * pi * v) + .009 * cos(2 * u * pi)
            z = .953 - (.466 if s > 0 else .345) * v + .039 * sin(u * pi) * (v ** 5)
            return x, y, z

        w = lambda u, v: drape(pi, v)
        patch(FABRIC, w, 6, 16, sash,
              lambda u, v: mix(SILK, LACE, .32 + .24 * cos(pi * 2 * u) + .25 * v))
        trim((sash, w), BLUE, .0027, (.91, 1.), (.067, .933), 9, FABRIC)
        trim((sash, w), a.metal, .0018, (.949,), count=8)
    rounded(FABRIC, "pelvis", (0, -.160, .943), (.036, .029, .037), "c5e6f3", 12, 6)
    star(METAL, "pelvis", (0, -.190, .944), .028, .038, a.metal, inner=.61, thick=.008)
    star(METAL, "pelvis", (0, -.199, .944), .018, .023, SEA, inner=.71, thick=.006, bright=ICE)


def little_whale(p, bone):
    x, y, z = p
    rounded(FABRIC, bone, (x, y, z), (.032, .008, .018), "255598", 13, 7, roll=-.11)
    rounded(FABRIC, bone, (x, y + .005, z - .007), (.024, .005, .009), "96def9", 10, 5)
    bead(bone, (x - .012, y + .009, z + .003), .0033, DEEP)
    for s in (-1, 1):
        def fluke(u, v):
            return (x + .022 + .024 * u + (.002 + .009 * v) * s * u,
                    y + .004 * sin(u * pi), z + .004 + .015 * u + .022 * u * s * v)
        patch(FABRIC, bone, 5, 3, fluke, "2965ac", reverse=s < 0)


def apron(a):
    gown = Gown(4, a, SILK, "aac5ec", .294, .601, .414, 14, .012, -.031, .060, .041)
    gown.lining()
    # 三层不等长的裙片，深色、浅色和衬裙间各留一层亮边。
    inner = gown.layer(DEEP, "101a38", lambda u, v: (u * TAU, v * (.931 + .014 * sin(8 * pi * u))),
                       offset=.018, cols=84, closed=True, accent=.28)
    trim(inner, a.metal, .0026, (.958,), count=84)
    ruffle(inner, .046, 25, SILK, "a3bbdf", count=125)
    for s in (-1, 1):
        def outer(u, v):
            th = lerp(.24 + (.58 if s < 0 else .78) * smooth(v), pi, u)
            cap = .708 + .157 * u + .054 * cos(4 * pi * u + .54) + .047 * s
            return s * th, v * cap

        panel = gown.layer(BLUE, "1b3378", outer, .035, 34, 13, reverse=s > 0, accent=.79)
        trim(panel, a.metal, .0034, (1.,), (0,), 37)
        trim(panel, ICE, .0016, (.948,), (.038,), 37)
        p, w = panel
        for j in range(6):
            u = .07 + .156 * j
            q, b = p(u, .84), w(u, .84)
            star(METAL, b, q, .010, .022 if j % 2 else .031, ICE, thick=.004)
        if s < 0:
            q, b = gown.chains(s, .42, 1.75, .060, .154, 8)
            inset(b, q, a, .74, SEA)

    def panel(u, v):
        th = lerp(-.92 + .53 * v, .93 - .11 * v, u) - .056 * sin(pi * v)
        length = .71 - .176 * abs(2 * u - 1) ** 3 + .095 * sin((u + .12) * TAU)
        return th, v * length

    front_panel = gown.layer(SILK, "abc5e3", panel, .054, 34, 12, wave=.001)
    trim(front_panel, "72a1cc", .0029, (.912, 1.), (0, 1), count=39, material=FABRIC)
    ruffle(front_panel, .038, 13, SILK, LACE, BLUE, count=78, rise=.020)
    p, w = front_panel
    little_whale(p(.68, .523) + V((0., .014, .0)), w(.68, .523))
    def bubbles(t):
        return .45 + .164 * t ** 2, .254 + .259 * t
    seam(lambda t: w(*bubbles(t)), lambda t: p(*bubbles(t)) + V((0, .003, 0)), a.metal, .0014, 16)
    for j in range(4):
        u, v = bubbles(.020 + j * .257)
        bead(w(u, v), p(u, v) + V((0, .005, 0)), .0033 + .0005 * j, SEA)

    # 顺着围裙曲率画低潮纹，避免平贴纹饰悬浮在裙面前。
    for j in range(2):
        def wave(u):
            return .799 - .071 * j + .031 * cos(TAU * (2.9 * u + j * .4))
        seam(lambda u: w(u, wave(u)), lambda u: p(u, wave(u)) + V((0, .003, 0)),
             BLUE if j == 0 else SEA, .00185, 40, FABRIC)


def bodice(a):
    cover(4, a, "1d478e", DEEP)
    collar(a, PEARL, 1.321, BLUE)
    inlay(lambda v: (-.064 - .033 * v, .067 + .033 * v, .960 + .239 * v),
          SILK, "b5c0de", .007, .003, 18, 8)
    for s in (-1, 1):
        def strap(u, v):
            x = .057 + .063 * sin(1.46 * v) + .026 * u
            z = .970 + .287 * v
            return front(s * x, z, .014 + .007 * cos(14 * pi * v) * u * u)

        weight = lambda u, v: torso_weight(.970 + .287 * v)
        patch(FABRIC, weight, 5, 34, strap,
              lambda u, v: mix(PEARL, "a5b7da", .28 + .22 * cos(14 * pi * v)), reverse=s < 0)
        for edge, col in ((0, BLUE), (1, PEARL)):
            seam(lambda v: weight(edge, v), lambda t: strap(edge, t), col, .0026, 37, FABRIC)
        # 领结、翻领和长燕尾。
        for base in (False, True):
            def lapel(u, v):
                x = s * ((.002 if base else .048) + (.073 if base else .063) * u)
                z = (1.214 if base else 1.235) + .023 * u + (.011 + .014 * u) * (v * 2 - 1)
                if not base:
                    z -= .021 + .015 * sin(u * pi)
                return front(x, z, (.027 if base else .014) + .006 * sin(pi * v))

            patch(FABRIC, "chest", 9, 5, lapel, lambda u, v:
                  mix(BLUE if base else PEARL, "324490" if base else "bac8e1", .17 + .14 * cos(v * TAU)),
                  reverse=s < 0)
            seam("chest", lambda t: lapel(t, .106), a.metal, .0018, 11)

        def ribbon(u, v):
            x = s * (.009 + .037 * v + .025 * u)
            return front(x, 1.224 - .120 * v + .019 * sin(pi * u) * v ** 4, .019 + .004 * cos(pi * u))

        patch(FABRIC, "chest", 5, 10, ribbon, lambda u, v: mix(DEEP, BLUE, .3 + .63 * sin(pi * u)),
              reverse=s > 0)
        seam("chest", lambda u: ribbon(u, .889), SEA, .0019, 8)
    rounded(FABRIC, "chest", (0, .111, 1.219), (.024, .021, .021), BLUE, 12, 6)
    inset("chest", (0, .128, 1.219), a, 1.06, ICE)
    for j in range(4):
        z = 1.134 - .036 * j
        bead(torso_weight(z), front(0, z, .012), .0056, a.metal)
    waist(a, DEEP, 1.010, .923, shine=.018, angle=.009)
    inset("pelvis", (0, .102, .968), a, 1.09, SEA)


def spoon(a):
    x, y, z = arm(4, 1)[-1]
    g, b = "Heirloom", "prop.L"
    # 归属于钢盆，右手仍能在剧情中的两次音效点自由敲击盆缘。
    def p(t):
        return V((x + .079 + .106 * t, y - .047, z + .071 + .180 * t))
    tube(g, b, [(*p(t), r) for t, r in ((0, .010), (.46, .009), (.64, .012), (.97, .013), (1., .003))],
         None, lambda t, th: mix("647ca2", "f8f9ff", .56 + .40 * cos(th)), 10)
    tube(g, b, [p(.57), p(.91)], .0137, "33559b", 10)
    for t in (.57, .91):
        tube(g, b, [p(t), p(t + .028)], .0146, a.metal, 10)
    rounded(g, b, p(.013), (.041, .013, .055), "c3d1e0", 12, 6, roll=.41)
    star(g, b, p(.839) + V((0, .014, 0)), .007, .011, ICE, thick=.002)


def build(a):
    bodice(a)
    apron(a)
    bow(a)
    whale(a)
    spoon(a)

