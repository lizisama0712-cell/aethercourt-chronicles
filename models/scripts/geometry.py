"""模型基本曲面、笔触、渐变与骨骼权重。局部坐标依次为横向、朝镜头、向上。"""
from functools import lru_cache
from math import cos, pi, sin

import bpy
import numpy as np
from mathutils import Vector

TAU = 2 * pi
EXPRESSIONS = ("smile", "angry", "sad", "surprise", "blink", "mouth")
GROUPS = {}
V = Vector


def bpoint(p):
    return V((p[0], -p[1], p[2]))


def clamp(x, a=0.0, b=1.0):
    return max(a, min(b, x))


def smooth(x):
    x = clamp(x)
    return x * x * (3 - 2 * x)


def lerp(a, b, x):
    return a + (b - a) * x


def interpolate(items, t):
    """自定义截面之间用三次 Hermite 插值，保留转折处轮廓。"""
    if t <= items[0][0]:
        return items[0][1:]
    if t >= items[-1][0]:
        return items[-1][1:]
    for i in range(len(items) - 1):
        a, b = items[i:i + 2]
        if a[0] <= t <= b[0]:
            p = items[max(0, i - 1)]
            q = items[min(len(items) - 1, i + 2)]
            dt = b[0] - a[0]
            f = (t - a[0]) / dt
            r = f * (1 - f)
            return tuple(
                lerp(a[k], b[k], smooth(f))
                + r * dt * (
                    (1 - f) * (b[k] - p[k]) / (b[0] - p[0])
                    - f * (q[k] - a[k]) / (q[0] - a[0])
                )
                for k in range(1, len(a))
            )


@lru_cache(None)
def _col(hexadecimal):
    raw = hexadecimal.replace("#", "")
    return tuple(int(raw[i:i + 2], 16) / 255 for i in (0, 2, 4))


def col(c):
    return _col(c) if isinstance(c, str) else c


def mix(a, b, t):
    u = clamp(t)
    return tuple(lerp(x, y, u) for x, y in zip(col(a), col(b)))


def shade(a, amount=1):
    return tuple(clamp(x * amount) for x in col(a))


def grad(stops, t):
    if t <= stops[0][0]:
        return col(stops[0][1])
    for i in range(1, len(stops)):
        a, co = stops[i - 1]
        b, cn = stops[i]
        if t <= b:
            return mix(co, cn, (t - a) / (b - a))
    return col(stops[-1][1])


def weights(a, b, t):
    if t < .0001:
        return a
    if t > .9999:
        return b
    return {a: 1 - t, b: t}


def at(v, *args):
    return v(*args) if callable(v) else v


