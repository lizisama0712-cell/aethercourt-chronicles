"""东环站的两位旅客。黑伞随独立伞骨张开，旧表停在 9 时 14 分。"""
from math import cos, pi, sin

from choir import BODY, BONE, HEAD, INK, IVORY, LIGHT, METAL, PROP
from decor import box
from geometry import TAU, V, lathe, mix, patch, ring, rounded, star, tube, weights
from skeleton import arm, torso_weight


def umbrella(a):
    grip = arm(0, 1)[-1]
    pole = "211e30"
    tube(PROP, BONE, [grip + V((0, 0, -.085)), grip + V((0, 0, .784))], .010, pole, 9)
    tube(PROP, BONE, [grip + V((0, 0, -.093)), grip + V((0, 0, .052))], .017, "563f3c", 8)
    path = []
    for j in range(12):
        t = j * pi / 11
        path.append(grip + V((.044 * (1 - cos(t)), 0, -.080 - .053 * sin(t))))
    tube(PROP, BONE, path, .016, "543a35", 7)
    for dx, dz in ((.088, -.082), (0, -.080), (0, .052), (0, .761)):
        tube(METAL, BONE, [grip + V((dx, 0, dz)), grip + V((dx, 0, dz + .014))],
             .018, a.trim, 9)
    # 仅保留两行细密刻痕，表示保存在伞柄上的两份编号。
    for j in range(2):
        for k in range(4):
            dx = (k - 1.5) * .005
            tube(METAL, BONE, [grip + V((dx, .017, -.074 + .015 * j)),
                               grip + V((dx, .017, -.068 + .015 * j))],
                 .001, IVORY, 4)
    hub = grip + V((0, 0, .745))
    for j in range(8):
        bone = "rib" + str(j)
        neighbor = "rib" + str((j + 1) % 8)

        def canopy(u, v):
            theta = (j + u) * TAU / 8
            radius = .005 + .054 * v + .012 * sin(v * pi) - .014 * sin(pi * u) * v
            height = .556 * v - .028 * sin(pi * u) * v**5
            return hub + V((radius * sin(theta), radius * cos(theta), -height))

        def weight(u, v):
            return weights(bone, neighbor, u)

        def tint(u, v):
            return mix("101121", "3d4357", .13 + .36 * (1 - v) + .37 * sin(1.47 * pi * u))

        patch(PROP, weight, 5, 8, canopy, tint, reverse=True)
        tube(PROP, bone, [canopy(0, k / 8) for k in range(9)], .002, "3b4356", 5)
        tube(METAL, lambda u: weight(u, 1), [canopy(k / 5, 1) for k in range(6)],
             .0021, a.trim, 5)
        rounded(METAL, bone, canopy(0, 1), (.0032, .0032, .007), a.trim, 6, 4)


def watch(a):
    bone = "chest"
    p = V((-.060, .150, 1.135))
    tube(METAL, bone, [p + V((0, -.022, 0)), p], .055, "78594b", 18)
    tube(METAL, bone, [p, p + V((0, .007, 0))], .049, IVORY, 24)
    ring(METAL, bone, p + V((0, .006, 0)), .051, .051, .005, a.trim, n=21, sides=6)
    ring(METAL, bone, p + V((0, 0, .061)), .010, .013, .003, a.trim, n=10, sides=5)
    for j in range(12):
        angle = j * TAU / 12
        tube(PROP, bone, [p + V((r * sin(angle), .010, r * cos(angle))) for r in (.037, .045)],
             .0017, INK, 4)
    for time, length in ((9 + 14 / 60, .026), (14 / 5, .037)):
        angle = time * TAU / 12
        tube(PROP, bone, [p + V((0, .014, 0)), p + V((length * sin(angle), .014, length * cos(angle)))],
             .0028, "4c2b27", 5)
    rounded(METAL, bone, p + V((0, .017, 0)), (.005, .003, .005), a.trim, 7, 5)
    chain = [p + V((.119 * t, -.034 * t, .059 - .042 * sin(pi * t) + .039 * t))
             for t in (j / 18 for j in range(19))]
    tube(METAL, bone, chain, .0024, a.trim, 4)


