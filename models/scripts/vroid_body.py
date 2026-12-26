"""读取 CC0 HairSample 模板的面部、耳和双手，以议会角色的比例与骨架重建。"""
from functools import lru_cache
from hashlib import sha256
import json
from math import cos, exp, sin
from pathlib import Path
import struct
from tempfile import TemporaryDirectory

import bpy
import numpy as np

from geometry import EXPRESSIONS, col, lathe, mix, smooth, weights
from skeleton import arm, hold, side


TEMPLATE = Path(__file__).resolve().parents[1] / "atelier" / "HairSample_Female.vrm"
DIGEST = "adfd242317aaabc773f31f7fff7b013979fbb5baa47e97427a78913d9cb4e979"
LAYERS = ("FaceMouth", "FaceWhite", "FaceEyeline", "FaceEyelash", "FaceBrow",
          "FaceIris", "FaceHighlight", "FaceSkin")
PROFILES = (
    # 下颌宽、眼角斜率、眼高、眼距、嘴宽、唇角、眉角、肤色
    (1.03, .088, .685, .0000, 1.19, -.0018, .105, "fff9fc"),
    (1.09, -.04, .83, -.001, 1.12, .0010, -.044, "fff5f2"),
    (1.01, .172, .745, .0008, 1.27, .0025, .112, "ffefed"),
    (1.02, .12, .805, .0011, 1.12, -.0017, .125, "fff7ff"),
    (1.12, -.073, .889, -.0008, 1.23, .0028, -.055, "fffcff"),
    (1.08, .132, .625, .0003, 1.18, .0018, .09, "fff5fc"),
    (1.06, .048, .685, -.0012, 1.08, -.0019, .092, "fff4f3"),
    (1.045, -.025, .69, .0006, 1.12, -.0003, -.05, "fffaff"),
)


class Template:
    """仅解析经固定哈希校验的 VRM 0.0 内部对象，无需安装 VRM 插件。"""

    def __init__(self):
        raw = TEMPLATE.read_bytes()
        if sha256(raw).hexdigest() != DIGEST:
            raise ValueError("HairSample_Female.vrm 校验失败")
        size = struct.unpack_from("<I", raw, 12)[0]
        self.doc = json.loads(raw[20:20 + size])
        self.binary = memoryview(raw)[28 + size:]
        self.face = self.doc["meshes"][0]["primitives"]
        self.body = self.doc["meshes"][1]["primitives"]

    def block(self, view):
        spec = self.doc["bufferViews"][view]
        start = spec.get("byteOffset", 0)
        return self.binary[start:start + spec["byteLength"]]

    def array(self, index):
        desc = self.doc["accessors"][index]
        dtype = {5123: "<u2", 5125: "<u4", 5126: "<f4"}[desc["componentType"]]
        dims = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4}[desc["type"]]
        raw = self.block(desc["bufferView"])
        return np.frombuffer(raw, dtype=dtype, count=dims * desc["count"],
                             offset=desc.get("byteOffset", 0)).reshape(-1, dims)

    def texture(self, i):
        mat = self.doc["materials"][self.face[i]["material"]]
        tex = mat["pbrMetallicRoughness"]["baseColorTexture"]["index"]
        image = self.doc["images"][self.doc["textures"][tex]["source"]]
        with TemporaryDirectory() as d:
            path = Path(d) / (LAYERS[i] + ".png")
            path.write_bytes(self.block(image["bufferView"]))
            img = bpy.data.images.load(str(path), check_existing=False)
            img.pack()
            img.filepath = "//textures/" + path.name
        return img


@lru_cache(None)
def template():
    return Template()


