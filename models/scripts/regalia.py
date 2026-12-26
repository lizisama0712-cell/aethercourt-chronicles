"""原创头饰与职业器物。持物用专属骨骼，佩饰随头或躯干。"""
from math import cos, pi, sin

from court import jewel
from geometry import TAU, grad, mix, patch, ring, rounded, scroll, shade, star, tube
from palette import LIT
from skeleton import arm


def gild(a, ratio=.0):
    def tint(t, theta):
        p = .5 + .5 * cos(theta + .92)
        return grad([(0, shade(a.metal, .49)), (.32, shade(a.metal, .92)), (.56, a.metal),
                     (.82, mix(a.metal, LIT, .82)), (1, "fffad9")], p)
    return tint


def drop(a, bone, p, scale=1, center=None):
    x, y, z = p
    c = center or a.jewel
    rounded("Metal", bone, (x, y, z), (.006 * scale, .005 * scale, .006 * scale), a.metal, 7, 4)
    ring("Metal", bone, (x, y, z - .010 * scale), .005 * scale, .007 * scale, .0015 * scale,
         a.metal, n=12, sides=4)
    tube("Metal", bone, [(x, y, z - .016 * scale), (x, y, z - .034 * scale)], .0013 * scale, a.metal, 5)
    jewel((x, y, z - .046 * scale), bone, a, .59 * scale, center=c)
    rounded("Metal", bone, (x, y, z - .068 * scale),
            (.003 * scale, .003 * scale, .0045 * scale), a.metal, 6, 4)


def crown(a):
    # 弧形底冠绕过发束并包住两侧发梢，嵌入小型蜷草纹和三道尖拱。
    bone = "head"

    def arc(t, dx=0, dz=0):
        x = .195 * sin(t)
        y = .012 + .171 * cos(t) + dx
        z = 1.601 + .019 * cos(2 * t) - .006 * cos(5 * t) + dz
        return x, y, z

    def band(u, v):
        t = (u * 2 - 1) * pi
        return arc(t, .0, .018 * v)
    patch("Metal", bone, 52, 3, band, lambda u, v: mix("8a4728", a.metal, v * .62), closed=True)
    for offset, w in ((.0, .0046), (.019, .0032)):
        tube("Metal", bone, [arc(j * TAU / 56, .001, offset) for j in range(56)],
             w, gild(a), sides=6, loop=True)
    for sign in (-1, 1):
        for j in range(3):
            t0 = .115 + .344 * j
            base = arc(t0 * sign, .004, .009)
            path = []
            for k in range(22):
                ratio = k / 21
                t = t0 + .166 + .159 * cos(pi + ratio * TAU * 1.22) * (1 - .88 * ratio)
                lift = .019 + .018 * sin(pi + ratio * TAU * 1.22) * (1 - .88 * ratio)
                path.append((*arc(t * sign, .004, lift), .0037 - .0023 * ratio))
            tube("Metal", bone, path, None, gild(a), 5)
        # 两侧权杖形冠尖与耳坠。
        x, y, z = arc(sign * 1.10, .005, .014)
        star("Metal", bone, (x, y, z + .012), .022, .068, a.metal, inner=.36, twist=sign * .125,
             thick=.008, bright=LIT)
        jewel((x, y + .007, z + .008), bone, a, .51)
        for s in (-1, 1):
            tube("Metal", bone, [
                (x, y, z, .0038), (x + .010 * s, y + .003, z + .023, .0037),
                (x + .025 * s, y + .001, z + .032, .0024), (x + .029 * s, y - .002, z + .025, .0004)
            ], None, gild(a), 5, steps=3)
        x0, y0, z0 = arc(sign * .84, .002, .008)
        tube("Metal", bone, [(x0, y0, z0, .003), (x0 * .78, y0 + .032, 1.656, .004),
                             (x0 * .31, .185, 1.671, .004), (0, .193, 1.641, .004)],
             None, gild(a), 7, steps=4)
        # 两耳各一颗孔雀绿宝石垂坠。
        drop(a, "head", (.151 * sign, .123, 1.412), 1.00, center="15a798")
        scroll("Metal", bone, (.052 * sign, .185, 1.648), .019, .014, a.metal,
               r=.0028, count=1.23, sign=sign, angle=-pi / 2)
    jewel((0, .191, 1.574), bone, a, .63, center="14b0a4")
    star("Metal", bone, (0, .187, 1.610), .012, .022, a.metal, inner=.62, thick=.005, bright=LIT)
    star("Metal", bone, (0, .181, 1.659), .025, .065, a.metal, inner=.39, thick=.010, bright=LIT)
    star("Metal", bone, (0, .191, 1.666), .009, .022, "ab623b", inner=.72, thick=.004, bright="ffca6f")
    for sign in (-1, 1):
        tube("Metal", bone, [(.003 * sign, .189, 1.64, .004), (.012 * sign, .189, 1.67, .0045),
                             (.025 * sign, .187, 1.679, .0032), (.033 * sign, .183, 1.669, .0004)],
             None, gild(a), 6, steps=3)


