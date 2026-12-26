"""鞋楦、袜筒、分段式袖管与护臂。手腕和膝盖软接到原骨架。"""
from math import cos, pi, sin

from cloth_pattern import FABRIC, METAL, PEARL, bead, inset, seam, tailor
from geometry import TAU, V, grad, lerp, mix, patch, ring, rounded, shade, smooth, star, tube, weights
from skeleton import arm, leg, side

STOCKINGS = ("352f52", "fff7ee", "211f34", "342b54", "f9f5ec", "512c62", "343044", "162236")
BOOT = ("333453", "f7eee2", "221d35", "382b55", "15336a", "602a61", "302039", "172b3c")
STITCH = ("efc373", "d5a46b", "fc4880", "7be4fc", "75cdff", "eab361", "65cbb1", "73e0d2")


def shoe(i, a):
    low = i in (1, 4, 6)
    base, stripe = BOOT[i], STITCH[i]

    def fit(x, h, depth, sock=False):
        s = 1 if x > 0 else -1
        k = side(s)
        ankle = leg(s)[2]
        # 将 MakeHuman 外八站姿收回到动画脚底支点，再按脚趾朝向微旋鞋楦。
        high = smooth((h - .021) / .084)
        mid = .176 - .006 * high - .009 * smooth((depth - .131) / .063)
        dx = (abs(x) - mid) * (.82 if sock else 1.03)
        y = (depth - .035) * (1.02 if low else 1.14)
        xx = ankle.x + s * (dx + .094 * max(.0, y))
        z = max(.0, (h + (.0087 if low else .0164)) * (1.17 if low else 1.03))
        if sock:
            z = z * .945 + .005
            y = (depth - .034) * (.82 + .12 * high)
            # 下端保留原袜面的波浪，上端收至织带内侧。
            xx = lerp(xx, ankle.x + .79 * (xx - ankle.x), smooth((h - .089) / .035))
            y = lerp(y, -.008 + .78 * (y + .008), smooth((h - .089) / .035))
            c = mix(STOCKINGS[i], "afadd5", .15 + .12 * cos(16 * depth))
            if .071 < h < .100:
                c = mix(PEARL, stripe, .28)
        else:
            tone = .24 + .14 * sin(31 * depth) + .20 * cos(46 * dx)
            c = mix(base, shade(base, .43), tone)
            if z < .014:
                c = "20192c"
            elif z < .0195:
                c = stripe
            elif y > (.111 if low else .102):
                c = mix(base, stripe, .19 + .36 * cos(38 * dx))
            elif h > .075:
                c = mix(base, stripe, .11 * (1 + cos(97 * dx)))
            elif low and .023 < h < .052 and y > .056:
                c = stripe
        bone = weights("foot" + k, "shin" + k, .94 * smooth((z - .089) / .053))
        return (xx, y, z), c, bone

    tailor("mj_cloth_shoes" if low else "ankle_boots_female", fit)
    if low:
        tailor("lace_frill_socks", lambda x, h, d: fit(x, h, d, True))

    for s in (-1, 1):
        p = leg(s)[2]
        k = side(s)
        b = "foot" + k
        color = a.metal if i != 2 else stripe
        # 从锁扣延伸至鞋头的桃尖线。
        if low:
            inset(b, (p.x + .008 * s, .080, .068), a, .47, stripe)
            bead(b, (p.x + .008 * s, .075, .066), .009, color)
            shin = "shin" + k
            tube(FABRIC, shin, [(p.x, -.006, .133, .028, .032),
                                (p.x, -.006, .139, .029, .033),
                                (p.x, -.007, .150, .029, .033),
                                (p.x, -.007, .154, .027, .032)],
                 None, BOOT[i] if i != 1 else "a7bdb9", 18, axis=(1, 0, 0))
            for h in (.137, .149):
                ring(METAL, shin, (p.x, -.007, h), .0288, .0329, .00155, color,
                     18, 4, tilt=pi / 2)
            bead(shin, (p.x, .025, .145), .008, color)
            inset(shin, (p.x, .026, .145), a, .42, PEARL)
            if i == 4:
                # 交叉绸带覆盖鞋舌与花边袜之间的接缝。
                for sign in (-1, 1):
                    tube(FABRIC, b, [(p.x + .033 * sign, .039, .054),
                                     (p.x + .019 * sign, .054, .073),
                                     (p.x + .006, .067, .076),
                                     (p.x - .024 * sign, .083, .063),
                                     (p.x - .035 * sign, .097, .036)],
                         .0044, BOOT[i], 6, 2)
                for sign in (-1, 1):
                    rounded(FABRIC, b, (p.x + .008 * s + .017 * sign, .080, .072),
                            (.014, .009, .007), a.cloth, 7, 4, roll=-sign * .40)
        else:
            for sign in (-1, 1):
                line = [(p.x + dx * sign + .087 * y * s, y, z)
                        for dx, y, z in ((.017, .031, .108), (.018, .057, .072),
                                         (.023, .092, .054), (.014, .119, .043), (.004, .130, .037))]
                tube(METAL, b, line, .0022, color, 5)
            if i == 2:
                for z in (.078, .099, .121):
                    y = .045 - (z - .078) * .25
                    tube(METAL, b, [(p.x - .020, y, z), (p.x + .020, y, z)], .003, a.metal, 5)


