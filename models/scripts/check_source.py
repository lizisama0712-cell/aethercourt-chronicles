"""后台重新打开每个 .blend，核查材质、形态键、动作、灯光与相机。"""
import argparse
from pathlib import Path
import sys

import bpy


ROOT = Path(__file__).resolve().parents[1]
ACTIONS = {"idle", "walk", "run", "speak", "agree", "object", "doubt", "skill", "victory", "defeat"}
EXPRESSIONS = {"Basis", "smile", "angry", "sad", "surprise", "blink", "mouth"}


def check(file, output, portrait=False):
    bpy.ops.wm.open_mainfile(filepath=str(file), load_ui=False)
    scene = bpy.context.scene
    rig = bpy.data.objects["CourtRig"]
    assert rig.type == "ARMATURE"
    assert rig.animation_data.action.name == "idle"
    assert len(rig.data.bones) >= 20
    assert set(bpy.data.actions.keys()) == ACTIONS
    assert all(action.use_fake_user for action in bpy.data.actions)
    assert scene.camera.data.type == "ORTHO"
    assert len(bpy.data.lights) == 3
    assert scene.render.fps == 24
    assert set(bpy.data.objects["Face"].data.shape_keys.key_blocks.keys()) == EXPRESSIONS
    if "FaceSkin" in bpy.data.materials:
        face = bpy.data.objects["Face"]
        assert face.data.uv_layers.active.name == "UVMap"
        assert bpy.data.objects["SkinHands"].data.uv_layers.active.name == "UVMap"
        assert len(face.material_slots) == 8
        for slot in face.material_slots:
            mat = slot.material
            images = [node.image for node in mat.node_tree.nodes if node.type == "TEX_IMAGE"]
            assert len(images) == 1 and images[0].packed_file, mat.name
            image = images[0]
            assert min(image.size) >= 128 and image.packed_file.size > 2000, mat.name
            assert len(image.pixels) == image.size[0] * image.size[1] * 4
            assert {node.target for node in mat.node_tree.nodes if node.type == "OUTPUT_MATERIAL"} == {
                "CYCLES", "EEVEE"}
        if file.stem == "4":
            assert all(bone in rig.data.bones for bone in ("whale", "fin"))
    for mesh in (obj for obj in scene.objects if obj.type == "MESH"):
        assert mesh.parent == rig
        assert mesh.modifiers["Skin"].object == rig
        assert mesh.data.color_attributes.active_color.name == "Pigment"
        assert mesh.active_material.use_nodes
    for action in bpy.data.actions:
        rig.animation_data.action = action
        scene.frame_set(round(action.frame_range[1] / 2))
        bpy.context.view_layer.update()
    rig.animation_data.action = bpy.data.actions["skill"]
    scene.frame_set(28)
    if output:
        scene.render.resolution_percentage = 40
        scene.render.filepath = str(output / (file.stem + ".png"))
        # 技能展示比静止三视图需要更宽的取景，包含撑开的黑伞与远端灯具。
        scene.camera.data.ortho_scale = 2.70
        scene.camera.location.z = 1.01
        if portrait:
            rig.animation_data.action = bpy.data.actions["idle"]
            scene.frame_set(0)
            scene.render.resolution_percentage = 50
            scene.camera.data.ortho_scale = .478
            scene.camera.location.z = 1.464
        bpy.ops.render.render(write_still=True)
    print("Checked", file.name, len(rig.data.bones), "joints")


def main():
    args = argparse.ArgumentParser()
    args.add_argument("ids", type=int, nargs="*")
    args.add_argument("--render-to", type=Path)
    args.add_argument("--source", type=Path, default=ROOT / "source")
    args.add_argument("--portrait", action="store_true")
    groups = args.add_mutually_exclusive_group()
    groups.add_argument("--cast", action="store_true")
    groups.add_argument("--choir", action="store_true")
    opts = args.parse_args(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else [])
    if any(i not in range(8) for i in opts.ids):
        args.error("人物编号超出范围")
    dest = opts.render_to.resolve() if opts.render_to else None
    if dest:
        dest.mkdir(parents=True, exist_ok=True)
    prefixes = ("",) if opts.cast else ("choir-",) if opts.choir else ("", "choir-")
    for prefix in prefixes:
        for i in (opts.ids or range(8)):
            check(opts.source.resolve() / f"{prefix}{i}.blend", dest, opts.portrait)


if __name__ == "__main__":
    main()