def mourner(a):
    # 雨帽窄边向下，前襟覆在雨衣外层。
    lathe(BODY, HEAD, [
        (1.579, .182, .171, -.005), (1.631, .187, .173, -.006),
        (1.704, .161, .142, -.015), (1.730, .119, .117, -.018),
        (1.718, .074, .065, -.018), (1.710, .001, .001, -.017),
    ], lambda q, t: mix(a.dark, a.coat, .28 + .14 * cos(4 * q) + .14 * t), n=18)

    def brim(u, v):
        q = TAU * u
        r = .167 + .085 * v
        return r * sin(q), r * .91 * cos(q), 1.618 - .023 * v + .021 * v * cos(2 * q)

    patch(BODY, HEAD, 24, 3, brim, a.dark, closed=True)
    tube(METAL, HEAD, [brim(j / 24, 1) for j in range(24)], .0031, a.trim, 5, loop=True)
    lathe(BODY, HEAD, [(1.612, .189, .181, -.006), (1.645, .187, .178, -.006)], "172239", 21)
    box(METAL, HEAD, (-.091, .148, 1.631), (.049, .014, .031), a.trim, .005, rotation=-.49)
    box(BODY, HEAD, (-.091, .157, 1.631), (.035, .008, .021), a.dark, .003, rotation=-.49)
    for s in (-1, 1):
        tube(BODY, HEAD, [(s * .159, -.033, 1.562, .034), (s * .156, -.039, 1.447, .030),
                          (s * .153, -.033, 1.407, .002)], None, "6d717c", 8)

        def lapel(u, v):
            x = s * (.054 + .084 * u) * (1 - .83 * v)
            return x, .089 + .051 * v + .018 * sin(pi * v) - .031 * (u * (1 - v)), 1.278 - .049 * u - .222 * v

        patch(BODY, "chest", 4, 6, lapel, "607984", reverse=s > 0)
        tube(METAL, "chest", [lapel(1, j / 9) for j in range(10)], .0023, a.trim, 5)
        for j in range(3):
            z = 1.047 - j * .040
            rounded(METAL, torso_weight(z), (.050 * s, .117, z), (.009, .006, .010), a.trim, 7, 4)
    # 两角检修单露出上衣口袋。
    box(BODY, "chest", (.112, .11, 1.107), (.091, .031, .094), a.dark, .009)
    for j in (0, 1):
        box(PROP, "chest", (.109 - .006 * j, .111 + .008 * j, 1.174 - .012 * j),
            (.073, .007, .068), "ddc7ab" if j else IVORY, .002)
    tube(METAL, "chest", [(.067, .128, 1.148), (.156, .128, 1.148)], .004, a.trim, 5)
    # 后背挡雨片和短摆。
    lathe(BODY, "pelvis", [(.689, .215, .165), (.806, .202, .141), (.907, .187, .132)],
          lambda q, v: mix(a.dark, a.coat, .48 + .32 * v + .09 * cos(8 * q)), 17)
    ring(METAL, "pelvis", (0, 0, .701), .215, .165, .003, a.trim, n=17, sides=5, tilt=pi/2)
    watch(a)
    umbrella(a)


def folded_map(a):
    x, y, z = arm(0, 1)[-1]
    tube(PROP, BONE, [(x, y, z - .069), (x, y, z + .133)], .018, "d6b485", 9)

    def page(u, v):
        return V((x + .017 + .229 * (u - .5), y + .006 - .021 * cos(3 * pi * u), z + .042 + .203 * v))

    patch(PROP, BONE, 18, 5, page, lambda u, v: mix("daba94", IVORY, .71 - .24 * cos(3 * pi * u)))
    for u in (.032, .963):
        tube(METAL, BONE, [page(u, .043), page(u, .963)], .003, a.trim, 4)
    for v in (.038, .96):
        tube(METAL, BONE, [page(j / 18, v) for j in range(19)], .003, a.trim, 5)
    for j in range(2):
        route = []
        for k in range(16):
            t = k / 15
            u = .162 + .653 * t
            v = .252 + .376 * t + .23 * j + .105 * sin(2 * pi * t)
            p = page(u, v) + V((0, .010, 0))
            route.append(p)
            if k % 5 == 0:
                rounded(PROP, BONE, p, (.009, .003, .010), "3d6083", 7, 4)
        tube(PROP, BONE, route, .004, "4283a3" if j else "59bbcb", 5)
    star(PROP, BONE, page(.27, .80) + V((0, .014, 0)), .015, .023, "bc5c3c", thick=.004)


