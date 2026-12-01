"""Photograph the six actual race GLBs for the paddock. Blender 4.3 / Cycles CPU.
Run with blender -b -P blender/production10/tirages.py, or with the bpy module.
The label textures are external in the game; explicitly fit the official wraps.
"""

from pathlib import Path
from math import radians
import bpy
from mathutils import Vector, Matrix

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "assets/art/day10/portraits"
OUT.mkdir(parents=True, exist_ok=True)


def softbox(scene, pos, target, power, color, size, height):
    data = bpy.data.lights.new("Strip reflector", "AREA")
    data.shape = "RECTANGLE"
    data.size, data.size_y, data.energy, data.color = size, height, power, color
    obj = bpy.data.objects.new(data.name, data)
    scene.collection.objects.link(obj)
    obj.location = pos
    obj.rotation_euler = (target - obj.location).to_track_quat("-Z", "Y").to_euler()


for idx in range(1, 7):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(
        filepath=str(
            ROOT
            / "assets/models"
            / ("jour10" if idx == 6 else "manufacture09")
            / f"corps_{idx:02d}.glb"
        )
    )
    scene = bpy.context.scene
    objects = [o for o in scene.objects if o.type == "MESH"]
    coords = [o.matrix_world @ Vector(p) for o in objects for p in o.bound_box]
    low, high = min(p.z for p in coords), max(p.z for p in coords)
    h = high - low
    target = Vector((0, 0, (high + low) / 2))
    paths = [
        ROOT / "assets/textures/manufacture09" / f"estampe_{idx:02d}_{i}.webp"
        for i in range(4)
    ]
    label = bpy.data.images.load(str(paths[0]))
    nodes = []
    foils = []
    for mat in bpy.data.materials:
        if not mat.use_nodes:
            continue
        tree = mat.node_tree
        bs = next((n for n in tree.nodes if n.type == "BSDF_PRINCIPLED"), None)
        if not bs:
            continue
        if mat.name.startswith("Mat_Body_Wrap"):
            image = tree.nodes.new("ShaderNodeTexImage")
            image.image = label
            nodes.append(image)
            tree.links.new(image.outputs["Color"], bs.inputs["Base Color"])
        if mat.name.startswith("Mat_Foil_Silver"):
            image = tree.nodes.new("ShaderNodeTexImage")
            foils.append(image)
            tree.links.new(image.outputs["Color"], bs.inputs["Base Color"])
        if mat.name.startswith(("Mat_Glass_Clear", "Mat_Glass_Rim")):
            bs.inputs["Transmission Weight"].default_value = 0.96
            bs.inputs["Alpha"].default_value = 1
            bs.inputs["Base Color"].default_value = (0.94, 0.99, 0.98, 1)
            bs.inputs["Roughness"].default_value = 0.08
    scene.world = bpy.data.worlds.new("White cyclorama")
    scene.world.use_nodes = True
    scene.world.node_tree.nodes["Background"].inputs[0].default_value = (
        0.52,
        0.62,
        0.72,
        1,
    )
    softbox(scene, (-2.5, 3.2, 4.1), target, 215, (1, 0.95, 0.79), 2.6, 3.8)
    softbox(scene, (2.9, 1.9, 2.1), target, 150, (0.72, 0.88, 1), 0.83, 3.8)
    softbox(scene, (-0.9, -2.5, 2.6), target, 315, (1, 0.96, 0.78), 1.1, 2.5)
    camera = bpy.data.objects.new("Packshot", bpy.data.cameras.new("Portrait lens"))
    scene.collection.objects.link(camera)
    scene.camera = camera
    camera.location = target + Vector((-0.56, 3.9, 1.1)) * h
    camera.rotation_euler = (
        (target - camera.location).to_track_quat("-Z", "Y").to_matrix()
        @ Matrix.Rotation(radians([10, -6, 9, -6, 10, -8][idx - 1]), 3, "Z")
    ).to_euler()
    camera.data.type = "ORTHO"
    camera.data.ortho_scale = h * (1.56 if idx == 5 else 1.27)
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 20
    scene.cycles.max_bounces = 7
    scene.cycles.use_denoising = True
    scene.render.threads_mode = "FIXED"
    scene.render.threads = 2
    scene.render.film_transparent = True
    scene.view_settings.view_transform = "Khronos PBR Neutral"
    scene.render.resolution_x = 256
    scene.render.resolution_y = 284
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "WEBP"
    scene.render.image_settings.color_mode = "RGBA"
    scene.render.image_settings.quality = 94
    for i in range(4):
        current = bpy.data.images.load(str(paths[i]), check_existing=True)
        for node in nodes:
            node.image = current
        for node in foils:
            node.image = bpy.data.images.load(
                str(ROOT / "assets/textures/manufacture09" / f"opercule_{i}.webp"),
                check_existing=True,
            )
        scene.render.filepath = str(OUT / f"{idx:02d}-{i}.webp")
        bpy.ops.render.render(write_still=True)
