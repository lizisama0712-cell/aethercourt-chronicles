"""极墨的观测阵列。四枚独立的光学菱镜与制图笔共用仪表配色。"""
from math import cos, pi, sin

from court import jewel
from geometry import V, mix, patch, ring, rounded, smooth, star, tube, weights
from hair import lock
from palette import LIT
from regalia import drop, gild
from skeleton import arm, lens, side

COLORS = ("76fbff", "ffb9ff", "ffdc74", "8dc7ff")


def fringe(a):
    for j in range(3):
        q = j / 2
        lock(a, [
            (.041 - .035 * q, .026, 1.692, .008, .004),
            (.015 - .052 * q, .085, 1.682 - .003 * q, .047, .019),
            (-.020 - .056 * q, .153 - .024 * q, 1.629, .043, .021),
            (-.037 - .059 * q, .165 - .025 * q, 1.560, .029, .015),
            (-.063 - .068 * q, .158 - .049 * q, 1.533 + .012 * q, .021, .009),
            (-.117 - .068 * q, .113 - .041 * q, 1.504 + .022 * q, .0004, .0003),
        ], (-.33, 1, .13), high=.55, base=mix(a.hair, "6b52ce", .21 * q),
            end=mix(a.tip, a.hair, .68))
    lock(a, [
        (.053, .064, 1.679, .003, .003), (.019, .139, 1.632, .023, .013),
        (.008, .176, 1.583, .025, .012), (-.015, .176, 1.534, .016, .008),
        (-.019, .164, 1.475, .007, .004), (-.041, .154, 1.445, .0005, .0003),
    ], high=.42)
    for j in (-1, 1):
        s = float(j)
        lock(a, [
            (.041 * s, .026, 1.694, .007, .004),
            (.104 * s, .062, 1.655, .048, .024),
            (.141 * s, .077, 1.589, .042, .019),
            (.172 * s, .054, 1.500, .030, .014),
            (.202 * s, .036, 1.444, .009, .005), (.215 * s, .017, 1.487, .0004, .0003),
        ], (.61 * s, 1, .23), high=.53)
        lock(a, [
            (.079 * s, .120, 1.624, .007, .004), (.130 * s, .120, 1.559, .018, .013),
            (.137 * s, .099, 1.475, .020, .011), (.128 * s, .095, 1.427, .010, .006),
            (.106 * s, .117, 1.391, .0004, .0003),
        ], normal=(.49 * s, 1, .24), high=.42)
    lock(a, [
        (.044, .029, 1.697, .003, .003), (.061, .113, 1.665, .033, .017),
        (.089, .139, 1.608, .041, .020), (.153, .095, 1.553, .033, .016),
        (.195, .039, 1.522, .007, .003), (.215, -.024, 1.538, .0004, .0003),
    ], high=.49)
    # 单侧三枚镶钻的轨道发夹。
    for j in range(3):
        top = (.087 + .028 * j, .173 - .026 * j, 1.651 - .048 * j)
        x, y, z = top
        tube("Metal", "head", [(x - .018, y - .002, z), (x + .018, y - .008, z + .006),
                               (x + .052, y - .062, z + .008), (x + .081 - j * .017, y - .121, z - .004)],
             .0029, gild(a), 6, steps=3)
        jewel(top, "head", a, .68, center="dbd4ff")
    for s in (-1, 1):
        drop(a, "head", (.152 * s, .127, 1.409), 1.01, center="d2afff")


