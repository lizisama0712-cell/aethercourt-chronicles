"""源文件中的正交相机和 Eevee 三阶光照。GLB 先行导出，仅使用顶点颜色。"""
from math import radians

import bpy
from mathutils import Vector


def toon(material):
    # 保留原始 Principled 材质供通用导出和 Cycles 使用。
    tree = material.node_tree
    nodes, link = tree.nodes, tree.links.new
    original = nodes.get("Material Output")
    original.target = "CYCLES"

    def node(name, x, y):
        item = nodes.new("ShaderNode" + name)
        item.location = (x, y)
        return item

    output = node("OutputMaterial", 570, -830)
    output.target = "EEVEE"
    tint = node("VertexColor", -570, -790)
    tint.layer_name = "Pigment"
    emissive = node("Emission", 310, -830)
    link(emissive.outputs[0], output.inputs["Surface"])
    if material.name in ("Face", "Rice", "Glow"):
        link(tint.outputs["Color"], emissive.inputs["Color"])
        return
    diffuse = node("BsdfDiffuse", -865, -1010)
    diffuse.inputs["Color"].default_value = (1, 1, 1, 1)
    light = node("ShaderToRGB", -605, -1010)
    link(diffuse.outputs[0], light.inputs[0])
    step = node("ValToRGB", -390, -990)
    link(light.outputs[0], step.inputs[0])
    step.color_ramp.interpolation = "CONSTANT"
    stops = step.color_ramp.elements
    stops[0].position = .01
    stops[0].color = (.54, .55, .72, 1)
    stops[1].position = .61
    stops[1].color = (1.06, 1.03, 1, 1)
    stops.new(.29).color = (.76, .78, .91, 1)
    stops.new(.46).color = (.96, .95, 1, 1)
    mult = node("MixRGB", 0, -835)
    mult.blend_type = "MULTIPLY"
    mult.inputs[0].default_value = 1.
    link(tint.outputs["Color"], mult.inputs[1])
    link(step.outputs[0], mult.inputs[2])
    link(mult.outputs[0], emissive.inputs["Color"])


def setup(scene):
    scene.render.engine = "BLENDER_EEVEE_NEXT"
    scene.eevee.taa_render_samples = 16
    scene.render.resolution_x = 1200
    scene.render.resolution_y = 1560
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    for material in bpy.data.materials:
        if material.use_nodes and material.name != "Dots Stroke":
            toon(material)
    scene.world = bpy.data.worlds.new("Harbour Night")
    scene.world.color = (.025, .043, .085)
    collection = bpy.data.collections.new("Studio")
    scene.collection.children.link(collection)

    def add(item, xyz):
        obj = bpy.data.objects.new(item.name, item)
        collection.objects.link(obj)
        obj.location = xyz
        obj.rotation_euler = (Vector((0, 0, .895)) - obj.location).to_track_quat("-Z", "Y").to_euler()
        return obj

    camera = bpy.data.cameras.new("Front")
    camera.type = "ORTHO"
    camera.ortho_scale = 2.02
    scene.camera = add(camera, (0, -5, .895))
    for name, pos, energy, angle in (
        ("Key", (3, -5, 5), 2.20, 16),
        ("Fill", (-4, -3, 1), 1.07, 32),
        ("Rim", (-1, 4, 2), 1.6, 18),
    ):
        sun = bpy.data.lights.new(name, "SUN")
        sun.energy = energy
        sun.angle = radians(angle)
        sun.use_shadow = False
        add(sun, pos)
    scene.render.filepath = "//render/"
