"""后发由内外两层弧面拆成独立发束，辫子采用三股穿插，不贴假纹理。"""
from math import cos, pi, sin

from geometry import TAU, lerp, mix, smooth, spline
from hair import strand, wisp


# 发束分布沿上半头骨的弧度排列。控制各自的层次、长度、波幅、卷数、收束和披散宽度。
# 编号依次是灰数、灯墟、狂燧、极墨、蔚湛思、余千询、智乐美、宛暗慧。
_SILHOUETTES = (
    (12, 716, 25, 1.42, 237, 206),
    (11, 833, 34, 1.5, 178, 161),
    (0, 0, 0, 0, 0, 0),
    (11, 761, 36, 1.46, 224, 213),
    (11, 1056, 32, 1.15, 205, 183),
    (13, 714, 45, 1.61, 259, 214),
    (12, 779, 8, .92, 178, 175),
    (0, 0, 0, 0, 0, 0),
)


def _crown(phi, part, extra=0):
    # 发根共用头旋，逐渐绕向左右两侧。最宽处补足相邻束间的空隙。
    return [
        (part, -14, 1611 + extra, 15, 7),
        (part * .54 + 47 * sin(phi), -22 - 49 * cos(phi), 1601 + extra, 23, 11),
        (92 * sin(phi), -22 - 97 * cos(phi), 1553 + extra, 25, 12),
        (107 * sin(phi), -20 - 116 * cos(phi), 1485 + extra, 23, 13),
    ]


def _main(i, a):
    count, hem, wave, cycles, spread, depth = _SILHOUETTES[i]
    part = (-3, -15, 26, 14, 18, 7, -8, -20)[i]
    for j in range(count):
        u = (2 * j + 1 - count) / count
        phi = u * 1.58
        phase = 2.02 * phi + i * .87 + .83 * sin(j * 2.3)
        sign = -1 if u < 0 else 1
        offset = sin(j * 1.95 + i * .64)
        width = (32 + 4 * offset) * (1.11 if i == 5 else 1)
        if i == 6:
            length = hem + 88 * abs(u) ** 1.7 + 33 * offset
        elif i == 4:
            length = hem + 37 * abs(u) + 31 * offset
        else:
            length = hem + 112 * abs(u) + 51 * offset + 62 * (j % 3 == 1)
        points = _crown(phi, part, 2 * offset)
        points.append((122 * sin(phi), -62 - 82 * cos(phi), 1386, 29, 16))
        n = 12 if i == 5 else 9 if i in (0, 1, 3, 4) else 6
        for k in range(1, n + 1):
            t = k / n
            q = t ** .8
            flare = smooth(t * 1.63)
            curl = TAU * cycles * t + phase
            x = lerp(122 * sin(phi), spread * u, q)
            x += wave * (.36 + .73 * q) * sin(curl) + 9 * t * offset
            y = lerp(-62 - 82 * cos(phi), -depth - 33 * offset + 24 * abs(u), q)
            y += .67 * wave * (cos(curl) - .37 * q) * flare
            z = lerp(1386, length, t) + 10 * sin(curl) * sin(pi * t)
            if i == 4:
                x += sign * 39 * q * q
            if i == 5:
                x += 12 * sign * q * sin(1.37 * curl + .72)
                y -= 24 * sin(pi * t)
            if i == 3:
                x -= 35 * t * t
            if i == 6:
                y += 12 * t
            scale = 1 - .995 * smooth((t - (.65 if i == 6 else .55)) / (.35 if i == 6 else .45))
            points.append((x, y, z, width * scale, 15 * scale))

        def outward(t):
            return (.89 * sin(phi) * (1 - .64 * t), -cos(phi) - .63 * t,
                    max(0, 1 - 3.8 * t))

        swing = sign if abs(u) > .56 else "mane"
        strand(a, points, swing, outward, steps=3, tone=.07 + .08 * offset,
               gloss=.68 + .24 * cos(phase), tip="67ddff" if i == 4 else None)
        if i in (0, 1, 3, 4, 5) and (j % 2 == 0 or abs(u) > .7):
            _undercurl(i, a, points, swing, sign, phase, offset)
        elif i == 6 and j % 2 == 0:
            _straight(a, points, swing, sign, phase)


