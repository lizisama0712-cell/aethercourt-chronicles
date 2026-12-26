"""从游戏采样轨和角色母版组装 Blender 演出工程。无外链、驱动器或启动脚本。"""
import argparse
import json
import math
from pathlib import Path
import sys

import bpy
from mathutils import Quaternion, Vector

HERE = Path(__file__).resolve().parent
AXIS = Quaternion((1.0, 0.0, 0.0), math.pi / 2)
SCALE = 24


def load(path):
    return json.loads(path.read_text(encoding="utf-8"))


def xyz(v):
    return (v[0], -v[2], v[1])


def rotate(q):
    x, y, z, w = q
    return AXIS @ Quaternion((w, x, y, z)).normalized()


def curve(action, field, axis, keys, step=False):
    """使用原生曲线，剪辑交界不做贝塞尔缓入。"""
    c = action.fcurves.new(data_path=field, index=axis)
    c.keyframe_points.add(len(keys))
    c.keyframe_points.foreach_set("co", [n for pair in keys for n in pair])
    for k in c.keyframe_points:
        k.interpolation = "CONSTANT" if step else "LINEAR"
    c.update()
    return c


def attach(obj, action):
    obj.animation_data_create()
    obj.animation_data.action = action
    if hasattr(obj.animation_data, "action_slot") and action.slots:
        obj.animation_data.action_slot = action.slots[0]


def motion(doc):
    frames = doc["frames"]
    rig = bpy.data.objects["CourtRig"]
    rig.animation_data.action = None
    library = {}
    for name in {f["action"] for f in frames}:
        act = bpy.data.actions[name]
        act.use_fake_user = True
        library[name] = {(c.data_path, c.array_index): c for c in act.fcurves}
    dst = bpy.data.actions.new("Performance · " + doc["title"])
    for prop, axis in library["idle"]:
        keys = [(i+1, library[f["action"]][prop, axis].evaluate(f["clipSec"] * SCALE))
                for i, f in enumerate(frames)]
        curve(dst, prop, axis, keys)
    attach(rig, dst)
    face = bpy.data.objects["Face"].data.shape_keys
    for i, name in enumerate(doc["expressions"]):
        key = face.key_blocks[name]
        for n, f in enumerate(frames):
            key.value = f["weights"][i]
            key.keyframe_insert("value", frame=n+1)
    if doc["id"] == 4:
        serving(doc)
    return rig


def serving(doc):
    """将游戏里的盆内裁切曲线拟合为可编辑的连续形态键。"""
    rice = bpy.data.objects["Rice"]
    ref = rice.shape_key_add(name="饭量基准")
    levels = [0, .02, .04, .06, .08, .16, .28, .45, .65, .84, 1.0]
    core = Vector((.249, -.292, .994))
    keys = []
    for t in levels[:-1]:
        shape = rice.shape_key_add(name="盛饭 %d" % round(t*100), from_mix=False)
        keys.append(shape)
        u = min(1, t / .08)
        for v, p in zip(ref.data, shape.data):
            q = v.co - core
            h = .0105 + t * (q.z - .0105)
            wall = .071 + min(1.50 * (h - .010), .061 + .383 * (h - .052))
            r = max(.0001, math.hypot(q.x, q.y))
            scale = min(.76 + .24*t, min(.149, wall) / r) * u*u*(3-2*u)
            p.co = core + Vector((q.x * scale, q.y * scale, h))
    for n, f in enumerate(doc["frames"]):
        t = f["rice"]
        j = next(i for i in range(1, len(levels)) if levels[i] >= t)
        k = (t-levels[j-1])/(levels[j]-levels[j-1])
        for i, key in enumerate(keys):
            key.value = (1-k if i == j-1 else k if i == j else 0)
            key.keyframe_insert("value", frame=n+1)
        rice.hide_render = rice.hide_viewport = t <= .006
        for prop in ("hide_render", "hide_viewport"):
            rice.keyframe_insert(prop, frame=n+1)