def iris(i, design):
    """按角色配色计算新的虹膜纹理，瞳孔、缘环、晶体纹与返光各有独立遮罩。"""
    height = 256
    u = (np.arange(height, dtype=np.float32) + .5) / height
    width = (.214, .231, .203, .215, .233, .214, .209, .216)[i]
    x, y = np.meshgrid((u - .5) / width, (u - .509) / (.300 + (.82 - PROFILES[i][2]) * .19))
    r = np.hypot(x, y)
    theta = np.arctan2(y, x)

    def smooth(a, b, t):
        h = np.clip((t - a) / (b - a), 0, 1)
        return h * h * (3 - 2 * h)

    def blend(a, b, k):
        return np.asarray(a) + (np.asarray(b) - a) * np.clip(k, 0, 1)[..., None]

    eye = np.array(col(design.eye))
    light = np.array(col(design.light))
    dark = np.array(col(design.pupil))
    ink = dark * np.array([.46, .36, .59]) + [.015, .006, .042]
    band = np.maximum(.0, .5 - .69 * y + .38 * r)
    art = blend(dark, eye, band)
    art = blend(art, light, .8 * np.exp(-((r - .69) / .26) ** 2) * smooth(.22, -.69, y))
    # 星网状放射纹留在虹膜外侧，缩小后仍可读出上下明暗。
    flame = np.sin(theta * 21 - .8 * r + np.sin(theta * 13 + r * 4))
    flame += np.sin(theta * 38 + .4 + np.cos(theta * 16))
    art *= (1 + flame[..., None] * .07 * smooth(.33, .74, r)[..., None])
    art = blend(art, dark, .72 * smooth(-.09, .24, y - .19 * x * x))
    art = blend(art, ink, smooth(.84, .986, r))
    pupil = (.99, .89, 1.025, 1.02, .84, .96, .94, .92)[i]
    ring = np.hypot(pupil * x, y - .043)
    if i in (0, 3, 6):
        ring += (.09 if i == 0 else .035) * r * np.abs(np.sin(theta * 2))
    art = blend(art, light, .58 * np.exp(-((ring - .448) / .038) ** 2) * smooth(.3, -.28, y))
    art = blend(art, ink * .68, smooth(.434, .381, ring))
    art = blend(art, dark * 1.3, .75 * np.exp(-(x / .181) ** 2 - ((y + .122) / .14) ** 2))
    art = blend(art, light, .73 * np.exp(-((x + .14) / .44) ** 2 - ((y + .678) / .18) ** 2))
    # 下缘反光随角色主题变化，金色刻度、星点、波纹与纸页方光。
    if i == 0:
        dial = np.exp(-((r - .718) / .081) ** 4) * smooth(.93, .985, np.cos(24 * theta))
        art = blend(art, light, .76 * dial * smooth(.3, -.25, y))
    if i in (1, 4, 7):
        caustic = y + .668 - .075 * np.cos(8 * x + .6 * i) - .19 * x * x
        shine = np.exp(-(caustic / .032) ** 2) * smooth(.78, .31, np.abs(x))
        art = blend(art, [1., 1., .99], .58 * shine)
    if i in (2, 3, 5, 6):
        star = np.abs((x - .379) / .128) + np.abs((y + .338) / .139)
        art = blend(art, [1., .987, 1.], .96 * smooth(1.1, .8, star))
    for a, b, w, h, value in ((.38, -.37, .085, .046, 1.), (-.125, .08, .064, .066, .78),
                              (-.39, .47, .12, .078, .91), (.61, -.23, .056, .04, .77),
                              (-.39, -.57, .046, .042, .94), (.127, -.663, .085, .044, .92)):
        gleam = np.hypot((x - a) / w, (y - b) / h)
        art = blend(art, [1., .994, 1.], value * smooth(1.08, .8, gleam))
    alpha = smooth(1.018, .985, r)
    data = np.concatenate([np.clip(art, 0, 1), alpha[..., None]], axis=2)
    image = bpy.data.images.new("FaceIris.png", width=height * 2, height=height, alpha=True)
    image.colorspace_settings.name = "sRGB"
    image.pixels.foreach_set(np.tile(data, (1, 2, 1)).astype(np.float32).ravel())
    image.update()
    image.file_format = "PNG"
    image.filepath_raw = "//textures/FaceIris.png"
    image.pack()
    return image


def material(name, image=None, alpha=False):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.use_backface_culling = True
    tree = mat.node_tree
    shader = tree.nodes.get("Principled BSDF")
    shader.inputs["Roughness"].default_value = .85
    shader.inputs["Specular IOR Level"].default_value = .09
    if image:
        node = tree.nodes.new("ShaderNodeTexImage")
        node.image = image
        if alpha:
            mat.surface_render_method = "BLENDED"
    else:
        node = tree.nodes.new("ShaderNodeVertexColor")
        node.layer_name = "Pigment"
    node.location = (-640, 250)
    tree.links.new(node.outputs["Color"], shader.inputs["Base Color"])
    return mat