def _straight(a, points, swing, sign, phase):
    """墨色直发加一层微亮细束，分开收尾，发丝保留下垂的重力感。"""
    edge = []
    silk = []
    for k, (x, y, z, _, _) in enumerate(points[1:]):
        t = k / (len(points) - 2)
        sway = sin(phase + 5.3 * t)
        turn = smooth((t - .68) / .32)
        xx = x + sign * (10 + sway * (4 + 18 * turn))
        yy = y - (12 + 6 * sin(phase)) * sin(pi * t ** .8)
        zz = z - (23 + 24 * cos(phase)) * turn
        r = .12 + 10.5 * sin(pi * t ** 1.3) ** .68
        silk.append((xx, yy, zz, r, r * .46))
        edge.append((xx + sign * (5 + 21 * t), yy - 8 * sway, zz + 26 * t))
    strand(a, silk, swing, (sign * .45, -1, 0), size=1, gloss=1.18, steps=3,
           root="383854", tip="585582", tone=.05)
    wisp(a, edge, swing, (sign * .43, -1, 0), radius=2.6, light=.34, steps=3)


def _undercurl(i, a, points, swing, sign, phase, offset):
    # 细束从主发缝里抽出，借独立的卷尾与不同长度打破整齐的切线。
    secondary, outer = [], []
    count = len(points[2:])
    for j, (x, y, z, width, h) in enumerate(points[2:]):
        t = j / (count - 1)
        theta = phase + TAU * t * (2.5 if i == 5 else 1.65)
        w = 1 - smooth((t - .54) / .46)
        radius = (.11 + .89 * sin(pi * t ** .76) ** .47) * (12 + 3 * offset)
        dx = (13 + 17 * t) * cos(theta) + sign * (6 + 19 * t)
        dy = 7 + 14 * w + 15 * t * sin(theta)
        dz = min(122, 61 + 67 * offset) * t ** 2
        if i == 4:
            # 中长发的可用落差较短，收住外绕曲线，避免在肩头翻成圈。
            dz *= .45
            dx *= .64
        elif i == 5:
            dx *= .75
            dz *= .66
        secondary.append((x + dx, y - dy, z + dz, radius * w + .12, radius * w * .47 + .08))
        reach = .94 if i == 4 else 1.21 if i == 5 else 1.49 if i in (1, 3) else 1.74
        outer.append((x + dx * reach, y - dy - 13 * sin(theta), z + dz + (18 if i == 4 else 45) * t))
    strand(a, secondary, swing, (sign * .38, -1, .08), size=1, steps=3,
           root=mix(a.hair, a.gleam, .16), gloss=.83, tone=-.03)
    wisp(a, outer, swing, (sign * .53, -1, 0), radius=2.4 + .7 * offset,
         light=.23, steps=3)


def _flyaway(i, a):
    for s in (-1, 1):
        if i not in (2, 7):
            reach = 1215 if i != 6 else 1123
            gap = (14, 12, 0, 15, 21, 19, 5, 0)[i]
            wisp(a, [(70 * s, -35, 1578), (107 * s, -30, 1528), ((107 + gap) * s, -46, 1452),
                     ((106 + gap) * s, -57, 1381), ((142 + gap) * s, -79, 1304),
                     ((147 + gap) * s, -97, reach + 21 * s)],
                 s, (s * .7, .8, 0), radius=2.8, light=.36)
            wisp(a, [(2, -32, 1615), (54 * s, -58, 1618),
                     (92 * s, -82, 1581), (114 * s, -92, 1512),
                     (118 * s, -99, 1481)], normal=(s * .6, -.8, .3), radius=2.1, light=.49)
        if i in (3, 4, 5):
            rise = i * 3 + 18 * s
            wisp(a, [(99 * s, -31, 1507), (121 * s, -32, 1449 + rise),
                     (146 * s, -17, 1406 + rise), (154 * s, -12, 1346 + rise),
                     (132 * s, -27, 1306 + rise), (125 * s, -54, 1259 + rise)],
                 s, (s * .3, 1, 0), radius=3.6, light=.47)