def camera_track(scene, doc, film):
    cam = scene.camera
    cam.name = "Live · 16×9"
    cam.data.type = "PERSP"
    cam.data.sensor_fit = "VERTICAL"
    cam.data.sensor_height = 24
    cam.data.clip_start, cam.data.clip_end = .025, 120
    cam.data.dof.use_dof = True
    cam.data.dof.aperture_blades = 9
    cam.rotation_mode = "QUATERNION"
    last = -1
    cues = film["vignettes"][doc["id"]]["shots"]
    scene.timeline_markers.clear()
    for n, frame in enumerate(doc["frames"]):
        shot = cues[frame["shot"]]
        kind = shot["framing"]
        _, cy, cx, cz, _ = film["lenses"][kind]
        cam.location = xyz(frame["eye"])
        cam.rotation_quaternion = rotate(frame["rotation"])
        cam.data.lens = .5 * cam.data.sensor_height / math.tan(math.radians(.5 * frame["fovY"]))
        cam.data.dof.focus_distance = (cam.location - Vector((cx, -cz, cy))).length
        cam.data.dof.aperture_fstop = 1.5 if kind in ("face", "basin") else 2.1
        for prop in ("rotation_quaternion", "location"):
            cam.keyframe_insert(data_path=prop, frame=n+1)
        for prop in ("lens", "dof.focus_distance", "dof.aperture_fstop"):
            cam.data.keyframe_insert(data_path=prop, frame=n+1)
        if frame["shot"] != last:
            last = frame["shot"]
            scene.timeline_markers.new("%02d · %s" % (last+1, shot["subtitle"]), frame=n+1)
            for i, t in enumerate(shot.get("strikes", [])):
                scene.timeline_markers.new("叩盆 %d" % (i+1), frame=1+round((t+shot["start"])*doc["fps"]))
    for item in (cam, cam.data, bpy.data.objects["Face"].data.shape_keys):
        for c in item.animation_data.action.fcurves:
            for key in c.keyframe_points:
                key.interpolation = "LINEAR"
    return cam


def effects(scene, doc):
    collection = bpy.data.collections.new("Light cues · 灯效")
    scene.collection.children.link(collection)
    mat = bpy.data.materials.new("Signal · 信号光")
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    emit = nodes.new("ShaderNodeEmission")
    color = nodes.new("ShaderNodeObjectInfo")
    mat.node_tree.links.new(color.outputs["Color"], emit.inputs["Color"])
    mat.node_tree.links.new(emit.outputs[0], nodes["Material Output"].inputs[0])
    emit.inputs["Strength"].default_value = 2.2
    states = {}
    for n, f in enumerate(doc["frames"]):
        for value in f["fx"]:
            kind, j, *v = value
            states.setdefault((kind, j), []).append((n+1, v))
    shapes = {}
    for (kind, j), history in states.items():
        if kind not in shapes:
            if kind == 0:
                bpy.ops.mesh.primitive_cube_add(size=1)
            elif kind == 1:
                mesh = bpy.data.meshes.new("Jewel")
                mesh.from_pydata([(1,0,0), (0,1,0), (-1,0,0), (0,-1,0), (0,0,1), (0,0,-1)], [],
                                 [(i, (i+1)%4, 4) for i in range(4)] +
                                 [((i+1)%4, i, 5) for i in range(4)])
                shapes[kind] = mesh
            else:
                bpy.ops.mesh.primitive_torus_add(major_radius=1, minor_radius=.009,
                                                major_segments=80, minor_segments=5)
            if kind != 1:
                template = bpy.context.object
                shapes[kind] = template.data
                bpy.data.objects.remove(template, do_unlink=True)
            shapes[kind].materials.append(mat)
        obj = bpy.data.objects.new("Cue_%d_%02d" % (kind,j), shapes[kind])
        obj.rotation_mode = "QUATERNION"
        collection.objects.link(obj)
        curve_data = bpy.data.actions.new(obj.name)
        data = {n:[*xyz(v[:3]), *rotate(v[3:7]), *v[7:10], *(a*v[13] for a in v[10:13])]
                for n, v in history}
        for prop, first, length in (("location",0,3), ("rotation_quaternion",3,4),
                                    ("scale",7,3), ("color",10,3)):
            for i in range(length):
                curve(curve_data, prop, i, [(n, vec[first+i]) for n, vec in data.items()])
        on = set(data)
        edges = [(n, int(n not in on)) for n in range(1, scene.frame_end+1)
                 if n == 1 or ((n in on) != (n-1 in on))]
        for prop in ("hide_viewport", "hide_render"):
            curve(curve_data, prop, 0, edges, step=True)
        attach(obj, curve_data)