class Surface:
    """同种材质并成单个可编辑网格。每个曲面保留自己的拓扑与顶点权重。"""

    def __init__(self, name):
        self.name = name
        self.points = []
        self.colors = []
        self.faces = []
        self.bones = {}
        self.morphs = {}
        self.crisp = []

    def vertex(self, p, c, bone):
        index = len(self.points)
        if callable(p):
            base = p("")
            self.morphs[index] = [bpoint(p(e)) for e in EXPRESSIONS]
            p = base
        self.points.append(bpoint(p))
        self.colors.extend((*col(c), 1.0))
        if isinstance(bone, str):
            self.bones.setdefault(bone, {}).setdefault(1.0, []).append(index)
        else:
            for b, w in bone.items():
                self.bones.setdefault(b, {}).setdefault(round(w, 4), []).append(index)
        return index

    def polygon(self, row, flat=False):
        if flat:
            self.crisp.append(len(self.faces))
        self.faces.append(row)

    def grid(self, rows, cyclic_x=False, cyclic_y=False, reverse=False, sharp=False):
        n = len(rows[0])
        m = len(rows)
        for j in range(m if cyclic_y else m - 1):
            a, b = rows[j], rows[(j + 1) % m]
            for i in range(n if cyclic_x else n - 1):
                k = (i + 1) % n
                points = (a[i], a[k], b[k], b[i])
                self.polygon(points[::-1] if reverse else points, sharp)

    def create(self, rig):
        mesh = bpy.data.meshes.new(self.name)
        mesh.from_pydata(self.points, [], self.faces)
        mesh.update()
        smooths = np.ones(len(mesh.polygons), dtype=np.bool_)
        smooths[self.crisp] = False
        mesh.polygons.foreach_set("use_smooth", smooths)
        colors = mesh.color_attributes.new("Pigment", "BYTE_COLOR", "POINT")
        colors.data.foreach_set("color_srgb", np.asarray(self.colors, dtype=np.float32))
        mesh.color_attributes.active_color = colors
        mesh.color_attributes.render_color_index = 0
        obj = bpy.data.objects.new(self.name, mesh)
        bpy.context.collection.objects.link(obj)
        for name, w in self.bones.items():
            vg = obj.vertex_groups.new(name=name)
            for value, ids in w.items():
                vg.add(ids, value, "REPLACE")
        obj.parent = rig
        obj.modifiers.new("Skin", "ARMATURE").object = rig
        mat = bpy.data.materials.new(self.name)
        mat.use_nodes = True
        nodes = mat.node_tree.nodes
        vertex = nodes.new("ShaderNodeVertexColor")
        vertex.layer_name = "Pigment"
        vertex.location = (-650, 250)
        shader = nodes.get("Principled BSDF")
        shader.inputs["Roughness"].default_value = .68
        shader.inputs["Specular IOR Level"].default_value = .16
        mat.node_tree.links.new(vertex.outputs["Color"], shader.inputs["Base Color"])
        mesh.materials.append(mat)
        if self.morphs:
            obj.shape_key_add(name="Basis")
            for index, name in enumerate(EXPRESSIONS):
                key = obj.shape_key_add(name=name)
                for vertex_id, positions in self.morphs.items():
                    key.data[vertex_id].co = positions[index]
            obj.data.shape_keys.name = "Facial expressions"
        return obj


def group(name):
    if name not in GROUPS:
        GROUPS[name] = Surface(name)
    return GROUPS[name]


def patch(name, bone, dx, dy, point, color, reverse=False,
          closed=False, flat=False):
    g = group(name)
    rows = []
    for j in range(dy + 1):
        v = j / dy
        row = []
        for i in range(dx + (0 if closed else 1)):
            u = i / dx
            row.append(g.vertex(point(u, v), at(color, u, v), at(bone, u, v)))
        rows.append(row)
    g.grid(rows, cyclic_x=closed, reverse=reverse, sharp=flat)


def rounded(name, bone, center, radii, c, n=14, m=9, roll=0, tilt=0, flat=False):
    x, y, z = center
    rx, ry, rz = radii
    cr, sr = cos(roll), sin(roll)
    ct, st = cos(tilt), sin(tilt)

    def position(u, v):
        t = (v - .5) * (pi - .006)
        a = rx * sin(u * TAU) * cos(t)
        b = ry * cos(u * TAU) * cos(t)
        h = rz * sin(t)
        a, h = a * cr + h * sr, h * cr - a * sr
        return x + a, y + b * ct + h * st, z + h * ct - b * st

    patch(name, bone, n, m, position, c, closed=True, flat=flat)


def lathe(name, bone, profile, c, n=24, distort=None, flat=False):
    """逐圈构建衣饰等曲面。截面格式为高度、半宽、半深、中心深度、中心横坐标。"""
    g = group(name)
    array = []
    for j, row in enumerate(profile):
        z, rx, ry, cy, cx = (*row, 0, 0)[:5]
        indices = []
        v = j / (len(profile) - 1)
        for i in range(n):
            a = i / n * TAU
            p = (cx + rx * sin(a), cy + ry * cos(a), z)
            if distort:
                p = distort(p, a, v)
            indices.append(g.vertex(p, at(c, a, v), at(bone, a, v)))
        array.append(indices)
    g.grid(array, True, reverse=profile[-1][0] < profile[0][0], sharp=flat)


def spline(control, steps=3, loop=False):
    """插值三维位置和可变半径，起止点允许不等距。"""
    n = len(control)
    samples = []
    for i in range(n if loop else n - 1):
        a = control[(i - 1) % n if loop else max(0, i - 1)]
        b = control[i]
        c = control[(i + 1) % n]
        d = control[(i + 2) % n if loop else min(n - 1, i + 2)]
        for j in range(steps):
            t = j / steps
            samples.append(tuple(
                q + t * .5 * (
                    r - p + t * (2 * p - 5 * q + 4 * r - s + t * (3 * q - p - 3 * r + s))
                ) for p, q, r, s in zip(a, b, c, d)
            ))
    if not loop:
        samples.append(control[-1])
    return samples