def _ponytail(a):
    # 盘向左上的扎点，金色发根到玫红发尾。每束在侧面也有独立弧线。
    for j in range(8):
        phi = (j - 3.5) * .405
        x, y = sin(phi), cos(phi)
        path = [(70 * x, -29 - 67 * y, 1396, 6, 5),
                (93 * x, -31 - 91 * y, 1426, 22, 11),
                (104 * x - 5, -36 - 103 * y, 1476, 27, 12),
                (83 * x - 27, -61 - 85 * y, 1511, 25, 13),
                (51 * x - 63, -73 - 59 * y, 1542, 18, 11),
                (-98, -89, 1568, 8, 5)]
        strand(a, path, normal=(x * .65, -.7, -.2), fade=(1390, 1100), tone=.09)
    for j in range(8):
        phi = (j - 3.5) * .39
        path = _crown(phi, 19)
        path[2:] = [(86 * sin(phi), -19 - 95 * cos(phi), 1545, 29, 14),
                    (93 * sin(phi) - 15, -24 - 108 * cos(phi), 1496, 27, 13),
                    (-52 + 51 * sin(phi), -107 - 8 * cos(phi), 1518, 21, 11),
                    (-96, -88, 1566, 12, 6)]
        strand(a, path, normal=(sin(phi) * .45, -1, .55), steps=3, size=1, gloss=.71)

    for j in range(9):
        theta = TAU * j / 9
        x, y = cos(theta), sin(theta)
        depth = -121 + 62 * y
        end = 882 + 116 * x + 73 * sin(theta * 2.72)
        wave = 38 * sin(theta * 1.31 + .64)
        path = [
            (-95, -81, 1565, 11, 8), (-124 + 19 * x, -102 + 24 * y, 1611 + 11 * x, 21, 13),
            (-174 + 33 * x, depth, 1608 - 22 * x, 30, 16),
            (-211 + 35 * x, depth - 10, 1513, 31, 19),
            (-193 + 54 * x, depth - 24 - wave, 1403 + .42 * wave, 35, 18),
            (-214 + 58 * x, depth - 45 + wave, 1283 + wave, 33, 15),
            (-231 + 35 * x, depth - 55 + wave, 1181 + wave * 1.35, 23, 13),
            (-178 + 45 * x + wave, depth - 78, (end + 1181 + 1.35 * wave) / 2, 16, 8),
            (-189 + 58 * x + wave * 1.27, depth - 136, end, .14, .1),
        ]
        strand(a, path, -1, (.4 * x, y, .36), steps=4, gloss=.78 + .17 * y,
               root=mix(a.hair, "f39361", .16 + .12 * x), tip=mix(a.tip, "e92379", .22 - .19 * y))
        if j % 2 == 0:
            wisp(a, [(xx + x * 26, yy + 28 * y, zz + 19 * cos(k * .66))
                     for k, (xx, yy, zz, _, _) in enumerate(path)], -1,
                 normal=(-.24, 1, .3), radius=3.8, light=.36, steps=4)
    wisp(a, [(-103, -77, 1567), (-139, -59, 1637), (-213, -63, 1626),
             (-254, -41, 1558), (-251, -30, 1484), (-274, -28, 1448)],
         -1, radius=3.4, light=.48)
    wisp(a, [(-117, -72, 1592), (-157, -109, 1651), (-235, -123, 1612),
             (-268, -146, 1532), (-254, -153, 1466)], -1, radius=2.4, light=.5)
    # 外层散开的粉色细束避开扎扣，给高马尾留出透气的负形。
    for k in (-1, 1):
        strand(a, [(-151, -104 + 33 * k, 1612, 3, 2),
                   (-204, -111 + 51 * k, 1584, 15, 9),
                   (-239, -113 + 62 * k, 1490, 13, 7),
                   (-252, -145 + 88 * k, 1384, 12, 6),
                   (-281, -189 + 74 * k, 1284, 11, 6),
                   (-265, -211 + 67 * k, 1186, 8, 4),
                   (-216, -227 + 53 * k, 1118, 5, 3),
                   (-207 + k * 9, -237 + 51 * k, 1053 + 50 * k, .16, .08)],
               -1, (-.37, k, .24), gloss=.94, steps=4, size=1,
               root="ffda91", tip="ff6898")
        wisp(a, [(-197, -106 + k * 36, 1587), (-243, -117 + k * 47, 1543),
                 (-256, -137 + k * 69, 1441), (-280, -176 + k * 80, 1374),
                 (-305, -195 + k * 83, 1281), (-287, -214 + k * 86, 1216),
                 (-239, -231 + k * 74, 1178)], -1, (-.5, k, .12), radius=2.8, light=.33)