def legwear(i, a, s):
    hip, knee, ankle, _ = leg(s)
    k = side(s)
    thigh, shin = "thigh" + k, "shin" + k
    color = STOCKINGS[i]
    accent = STITCH[i]
    shaft = (.408, .0, .399, .350, .0, .263, .0, .422)[i]
    profile = [
        (*hip, .069, .083), (*hip.lerp(knee, .11), .075, .081),
        (*hip.lerp(knee, .28), .068, .074), (*hip.lerp(knee, .49), .060, .064),
        (*hip.lerp(knee, .76), .049, .053), (*hip.lerp(knee, .96), .041, .047),
        (*knee, .040, .046), (*knee.lerp(ankle, .17), .043, .046),
        (*knee.lerp(ankle, .32), .047, .048), (*knee.lerp(ankle, .52), .041, .044),
        (*knee.lerp(ankle, .77), .030, .035), (*knee.lerp(ankle, .93), .026, .030),
        (*ankle, .025, .029),
    ]

    def dye(t, angle):
        tint = .18 + .17 * sin(angle - .6)
        if i == 2:
            return grad([(0, "17122b"), (.48, "282139"), (.83, "41384c"), (1, "585470")],
                        .5 + .5 * sin(angle * 2 + .8 * t))
        return mix(color, shade(color, .61), tint)

    tube(FABRIC, lambda t: weights(thigh, shin, smooth((t - .41) / .175)),
         profile, None, dye, 16, 2, axis=(1., 0., 0.))
    if i == 2:
        # 两片外侧拼皮沿腿部运动，点状灯列收在膝上。
        for dx in (0., -.018):
            line = [(x + s * r + s * dx, y + .021 + abs(dx), z) for x, y, z, r, _ in profile[:7]]
            tube("Glow" if not dx else METAL, thigh, line, .003 if not dx else .0016,
                 accent if not dx else a.metal, 5, steps=2)
        for j in range(3):
            point = hip.lerp(knee, .30 + j * .055)
            star(METAL, thigh, (point.x + .034 * s, point.y + .066 - .003 * j, point.z),
                 .006, .012, a.metal, thick=.003)
    if i in (3, 4, 6):
        band = (.0, .0, .0, .573, .529, .0, .572, .0)[i]
        center = hip.lerp(knee, (hip.z - band) / (hip.z - knee.z))
        rx = .054 if i != 4 else .048
        tube(FABRIC, thigh, [(*(center + V((0, 0, h))), rx + d, rx + .005 + d)
                             for h, d in ((-.018, -.002), (-.014, .001), (.005, .002), (.008, -.001))],
             None, BOOT[i] if i != 6 else "267569", 20, axis=(1, 0, 0))
        for shift, delta in ((-.012, .001), (.004, .002)):
            ring(METAL, thigh, center + V((0, 0, shift)), rx + delta, rx + .005 + delta, .0015,
                 a.metal if i != 6 else PEARL, 20, 4, tilt=pi / 2)
        inset(thigh, center + V((0, rx + .006, -.004)), a, .57)
    if not shaft:
        return
    start = .137
    radius = .055 if shaft > .335 else .047

    def point(u, t):
        angle = u * TAU
        z = lerp(start, shaft, t)
        p = ankle.lerp(knee, (z - ankle.z) / (knee.z - ankle.z))
        r = lerp(.034, radius, smooth(t)) + .005 * t ** 5
        if i in (2, 7):
            r += .003 * sin(4 * pi * t) * (1 - t)
        h = .031 * t ** 4 * cos(2 * angle + .23)
        return p.x + r * sin(angle), p.y + (r + .005) * cos(angle), p.z + h

    c = BOOT[i]
    patch(FABRIC, shin, 22, 10, point,
          lambda u, v: mix(c, shade(accent, .75), .07 + .11 * cos(6 * pi * u)), closed=True)
    for t in (1., .918, .054):
        seam(shin, lambda u: point(u, t), a.metal if t < .98 else accent,
             .0022 if t < .98 else .0036, 22, METAL, True)
    for u in (-1, 1):
        seam(shin, lambda t: point(u * (.081 - .048 * t), t), accent, .0016, 12)
    p = V(point(0, .908))
    inset(shin, p + V((0, .002, 0)), a, .74)


