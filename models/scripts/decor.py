"""花瓣、冠饰、披肩和金属链节的共用曲面。"""
from math import cos, pi, sin

from geometry import TAU, V, interpolate, mix, patch, rounded, shade, smooth, star, tube, weights
from palette import LIT


def petal(group, bone, center, angle, radius, width, color, fold=.20, curl=.16,
          base=None, detail=5):
    x, y, z = center
    dx, dz = sin(angle), cos(angle)

    def arc(u, v):
        dist = radius * v
        r = width * sin(pi * v)**.75 * (2 * u - 1)
        h = radius * curl * v * v + width * fold * (1 - abs(2 * u - 1)) * sin(pi * v)
        return x + dist * dx + dz * r, y + h, z + dist * dz - dx * r

    def colors(u, v):
        return mix(mix(base or shade(color, .68), color, min(1, v * 1.7)),
                   "fffaf2", .34 * sin(pi * u) * sin(pi * v))
    patch(group, bone, 4, detail, arc, colors)


def flower(bone, center, r=.032, color="fff4ef", leaf=False, angle=.4):
    g = "Metal"
    x, y, z = center
    if leaf:
        for j in (-1, 0, 1):
            petal(g, bone, (x, y - .009, z), angle + j * .82, r * 1.48, r * .31,
                  "819354", curl=.31, base="365e42")
    for j in range(5):
        c = angle + j * TAU / 5
        petal(g, bone, center, c, r, r * .29, color, curl=.21, base="e9ad92")
        a0 = c + .2
        rounded(g, bone, (x + .18 * r * sin(a0), y + .17 * r, z + .18 * r * cos(a0)),
                (.035 * r, .041 * r, .049 * r), "da8840", 5, 4)
    rounded(g, bone, (x, y + .004, z), (.12 * r, .11 * r, .13 * r), LIT, 7, 4)


def link(group, bone, center, rx, rz, wire, color, twist=0, tilt=0, segments=16):
    # 交错的链环围绕竖轴旋转，保留中央通孔。
    path = []
    for j in range(segments):
        a = TAU * j / segments
        x = rx * sin(a)
        h = rz * cos(a)
        xx = x * cos(tilt) + h * sin(tilt)
        zz = h * cos(tilt) - x * sin(tilt)
        path.append((center[0] + xx * cos(twist), center[1] + xx * sin(twist), center[2] + zz))
    tube(group, bone, path, wire, color, 5, loop=True)


def box(group, bone, center, size, color, bevel=.004, rotation=0):
    """倒角设备外壳，局部绕竖轴转向。"""
    p = V(center)
    w, d, h = [q * .5 for q in size]
    b = min(bevel, w * .85, d * .85, h * .85)

    def row(u, v):
        j = round(u * 12)
        index = j // 3
        theta = (index + (j % 3) * .5) * pi * .5
        phase = (index + .5) * pi * .5
        k = round(v * 3)
        inset = (b * .75, 0, 0, b * .75)[k]
        xx = (-1 if sin(phase) < 0 else 1) * (w - b) + (b - inset) * sin(theta)
        yy = (-1 if cos(phase) < 0 else 1) * (d - b) + (b - inset) * cos(theta)
        zz = (-h, -h + b * .58, h - b * .58, h)[k]
        return p + V((xx * cos(rotation) + yy * sin(rotation), yy * cos(rotation) - xx * sin(rotation), zz))
    patch(group, bone, 12, 3, row, lambda u, v: mix(shade(color, .77), color, .44 + .49 * sin(pi * v)),
          closed=True, flat=True)
    for v in (0, 1):
        def cap(u, t):
            edge = row(u, v)
            return V((p.x, p.y, edge.z)).lerp(edge, t)
        patch(group, bone, 12, 1, cap, color, reverse=(v == 0), closed=True)


def bow(center, bone, a, width=.065, color=None, tails=.13, swing=0):
    color = color or a.dark
    x, y, z = center
    for s in (-1, 1):
        def pos(u, v):
            d = width * (.04 + .97 * u) * s
            h = width * (.15 + .33 * sin(1.8 * u)) * (2 * v - 1) + width * .31 * u + d * swing
            lift = width * (.30 * sin(pi * u) - .27 * cos(2 * pi * v) * u)
            return x + d, y + lift, z + h
        patch("Fabric", bone, 7, 4, pos, lambda u, v: mix(shade(color, .58), color, .47 + .47 * sin(pi * v)),
              reverse=s < 0)

        def tail(u, v):
            w = width * (.16 + .12 * v) * (2 * u - 1)
            q = width * (.06 + .44 * v + .08 * sin(pi * v)) * s
            h = -tails * v + .016 * v**5 * sin(pi * u)
            return x + q + w, y + .015 * sin(pi * v) - .014 * v, z + h
        patch("Fabric", bone, 6, 8, tail, lambda u, v: mix(color, shade(color, .60), .58 * sin(pi * u)),
              reverse=True)
        tube("Metal", bone, [tail(j / 8, 1) for j in range(9)], .00155, a.metal, 5)
    rounded("Fabric", bone, (x, y + .004, z), (.021, .015, .021), color, 9, 6)


