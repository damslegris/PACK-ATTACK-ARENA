#!/usr/bin/env python3
"""Fabricate the TRI OR DIE start portal and export an editable scene plus a batched GLB.

Blender coordinates are x = lateral, y = depth (front is negative), z = height.
Place the glTF root at game (0, 0, -6.65). The model is authored in metres.
"""
from argparse import ArgumentParser
from math import cos, pi, sin
from pathlib import Path
import sys

import bpy
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from build_descent_receiving import bake_contact, finished_surface, join_by_material, rgb, surface

ROOT = Path(__file__).resolve().parents[2]
POST_X = 9.17
SPRING = 6.44
TURN = 2.62
CROWN_Y = SPRING + TURN
CROWN_X = POST_X - TURN
LEG = SPRING - 0.46
BEND = pi * TURN * 0.5
SPAN = CROWN_X * 2.0
TOTAL = 2.0 * (LEG + BEND) + SPAN
FACE = -1.77


def station(s):
    """Return the frame centre and in-plane outward normal for a distance along its spine."""
    if s <= LEG:
        return (-POST_X, 0.46 + s, -1.0, 0.0)
    if s <= LEG + BEND:
        theta = (s - LEG) / TURN
        return (-CROWN_X - TURN * cos(theta), SPRING + TURN * sin(theta), -cos(theta), sin(theta))
    if s <= LEG + BEND + SPAN:
        x = -CROWN_X + s - LEG - BEND
        return (x, CROWN_Y, 0.0, 1.0)
    if s <= LEG + 2.0 * BEND + SPAN:
        theta = (s - LEG - BEND - SPAN) / TURN
        return (CROWN_X + TURN * sin(theta), SPRING + TURN * cos(theta), sin(theta), cos(theta))
    return (POST_X, 0.46 + TOTAL - s, 1.0, 0.0)


def point(s, radial, depth):
    x, z, nx, nz = station(s)
    return (x + nx * radial, depth, z + nz * radial)


def selected(obj):
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj


def edge_treatment(obj, width, smooth=True):
    for poly in obj.data.polygons:
        poly.use_smooth = smooth
    if width:
        bevel = obj.modifiers.new("Controlled edge radii", "BEVEL")
        bevel.width = width
        bevel.segments = 3
        bevel.limit_method = "ANGLE"
        bevel.angle_limit = 0.32
        bevel.harden_normals = True
    if smooth:
        weighted = obj.modifiers.new("Fabricated plate normals", "WEIGHTED_NORMAL")
        weighted.keep_sharp = True
        weighted.weight = 50


def mesh(name, vertices, faces, material):
    data = bpy.data.meshes.new(name)
    data.from_pydata(vertices, [], faces)
    data.update()
    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(material)
    uv = data.uv_layers.new(name="Fabrication UV")
    for face in data.polygons:
        n = face.normal
        axis = max(range(3), key=lambda i: abs(n[i]))
        u, v = ((1, 2), (0, 2), (0, 1))[axis]
        for li in face.loop_indices:
            p = data.vertices[data.loops[li].vertex_index].co
            uv.data[li].uv = (p[u] / 2.1, p[v] / 2.1)
    return obj


def loft(name, s0, s1, cross_section, material, bevel=0.0, step=0.18):
    count = max(1, int((s1 - s0) / step + 0.5))
    cuts = [s0 + (s1 - s0) * i / count for i in range(count + 1)]
    # Include tangent junctions precisely for the rolled cornice.
    cuts.extend(c for c in [LEG, LEG+BEND, LEG+BEND+SPAN, LEG+2*BEND+SPAN] if s0 < c < s1)
    cuts = sorted(set(round(s, 6) for s in cuts))
    n = len(cross_section)
    verts = [point(s, a, b) for s in cuts for a, b in cross_section]
    faces = []
    for row in range(len(cuts) - 1):
        for i in range(n):
            j = (i + 1) % n
            faces.append((row*n+i, (row+1)*n+i, (row+1)*n+j, row*n+j))
    faces += [tuple(range(n)), tuple(reversed(range((len(cuts)-1)*n, len(cuts)*n)))]
    obj = mesh(name, verts, faces, material)
    selected(obj)
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.mesh.normals_make_consistent(inside=False)
    bpy.ops.object.mode_set(mode="OBJECT")
    edge_treatment(obj, bevel)
    return obj