def backdrop(scene, doc, room_image):
    """把游戏中相机背后的远景画层打包入工程。实景地板和建筑保留三维深度。"""
    bpy.ops.mesh.primitive_plane_add(size=2)
    layer = bpy.context.object
    layer.name = "Distant skyline · 远景"
    layer.parent = scene.camera
    layer.location = (0, 0, -32)
    layer.visible_shadow = False
    mat = bpy.data.materials.new("Beyond the hall")
    mat.use_nodes = True
    tex = mat.node_tree.nodes.new("ShaderNodeTexImage")
    tex.image = bpy.data.images.load(str(room_image))
    tex.image.pack()
    ratio = tex.image.size[0]/tex.image.size[1]
    emit = mat.node_tree.nodes.new("ShaderNodeEmission")
    emit.inputs["Strength"].default_value = .68
    mat.node_tree.links.new(tex.outputs["Color"], emit.inputs["Color"])
    mat.node_tree.links.new(emit.outputs[0], mat.node_tree.nodes["Material Output"].inputs[0])
    layer.data.materials.append(mat)
    for i, f in enumerate(doc["frames"]):
        y = 32*math.tan(math.radians(f["fovY"]*.5))*1.06*max(1, (16/9)/ratio)
        layer.scale = (ratio*y, y, 1)
        layer.keyframe_insert("scale", frame=i+1)
    for c in layer.animation_data.action.fcurves:
        for key in c.keyframe_points:
            key.interpolation = "LINEAR"


def soften_room(cast_materials):
    for mat in bpy.data.materials:
        if not mat.use_nodes or mat.name in cast_materials:
            continue
        for shader in mat.node_tree.nodes:
            if shader.type == "BSDF_PRINCIPLED":
                shader.inputs["Roughness"].default_value = .82
                shader.inputs["Specular IOR Level"].default_value = .12
                shader.inputs["Metallic"].default_value = min(.32, shader.inputs["Metallic"].default_value)


def decorate(scene, doc, rig):
    scene.name = doc["title"]
    scene.render.engine = "BLENDER_EEVEE_NEXT"
    scene.render.resolution_x, scene.render.resolution_y = 1600, 900
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGB"
    scene.render.film_transparent = False
    scene.view_settings.exposure = -.35
    scene.render.use_motion_blur = False
    scene.render.filepath = "//renders/frame_"
    scene.eevee.taa_render_samples = 32
    scene.eevee.taa_samples = 16
    rig.hide_render = True
    rig.show_in_front = False
    rig.hide_set(True)
    scene.unit_settings.system = "METRIC"
    bpy.ops.object.select_all(action="DESELECT")
    bpy.context.view_layer.objects.active = scene.camera
    for area in bpy.context.screen.areas:
        if area.type == "VIEW_3D":
            space = area.spaces.active
            space.region_3d.view_perspective = "CAMERA"
            space.region_3d.view_camera_zoom = 2.4
            space.overlay.show_overlays = False
            space.shading.type = "SOLID"
            space.shading.color_type = "VERTEX"
    notes = bpy.data.texts.new("打开演出.txt")
    notes.write("《%s》\n\n30 帧/秒，第一帧对应游戏 0 秒。空格播放，F12 渲染。\n"
                "直接平移时间轴可检查五个镜头。切换到渲染着色查看面部和灯光。\n"
                "选择 CourtRig，在动作编辑器查看 Performance 曲线。\n"
                "场景几何与贴图已打包。字幕和声响标记在时间轴，音频和界面由游戏运行时合成。\n"
                % doc["title"])
    scene.frame_set(1 + round(4.9*doc["fps"]))