def base_mesh(name, rig, points, uv, triangles, colors):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(points.tolist(), [], triangles.tolist())
    mesh.update()
    mesh.polygons.foreach_set("use_smooth", np.ones(len(triangles), dtype=np.bool_))
    paint = mesh.color_attributes.new("Pigment", "BYTE_COLOR", "POINT")
    rgba = np.column_stack((colors, np.ones(len(colors))))
    paint.data.foreach_set("color_srgb", rgba.astype(np.float32).ravel())
    mesh.color_attributes.active_color = paint
    mesh.color_attributes.render_color_index = 0
    tex = mesh.uv_layers.new(name="UVMap")
    uv = uv.copy()
    uv[:, 1] = 1 - uv[:, 1]
    tex.data.foreach_set("uv", uv[triangles.ravel()].astype(np.float32).ravel())
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.parent = rig
    obj.modifiers.new("Skin", "ARMATURE").object = rig
    return obj


def reshape(p, i, layer):
    jaw, tilt, height, spacing, width, smile, brow, _ = PROFILES[i]
    x = .000338 - p[:, 0]
    z = p[:, 1] - .0253
    y = p[:, 2] * .949 + .007
    a = np.abs(x)
    h = z - 1.455
    front = np.clip((-y - .018) * 50, 0, 1)
    eyes = np.exp(-((a - .043) / .044) ** 8 - (h / .036) ** 8) * front
    lips = np.exp(-(a / .033) ** 4 - ((z - 1.399) / .023) ** 4) * front
    cheeks = np.exp(-((z - 1.404) / .042) ** 2) * front
    xx = x * (1 + (jaw - 1) * cheeks + (width - 1) * lips)
    xx += np.sign(x) * spacing * eyes
    zz = z + ((a - .042) * tilt + h * (height - 1)) * eyes
    asymmetry = (0, .0002, .0021, 0, .0004, -.00085, .00015, -.00028)[i]
    zz += (smile + np.sign(x) * asymmetry) * lips * (a / .016) ** 2
    # 虹膜保持竖直，避免与眦角一起倾斜。眉与眼独立变化。
    eye = np.isin(layer, (5, 6))
    zz[eye] = z[eye] - h[eye] * .48 * (1 - height) - .00144
    brow_mask = layer == 4
    brow_x = (-.0051, .0008, -.003, -.0048, .0025, -.0027, -.0049, -.0022)[i]
    brow_z = (-.010, -.011, -.006, -.009, -.009, -.012, -.0093, -.0105)[i]
    xx[brow_mask] += np.sign(x[brow_mask]) * brow_x
    thickness = (1.17, 1.11, 1.16, 1.27, 1.07, 1.08, 1.22, 1.13)[i]
    zz[brow_mask] = 1.490 + (z[brow_mask] - 1.490) * thickness + (a[brow_mask] - .043) * brow + brow_z
    y[brow_mask] -= .0017 - .66 * brow_x
    # 调整颧骨的宽度与下颌的收束，保留鼻背的侧面轮廓。
    contour = (.016, .03, -.022, -.014, .054, .001, .006, -.015)[i]
    xx += x * contour * np.exp(-((z - 1.419) / .032) ** 2) * np.clip(a / .055, 0, 1) * front
    chin = np.exp(-((z - 1.363) / .028) ** 2) * front
    zz -= chin * (.005, .003, .004, .005, .002, .005, .004, .004)[i]
    y -= .003 * chin
    return np.column_stack((xx, y, zz))