def metered_staff(a):
    bone = "prop.L"
    anchor = arm(0, 1)[-1]
    g = "Heirloom"

    def point(z, x=0, y=0):
        return (anchor.x + (z - anchor.z) * (.142 if z > anchor.z else .065) + x, anchor.y + y, z)

    def spindle(profile, c, sides=12):
        tube(g, bone, [(*point(z), r) for z, r in profile], None, c, sides)
    spindle([(.112, .0003), (.165, .0125), (.213, .0105), (.86, .0125),
             (.892, .0118), (1.054, .0118), (1.277, .0148), (1.312, .026), (1.359, .007)],
            gild(a), 14)
    spindle([(.192, .0115), (.383, .012), (.806, .0135), (.885, .014)],
            lambda t, w: mix(a.dark, "85557b", .27 + .23 * cos(w * 3)))
    spindle([(.905, .0135), (.932, .0145), (1.043, .0145), (1.056, .0135)], "533656")
    for z in (.177, .194, .381, .785, .806, .869, .893, .907, 1.046, 1.066, 1.206, 1.27):
        spindle([(z - .006, .014), (z - .004, .017), (z + .004, .017), (z + .006, .014)], gild(a))
    for j in range(14):
        z = 1.077 + j * .012
        w = .014 if j % 5 == 0 else .007
        tube(g, bone, [point(z, -w, .0148), point(z, w, .0148)], .0018, "6d3540", 4)
    star(g, bone, point(.282, .0, .002), .024, .072, a.metal, thick=.012, bright=LIT)
    jewel(point(.282, .0, .016), bone, a, .62, group=g)
    for j in (-1, 1):
        tube(g, bone, [
            (*point(1.252, 0), .007), (*point(1.307, .031 * j), .008),
            (*point(1.338, .074 * j), .005), (*point(1.362, .076 * j), .0005)
        ], None, gild(a), 7, steps=3)
    x, y, z = point(1.475)
    # 浮动计量盘，二十四格刻度，指针和中央晶核独立建模。
    for radius, w, col in ((.126, .0075, gild(a)), (.115, .0025, LIT),
                           (.096, .005, a.dark), (.090, .003, a.metal)):
        ring(g, bone, (x, y, z), radius, radius, w, col, n=48, sides=7)
    for j in range(24):
        angle = j * TAU / 24
        vx, vz = sin(angle), cos(angle)
        inner = .093 if j % 3 == 0 else .105
        tube(g, bone, [(x + inner * vx, y + .003, z + inner * vz),
                       (x + .118 * vx, y + .003, z + .118 * vz)],
             .0032 if j % 3 == 0 else .0018, a.metal, 5)
        if j % 6 == 0:
            star(g, bone, (x + .127 * vx, y, z + .127 * vz), .020, .045, a.metal, inner=.47,
                 twist=angle, thick=.010, bright=LIT)
            star(g, bone, (x + .127 * vx, y + .010, z + .127 * vz), .008, .016, a.jewel, inner=.69,
                 twist=angle, thick=.005, bright="cdfff2")
    ring(g, bone, (x, y + .006, z), .081, .081, .0023, a.jewel, n=24, sides=6, a0=-1.41, a1=1.86)
    for j in (-1, 1):
        tube(g, bone, [(x, y + .001, z - .062, .001), (x + .032 * j, y + .001, z, .006),
                       (x, y + .001, z + .062, .001)], None, gild(a), 7)
    tube(g, bone, [(x - .032, y + .014, z - .043, .002), (x, y + .014, z, .007),
                   (x + .047, y + .014, z + .064, .0008)], None, "fc8469", 6)
    jewel((x, y + .018, z), bone, a, 1.32, group=g)
    # 计费收据以链坠悬挂在仪表边缘。
    drop(a, bone, (x + .091, y, z - .093), 1.05)
    for j in (-1, 1):
        path = []
        for k in range(12):
            u = k / 11
            path.append((*point(1.233 - .126 * u, j * (.016 + .016 * sin(pi * u)), .002), .0026 * (1 - u) + .0004))
        tube(g, bone, path, None, a.metal, 5)


def build(i, a):
    if i == 0:
        metered_staff(a)
    elif i == 1:
        import saint
        saint.cuffs(a)
    elif i == 2:
        import minstrel
        minstrel.microphone(a)
    elif i == 3:
        import prism
        prism.optics(a)
    elif i == 4:
        import steward
        steward.bowl(a)
    elif i == 5:
        import duchess
        duchess.fan(a)
        duchess.distribution(a)
        duchess.weights_scroll(a)
    elif i == 6:
        import scholar
        scholar.printer(a)
    elif i == 7:
        import archivist
        archivist.scroll(a)