def box(name, position, dimensions, material, bevel=0.04):
    bpy.ops.mesh.primitive_cube_add(size=1, location=position)
    obj = bpy.context.object
    obj.name = name
    obj.dimensions = dimensions
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    obj.data.materials.append(material)
    edge_treatment(obj, bevel)
    return obj


def bolt(name, position, radius, length, material, axis="FRONT"):
    rotation = (pi * 0.5, 0.0, 0.0) if axis == "FRONT" else (0.0, 0.0, 0.0)
    bpy.ops.mesh.primitive_cylinder_add(vertices=6, radius=radius, depth=length, location=position, rotation=rotation)
    obj = bpy.context.object
    obj.name = name
    obj.data.materials.append(material)
    edge_treatment(obj, min(radius * 0.13, 0.012))
    return obj


def inlay(name, outline, depth, thickness, material):
    n = len(outline)
    verts = [(x, depth + d, z) for d in (0, thickness) for x, z in outline]
    faces = [tuple(range(n)), tuple(reversed(range(n, 2*n)))]
    for i in range(n):
        j = (i + 1) % n
        faces.append((i, i+n, j+n, j))
    obj = mesh(name, verts, faces, material)
    selected(obj)
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.mesh.normals_make_consistent(inside=False)
    bpy.ops.object.mode_set(mode="OBJECT")
    edge_treatment(obj, 0.009)
    return obj


def wordmark(depth, ink, yellow):
    font = bpy.data.fonts.load(str(ROOT / "assets/fonts/Kanit-BlackItalic.ttf"), check_existing=True)
    text = bpy.data.curves.new("Kanit Black Italic • cast lettering", "FONT")
    text.body = "TRI OR DIE"
    text.align_x = "CENTER"
    text.align_y = "CENTER"
    text.font = font
    text.size = 2.42
    text.extrude = 0.018
    text.bevel_depth = 0.008
    text.bevel_resolution = 2
    text.resolution_u = 10
    obj = bpy.data.objects.new("TRI OR DIE | enamel inlaid wordmark", text)
    bpy.context.collection.objects.link(obj)
    obj.location = (0, depth, 9.18)
    obj.rotation_euler.x = pi * 0.5
    obj.scale.x = 1.22
    text.materials.append(ink)

    chevron = [(0,8.54),(.42,8.54),(.90,9.11),(.42,9.68),(0,9.68),(.48,9.11)]
    for side in (-1,1):
        for i in range(2):
            inlay("Inward cast chevron", [(side*(6.63 + i*.71-u),z) for u,z in chevron], depth - .021, .040, yellow)
    box("Enamel baseline", (0.0, depth, 8.29), (8.28, .046, .108), yellow, .018)


