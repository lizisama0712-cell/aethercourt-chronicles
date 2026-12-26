"""礼服版型与逐片刺绣。裙层共享同一种骨骼混合，避免走动时异步穿插。"""
from math import cos, pi, sin, sqrt

from geometry import TAU, clamp, interpolate, lathe, lerp, mix, patch, ring, rounded, scroll, shade, smooth, star, tube
from palette import LIT, SKIN
from skeleton import side, torso_weight

BODY = (
    (.801, .132, .097, .000), (.850, .165, .109, -.005),
    (.890, .154, .105, -.006), (.939, .134, .096, -.004),
    (.995, .114, .080, -.002), (1.035, .113, .078, .000),
    (1.075, .122, .086, .004), (1.116, .137, .104, .012),
    (1.151, .149, .114, .017), (1.184, .159, .111, .014),
    (1.209, .167, .098, .008), (1.237, .182, .084, .003),
    (1.252, .172, .074, .002), (1.264, .135, .068, .001),
    (1.279, .072, .058, .000), (1.286, .061, .054, .000),
)


def torso(x, z, offset=.004):
    rx, ry, d = interpolate(BODY, z)
    return x, d + ry * sqrt(max(.0, 1 - (x / rx)**2)) + offset, z


def jewel(xyz, bone, a, scale=1, group="Metal", center=None, swing=0):
    x, y, z = xyz
    c = center or a.jewel
    star(group, bone, (x, y, z), .024 * scale, .035 * scale, a.metal, inner=.70,
         thick=.008 * scale, bright=LIT, twist=swing)
    star(group, bone, (x, y + .006 * scale, z), .017 * scale, .026 * scale, shade(c, .65),
         inner=.707, thick=.007 * scale, bright=c, twist=swing)
    star(group, bone, (x, y + .011 * scale, z), .011 * scale, .018 * scale, c, inner=.704,
         thick=.006 * scale, bright=mix(c, "ffffff", .62), twist=swing)
    rounded(group, bone, (x - .004 * scale, y + .016 * scale, z + .009 * scale),
            (.002 * scale, .0014 * scale, .0038 * scale), "fffbed", 6, 4)