def ink(poses, ids, i):
    """下眼睑和唇线使用原网格的拓扑锚点，表情变化时随面部贴合。"""
    ribbons = []
    faces = []
    color = []
    start = len(ids)
    anchor = {v: j for j, v in enumerate(ids)}

    def ribbon(path, tint, sizes, depth=.001):
        nonlocal start
        n = len(path)
        path = np.asarray(path).transpose(1, 0, 2)
        # 每一帧单独计算法向，下眼睑在惊讶和眨眼间保持笔触等宽。
        d = np.gradient(path, axis=1)
        side = np.stack((-d[..., 2], d[..., 1] * 0, d[..., 0]), axis=-1)
        side *= (np.asarray(sizes) / np.maximum(np.linalg.norm(side, axis=-1), 1e-6))[..., None]
        path[:, :, 1] -= depth
        ribbons.append(np.stack((path - side, path + side), axis=2).reshape(len(poses), n * 2, 3))
        color.extend([col(tint)] * n * 2)
        for j in range(n - 1):
            a = start + 2 * j
            faces.extend([(a, a + 2, a + 1), (a + 1, a + 2, a + 3)])
        start += n * 2

    for s, lower, upper in (
        (1, (1948, 1950, 1952, 1957, 1958, 1960, 1963, 1966, 1969, 1973, 1976, 1977),
         (2010, 2007, 2004, 2001, 1998, 1995, 1992, 1988, 1984, 1981)),
        (-1, (2084, 2081, 2079, 2078, 2075, 2072, 2067, 2064, 2058, 2055, 2054, 2045),
         (2099, 2101, 2103, 2069, 2061, 2052, 2048, 2046, 2044, 2043)),
    ):
        rim = [poses[:, anchor[j]] for j in lower]
        lid = [poses[:, anchor[j]] for j in upper]
        dark = ("592738", "6e3036", "491723", "42213d", "442044", "5c293e", "422337", "493447")[i]
        ribbon(rim, dark, np.array([.03, .09, .125, .15, .24, .27, .34, .38, .47, .55, .62, .05]) * .001,
               .0013)
        for key, shift, drop in ((5, .001, .0016), (6, .0016, .002), (7, .0018, .0026), (8, .0025, .0026)):
            p = rim[key]
            ribbon([p, p + [s * shift * .6, 0, -drop * .62], p + [s * shift, .0001, -drop]],
                   dark, [.00052, .00028, .00002], .0016)
        wing = (.009, .006, .013, .010, .008, .010, .011, .009)[i]
        edge = lid[-1]
        ribbon(lid[-4:] + [edge + [s * wing * .46, -.0003, .001], edge + [s * wing, 0, .004]],
               "33152c", [.0001, .0008, .0011, .0016, .0010, .00008], .0028)
        for key, dx, dz in ((5, .0026, .0057), (6, .0048, .0066), (7, .0067, .0072), (8, .0087, .0067)):
            p = lid[key]
            ribbon([p, p + [s * dx * .51, -.0004, .0029], p + [s * dx, -.0009, dz]],
                   "39182a", [.00105, .00069, .000015], .003)
    lip = [poses[:, anchor[j]] for j in (
        1547, 1548, 1550, 1553, 1554, 1557, 1560, 1563, 1567, 1573, 1575, 1577, 1579, 1581,
        1582, 1584, 1586)]
    ribbon(lip, "833147", [.00012] + [.00056] * (len(lip) - 2) + [.00012], .00078)
    return np.concatenate(ribbons, axis=1), np.asarray(faces), np.asarray(color)