def planted_portal():
    enamel = finished_surface("01 Forecourt | deep green satin enamel", 0x008654, 0.17, 0.32, "enamel", 21)
    outer = finished_surface("02 Forecourt | emerald folded steel", 0x00664C, 0.34, 0.37, "enamel", 62)
    inner = finished_surface("03 Race soffit | protective enamel", 0x006C58, 0.24, 0.40, "enamel", 91)
    aluminium = finished_surface("04 CNC hardware | directional aluminium", 0xA7ABA6, 0.80, 0.32, "brush", 15)
    concrete = finished_surface("05 Precast plinth | grey limestone", 0xBAB5A4, 0.0, 0.69, "concrete", 40)
    seal = surface("06 EPDM plate isolation", 0x192525, 0.03, 0.70)
    frame = surface("07 Anodized channel | carbon grey", 0x283738, 0.56, 0.40)
    safety = surface("08 Acid yellow | painted wayfinding", 0xFFE017, 0.02, 0.34)
    warm_yellow = finished_surface("Impact guard | traffic yellow", 0xFFCA0C, 0.06, 0.38, "enamel", 36)
    lettering = surface("09 Industrial white | enamel wordmark", 0xF3F4ED, 0.02, 0.38)
    lamp = surface("10 Warm ceramic lens", 0xFFF1D9, 0.0, 0.34)
    shader = lamp.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Emission Color"].default_value = (*rgb(0xFFE5B2), 1.0)
    shader.inputs["Emission Strength"].default_value = 2.3

    # A welded load-bearing box section carries four separate systems:
    # facade plates, crown casing, underside liners, and rear maintenance covers.
    loft("Continuous welded portal frame", 0, TOTAL, [
        (-1.16,-1.61), (0.93,-1.61), (1.095,-1.36), (1.095,1.51),
        (0.92,1.80), (-0.98,1.80), (-1.13,1.54), (-1.13,-1.36),
    ], frame, 0.035)

    # Long radial steel rails remain visible between the painted face and inner liners.
    loft("Continuous outer cap · roll-formed reach", 0.055, TOTAL-0.055, [
        (1.075,-1.585),(1.17,-1.605),(1.26,-1.55),(1.26,1.67),
        (1.125,1.86),(1.025,1.86),(1.085,1.63),
    ], outer, 0.036)
    loft("Recessed throat lining", 0.04, TOTAL-0.04, [
        (-1.17,-1.49),(-1.20,-1.37),(-1.20,1.5),(-1.14,1.64),(-1.08,1.60),(-1.08,-1.42),
    ], inner, 0.042)
    loft("Throat leading trim · machined break line", 0.11, TOTAL-0.11, [
        (-1.145,-1.258),(-1.184,-1.204),(-1.189,-1.09),(-1.15,-1.04),(-1.11,-1.17),
    ], outer, 0.023)

    # On the crown the face plates lie in a single continuous plane. Rolled
    # corner pieces and support panels each have their own seam fasteners.
    left_crown = LEG + BEND
    right_crown = left_crown + SPAN
    joint = [
        0.0, 1.93, 3.77, LEG + BEND * 0.46, left_crown + 0.91,
        right_crown - 0.91, right_crown + BEND * 0.54, TOTAL - 3.77, TOTAL - 1.93, TOTAL,
    ]
    for index, (a, b) in enumerate(zip(joint, joint[1:])):
        loft(f"Facade faceplate {index+1:02d}", a+0.023, b-0.023, [
            (-1.04,-1.64),(-0.945,FACE),(0.855,FACE),(1.152,-1.64),
            (1.113,-1.56),(-1.055,-1.56),
        ], enamel, 0.029)
        for s in (a + 0.19, b - 0.19):
            for radial in (-0.80, 0.68):
                where = point(s, radial, FACE)
                # The centre crown is signage space. Its two plate ends carry hardware.
                bolt("Recessed captive quarter-turn", (where[0], FACE-0.015, where[2]), 0.045, 0.029, aluminium)

    for distance in (0.63, 2.32, 4.58, LEG + BEND * .40, LEG+BEND+.67):
        for s in (distance, TOTAL-distance):
            where = point(s,.69,FACE)
            bolt("Painted structural face bolt", (where[0],FACE-.035,where[2]),.074,.051,warm_yellow)

    for index in range(5):
        a = 0.09 + (TOTAL - 0.18) / 5 * index
        b = 0.09 + (TOTAL - 0.18) / 5 * (index+1)
        loft(f"Rear access door {index+1:02d}", a+0.046, b-0.046,
            [(-0.985,1.205),(-0.882,1.354),(0.843,1.354),(1.035,1.195)], outer, 0.035)

    wordmark(FACE - 0.029, lettering, safety)
    for side in (-1, 1):
        x = side * POST_X
        # Bevels and staged plinth interfaces define load transfer into the forecourt verge.
        box("Precast load pad", (x, 0.015, 0.10), (2.79, 3.15, 0.20), concrete, 0.08)
        box("Rebated isolation bearing", (x, 0.012, 0.245), (2.68, 2.90, 0.117), seal, 0.036)
        box("Welded pressure distribution foot", (x, -0.003, 0.367), (2.62, 2.83, 0.18), frame, 0.045)
        box("Column loading skirt", (x, -0.027, 0.53), (2.4, 2.68, 0.18), outer, 0.042)
        for dz in (-1.23, 1.23):
            for dx in (-1.14, 1.14):
                bolt("Foundation hold-down", (x + dx, dz, 0.466), 0.093, 0.055, aluminium, "UP")
        box("Graphite impact boot", (x, -.10, .87), (2.58, 3.65, 1.70), frame, .16)
        box("Flanged yellow impact belt", (x, -.1, 1.90), (2.66,3.72,.69), warm_yellow, .09)
        for z in (.83, 2.97):
            grille = 1.00 if z > 1 else .81
            box("Recessed cooling grille", (x, FACE-.052,z), (grille,.058,.65), seal, .08)
            for row in range(5):
                box("Setback louvre", (x, FACE-.083,z-.23+row*.115),(grille*.84,.094,.041), frame, .014)
        for dx in (-1,1):
            bolt("Impact belt anchor", (x+dx*.91, FACE-.225,1.87), .064,.046,frame)
            bolt("Welded frame fastener", (x+dx*.73, FACE-.022,4.0), .065,.04,warm_yellow)
        # Vertical rear cable riser with two joint collars links the door to the header loom.
        box("Rear rigid cable conduit", (x + side*.55, 1.374, 2.92), (.21, .184, 3.58), aluminium, .045)
        for z in (1.41, 3.07, 4.53):
            box("Rear conduit saddle", (x + side*.55, 1.458, z), (.38, .120, .115), frame, .025)

    # The soffit light is supported between two flush access covers and shows
    # both its downward diffuser and warm light at the entry camera.
    for x in (-7.51, 7.51):
        box("Soffit service cover", (x, -0.27, 7.86), (3.65, 1.72, 0.09), seal, 0.056)
        box("Soffit ribbed access plate", (x, -0.48, 7.81), (3.38, 1.41, 0.041), outer, 0.023)
        for dx in (-1.37, -0.46, 0.46, 1.37):
            box("Soffit ventilation bar", (x+dx, -0.47, 7.78), (0.061, 1.11, 0.035), frame, 0.009)
    box("Central overhead lamp carrier", (0, -1.05, 7.76), (5.70, 0.99, 0.15), frame, 0.068)
    box("Anodized inset trim", (0, -1.10, 7.67), (5.12, 0.58, 0.07), aluminium, 0.032)
    box("Entrance guide light", (0, -1.10, 7.62), (4.83, 0.49, 0.069), lamp, 0.03)
    box("Guide lens edge visible from camera", (0, -1.47, 7.66), (4.52, 0.053, 0.052), lamp, 0.022)


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=ROOT / "assets/models/start06_arch.glb")
    parser.add_argument("--source", type=Path, default=Path(__file__).resolve().with_name("start06_arch.blend"))
    args = parser.parse_args(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else [])
    bpy.ops.wm.read_factory_settings(use_empty=True)
    planted_portal()
    proportions = bpy.data.objects.new("Portal • structural proportions", None)
    bpy.context.scene.collection.objects.link(proportions)
    for item in tuple(bpy.context.scene.objects):
        if item != proportions:
            item.parent = proportions
    proportions.scale = (1.032, 1.0, 1.042)

    # Save the named, editable assembly before flattening the modifiers and text.
    args.source.parent.mkdir(parents=True, exist_ok=True)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    selected(bpy.data.objects.get("TRI OR DIE | enamel inlaid wordmark"))
    bpy.ops.file.pack_all()
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(args.source))

    bpy.ops.object.convert(target="MESH")
    join_by_material()
    for obj in bpy.context.scene.objects:
        obj.name = obj.name.replace("R08 · ", "TRI OR DIE · ", 1)
    bake_contact()
    bpy.ops.export_scene.gltf(
        filepath=str(args.output), export_format="GLB", export_yup=True, export_apply=True,
        export_texcoords=True, export_normals=True, export_materials="EXPORT",
        export_vertex_color="ACTIVE", export_all_vertex_colors=True,
    )
    print(f"Exported {args.output} ({args.output.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