def bases(points, axis=None, normal=None, loop=False):
    """计算沿曲线平行运输的局部截面基，避免肘部和发梢突变扭曲。"""
    prev = None
    n = len(points)
    for i, p in enumerate(points):
        a = points[(i - 1) % n if loop else max(0, i - 1)]
        b = points[(i + 1) % n if loop else min(n - 1, i + 1)]
        w = (V(b[:3]) - V(a[:3])).normalized()
        if normal is not None:
            u = V(at(normal, i / (n - 1))).cross(w)
        else:
            u = V(at(axis, i / (n - 1))) if axis is not None else prev or V((1, 0, 0))
            u = u - w * u.dot(w)
        if u.length < .02:
            u = w.orthogonal()
        u.normalize()
        if prev is not None and u.dot(prev) < -.5:
            u = -u
        prev = u
        yield u, w.cross(u).normalized(), w


def tube(name, bone, control, r, c, sides=7, steps=1, loop=False,
         axis=None, normal=None, flat=False, caps=True):
    g = group(name)
    pts = spline(control, steps, loop) if steps > 1 else control
    arr = []
    for i, (u, v, w) in enumerate(bases(pts, axis, normal, loop)):
        t = i / (len(pts) - 1)
        line = pts[i]
        p = V(line[:3])
        base = at(r, t) if r is not None else line[3]
        if isinstance(base, (tuple, list)):
            rx, ry = base
        else:
            rx = base
            ry = line[4] if len(line) > 4 else base
        rx, ry = max(.00004, rx), max(.00004, ry)
        row = []
        for j in range(sides):
            a = j * TAU / sides
            pt = p + u * (sin(a) * rx) + v * (cos(a) * ry)
            row.append(g.vertex(pt, at(c, t, a), at(bone, t)))
        arr.append(row)
    g.grid(arr, cyclic_x=True, cyclic_y=loop, sharp=flat)
    if not loop and caps:
        g.polygon(tuple(arr[0]), True)
        g.polygon(tuple(reversed(arr[-1])), True)


def ring(name, bone, center, rx, rz, width, c, n=32, sides=6, tilt=0,
         roll=0, a0=0, a1=TAU, flat=False):
    """竖直圆环，tilt 为 π/2 时为水平环。"""
    points = []
    loop = abs(a1 - a0 - TAU) < .0001
    for i in range(n if loop else n + 1):
        a = lerp(a0, a1, i / n)
        x = rx * sin(a)
        h = rz * cos(a)
        z = h * cos(roll) - x * sin(roll)
        x = h * sin(roll) + x * cos(roll)
        points.append((center[0] + x, center[1] + z * sin(tilt), center[2] + z * cos(tilt)))
    tube(name, bone, points, width, c, sides, loop=loop, flat=flat)


def star(name, bone, center, rx, rz, c, points=4, inner=.33, twist=0,
         thick=.005, bright=None, slope=0):
    """折面星与宝石。"""
    g = group(name)
    x, y, z = center
    front = g.vertex((x, y + thick, z), bright or c, bone)
    back = g.vertex((x, y - thick, z), shade(c, .67), bone)
    row = []
    for i in range(2 * points):
        a = pi * i / points + twist
        r = inner if i % 2 else 1
        row.append(g.vertex((x + r * rx * sin(a), y + slope * r * rz * cos(a), z + r * rz * cos(a)),
                            shade(c, .84 + .16 * cos(a)), bone))
    for i, cur in enumerate(row):
        prev = row[i - 1]
        g.polygon((cur, prev, front), True)
        g.polygon((prev, cur, back), True)


def scroll(name, bone, center, rx, rz, c, r=.002, count=1, sign=1, angle=0):
    points = []
    for i in range(23):
        t = i / 22
        a = t * TAU * count * sign + angle
        points.append((center[0] + rx * cos(a) * (1 - .93 * t), center[1],
                       center[2] + rz * sin(a) * (1 - .93 * t), r * (1 - .65 * t)))
    tube(name, bone, points, None, c, 5)
