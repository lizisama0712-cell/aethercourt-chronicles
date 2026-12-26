"""灯墟的灯花、帷纱、符文镣铐与闭锁。"""
from math import cos, pi, sin

from court import jewel, torso
from decor import box, flower, link, veil
from geometry import TAU, V, grad, ring, rounded, star, tube
from hair import hair_weight
from regalia import gild
from skeleton import arm, side


def silver(t, theta):
    return grad([(0, "292139"), (.29, "41455d"), (.59, "747e90"), (.81, "c3d1d3"), (1, "e9f5ee")],
                .5 + .5 * cos(theta + .4))


def cuffs(a):
    # 主线解除束缚时整组隐藏，内层袖口、花饰和胸针仍属于原服装。
    g = "Shackle"
    for s in (-1, 1):
        _, elbow, wrist, palm, grip = arm(1, s)
        direction = (wrist - elbow).normalized()
        bone = "elbow" + side(s)
        center = wrist - direction * .032
        tube(g, bone, [(*(center + direction * u), r) for u, r in
                       ((-.044, .043), (-.037, .047), (.021, .055), (.031, .055), (.034, .046))],
             None, silver, 18)
        for u, r in ((-.037, .048), (.026, .056)):
            tube(g, bone, [center + direction * (u - .0031), center + direction * (u + .0031)],
                 r, gild(a), sides=18)
        forward = V((.52 * s, .70, .63))
        perp = (forward - direction * direction.dot(forward)).normalized()
        cross = direction.cross(perp)
        for j in range(9):
            angle = j * TAU / 9
            out = cos(angle) * perp + sin(angle) * cross
            tan = -sin(angle) * perp + cos(angle) * cross
            path = [center + out * .054 + tan * dx + direction * dz for dx, dz in
                    ((-.010, -.013), (.0, -.018), (.010, -.005), (0, .009),
                     (-.010, -.004), (.004, -.009), (.003, .012))]
            tube(g, bone, path, .00165, "7cfce3", sides=5)
        if s < 0:
            pivot = wrist + V((-.039, .025, .016))
            rounded(g, bone, pivot, (.013, .014, .017), a.metal, n=9, m=6)
            for j in range(7):
                p = pivot + V((-.003, 0, -.019 - j * .034))
                link(g, "hook.R", p, .013, .022, .0045, silver, twist=.32 if j % 2 else 1.37)
            jewel(pivot + V((-.003, 0, -.263)), "hook.R", a, .87, group=g)
        else:
            for j in range(4):
                p = grip + V((0, .003, .012 - j * .034))
                link(g, "prop.L", p, .014, .022, .0046, silver, twist=.22 if j % 2 else -1.26)
            lock = grip + V((0, .008, -.191))
            x, y, z = lock
            ring(g, "prop.L", (x, y, z + .059), .043, .046, .010, silver,
                 n=24, sides=9, a0=-1.89, a1=1.89)
            for sx in (-1, 1):
                tube(g, "prop.L", [(x + .041 * sx, y, z + .045), (x + .041 * sx, y, z + .022)],
                     .010, silver, 9)
            box(g, "prop.L", lock, (.128, .073, .095), "3c4258", .018)
            box(g, "prop.L", lock + V((0, .036, 0)), (.114, .014, .080), a.metal, .007)
            box(g, "prop.L", lock + V((0, .045, 0)), (.106, .010, .070), "263752", .006)
            ring(g, "prop.L", (x, y + .053, z + .006), .027, .027, .0029, "72f4da", n=18, sides=5)
            rounded(g, "prop.L", (x, y + .053, z + .011), (.010, .003, .010), a.metal, n=9, m=6)
            tube(g, "prop.L", [(x, y + .055, z + .007, .004), (x, y + .055, z - .014, .008)],
                 None, a.metal, 7)
            for dx in (-.041, .041):
                for dz in (-.022, .022):
                    star(g, "prop.L", (x + dx, y + .052, z + dz), .006, .008, a.jewel, thick=.002)


def build(i, a):
    veil(i, a)
    flower("head", (.150, .142, 1.583), .048, leaf=True, angle=.31)
    flower("head", (.176, .112, 1.534), .032, leaf=True, angle=.77)
    for t, z in ((.21, 1.336), (.52, 1.241), (.79, 1.124)):
        x = .168 + .017 * sin(t * pi) - .037 * t
        y = .100 + .084 * sin(t * pi * .72)
        flower(hair_weight(z, 1), (x, y + .012, z), .023 + .010 * t, angle=.25 + t)
    # 垂挂小银链与绿松石。
    for s in (-1, 1):
        path = [torso(x * s, z, .012) for x, z in
                ((.078, 1.266), (.092, 1.221), (.086, 1.169), (.052, 1.126), (.0, 1.092))]
        tube("Metal", "chest", path, .0028, silver, 6, 3)
        for j in range(5):
            z = 1.124 + j * .021
            x = (.049 + .046 * sin(.41 * j)) * s
            rounded("Metal", "chest", torso(x, z, .015), (.0045, .004, .005), a.metal, n=6, m=4)
    jewel(torso(0, 1.103, .019), "chest", a, .87)
    cuffs(a)