def cravat(a):
    for s in (-1, 1):
        # 挺括的翻领、观测师肩章与三层折领。
        def panel(u, v):
            x = s * (.039 + .084 * u + .024 * v)
            z = 1.222 + .092 * v - .024 * u
            y = .073 - .014 * u + .022 * sin(pi * v)
            return x, y, z
        patch("Fabric", "chest", 6, 5, panel, lambda u, v: mix(
            a.dark, a.cloth, .60 * v + .12 * u), reverse=s < 0)
        for path in ([panel(t / 8, 1) for t in range(9)], [panel(1, t / 8) for t in range(9)]):
            tube("Metal", "chest", path, .0034, gild(a), 5)
        c = (.196 * s, .091, 1.185)
        b = "arm" + side(s)
        ring("Metal", b, c, .031, .031, .0025, a.metal, n=24, sides=5)
        star("Metal", b, c, .029, .030, a.metal, points=8, inner=.36, thick=.004, bright=LIT)
        star("Glow", b, (c[0], c[1] + .006, c[2]), .009, .012, a.jewel, thick=.004)
    for j in range(3):
        def cloth(u, v):
            k = u * 2 - 1
            x = k * (.020 + .054 * v)
            z = 1.249 - .037 * j - v * .079 + .014 * abs(k) * v + .006 * cos(4 * pi * k) * v
            y = .109 + .024 * j + v * .024 + .011 * v * sin(4.5 * pi * k)
            return x, y, z
        patch("Fabric", "chest", 28, 5, cloth,
              lambda u, v: mix("fcf8ef", "aba3cd", .25 + .21 * cos(9 * u * pi)), reverse=True)
        tube("Metal", "chest", [cloth(q / 28, 1) for q in range(29)], .0018,
             "e3c58a", 5)
    jewel((0, .136, 1.250), "chest", a, 1.10, center="b6b3f6")
    # 后摆是短披风式星图，分成向两侧张开的双层燕尾。
    for s in (-1, 1):
        def outer(u, v):
            x = s * (.014 + (.158 + .208 * v) * u + .060 * sin(pi * v))
            y = -.113 - .184 * v - .028 * sin(pi * u) + .022 * v * cos(5 * pi * u)
            z = 1.214 - .665 * v + .084 * v * cos(2 * pi * u) + .095 * u * v
            return x, y, z

        def w(u, v):
            return weights("chest", "train", smooth((v - .24) / .48))
        patch("Fabric", w, 18, 11, outer,
              lambda u, v: mix(a.cloth, "161844", .38 + .21 * cos(u * 5 * pi) + .24 * v), reverse=s < 0)
        for u in (0, 1):
            tube("Metal", lambda t: w(u, t), [outer(u, j / 18) for j in range(19)], .0031, a.metal, 5)
        for v in (1, .969):
            tube("Metal", lambda t: w(t, v), [outer(j / 36, v) for j in range(37)], .0029, a.metal, 5)
        for j in range(6):
            u = .22 + .58 * (.5 + .5 * sin(j * 3.8))
            p = outer(u, .42 + .08 * j)
            star("Metal", w(u, .42 + .08 * j), (p[0], p[1] - .006, p[2]), .012, .018,
                 "debaf6", thick=.005)


def optics(a):
    g = "Heirloom"
    for j in range(4):
        p = lens(j)
        x, y, z = p
        s = 1 if x > .0 else -1
        c = COLORS[j]
        k = "lens" + str(j)
        r = .067 if j > 1 else .075
        h = .130 if j > 1 else .144

        def position(dx, dy, dz):
            angle = .19 * s if j < 2 else .35 * s
            return p + V((cos(angle) * dx + sin(angle) * dz, dy, cos(angle) * dz - sin(angle) * dx))
        # 四个端口独立绑定，棱镜的光轴在上方会聚。
        for ratio, d, radius, color in (
            (1, .0, .009, gild(a)), (.884, .001, .006, "2a2355"), (.784, .002, .0031, c)
        ):
            path = [position(dx * r * ratio, d, dz * h * ratio)
                    for dx, dz in ((0, 1), (1, 0), (0, -1), (-1, 0))]
            tube(g if ratio > .8 else "Glow", k, path, radius, color, sides=7, loop=True)
        ring(g, k, p, .049, .049, .0055, a.dark, n=24, sides=6)
        ring("Glow", k, p, .038, .038, .0034, c, n=22, sides=5)
        for sign in (-1, 1):
            star(g, k, position(0, .0, sign * h), .013, .032, a.metal,
                 twist=s * .22, thick=.008, bright=LIT)
        rounded(g, k, p, (.028, .021, .036), lambda u, v: mix(a.dark, c, .79 * v),
                n=10, m=6, flat=True)
        star("Glow", k, (x, y + .021, z), .017, .032, c, inner=.65, thick=.007, bright="ffffff")
        # 有长度的光束与镜片上的焦点，不依赖透明贴图。
        tip = position(.103 * s, .261, .191 if j < 2 else -.178)
        tube("Glow", k, [(*position(0, .022, 0), .0054), (*tip, .00045)], None,
             lambda t, phi: mix(c, "ffffff", .78 * t), 6)
        star("Glow", k, tip, .012, .019, c, thick=.003)
    # 制图笔兼作镜组控制器。
    grip = arm(3, 1)[-1]

    def pen(h):
        return grip + V((.34 * h, 0, h))
    b = "prop.L"
    tube(g, b, [(*pen(z), r) for z, r in
                ((-.255, .0004), (-.214, .009), (-.161, .013), (-.020, .013),
                 (.102, .017), (.127, .022), (.171, .001))], None,
         lambda t, theta: mix(a.dark, a.cloth, .5 + .5 * cos(theta)), 10)
    for h in (-.200, -.167, -.062, .073, .084, .101):
        tube(g, b, [pen(h - .004), pen(h + .004)], .0165, gild(a), 10)
    center = pen(.180)
    ring(g, b, center, .042, .058, .004, gild(a), n=23, sides=6, roll=.33)
    jewel(center, b, a, 1.3, group=g, swing=.33)
    star("Glow", b, pen(.25), .011, .021, a.jewel, thick=.005, twist=.33)
    for sign in (-1, 1):
        tube("Metal", b, [(*pen(.102), .006), (*(pen(.148) + V((.048 * sign, 0, 0))), .005),
                          (*(pen(.180) + V((.055 * sign, 0, 0))), .0004)], None, gild(a), 6, 3)


def build(i, a):
    cravat(a)
    optics(a)