def portrait(rig, i, design):
    src = template()
    ref = src.face[0]
    groups = [src.array(s["indices"]).reshape(-1, 3) for s in src.face[:9]]
    indices, remap = np.unique(np.concatenate(groups).ravel(), return_inverse=True)
    xyz = src.array(ref["attributes"]["POSITION"])[indices]
    uv = src.array(ref["attributes"]["TEXCOORD_0"])[indices]
    slots = np.concatenate([np.full(len(g), min(j, 7), dtype=np.int32) for j, g in enumerate(groups)])
    colors = np.ones_like(xyz)
    tris = remap.reshape(-1, 3)
    skin = np.unique(tris[slots == 7])
    x, z, y = xyz[skin].T
    a = np.abs(x - .000338)
    cheek = np.exp(-((a - .048) / .026) ** 2 - ((z - 1.463) / .022) ** 2)
    mouth = np.exp(-(a / .017) ** 4 - ((z - 1.4209) / .0036) ** 2)
    contour = np.exp(-((a - .074) / .021) ** 2 - ((z - 1.458) / .08) ** 2)
    skin_color = np.ones((len(skin), 3)) * col(PROFILES[i][-1])
    skin_color -= np.outer(cheek, [0, .094, .049]) + np.outer(contour, [.015, .069, .042])
    skin_color -= np.outer(mouth, [.059, .316, .217])
    colors[skin] = skin_color
    colors[tris[slots == 2]] = mix("311425", design.shadow, .16)
    colors[tris[slots == 3]] = mix("2b1620", design.shadow, .11)
    colors[tris[slots == 4]] = mix("552d39", design.shadow, .70)
    # 仅挪动鼻尖附近的 UV，以减轻极近景正脸的竖向重色。
    nose = np.exp(-(a / .009) ** 4 - ((z - 1.445) / .011) ** 4)
    uv[skin, 0] += .0022 * nose
    layer_id = np.zeros(len(xyz), dtype=np.int32)
    layer_id[tris.ravel()] = np.repeat(slots, 3)
    poses = [reshape(xyz, i, layer_id)]
    for ix in (1, 0, 3, 4, 12, 29):
        delta = src.array(ref["targets"][ix]["POSITION"])[indices]
        # 约束嘴角夸张形变，模拟说话肌肉的牵拉幅度。
        force = {1: .84, 0: .49, 3: .63, 4: .85, 12: 1., 29: .87}[ix]
        span = np.clip((1.468 - xyz[:, 1]) / .023, 0, 1)
        poses.append(reshape(xyz + delta * (1 + (force - 1) * span[:, None]), i, layer_id))
    lines, strips, tints = ink(np.asarray(poses), indices, i)
    poses = np.concatenate((poses, lines), axis=1)
    uv = np.vstack((uv, np.tile([.25, .625], (len(tints), 1))))
    tris = np.vstack((tris, strips))
    slots = np.concatenate((slots, np.full(len(strips), 1, dtype=np.int32)))
    colors = np.vstack((colors, tints))
    obj = base_mesh("Face", rig, poses[0], uv, tris, colors)
    for j, layer in enumerate(LAYERS):
        image = iris(i, design) if j == 5 else src.texture(j)
        mat = material(layer, image, j in (2, 3, 4, 5, 6))
        obj.data.materials.append(mat)
    obj.data.polygons.foreach_set("material_index", slots)
    obj.vertex_groups.new(name="head").add(list(range(len(poses[0]))), 1, "REPLACE")
    obj.shape_key_add(name="Basis")
    for key, coords in zip(EXPRESSIONS, poses[1:]):
        shape = obj.shape_key_add(name=key)
        shape.data.foreach_set("co", coords.astype(np.float32).ravel())