def braid_path(i, s):
    if i == 0:
        return [
            (s * 95, 4, 1501, 9), (s * 109, -4, 1459, 13), (s * 109, 39, 1409, 14),
            (s * 102, 74, 1354, 13), (s * 92, 101, 1303, 12),
            (s * 86, 137, 1234, 11), (s * 88, 155, 1177, 9),
        ]
    return [
        (95, -17, 1513, 13), (113, -3, 1458, 21), (114, 35, 1399, 23),
        (131, 79, 1334, 24), (139, 114, 1261, 22), (130, 137, 1184, 20),
        (107, 148, 1112, 17), (97, 147, 1046, 12),
    ]


def _braid(i, a, s):
    # 三股闭合发束按相位先后绕出，深度方向用二倍频形成交替压叠。
    path = spline(braid_path(i, s), 8)
    rounds = 4.2 if i == 0 else 3.9
    for j in range(3):
        ctrl = []
        for k, (x, y, z, r) in enumerate(path):
            t = k / (len(path) - 1)
            theta = TAU * (j / 3 + rounds * t)
            side = sin(theta) * r * .78
            front = sin(theta * 2) * r * .48
            scale = .35 + .65 * (1 - smooth((t - .94) / .06))
            ctrl.append((x + side, y + front, z, r * .69 * scale, r * .55 * scale))
        strand(a, ctrl, s, steps=1, size=1, braid=True, gloss=1.16,
               root=mix(a.hair, a.gleam, .055 * j), tone=.07 * j)
    x, y, z, r = path[-1]
    for k in (-1, 0, 1):
        gap = 23 if i else 15
        strand(a, [
            (x, y, z + 5, 4, 3), (x + k * 4, y + 2, z - 14, 8, 5),
            (x + k * 7 + s * 8, y + k * 6, z - 42, 10, 6),
            (x + k * 11 + s * gap, y + 3, z - 76 + 13 * k, 6, 3),
            (x + k * 14 + s * gap + s * 13, y - 6, z - 98 + k * 17, .15, .1),
        ], s, steps=3, size=1, tone=.04 * k)


