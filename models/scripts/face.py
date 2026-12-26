"""头颅与表情。虹膜、睫毛和嘴型沿脸部曲面建模，独立形态键控制。"""
from math import cos, exp, pi, sin, sqrt

from geometry import TAU, clamp, grad, group, interpolate, lerp, mix, patch, rounded, smooth, tube
from palette import CHEEK, INK, SKIN


HEAD = (
    (1.3270, .003, .099, .093),
    (1.3315, .026, .110, .057),
    (1.3430, .054, .120, .014),
    (1.3640, .089, .131, -.038),
    (1.3930, .120, .138, -.083),
    (1.4210, .137, .141, -.119),
    (1.4580, .147, .142, -.147),
    (1.4950, .153, .143, -.164),
    (1.5430, .157, .145, -.176),
    (1.5800, .153, .142, -.168),
    (1.6150, .138, .129, -.147),
    (1.6460, .107, .103, -.119),
    (1.6710, .063, .068, -.078),
    (1.6820, .002, .001, -.005),
)


def nose(x, z):
    return (
        .011 * exp(-((z - 1.422) / .012) ** 2 - (x / .011) ** 2)
        + .005 * exp(-((z - 1.440) / .025) ** 2 - (x / .013) ** 2)
        + .002 * exp(-((z - 1.387) / .012) ** 2 - (x / .026) ** 2)
    )


def depth(x, z):
    rx, f, b = interpolate(HEAD, z)
    return .5 * (b + f + (f - b) * max(.0001, 1 - (x / rx) ** 2) ** .376) + nose(x, z)


def head(a):
    # 下颌收束至小而圆润的下巴，眼窝上缘留浅暖投影。
    g = group("Skin")
    rings = []
    steps = 64
    zs = sorted({p[0] for p in HEAD} | {1.33 + i * .009 for i in range(39)})
    for z in zs:
        rx, f, b = interpolate(HEAD, z)
        row = []
        for i in range(steps):
            a0 = (i / steps - .5) * TAU
            a1 = a0 - .54 * sin(a0)
            x = rx * sin(a1)
            ct = cos(a1)
            y = .5 * (b + f + (f - b) * (ct ** .752 if ct > 0 else ct))
            c = mix(SKIN, "ecab9f", clamp(1 - ct) * .37 + .18 * smooth((1.39 - z) / .055))
            if ct > 0:
                y += nose(x, z)
                brow = exp(-((z - 1.505) / .023)**2 - ((abs(x) - .069) / .052)**2)
                cheek = exp(-((z - 1.429) / .018)**2 - ((abs(x) - .093) / .031)**2)
                c = mix(c, CHEEK, cheek * .66)
                c = mix(c, "eb8c83", .50 * exp(-((z - 1.418) / .012)**2 - (x / .013)**2))
                c = mix(c, "c9717a", .47 * brow + .16 * smooth((z - 1.52) / .04))
                c = mix(c, "db6670", .24 * exp(-((z - 1.383) / .01)**2 - (x / .022)**2))
            row.append(g.vertex((x, y, z), c, "head"))
        rings.append(row)
    g.grid(rings, cyclic_x=True)
    for s in (-1, 1):
        rounded("Skin", "head", (.145 * s, .004, 1.433), (.021, .019, .038),
                lambda u, v: mix("eb8f82", SKIN, v), n=13, m=8, roll=s * .35)
        rounded("Skin", "head", (.151 * s, .020, 1.435), (.011, .005, .020),
                "db8078", n=10, m=6, roll=s * .38)
        tube("Skin", "head", [(.157 * s, .025, 1.438), (.151 * s, .026, 1.441),
                              (.149 * s, .023, 1.430)], .002, SKIN, 5, 3)
        eye(a, s)
        # 细短腮红排线。
        for j in range(4):
            x = s * (.081 + .0061 * j)
            z = 1.4255 + .0018 * j

            def h(u, v):
                xx = x + .0031 * u
                zz = z + .0045 * u + .0011 * sin(pi * u)**.5 * v
                return xx, depth(xx, zz) + .0010, zz
            patch("Skin", "head", 3, 1, h, "eb8c83")
    nose_shadow = [(-.0050, 1.4175), (-.0012, 1.4164), (.0045, 1.4170)]
    tube("Face", "head",
         [(x, depth(x, z) + .0007, z, .0011 if j == 1 else .00016)
          for j, (x, z) in enumerate(nose_shadow)], None, "db8278", 5, 2)
    rounded("Face", "head", (-.0017, depth(0, 1.425) + .00015, 1.425),
            (.0022, .0008, .0013), "fff9e9", n=8, m=4)
    mouth(a)