def validate(file, doc, render_dir):
    bpy.ops.wm.open_mainfile(filepath=str(file), load_ui=False)
    scene = bpy.context.scene
    frames = doc["frames"]
    assert len(frames) == scene.frame_end and scene.render.fps == doc["fps"]
    assert not [i.name for i in bpy.data.images if i.source == "FILE" and not i.packed_file]
    cam, rig = scene.camera, bpy.data.objects["CourtRig"]
    assert len(rig.animation_data.action.fcurves) >= 80
    faces = bpy.data.objects["Face"].data.shape_keys.key_blocks
    light = bpy.data.collections["Light cues · 灯效"]
    samples = set(range(0, len(frames), 19)) | {len(frames)-1}
    for k in range(5):
        indexes = [i for i, f in enumerate(frames) if f["shot"] == k]
        samples.update((indexes[0], indexes[len(indexes)//2], indexes[-1]))
    if doc["id"] == 4:
        samples.update((346, 365))
    for i in sorted(samples):
        scene.frame_set(i+1)
        f = frames[i]
        assert abs(cam.data.angle_y - math.radians(f["fovY"])) < .0001
        assert (cam.location - Vector(xyz(f["eye"]))).length < .0001
        assert abs(abs(cam.rotation_quaternion.dot(rotate(f["rotation"])))-1)<.0001
        assert all(abs(faces[name].value-v) < .0001
                   for name,v in zip(doc["expressions"], f["weights"]))
        if doc["id"] == 4:
            assert bpy.data.objects["Rice"].hide_render == (f["rice"] <= .006)
        assert sum(not o.hide_render for o in light.objects) == len(f["fx"]), i
    print("PASS SCENE", doc["title"], len(frames), len(samples), len(light.objects), flush=True)
    if render_dir:
        render_dir.mkdir(parents=True,exist_ok=True)
        scene.render.resolution_percentage = 60
        scene.eevee.taa_render_samples = 8
        for k in range(5):
            indices = [i for i, f in enumerate(frames) if f["shot"] == k]
            i = indices[int(.35*len(indices))]
            if doc["id"] == 4 and k == 3:
                i = 347
            scene.frame_set(i+1)
            scene.render.filepath = str(render_dir / ("%02d-%d.png" % (doc["id"],k)))
            bpy.ops.render.render(write_still=True)


def build(root, film, id_, render_dir):
    doc = load(root / "tracks" / ("actor_%02d.json" % id_))
    assert doc["id"] == id_
    target = root / "sequences" / ("Take_%02d.blend" % id_)
    target.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.wm.open_mainfile(filepath=str(HERE / "source" / ("%d.blend" % id_)), load_ui=False)
    bpy.context.preferences.filepaths.save_version = 0
    scene = bpy.context.scene
    scene.render.fps = doc["fps"]
    scene.frame_start = 1
    scene.frame_end = len(doc["frames"])
    cast_materials = set(bpy.data.materials.keys())
    bpy.ops.import_scene.gltf(filepath=str(root / "scenes" / (doc["scene"]+".glb")))
    soften_room(cast_materials)
    rig = motion(doc)
    camera_track(scene, doc, film)
    effects(scene, doc)
    backdrop(scene, doc, root / "assets" / "art" / (doc["scene"]+".webp"))
    decorate(scene, doc, rig)
    for image in bpy.data.images:
        if image.source == "FILE":
            if not image.packed_file:
                image.pack()
            image.filepath_raw = "//textures/" + image.name
    bpy.ops.wm.save_as_mainfile(filepath=str(target), compress=True, relative_remap=False)
    validate(target, doc, render_dir)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("folder", type=Path)
    parser.add_argument("--actors", type=int, nargs="+", default=[4])
    parser.add_argument("--all", action="store_true")
    parser.add_argument("--render-to", type=Path)
    args = parser.parse_args(sys.argv[sys.argv.index("--") + 1:])
    root = args.folder.resolve()
    assert (root / "exchange-version.txt").is_file()
    film = load(root / "data/cinema.json")
    for id_ in (range(8) if args.all else args.actors):
        assert 0 <= id_ <= 7
        build(root, film, id_, args.render_to and args.render_to.resolve())
    print("SEQUENCES OK", flush=True)


if __name__ == "__main__":
    main()