def student(a):
    # 夜校生的毛线帽、围巾、双肩书包与站台折图。
    knit = "265765"
    lathe(BODY, HEAD, [
        (1.566, .171, .166, -.017), (1.601, .191, .186, -.010),
        (1.648, .188, .184, -.024), (1.697, .147, .149, -.04),
        (1.720, .075, .074, -.064), (1.726, .006, .006, -.076),
    ], lambda q, v: mix(knit, "618d8e", .18 + .16 * cos(15 * q) + .22 * v), n=33)
    lathe(BODY, HEAD, [(1.569, .186, .176, -.008), (1.616, .197, .190, -.013)],
          lambda q, v: mix(knit, "80a4a6", .26 + .23 * cos(19 * q)), n=42)
    rounded(BODY, HEAD, (-.005, -.083, 1.747), (.055, .055, .054), a.mark, 11, 7)
    star(METAL, HEAD, (-.086, .155, 1.597), .027, .029, IVORY, points=5, thick=.007)
    for s in (-1, 1):
        tube(BODY, HEAD, [(s * .126, -.071, 1.584, .042), (s * .157, -.106, 1.468, .054),
                          (s * .191, -.118, 1.381, .061), (s * .168, -.075, 1.326, .041),
                          (s * .129, -.072, 1.310, .002)], None, a.hair, 9, steps=2)
        ring(METAL, HEAD, (s * .174, -.114, 1.436), .061, .062, .008, a.trim, n=12, sides=4, tilt=pi/2)
        strap = [(s*x, y, z) for x, y, z in ((.130, -.166, 1.143), (.126, -.089, 1.236),
                 (.125, .018, 1.273), (.123, .088, 1.206), (.119, .093, 1.095), (.151, .013, .946))]
        tube(BODY, "chest", strap, (.020, .009), "362c41", 8, axis=(1, 0, 0))
        box(METAL, "chest", (s * .124, .105, 1.127), (.051, .012, .042), a.trim, .006)
        box(BODY, "chest", (s * .124, .113, 1.127), (.035, .008, .024), a.dark, .003)
    box(BODY, "chest", (0, -.168, 1.058), (.306, .163, .342), knit, .035)
    box(BODY, "chest", (0, -.250, 1.002), (.252, .048, .147), "173e53", .018)
    box(BODY, "chest", (0, -.244, 1.154), (.280, .047, .127), "3e7776", .018)
    star(METAL, "chest", (0, -.279, 1.154), .037, .039, IVORY, points=5, thick=.006)
    tube(METAL, "chest", [(-.103, -.272, 1.032), (.103, -.272, 1.032)], .006, a.trim, 6)
    ring(BODY, "chest", (0, .025, 1.263), .109, .093, .039, a.mark, n=19, sides=7, tilt=pi/2)
    tail = [(-.049, .122, 1.251), (-.079, .130, 1.121), (-.066, .122, .983)]
    tube(BODY, "chest", tail, (.038, .014), a.mark, 7, axis=(1, 0, 0))
    for j in range(2):
        tube(METAL, "chest", [(-.101, .139, 1.008 + j*.021), (-.039, .139, 1.008 + j*.021)],
             .004, "b75447", 4)
    for h in (1.146, 1.079, 1.012):
        rounded(METAL, torso_weight(h), (.016, .111, h), (.01, .007, .010), a.trim, 7, 5)
    folded_map(a)