def dress(i, a):
    top = .958
    hem = a.hem
    width = (.345, .297, .220, .284, .362, .296, .267, .309)[i]
    length = top - hem
    pleats = (14, 18, 22, 15, 16, 12, 24, 14)[i]
    dark = a.dark
    low = a.low
    base = a.cloth
    metal = a.metal
    if i == 6:
        base, low = dark, "414056"
    if i == 2:
        metal = a.jewel

    def deployed(theta, t):
        progress = smooth(t * 2.74)
        if progress < .001:
            return "pelvis"
        pos = sin(theta)
        k = side(pos)
        rear = smooth(.51 - cos(theta) * 1.8)
        w = {"pelvis": 1 - progress, "train": progress * rear}
        front = progress * (1 - rear)
        r = smooth(.50 + pos * 3.2)
        w.update({"flap.L": front * r, "flap.R": front * (1 - r)})
        return {k: v for k, v in w.items() if v > .0001}

    def point(theta, t, offset=0):
        opening = t**.89 if t > 0 else .0
        fullness = sin(min(1.0, t * 2) * pi * .5)
        taper = .029 * fullness + .018 * sin(pi * t)
        fold = .0055 * fullness + .014 * t
        if i in (2, 4, 6):
            taper = .034 * fullness + .049 * sin(pi * t * .83)
            fold = .019 * fullness + .010 * t
        rr = fold * (.62 * cos(theta * pleats) + .23 * cos(theta * pleats * 2))
        rx = lerp(.134, width - .029, opening) + rr + taper + offset
        ry = lerp(.098, width * .735 - .029, opening) + rr + taper + offset
        cy = -.003 - .045 * t * t
        bias = (.005 + .009 * t) * sin(theta * pleats + 1.0) * t
        z = top - t * length + t * t * .035 * cos(theta) + bias
        return rx * sin(theta), cy + ry * cos(theta), z

    def body_color(u, t):
        th = u * TAU
        tint = clamp(.33 - .24 * cos(th * pleats) + .11 * sin(th * pleats * 2) + .17 * t)
        c = mix(base, low, tint)
        if i in (0, 3, 5, 7):
            c = mix(low, dark, .83 - .24 * cos(th * pleats))
        if t > .95:
            c = mix(c, dark, .12)
        return c
    n = pleats * 5
    patch("Fabric", lambda u, v: deployed(u * TAU, v), n, 10,
          lambda u, v: point(u * TAU, v), body_color, reverse=True, closed=True)

    def ribbon(theta, t, width, color, offset=.003, group="Metal", segments=42):
        coords = [point(theta(j / segments), t(j / segments), offset) for j in range(segments + 1)]
        tube(group, lambda k: deployed(theta(k), t(k)), coords, width, color, 5)
    # 下摆的内衬、饰条与褶皱共用曲率。
    for t, w, c in ((.988, .0046, metal), (.964, .0019, metal)):
        ribbon(lambda u: u * TAU, lambda u: t, w, c, .004, segments=n)
    if i in (0, 1, 3, 4):
        def inner(u, v):
            x, y, z = point(u * TAU, .975 + .054 * v, -.013 + .004 * v)
            h = .005 * sin(pleats * u * TAU * 2.0)
            return x, y, z - .003 * v + v * h
        patch("Fabric", lambda u, v: deployed(u * TAU, .98), n * 2, 3, inner,
              lambda u, v: mix("ffeede", low, .12 + .22 * cos(u * TAU * pleats * 2)),
              reverse=True, closed=True)

    # 两片从腰至踝的开放外袍，有手绘式金线和逐片尖拱下摆。
    if i in (0, 1, 3, 5, 7):
        for s in (-1, 1):
            def phi(u, t):
                first = (.122 + .59 * smooth(t)) if i not in (1, 5) else .13 + .35 * smooth(t)
                return s * lerp(first, pi + .01, u)

            def limit(u):
                return .755 + .168 * sin(u * pi * .73) + .049 * cos(7 * u * pi + .35)

            def outer(u, v):
                t = limit(u) * v
                return point(phi(u, t), t, .010 + .011 * t)

            def w(u, v):
                t = limit(u) * v
                return deployed(phi(u, t), t)

            def dye(u, v):
                th = phi(u, limit(u) * v)
                c = mix(base, low, .36 - .17 * cos(th * pleats) + .13 * cos(u * TAU * 3.5))
                if i == 3:
                    c = mix(c, "7876d2", .17 * (1 + cos(th * pleats)))
                return c
            patch("Fabric", w, 37, 10, outer, dye, reverse=s > 0)
            for t, width0 in ((1, .0043), (.967, .0017)):
                row = [outer(j / 70, t) for j in range(71)]
                tube("Metal", lambda u: w(u, t), row, width0, metal, 6)
            for uline, width0 in ((.0, .0047), (.028, .0022)):
                row = [outer(uline, j / 26) for j in range(27)]
                tube("Metal", lambda v: w(uline, v), row, width0, metal, 6)
            if i in (0, 3, 5):
                for uline in (.144, .439, .727):
                    row = [outer(uline, j / 18) for j in range(19)]
                    tube("Metal", lambda v: w(uline, v), row, .0017, metal, 5)
                for j in range(5):
                    t = .28 + .12 * j
                    x, y, z = outer(.038, t)
                    k = w(.038, t)
                    star("Metal", k, (x, y + .004, z), .009, .022, metal, thick=.003, bright=LIT)
                    star("Metal", k, (x, y + .007, z), .004, .011, low, inner=.72, thick=.002)
    # 垂直中片用版型表决定宽度；从腰带正中收至水滴尖端。
    if i in (0, 3):
        scale = (.86, 0, 0, .75, 0, .85, 0, .82)[i]

        def angle(u, v):
            return (u * 2 - 1) * (.35 - .10 * sin(v * pi) + .034 * v)

        def at(u, v):
            return scale * v * (1 - .235 * abs(2 * u - 1)**1.23)

        def tab(u, v):
            return point(angle(u, v), at(u, v), .030)

        def tab_bone(u, v):
            return deployed(angle(u, v), at(u, v))
        patch("Fabric", tab_bone, 16, 14, tab,
              lambda u, v: mix(a.cloth, low, .1 + .22 * cos(4 * u * pi) + .22 * v), reverse=True)
        for t in (.0, .08, .92, 1.0):
            tube("Metal", lambda v: tab_bone(t, v), [tab(t, j / 23) for j in range(24)],
                 .0045 if t in (0, 1) else .0016, metal, 5)
        for v in (1, .954):
            tube("Metal", lambda u: tab_bone(u, v), [tab(j / 20, v) for j in range(21)],
                 .0040 if v == 1 else .002, metal, 5)
        for s in (-1, 1):
            path = []
            for u, v in ((.5, .11), (.5 + s * .288, .28), (.5, .43), (.5 + s * .20, .575), (.5, .725)):
                x, y, z = tab(u, v)
                path.append((x, y + .008, z))
            tube("Metal", lambda t: tab_bone(.5, .12 + .605 * t),
                 path, .0025, metal, 6, steps=4)
        for v, scale0 in ((.112, .74), (.43, .65), (.742, .70)):
            k = tab_bone(.5, v)
            x, y, z = tab(.5, v)
            jewel((x, y + .008, z), k, a, scale=scale0, center=a.jewel if v == .43 else a.dark)
    if i in (2, 4, 6):
        for j in range(12):
            theta = (j + .5) * TAU / 12
            ribbon(lambda t: theta + .055 * sin(t * pi), lambda t: .165 + .69 * t,
                   .0019, metal, .003, segments=10)
    if i == 4:
        import steward
        steward.apron(a, point, deployed)
    if i == 5:
        import duchess
        duchess.brocade(a, point, deployed)
    if i == 7:
        import archivist
        archivist.mantle(a, point, deployed)


