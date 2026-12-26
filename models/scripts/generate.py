"""在 Blender 后台重新生成项目中的人物源文件与游戏运行模型。"""
import argparse
from pathlib import Path
import sys

import bpy
import bmesh
import numpy as np
sys.dont_write_bytecode = True

SCRIPTS = Path(__file__).resolve().parent
ROOT = SCRIPTS.parent.parent
sys.path.insert(0, str(SCRIPTS))

from geometry import GROUPS
from palette import CAST
from skeleton import armature, animate
from compact import optimize
from studio import setup


def weld_poles(obj):
    """仅处理球极等参数面首尾的零长边，保留相邻衣料的分离边界。"""
    mesh = obj.data
    if mesh.shape_keys or not len(mesh.edges):
        return
    points = np.empty(len(mesh.vertices) * 3, dtype=np.float32)
    mesh.vertices.foreach_get("co", points)
    indices = np.empty(len(mesh.edges) * 2, dtype=np.int32)
    mesh.edges.foreach_get("vertices", indices)
    edges = points.reshape(-1, 3)[indices.reshape(-1, 2)]
    collapsed = np.flatnonzero(np.linalg.norm(edges[:, 1] - edges[:, 0], axis=1) < 1e-8)
    if not len(collapsed):
        return
    data = bmesh.new()
    try:
        data.from_mesh(mesh)
        data.edges.ensure_lookup_table()
        zero = [data.edges[k] for k in collapsed]
        bmesh.ops.dissolve_degenerate(data, edges=zero, dist=1e-8)
        data.normal_update()
        data.to_mesh(mesh)
        mesh.update()
    finally:
        data.free()


def build(i, directory, quick=False, citizen=False, source=None):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.preferences.filepaths.save_version = 0
    GROUPS.clear()
    scene = bpy.context.scene
    scene.unit_settings.system = "METRIC"
    scene.unit_settings.scale_length = 1.0
    scene.view_settings.view_transform = "Standard"
    if citizen:
        import choir
        design = choir.CITIZENS[i]
        rig = armature(0, citizen_id=i)
        choir.build(i, design)
    else:
        design = CAST[i]
        rig = armature(i)
        import vroid_body
        vroid_body.attach(rig, i, design)
        for mod in ("hair", "garment", "regalia"):
            __import__(mod).build(i, design)
    for group in GROUPS.values():
        obj = group.create(rig)
        if not citizen:
            weld_poles(obj)
        print(f"{obj.name} {len(obj.data.vertices):,} verts, {len(obj.data.polygons):,} polys")
    if citizen:
        animate(rig, 0, citizen_id=i)
    else:
        animate(rig, i)
    bpy.context.view_layer.update()
    bpy.context.view_layer.objects.active = rig
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type != "VIEW_3D":
                continue
            for space in area.spaces:
                if space.type != "VIEW_3D":
                    continue
                if not citizen:
                    space.shading.type = "MATERIAL"
                    space.shading.use_scene_lights = True
                    space.shading.use_scene_world = True
                space.shading.color_type = "VERTEX"
                space.shading.light = "STUDIO"
                space.overlay.show_overlays = False
                space.region_3d.view_distance = 2.63
                space.region_3d.view_location = (0, 0, .923)
                space.region_3d.view_rotation = (.70710678, .70710678, 0, 0)
                space.region_3d.view_perspective = "ORTHO"
    path = directory / f"{i}.glb"
    directory.mkdir(parents=True, exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=str(path), export_format="GLB", export_vertex_color="ACTIVE",
        export_normals=True, export_yup=True, export_skins=True, export_animations=True,
        export_frame_range=False, export_animation_mode="ACTIONS", export_optimize_animation_size=True,
        export_morph=True, export_morph_normal=False, export_morph_animation=False,
        export_reset_pose_bones=True, export_nla_strips=True, export_texcoords=True,
        export_try_sparse_sk=True, export_force_sampling=True, export_anim_single_armature=True,
        export_rest_position_armature=True, export_cameras=False, export_lights=False,
    )
    optimize(path)
    if not quick:
        setup(scene)
        if not citizen:
            vroid_body.studio_materials()
        source = source or ROOT / "models" / "source"
        source.mkdir(parents=True, exist_ok=True)
        prefix = "choir-" if citizen else ""
        bpy.ops.wm.save_as_mainfile(filepath=str(source / f"{prefix}{i}.blend"), compress=True)
    print(f"已导出 {i} {design.name} {path.stat().st_size:,} bytes")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("ids", type=int, nargs="*")
    parser.add_argument("--dest", type=Path)
    parser.add_argument("--source", type=Path)
    parser.add_argument("--choir", action="store_true")
    parser.add_argument("--quick", action="store_true")
    opts = parser.parse_args(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else [])
    ids = range(8)
    dest = opts.dest or ROOT / "assets" / ("choir" if opts.choir else "cast")
    source = opts.source or (opts.dest / "source" if opts.dest else None)
    for i in (opts.ids or ids):
        if i not in ids:
            parser.error("人物编号超出范围")
        build(i, dest.resolve(), opts.quick, opts.choir, source.resolve() if source else None)


if __name__ == "__main__":
    main()