def _front(i, a, s):
    if i == 0 or (i == 1 and s == 1):
        _braid(i, a, s)
    if i == 2:
        _curl(a, s)
        return
    if i == 1 and s > 0:
        wisp(a, [(99, -23, 1483), (135, 24, 1435), (140, 68, 1386),
                 (122, 132, 1322), (156, 152, 1251), (151, 182, 1199)],
             1, radius=3.7, light=.3)
        return
    # 肩线之上的坐标决定头发从耳后、颈侧或兜帽内缘滑出。
    if i == 0:
        path = [(99, -48, 1491, 8, 5), (122, -18, 1420, 22, 12),
                (132, 46, 1364, 24, 13), (145, 104, 1315, 22, 12),
                (165, 122, 1256, 19, 11), (158, 127, 1197, 13, 7),
                (134, 140, 1153, 10, 6), (138, 148, 1120, .14, .09)]
    elif i == 1:
        path = [(96, -21, 1505, 8, 4), (116, 3, 1441, 26, 14),
                (105, 58, 1378, 28, 15), (89, 104, 1338, 30, 14),
                (96, 135, 1282, 26, 12), (126, 154, 1229, 22, 11),
                (118, 173, 1177, 19, 9), (73, 180, 1134, 15, 8),
                (61, 175, 1082, 9, 5), (86, 158, 1042, .15, .1)]
    elif i == 3:
        path = [(96, -26, 1505, 9, 5), (119, 1, 1443, 22, 11),
                (112, 54, 1388, 23, 12), (98, 90, 1340, 26, 14),
                (114, 122, 1281, 24, 12), (151, 129, 1223, 20, 10),
                (141, 141, 1165, 15, 8), (115, 151, 1110, 10, 6),
                (124, 139, 1059, .14, .09)]
    elif i == 4:
        path = [(98, -38, 1505, 9, 5), (119, -19, 1446, 25, 13),
                (104, 41, 1392, 26, 13), (89, 101, 1346, 30, 14),
                (118, 129, 1302, 34, 16), (166, 123, 1256, 26, 13),
                (160, 142, 1196, 18, 10), (126, 162, 1154, 12, 6),
                (146, 144, 1119, .16, .1)]
    elif i == 5:
        path = [(98, -29, 1477, 7, 5), (124, 19, 1406, 25, 13),
                (120, 82, 1354, 24, 14), (139, 105, 1316, 29, 15),
                (164, 115, 1261, 31, 15), (137, 146, 1203, 24, 12),
                (99, 169, 1137, 21, 11), (121, 163, 1080, 15, 8),
                (163, 116, 1055, 9, 4), (174, 111, 1010, .15, .08)]
    elif i == 6:
        path = [(96, -25, 1513, 8, 5), (110, -9, 1465, 16, 9),
                (101, 34, 1386, 14, 8), (108, 97, 1313, 13, 7),
                (118, 135, 1217, 11, 6), (120, 153, 1124, 8, 4),
                (128, 143, 1046, .15, .08)]
    else:
        path = [(84, 18, 1496, 10, 5), (91, 49, 1443, 19, 11),
                (84, 77, 1385, 25, 13), (109, 112, 1321, 32, 15),
                (131, 137, 1263, 31, 16), (117, 165, 1203, 29, 13),
                (81, 186, 1147, 26, 12), (96, 171, 1082, 21, 11),
                (143, 143, 1012, 16, 8), (146, 139, 958, 10, 5),
                (121, 157, 914, .15, .1)]
    for j in range(2 if i != 6 else 1):
        ctrl, wire = [], []
        for k, (x, y, z, w, h) in enumerate(path):
            t = k / (len(path) - 1)
            drift = sin((i + 1) * 1.26 + t * 8.43 + j * 2 + s)
            x += drift * t * (4 if i == 6 else 19) + j * (11 + t * (8 + 19 * drift))
            y += j * 18 * sin(pi * t) + 6 * t * s
            y -= (30 if i not in (4, 7) else 17) * smooth((1454 - z) / 129) * smooth((z - 1080) / 220)
            z += t * (s * (8 if i == 6 else 19) + 57 * j)
            ctrl.append((x * s, y, z, w * (1 - .56 * j), h * (1 - .47 * j)))
            wire.append((s * (x - w * .74 + 18 * drift * t), y + h + 5, z + 9 * t))
        strand(a, ctrl, s, (s * .34, 1, .11), steps=4, size=2 if j == 0 else 1,
               tip="69d8fc" if i == 4 else None, root=mix(a.hair, a.gleam, .085 * j),
               tone=.06 - .10 * j, gloss=.92 + .13 * j)
        if j == 0 or i in (4, 5, 7):
            wisp(a, wire, s, radius=(2.6 if i != 6 else 1.9), light=.34, steps=4)


def _curl(a, s):
    # 狂燧的两绺短卷鬓须向外绕过耳圈，右侧一绺多绕半圈。
    if s < 0:
        points = [(-96, 15, 1506, 5, 3), (-92, 47, 1464, 8, 5),
                  (-83, 66, 1419, 7, 4), (-66, 71, 1387, 5, 3),
                  (-70, 64, 1359, 3, 1.5), (-91, 53, 1348, .13, .09)]
    else:
        points = [(87, 48, 1521, 7, 4), (93, 68, 1473, 12, 6),
                  (111, 79, 1431, 10, 5), (107, 92, 1396, 8, 4),
                  (83, 101, 1363, 6, 3), (76, 104, 1336, 4, 2),
                  (94, 107, 1308, .15, .1)]
    strand(a, points, s, steps=4, gloss=1.03)
    wisp(a, [(x + s * 9, y + 7, z + 7) for x, y, z, _, _ in points],
         s, radius=2.25, light=.48)


def mane(i, a):
    if i == 2:
        _ponytail(a)
    elif i != 7:
        _main(i, a)
    for s in (-1, 1):
        _front(i, a, s)
    _flyaway(i, a)