def eye(a, s):
    size = a.scale
    cx, z0 = .0675, 1.4675
    rx = .0442
    iris_x = .0622
    iris_y = 1.471
    iris_w = (.0222 if a.name in ("狂燧", "智乐美") else .0240) * size
    iris_h = (.0308 if a.name == "极墨" else .0320) * size
    ink = mix(INK, a.pupil, .25)

    def limits(x, e):
        u = clamp((x - cx) / rx, -1, 1)
        h = max(.0, 1 - u * u) ** .78
        line = z0 + a.slope * u + .0015 * u * u
        bottom = line - size * (.021 - .002 * u) * h
        top = line + size * (.0275 + .005 * u) * h
        if e == "blink":
            bottom = top = line - .0115 + .0055 * u * u
        elif e == "smile":
            bottom += .0069 * h
            top -= .0032 * h
        elif e == "angry":
            top += (-.006 + .011 * u) * h
            bottom += .0032 * h
        elif e == "sad":
            top += (-.006 - .007 * u) * h
            bottom += .0008 * h
        elif e == "surprise":
            top += .010 * h
            bottom -= .004 * h
        return bottom, top

    def place(x, z, offset, e, hidden=False):
        # 所有眼片同用一套眼睑变形，眼球始终在眼眶内。
        y = depth(x, z) + offset
        if hidden and e == "blink":
            y -= .009
        return x * s, y, z

    def sclera(u, v):
        x = cx + (u * 2 - 1) * rx
        return lambda e: place(x, lerp(*limits(x, e), v), .00137, e, True)

    def sclera_color(u, v):
        return grad([(0, "fff6f3"), (.47, "fffcfc"), (.77, "fef9f8"),
                     (.9, "ddc4cf"), (1, "c9a5bb")], v)
    patch("Face", "head", 24, 5, sclera, sclera_color, reverse=s < 0)

    def iris_position(x, z, layer, e):
        lo, hi = limits(x, "")
        u = clamp((z - lo) / max(.0001, hi - lo))
        z2 = lerp(*limits(x, e), u)
        return place(x, z2, layer, e, True)

    def iris(u, v):
        k = u * 2 - 1
        x = iris_x + iris_w * k
        span = iris_h * sqrt(max(.0004, 1 - k * k))
        lo, hi = limits(x, "")
        z = lerp(max(lo, iris_y - span), min(hi, iris_y + span), v)
        return lambda e: iris_position(x, z, .00247, e)

    def color(u, v):
        edge = abs(u - .5) * 2
        c = grad([(0, ink), (.057, a.pupil), (.13, a.light),
                  (.32, a.eye), (.56, mix(a.pupil, a.eye, .57)),
                  (.81, a.pupil), (1, ink)], v)
        return mix(c, ink, smooth((edge - .76) / .21))
    patch("Face", "head", 26, 14, iris, color, reverse=s < 0)

    def ellipse(x0, y0, w, h, depth_offset, c, resolution=10, lean=0):
        def shape(u, v):
            k = u * 2 - 1
            x = iris_x + x0 + k * w
            z = iris_y + y0 + h * sqrt(max(.0001, 1 - k * k)) * (2 * v - 1) + lean * k
            return lambda e: iris_position(x, z, depth_offset, e)
        patch("Face", "head", resolution, 3, shape, c, reverse=s < 0)

    # 椭圆瞳孔、金色下弦与放射高光。
    ellipse(0, .002, .0102 * size, .0171 * size, .00319,
            lambda u, v: mix(a.pupil, ink, .6 + .38 * v), 14)
    ellipse(0, -.0128, .0041, .0017, .00356, mix(a.eye, a.light, .25), 7)
    for i in range(7):
        k = i - 3
        x = k * .0052
        y = -.0197 + k * k * .00091
        h = .0027 if i % 2 == 0 else .0017
        ellipse(x, y, .0009, h, .00365, a.light, 4, lean=.00045 * k)
    ellipse(-s * .0093, .0102, .0064, .0056, .00404, "fffeff", 11, lean=.0009 * s)
    ellipse(-s * .0034, .017, .0021, .0015, .00412, "fff9e9", 6)
    ellipse(s * .0122, -.0111, .0036, .0032, .0042, "fffeeb", 9)
    ellipse(s * .0161, -.0046, .0016, .0016, .0042, "fffacd", 5)
    ellipse(s * .0112, .0088, .0053, .0017, .00354, mix(a.eye, "ffceea", .61), 6)

    def upper(u, v):
        q = 2 * u - 1
        x = cx + q * rx
        thick = (.0011 + .0066 * u + .0027 * sin(pi * u)) * (.67 + .33 * min(1, u * 11))

        def pos(e):
            z = limits(x, e)[1]
            width = thick * (.69 if e == "blink" else 1)
            return place(x, z + (v - .28) * width, .00429, e)
        return pos
    patch("Face", "head", 26, 2, upper, lambda u, v: mix(ink, "7b4143", .35 * (1 - u)), reverse=s < 0)

    def lower(u, v):
        x = cx + (u * 2 - 1) * rx
        width = (.00018 + .00165 * (u**4 + .2 * (1 - u))) * sin(u * pi)**.25

        def pos(e):
            return place(x, limits(x, e)[0] - width * v, .00403, e, True)
        return pos
    patch("Face", "head", 23, 1, lower, lambda u, v: mix("d87375", ink, u**2), reverse=s > 0)

    def stroke(func, width, color, offset=.0046, sections=10, close=False):
        def shape(u, v):
            def f(e):
                x, z = func(u, e)
                z += (.5 - v) * at_width(u)
                return place(x, z, offset, e, close)
            return f
        at_width = width if callable(width) else lambda u: width * sin(pi * u)**.58
        patch("Face", "head", sections, 1, shape, color, reverse=s > 0)

    # 三根分开的眼尾和浅色双眼皮线。
    for index, (start, length, height, width) in enumerate([
        (.865, .016, .0034, .0069), (.972, .012, .0062, .0074),
        (.706, .013, .0078, .0037),
    ]):
        def corner(u, e):
            x = cx + start * rx
            z = limits(x, e)[1] + .0017
            return x + length * u, z + (height + (.0023 if e != "blink" else -.0020)
                                        ) * u * u - .0005 * sin(u * pi)
        stroke(corner, lambda u: width * (1 - u)**1.27, ink, sections=7)
    for index in range(2):
        def point(u, e):
            x = cx + (.60 + .18 * index) * rx
            z = limits(x, e)[0]
            return x + u * .0053, z - u * .0020
        stroke(point, lambda u: .0018 * (1 - u), "c06872", sections=4, close=True)

    def crease(u, e):
        x = cx + (1.55 * u - .85) * rx
        return x, limits(x, e)[1] + .0092 + .0020 * sin(pi * u)
    stroke(crease, .0014, "be776f", sections=15, close=True)

    def brow(u, e):
        x = .0272 + .078 * u
        z = 1.517 + .0062 * sin(pi * u) - .001 * u + .4 * a.slope * u
        if e == "angry":
            z += -.018 + .025 * u
        if e == "surprise":
            z += .011 + .003 * sin(pi * u)
        if e == "sad":
            z += .010 - .018 * u
        if e == "smile":
            z += .003 - .003 * u
        return x, z
    brow_col = mix(a.shadow, INK, .39)
    stroke(brow, lambda u: (.0027 + .0047 * sin(pi * u)**.62) * (1 - u)**.44,
           brow_col, .0028, 18)