def hands(rig, i):
    src = template()
    ref = src.body[2]
    xyz = src.array(ref["attributes"]["POSITION"])
    fore = src.array(src.body[0]["indices"]).reshape(-1, 3)
    fore = fore[np.abs(xyz[fore, 0]).min(axis=1) > .45]
    fingers = src.array(ref["indices"]).reshape(-1, 3)
    indices, remap = np.unique(np.vstack((fore, fingers)).ravel(), return_inverse=True)
    uv = src.array(ref["attributes"]["TEXCOORD_0"])[indices]
    joints = src.array(ref["attributes"]["JOINTS_0"])[indices]
    mass = src.array(ref["attributes"]["WEIGHTS_0"])[indices]
    names = [src.doc["nodes"][j]["name"] for j in src.doc["skins"][1]["joints"]]
    thumb_bones = np.array(["Thumb" in name for name in names])
    thumb_mass = (mass * thumb_bones[joints]).sum(axis=1)
    xyz = xyz[indices]
    points = np.zeros_like(xyz)
    bone_weights = {}
    colors = np.empty_like(xyz)
    for s in (-1, 1):
        mask = s * xyz[:, 0] < 0
        x, y, z = xyz[mask].T
        l = s * (.000338 - x) - .5412
        u, v = -z - .014, y - 1.297
        _, elbow, wrist, palm, grip = [np.asarray(v) for v in arm(i, s)]
        d = palm - wrist
        d /= np.linalg.norm(d)
        t = np.array((-.96 * s, .35, 0))
        if hold(i, s):
            t = np.array((0., 0., 1.))
            if i in (4, 6):
                t = np.array((float(s), 0., .12))
        t -= d * np.dot(t, d)
        t /= np.linalg.norm(t)
        n = s * np.cross(d, t)
        pos = wrist + np.outer(l * .80, d) + np.outer(u * .89, t) + np.outer(v, n)
        if hold(i, s) and i not in (4, 6):
            # 四指沿握柄截面略带螺旋状卷回，拇指从另一侧抵住食指。
            handle = (.0145, .0145, .017, .0142, 0, .012, 0, .0145)[i]
            tilt = (.105, 0, .208, .34, 0, .185 if s > 0 else 0, 0, 0)[i]
            theta = np.maximum(l - .061, 0) / (.014 + handle)
            r = handle + .007 + (v - .003) * .83
            h = .92 * u - .005
            wrap = grip + np.column_stack((s * r * np.cos(theta) + tilt * h, r * np.sin(theta), h))
            k = np.clip(l / .062, 0, 1)
            pos += k[:, None] * (wrap - pos)
            flow = np.clip((u + l - .02) / .138, 0, 1)
            angle = .02 + flow * 1.96
            radius = handle + .008 - (v + .012) * .73
            h = .004 + .018 * np.sin(flow * 2.19) + .75 * (u - .021 - l * .93)
            thumb = grip + np.column_stack((-s * radius * np.sin(angle) + tilt * h,
                                            -radius * np.cos(angle) - .019 * (1 - flow) ** 2, h))
            mask_thumb = np.clip((u - .028) / .024, 0, 1) * np.clip(thumb_mass[mask] * 1.3, 0, 1)
            pos += mask_thumb[:, None] * (thumb - pos)
            # 依据每种器物真实的握柄倾角和半径约束指腹，避免掌心穿轴。
            height = pos[:, 2] - grip[2]
            offset = (.00048 if i == 5 and s > 0 else 0)
            slope = np.where(height > 0, .142, .065) if i == 0 else tilt
            axis = grip[:2] + np.column_stack((slope * height + offset, np.zeros_like(height)))
            vector = pos[:, :2] - axis
            radius = np.linalg.norm(vector, axis=1)
            surface = (handle + .00042) * np.sqrt(1 + slope * slope)
            shift = .0011 * np.logaddexp(0, (surface - radius) / .0011)
            pos[:, :2] += vector * (shift / np.maximum(radius, .0001))[:, None]
        if not hold(i, s) and i != 4:
            curl = np.clip((l - .061) / .083, 0, 1) ** 2
            bend = (.022, .018, .026, .016, 0, .021, .017, .022)[i] - .16 * u
            pos -= np.outer(curl * bend, n) + np.outer(.005 * curl, d)
        if i in (4, 6) and s > 0:
            # 手心朝上时把拇指放平，掌指上缘顺着盆底和打印机底座收拢。
            pos[:, 2] += np.clip(l / .08, 0, 1) * .023
            pos[:, 2] -= .018 * thumb_mass[mask]
            plane = grip[2] + .0085
            pos[:, 2] = plane - .0013 * np.logaddexp(0, (plane - pos[:, 2]) / .0013)
        forearm = wrist - elbow
        forearm /= np.linalg.norm(forearm)
        pos += np.outer(np.minimum(l, 0), forearm - .8 * d)
        points[mask] = pos * [1, -1, 1]
        blend = np.clip((l + .018) / .038, 0, 1)
        bone_weights["hand" + side(s)] = (np.where(mask)[0], blend)
        bone_weights["elbow" + side(s)] = (np.where(mask)[0], 1 - blend)
        blush = np.clip((l - .101) / .044, 0, 1)
        blush += np.clip((u - .056) / .03, 0, 1)
        palm = np.clip((.007 - v) / .022, 0, 1)
        shade = np.outer(palm, [.013, .072, .047]) + np.outer(blush, [.0, .075, .048])
        colors[mask] = (np.asarray(col("ffe1cf")) - shade) * col(PROFILES[i][-1])
    obj = base_mesh("SkinHands", rig, points, uv, remap.reshape(-1, 3), colors)
    obj.data.materials.append(material("SkinHands"))
    for bone, (ids, coeffs) in bone_weights.items():
        g = obj.vertex_groups.new(name=bone)
        for val in np.unique(coeffs):
            if val > .00001:
                g.add(ids[coeffs == val].tolist(), float(val), "REPLACE")


