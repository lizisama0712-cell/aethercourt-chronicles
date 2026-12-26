"""使用 Blender 后台模式逐项回读交换包，并生成分文件的 FBX 角色与骨骼动作。"""

import argparse
import hashlib
import json
from pathlib import Path
import sys
from unittest.mock import patch

import bpy
from mathutils import Vector


SOURCE = Path(__file__).resolve().parent / "source"


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.preferences.filepaths.save_version = 0


def write_json(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def check_maps(root):
    rooms = json.loads((root / "data/geometry.json").read_text(encoding="utf-8"))
    for room in rooms:
        reset_scene()
        path = root / "scenes" / (room["id"] + ".glb")
        bpy.ops.import_scene.gltf(filepath=str(path), merge_vertices=False)
        meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
        triangles = sum(len(o.data.loop_triangles) for o in meshes)
        colored = sum(1 for o in meshes if o.data.color_attributes)
        assert triangles == room["triangles"], (room["id"], triangles, room["triangles"])
        assert colored == room["colored"], (room["id"], colored, room["colored"])
        assert len(meshes) == room["geometries"]
        images = [im for im in bpy.data.images if im.size[0] > 1 and len(im.pixels) > 4]
        assert len(images) >= room["maps"], [(im.name, tuple(im.size)) for im in bpy.data.images]
        for key, (x, y, z) in room["anchors"].items():
            actual = bpy.data.objects[key].matrix_world.translation
            assert (actual - Vector((x, -z, y))).length < 0.0001, (key, actual)
        print("PASS MAP", room["id"], triangles, colored, len(room["anchors"]))


def sample(rig, frame):
    bpy.context.scene.frame_set(frame)
    bpy.context.view_layer.update()
    return {bone.name: (rig.matrix_world @ bone.head).copy() for bone in rig.pose.bones}


def export_fbx(path, animated):
    # Blender 4.5 即使选择 STRIP，仍会把来源工程路径和图片绝对路径写入 FBX。
    # 仅在本次导出期间按文件名序列化，交给官方编码器计算节点偏移量。
    from io_scene_fbx.encode_bin import FBXElem

    def strip_path(original):
        def put(element, value):
            text = value.decode("utf8", errors="ignore") if isinstance(value, bytes) else value
            if text.lower().endswith((".blend", ".png")) and Path(text).is_absolute():
                name = Path(text).name
                value = name.encode("utf8") if isinstance(value, bytes) else name
            return original(element, value)
        return put

    with (patch.object(FBXElem, "add_string", strip_path(FBXElem.add_string)),
          patch.object(FBXElem, "add_string_unicode", strip_path(FBXElem.add_string_unicode))):
        save_actor(path, animated)
    payload = path.read_bytes()
    assert str(path.parent).encode() not in payload
    assert str(Path(bpy.data.filepath).parent).encode() not in payload


def save_actor(path, animated):
    result = bpy.ops.export_scene.fbx(
        filepath=str(path), use_selection=True, global_scale=1.0, apply_unit_scale=True,
        apply_scale_options="FBX_SCALE_UNITS", axis_forward="-Z", axis_up="Y",
        use_mesh_modifiers=False, colors_type="SRGB", prioritize_active_color=True,
        add_leaf_bones=False, use_armature_deform_only=False, armature_nodetype="NULL",
        object_types={"ARMATURE"} if animated else {"MESH", "ARMATURE"},
        mesh_smooth_type="FACE", use_tspace=False, use_triangles=True,
        bake_anim=animated, bake_anim_use_all_bones=True, bake_anim_use_nla_strips=False,
        bake_anim_use_all_actions=False, bake_anim_force_startend_keying=True,
        bake_anim_step=1.0, bake_anim_simplify_factor=0.0, path_mode="STRIP",
        use_metadata=False, embed_textures=False, use_custom_props=False
    )
    assert "FINISHED" in result


def import_fbx(path, animated):
    reset_scene()
    bpy.context.scene.render.fps = 24
    bpy.ops.import_scene.fbx(
        filepath=str(path), use_anim=animated, anim_offset=0.0, use_image_search=False,
        ignore_leaf_bones=False, automatic_bone_orientation=False
    )
    return next(o for o in bpy.context.scene.objects if o.type == "ARMATURE")


def export_actor(root, role, sources):
    label = "actor_" + str(role["id"]).zfill(2)
    output = root / "fbx" / label
    output.mkdir(parents=True, exist_ok=True)
    source = sources / (str(role["id"]) if role["id"] < 8 else "choir-" + str(role["id"] - 8))
    bpy.ops.wm.open_mainfile(filepath=str(source.with_suffix(".blend")), load_ui=False)
    scene = bpy.context.scene
    rig = bpy.data.objects["CourtRig"]
    bpy.ops.object.select_all(action="DESELECT")
    bpy.context.view_layer.objects.active = rig
    rig.animation_data.action = None
    rig.data.pose_position = "REST"
    rig.select_set(True)
    meshes = []
    material_table = []
    textures = {}
    for obj in scene.objects:
        if obj.type != "MESH" or obj.parent != rig:
            continue
        obj.select_set(True)
        meshes.append(obj)
        for slot in obj.material_slots:
            mat = slot.material
            images = []
            if mat and mat.use_nodes:
                for node in mat.node_tree.nodes:
                    if node.type != "TEX_IMAGE" or not node.image:
                        continue
                    img = node.image
                    if img.name not in textures:
                        target = "tex_" + str(len(textures)).zfill(2) + ".png"
                        img.save(filepath=str(output / target), save_copy=True)
                        textures[img.name] = target
                        img.filepath_raw = "//" + target
                        assert (output / target).read_bytes()[:8] == b"\x89PNG\r\n\x1a\n"
                    images.append(textures[img.name])
            material_table.append({"mesh": obj.name, "material": mat.name if mat else "",
                                   "textures": images, "vertexColor": bool(obj.data.color_attributes)})
    bpy.context.view_layer.update()
    skin = output / ("SK_" + label + ".fbx")
    export_fbx(skin, False)
    orig_names = set(rig.data.bones.keys())
    orig_verts = sum(len(obj.data.vertices) for obj in meshes)
    orig_mesh_count = len(meshes)
    orig_shapes = {key.name for obj in meshes if obj.data.shape_keys
                   for key in list(obj.data.shape_keys.key_blocks)[1:]}
    orig_color = sum(bool(o.data.color_attributes) for o in meshes)
    bpy.ops.object.select_all(action="DESELECT")
    rig.select_set(True)
    rig.data.pose_position = "POSE"
    paths = {}
    poses = {}
    for clip in role["clips"]:
        name = clip["name"]
        action = bpy.data.actions[name]
        rig.animation_data.action = action
        scene.frame_start, scene.frame_end = (round(n) for n in action.frame_range)
        begin, end = scene.frame_start, scene.frame_end
        assert abs((end - begin) / scene.render.fps - clip["duration"]) < 0.001
        poses[name] = {f: sample(rig, f) for f in range(begin, end + 1)}
        scene.frame_set(begin)
        paths[name] = output / ("A_" + label + "_" + name + ".fbx")
        export_fbx(paths[name], True)
    imported = import_fbx(skin, False)
    assert set(imported.data.bones.keys()) == orig_names, "骨骼层级变化"
    received = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    restored = {Path(bpy.path.abspath(img.filepath)).name for img in bpy.data.images
                if img.filepath and min(img.size) > 0 and len(img.pixels)}
    assert set(textures.values()).issubset(restored), (label, textures, restored)
    assert len(received) == orig_mesh_count
    assert sum(len(o.data.vertices) for o in received) == orig_verts
    assert sum(bool(o.data.color_attributes) for o in received) == orig_color
    for obj in received:
        assert any(m.type == "ARMATURE" and m.object == imported for m in obj.modifiers)
    shapes = {key.name for o in received if o.data.shape_keys
              for key in list(o.data.shape_keys.key_blocks)[1:]}
    assert orig_shapes == shapes == set(role["expressions"]), (orig_shapes, shapes, role["expressions"])
    errors = {}
    for name, path in paths.items():
        rig = import_fbx(path, True)
        assert set(rig.data.bones.keys()) == orig_names
        assert rig.animation_data and rig.animation_data.action
        assert len(bpy.data.actions) == 1
        frames = poses[name]
        maximum = 0
        offset = round(rig.animation_data.action.frame_range[0]) - min(frames)
        assert abs((rig.animation_data.action.frame_range[1] - offset) - max(frames)) < 0.1
        for frame, expected in frames.items():
            actual = sample(rig, frame + offset)
            maximum = max(maximum, max((p - actual[k]).length for k, p in expected.items()))
        assert maximum < 0.0005, (label, name, maximum, offset)
        errors[name] = round(maximum * 1000, 5)
    result = {"id": role["id"], "name": role["name"], "mesh": skin.name,
              "clips": {k: v.name for k, v in paths.items()}, "fps": 24,
              "shapes": sorted(shapes), "vertexCount": orig_verts, "nodes": len(orig_names),
              "materials": material_table, "maxJointErrorMm": errors,
              "checkedFrames": sum(len(frames) for frames in poses.values())}
    write_json(output / "index.json", result)
    print("PASS FBX", label, orig_verts, len(orig_names), len(shapes), max(errors.values()), "mm")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("folder", type=Path)
    parser.add_argument("--people", type=int, nargs="*", default=[4])
    parser.add_argument("--all", action="store_true")
    parser.add_argument("--source", type=Path, default=SOURCE)
    parser.add_argument("--skip-maps", action="store_true")
    args = parser.parse_args(sys.argv[sys.argv.index("--") + 1:])
    root = args.folder.resolve()
    assert (root / "exchange-version.txt").is_file()
    if not args.skip_maps:
        check_maps(root)
    people = json.loads((root / "data/motion.json").read_text(encoding="utf-8"))["actors"]
    for role in people:
        if args.all or role["id"] in args.people:
            export_actor(root, role, args.source.resolve())
    checks = []
    for file in sorted(p for p in root.rglob("*") if p.is_file() and p.name != "SHA256SUMS.txt"):
        checks.append(hashlib.sha256(file.read_bytes()).hexdigest() + "  " + file.relative_to(root).as_posix())
    (root / "SHA256SUMS.txt").write_text("\n".join(checks) + "\n", encoding="utf-8")
    print("EXCHANGE OK", len(checks))


if __name__ == "__main__":
    main()