def mouth(a):
    rest = {
        "灰数": (.0168, .0005, .0005, 1.385),
        "灯墟": (.0173, .0038, .0005, 1.385),
        "狂燧": (.0201, .0051, .0020, 1.385),
        "极墨": (.0165, -.0011, .0005, 1.385),
        "蔚湛思": (.0199, .0055, .0017, 1.384),
        "余千询": (.0177, .0034, .0007, 1.385),
        "智乐美": (.0158, -.0012, .0006, 1.385),
        "宛暗慧": (.0164, .0013, .0005, 1.384),
    }[a.name]

    def values(u, e):
        x = u * 2 - 1
        half, curve, gap, y = {
            "smile": (.0235, .0087, .0047, 1.384),
            "sad": (.0154, -.0044, .0011, 1.386),
            "angry": (.017, -.0038, .0025, 1.386),
            "surprise": (.0090, -.0010, .0188, 1.384),
            "mouth": (.0156, .0030, .018, 1.3835),
        }.get(e, rest)
        z = y + x * x * curve
        if a.name == "狂燧" and not e:
            z += .00165 * x
        return x * half, z, gap * max(.0001, (1 - x * x))**.73

    def mouth_plate(u, v):
        def f(e):
            x, z, gap = values(u, e)
            z += (v - .50) * gap
            return x, depth(x, z) + .00164, z
        return f
    patch("Face", "head", 16, 5, mouth_plate,
          lambda u, v: grad([(0, "e77972"), (.34, "fb9a92"), (.41, "873249"),
                             (.83, "601f38"), (1, "431934")], v))

    def lip(u, v):
        def f(e):
            x, z, gap = values(u, e)
            z += (.43 * gap + (v - .5) * .00205 * sin(pi * u)**.28)
            return x, depth(x, z) + .00218, z
        return f
    patch("Face", "head", 20, 1, lip, "8d4052")

    def lower(u, v):
        def f(e):
            x, z, gap = values(u, e)
            z -= .55 * gap + .003 + .0016 * sin(pi * u)**.71 * v
            return x * .68, depth(x * .68, z) + .0010, z
        return f
    patch("Face", "head", 10, 1, lower, "ffc6b5", reverse=True)