def attach(rig, i, design):
    portrait(rig, i, design)
    hands(rig, i)
    neck = [
        (1.222, .060, .050, -.008), (1.261, .057, .049, -.009),
        (1.277, .045, .043, -.009), (1.291, .039, .038, -.008),
        (1.303, .035, .034, -.007), (1.314, .0325, .033, -.0065),
        (1.334, .0305, .032, -.004), (1.352, .0305, .034, -.004),
        (1.363, .032, .0365, -.006), (1.377, .035, .042, -.011),
        (1.393, .043, .049, -.016), (1.409, .052, .053, -.018),
        (1.432, .058, .057, -.019),
    ]

    def paint(theta, v):
        under = smooth((v - .43) / .34)
        muscles = exp(-((abs(sin(theta)) - (.25 + v * .55)) / .16) ** 2)
        weight = .09 + .16 * (1 - cos(theta)) + .53 * under - .105 * muscles
        return np.asarray(mix("ffddcc", "cc746d", weight)) * col(PROFILES[i][-1])

    def skin(theta, v):
        z = neck[round(v * (len(neck) - 1))][0]
        if z < 1.328:
            return weights("chest", "neck", smooth((z - 1.28) / .048))
        return weights("neck", "head", smooth((z - 1.345) / .046))

    lathe("SkinNeck", skin, neck, paint, n=36)


def studio_materials():
    """给源文件补上贴图乘顶点色的 Eevee 预览，并保留可交换的通常材质节点。"""
    for name in LAYERS:
        mat = bpy.data.materials[name]
        tree = mat.node_tree
        nodes, link = tree.nodes, tree.links.new
        image = next(node for node in nodes if node.type == "TEX_IMAGE")
        if not image.image.packed_file:
            raise RuntimeError(f"{name} 贴图没有随工程内嵌")
        # 只重建 Eevee 材质支路，源纹理到 Principled 的直接连接留给交换工具。
        for node in list(nodes):
            if node.location.y < -610:
                nodes.remove(node)
        out = nodes.new("ShaderNodeOutputMaterial")
        out.target = "EEVEE"
        out.location = (690, -740)
        color = nodes.new("ShaderNodeVertexColor")
        color.layer_name = "Pigment"
        color.location = (-620, -670)
        mult = nodes.new("ShaderNodeMixRGB")
        mult.location = (-200, -760)
        mult.blend_type = "MULTIPLY"
        mult.inputs[0].default_value = 1
        link(color.outputs["Color"], mult.inputs[1])
        link(image.outputs["Color"], mult.inputs[2])
        shader = nodes.new("ShaderNodeEmission")
        shader.location = (48, -760)
        link(mult.outputs[0], shader.inputs["Color"])
        if name in ("FaceMouth", "FaceWhite", "FaceSkin"):
            link(shader.outputs[0], out.inputs["Surface"])
            continue
        link(image.outputs["Alpha"], nodes.get("Principled BSDF").inputs["Alpha"])
        alpha = image.outputs["Alpha"]
        if name == "FaceIris":
            cut = nodes.new("ShaderNodeMath")
            cut.location = (-180, -1030)
            cut.operation = "GREATER_THAN"
            cut.inputs[1].default_value = .45
            link(alpha, cut.inputs[0])
            alpha = cut.outputs[0]
        invisible = nodes.new("ShaderNodeBsdfTransparent")
        invisible.location = (25, -1010)
        mix_node = nodes.new("ShaderNodeMixShader")
        mix_node.location = (390, -748)
        link(alpha, mix_node.inputs[0])
        link(invisible.outputs[0], mix_node.inputs[1])
        link(shader.outputs[0], mix_node.inputs[2])
        link(mix_node.outputs[0], out.inputs["Surface"])