def veil(i, a):
    """帷纱与兜帽共用头部轮廓，刚性前缘和后片运用不同骨权。"""
    hood = i == 7
    if hood:
        path = [
            (.00, .001, .001, -.012, 1.766, 2.78), (.07, .146, .179, -.002, 1.693, 2.68),
            (.16, .215, .227, -.008, 1.620, 2.31), (.30, .237, .266, -.023, 1.494, 2.17),
            (.44, .250, .295, -.052, 1.366, 2.16), (.60, .318, .309, -.102, 1.205, 2.18),
            (.75, .338, .288, -.135, 1.085, 1.81), (.89, .323, .230, -.177, .959, 1.48),
            (1., .326, .199, -.198, .825, 1.29),
        ]
        base = "22465b"
        low = "102336"
        embroidery = "eac077"
    else:
        path = [
            (.00, .001, .001, -.013, 1.733, 2.6), (.066, .125, .145, -.018, 1.705, 2.24),
            (.165, .195, .220, -.017, 1.628, 1.94), (.26, .222, .235, -.029, 1.515, 1.88),
            (.39, .256, .250, -.050, 1.375, 1.91), (.53, .295, .289, -.070, 1.248, 1.89),
            (.66, .322, .324, -.084, 1.115, 1.78), (.79, .327, .299, -.110, .936, 1.65),
            (.91, .303, .261, -.135, .798, 1.58), (1., .322, .236, -.142, .671, 1.54),
        ]
        base = "f6eeee"
        low = "b4b8d5"
        embroidery = "e4b465"

    def point(u, v):
        x, y, d, z, extent = interpolate(path, v)
        angle = (u * 2 - 1) * extent
        fold = .012 * cos(9 * angle + .45 * sin(v * TAU)) * smooth(v * 2)
        dx = (x + fold) * sin(angle)
        dy = d - (y + fold) * cos(angle)
        dz = z + .06 * v**3 * cos(3 * angle) + .025 * v * v * sin(5 * angle + .5)
        if hood:
            dz += .08 * v**1.6 * abs(2 * u - 1)**3
            dy += .015 * sin(pi * v)
        return dx, dy, dz

    def weight(u, v):
        z = point(u, v)[2]
        if z > 1.37:
            return "head"
        return weights("head", "mane", smooth((1.37 - z) / .25))

    def color(u, v):
        angle = (u * 2 - 1) * interpolate(path, v)[4]
        sh = .29 - .16 * cos(9 * angle + .45 * sin(v * TAU)) + .13 * v
        if u < .036 or u > .964:
            sh *= .62
        return mix(base, low, sh)
    patch("Fabric", weight, 52, 26, point, color, reverse=False)
    for edge in (0, 1):
        for offset, r in ((.0, .005), (.020, .0021)):
            u = offset if edge == 0 else 1 - offset
            ring_points = [point(u, j / 68) for j in range(69)]
            tube("Metal", lambda t: weight(u, t), ring_points, r, embroidery, 6)
        for j in range(10):
            v = (j + .8) / 11.05
            u = .011 if edge == 0 else .989
            x, y, z = point(u, v)
            k = weight(u, v)
            star("Metal", k, (x, y + .005, z), .008, .015, embroidery, thick=.004, bright=LIT)
            if hood and j > 3:
                for s in (-1, 1):
                    petal("Metal", k, (x, y + .004, z), s * .64, .019, .0042, embroidery)
    for v, r in ((1, .0042), (.972, .0022)):
        tube("Metal", lambda t: weight(t, v), [point(j / 110, v) for j in range(111)],
             r, embroidery, 6)
    for j in range(15):
        u = (j + 1) / 16
        x, y, z = point(u, .932)
        b = weight(u, .932)
        star("Metal", b, (x * 1.013, y - .006, z), .012, .026, embroidery, thick=.004, bright=LIT)
    if not hood:
        for s in (-1, 1):
            u = .50 + .12 * s
            pts = []
            for j in range(29):
                t = j / 28
                x, y, z = point(u + .025 * s * sin(t * TAU), .15 + .79 * t)
                pts.append((x * 1.015, y - .008, z))
            tube("Metal", lambda t: weight(u, .15 + .79 * t), pts, .002, embroidery, 5)
        x, y, z = point(.5, .535)
        b = weight(.5, .535)
        star("Metal", b, (x, y - .009, z), .059, .112, embroidery, thick=.010, bright=LIT, slope=.444)
        star("Metal", b, (x, y - .018, z), .021, .041, a.jewel, thick=.006, inner=.71, slope=.444)