def coat(i, a):
    base = a.dark if i in (2, 6) else a.cloth
    n = len(BODY) - 1

    def dye(theta, t):
        c = mix(base, a.low, .15 + .12 * sin(3 * theta - .5) + .12 * cos(4 * theta))
        if i in (2, 6):
            c = mix(a.dark, "56425e", .23 + .12 * cos(theta * 4))
        return c
    lathe("Fabric", lambda angle, v: torso_weight(BODY[round(v * n)][0]), BODY, dye, n=34)
    # 颈部与高领。
    lathe("Skin", "neck", [
        (1.256, .071, .060, 0), (1.286, .048, .044, .004),
        (1.319, .045, .041, .002), (1.342, .049, .044, .006), (1.374, .061, .058, .004),
    ], lambda th, v: mix("da9387", SKIN, .40 + .35 * sin(pi * v)), n=20)
    collar = "fff3ea" if i in (0, 1, 4, 6, 7) else a.dark
    height = 1.314 if i in (0, 3, 4, 5, 6, 7) else 1.290
    profile = [(1.244, .097, .079), (1.260, .073, .066), (1.282, .058, .054),
               (height - .005, .055, .053), (height, .058, .055)]
    if i == 1:
        profile = [(1.229, .129, .097), (1.258, .100, .080), (1.281, .079, .069), (1.294, .063, .059)]
    if i == 2:
        profile = [(1.283, .049, .045), (1.286, .052, .048), (1.306, .052, .048), (1.309, .049, .045)]
    lathe("Fabric", "chest", profile, lambda th, v: mix(
        collar, shade(collar, .7), .21 + .15 * cos(8 * th)), n=30)
    for item in (profile[-1], profile[1]):
        z, x, y = item
        ring("Metal", "chest", (0, 0, z), x, y, .0034, a.metal, n=28, sides=6, tilt=pi / 2)
    for s in (-1, 1):
        ctl = [torso(x * s, z, .006) for x, z in
               ((.019, .956), (.041, 1.026), (.063, 1.086), (.081, 1.133), (.092, 1.180), (.120, 1.218), (.146, 1.246))]
        tube("Metal", lambda v: torso_weight(lerp(.956, 1.246, v)),
             ctl, .0028 if i in (0, 3, 5, 7) else .002, a.metal, 6, steps=3)
        if i in (0, 3, 5, 7):
            ctl = [torso(x * s, z, .008) for x, z in
                   ((.014, 1.245), (.047, 1.206), (.092, 1.187), (.123, 1.200), (.149, 1.225))]
            tube("Metal", "chest", ctl, .0038, a.metal, 6, steps=3)
            scroll("Metal", "chest", torso(.094 * s, 1.208, .014), .017, .017, a.metal, r=.002,
                   count=1.1, sign=s, angle=-pi / 2)
            for j in range(3):
                x, z = (.041 + .016 * j) * s, 1.219 - .011 * j
                star("Metal", "chest", torso(x, z, .008), .006, .009, a.metal, thick=.003, bright=LIT)
    # 腰带随脊柱移动，腰带下沿比裙首稍低。
    belt = "26365d" if i == 0 else a.dark
    if i == 6:
        belt = "2a524d"
    lathe("Fabric", lambda th, v: torso_weight(.922 + .066 * v),
          [(.922, .150, .107), (.932, .146, .105), (.972, .133, .094), (.988, .126, .088)],
          lambda th, v: mix(belt, a.low, .06 + .08 * cos(5 * th)), n=30)
    for h, rx, ry in ((.924, .150, .109), (.980, .129, .091)):
        ring("Metal", torso_weight(h), (0, 0, h), rx, ry, .0041, a.metal, n=32, sides=6, tilt=pi / 2)
    jewel((0, .125, .963), "pelvis", a, 1.15)
    for s in (-1, 1):
        belt_bone = torso_weight(.956)
        for j in range(3):
            x = s * (.038 + .029 * j)
            y = .110 * sqrt(1 - (x / .144)**2)
            star("Metal", belt_bone, (x, y, .958), .011, .016, a.metal, inner=.60, thick=.004)
    if i in (0, 3, 5, 7):
        # 胸前扣饰和领边。
        for s in (-1, 1):
            tube("Metal", "chest", [(.008 * s, .053, 1.313), (.010 * s, .057, 1.282),
                                    (.023 * s, .072, 1.254), (.040 * s, .092, 1.230)], .0027, a.metal, 6, 3)
            scroll("Metal", "chest", (.031 * s, .046, 1.288), .014, .013, a.metal,
                   r=.002, count=1.15, sign=s, angle=.8)
        if i == 0:
            jewel((0, .094, 1.239), "chest", a, 1.18)
        for j in range(3):
            z = 1.153 - j * .046
            x, y, z = torso(0, z, .004)
            star("Metal", torso_weight(z), (x, y, z), .008, .014, a.metal, thick=.004, bright=LIT)
    if i in (1, 2, 4, 6):
        jewel((0, .099, 1.222), "chest", a, .86)


def build(i, a):
    if i != 2:
        dress(i, a)
    coat(i, a)