def sleeve(i, a, s):
    shoulder, joint, wrist, _, _ = arm(i, s)
    k = side(s)
    upper, lower = "arm" + k, "elbow" + k
    axis = (joint - shoulder).normalized()
    end_axis = (wrist - joint).normalized()
    c = ("fff6ec", "fffaf1", "272336", "222553", "17336a", "6f377e", "24263b", "123345")[i]
    cuff = ("253558", "acd8d4", "19162c", "49468f", "fcf5e8", "452256", "eee9dd", "16283d")[i]
    profile = [
        (*(shoulder - axis * .037), .026), (*(shoulder - axis * .016), .046),
        (*shoulder, .050), (*shoulder.lerp(joint, .22), .049),
        (*shoulder.lerp(joint, .60), .041), (*shoulder.lerp(joint, .87), .036),
        (*joint, .033), (*joint.lerp(wrist, .16), .0365), (*joint.lerp(wrist, .39), .034),
        (*joint.lerp(wrist, .74), .027), (*joint.lerp(wrist, .93), .0245), (*wrist, .024),
    ]
    tube(FABRIC, lambda t: weights(upper, lower, smooth((t - .446) / .191)),
         profile, None, lambda t, a0: mix(c, shade(c, .58), .26 + .2 * cos(a0 - .73) +
                                         .09 * cos(a0 * 5. + t * 3.)), 16, 2)
    if i in (0, 1, 3, 4, 5, 7):
        cap = {
            0: [(-.14, .021), (-.057, .060), (.122, .072), (.236, .077), (.309, .082)],
            1: [(-.133, .018), (-.052, .052), (.16, .068), (.270, .064), (.355, .049)],
            3: [(-.119, .041), (-.054, .062), (.117, .074), (.205, .083), (.254, .091)],
            4: [(-.131, .022), (-.038, .056), (.115, .073), (.282, .074), (.411, .048)],
            5: [(-.105, .028), (-.034, .049), (.070, .063), (.232, .079), (.327, .076)],
            7: [(-.124, .029), (-.050, .061), (.110, .068), (.245, .072), (.328, .085)],
        }[i]
        cap_color = ("35426c", PEARL, "", "465296", "346dc8", "96549e", "", "23616b")[i]
        tube(FABRIC, upper, [(*shoulder.lerp(joint, f), r) for f, r in cap],
             None, lambda t, th: mix(cap_color, shade(c, .60), .20 + .11 * cos(7 * th) + .10 * t),
             20, 2)
        for delta in (.0, -.042):
            p = shoulder.lerp(joint, cap[-1][0] + delta)
            r = cap[-1][1] + (.010 if delta and i in (1, 4) else -.002 if delta else .002)
            tube(METAL, upper, [p - .003 * axis, p + .003 * axis], r,
                 PEARL if i == 4 else a.metal, 20, caps=False)
        if i != 1:
            p = shoulder.lerp(joint, .202) + V((.014 * s, .074, .009))
            bead(upper, p + V((0, -.007, 0)), .015, a.metal)
            star(METAL, upper, p, .027, .030, a.metal, points=6 if i == 5 else 4, bright=PEARL)
            inset(upper, p + V((0, .003, 0)), a, .52)
    if i == 4:
        # 立起的围裙肩带褶边包过泡袖。
        def pleat(u, v):
            th = 1.12 * pi * u - .48
            x = shoulder.x + s * (-.011 + .047 * v + .007 * cos(12 * pi * u))
            return x, (.057 + .023 * v) * sin(th), 1.204 + (.054 + .022 * v) * cos(th) + .009 * v * cos(12 * pi * u)
        patch(FABRIC, upper, 32, 3, pleat,
              lambda u, v: mix(PEARL, "aeb2dc", .28 + .23 * cos(12 * pi * u)), reverse=s < 0)
        seam(upper, lambda t: pleat(t, 1), PEARL, .002, 38, FABRIC)
    if i in (2, 6):
        # 铆钉机车夹克或军式肩章。
        for h in (0, .014):
            p = shoulder.lerp(joint, .23 + h * 5)
            tube(METAL, upper, [p - .004 * axis, p + .004 * axis], .051,
                 STITCH[i] if h else a.metal, 16, caps=False)
        for j in range(3):
            p = shoulder + V((.020 * s, .051, -.005 - j * .018))
            star(METAL, upper, p, .008, .008, a.metal, thick=.003)
    radius = (.045, .032, .033, .041, .046, .059, .039, .051)[i]
    part = [(.59, .033), (.70, .034), (.86, .033), (.958, radius - .002), (.998, radius)]
    tube(FABRIC, lower, [(*joint.lerp(wrist, f), r) for f, r in part], None,
         lambda t, w: mix(cuff, shade(cuff, .52), .19 + .16 * cos(w * 5 + 2 * t)), 16)
    for f, r in ((.609, .035), (.705, .035), (.993, radius + .001)):
        p = joint.lerp(wrist, f)
        tube(METAL, lower, [p - .0024 * end_axis, p + .0024 * end_axis],
             r, STITCH[i] if i == 2 else a.metal, 16, caps=False)
    if i == 4:
        outward = V((.64 * s, .72, .56))
        outward = (outward - end_axis * outward.dot(end_axis)).normalized()
        tube(FABRIC, lower, [joint.lerp(wrist, .736), joint.lerp(wrist, .865)], .0348,
             a.low, 16, caps=False)
        center = joint.lerp(wrist, .798) + outward * .034
        bead(lower, center, .011, a.metal)
        bead(lower, center + outward * .0065, .0074, a.jewel)
        tube(METAL, lower, [joint.lerp(wrist, .847), joint.lerp(wrist, .870)], .035,
             a.metal, 16, caps=False)
    if i == 1:
        return
    if i in (5, 7):
        # 袖底连接后臂与腕缘，向下展开扇形，肩肘转动时跟随小臂。
        direction = V((s * .33, .04, -.92))
        direction = (direction - end_axis * direction.dot(end_axis)).normalized()
        radial = end_axis.cross(direction).normalized()

        def fan(u, v):
            pos = joint.lerp(wrist, lerp(.09, .81, u))
            length = (.28 if i == 5 else .18) * (.30 + .72 * u)
            return pos + direction * (.005 + length * v) + radial * (.023 * sin(u * pi * 5) * v)

        for edge in (-1, 1):
            def cut(u, v):
                return fan(u, v) + radial * (edge * (.035 - .032 * v))
            patch(FABRIC, lower, 14, 6, cut,
                  lambda u, v: mix(cuff, c, .35 + .37 * sin(6 * u * pi) + .28 * v), reverse=edge < 0)
            seam(lower, lambda v: cut(1, v), a.metal, .003, 12)
            seam(lower, lambda u: cut(u, 1), a.metal, .0026, 14)
        star(METAL, lower, fan(.78, .83) + radial * .011,
             .025, .039, a.metal, points=5 if i == 5 else 4, bright=PEARL)

