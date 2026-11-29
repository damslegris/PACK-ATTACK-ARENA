#!/usr/bin/env python3
"""
PACK ATTACK — Blender 4.3 Hero Packaging Character & Accessory Pipeline
Run via: blender --background --python blender/build_characters.py

Strictly enforces Section 06 (ABSOLUTE CHARACTER DESIGN RULE):
  THE PACKAGING ITSELF IS THE CHARACTER.
  ZERO eyes, mouths, faces, eyebrows, teeth, arms, legs, hands, feet, or humanoid anatomy.

Exports:
  - assets/models/char_01_can.glb       (Height 1.00m, Width 0.66m)
  - assets/models/char_02_pump.glb      (Height 1.18m, Width 0.63m)
  - assets/models/char_03_bottle.glb    (Height 1.45m, Width 0.62m)
  - assets/models/char_04_jar.glb       (Height 1.24m, Width 0.86m)
  - assets/models/char_05_yogurt.glb    (Height 0.66m, Width 0.69m)
  - assets/models/char_06_xxl_bag.glb   (Height 1.65m, Width 1.10m)
  - assets/models/accessories.glb       (7 modular non-humanoid cosmetic accessories)
"""
import bpy
import bmesh
import mathutils
from mathutils import Matrix, Vector
import math
import os
import random

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "assets", "models")
os.makedirs(OUT_DIR, exist_ok=True)

# Tiny 4x4 dummy image so Blender exports UV0 (TEXCOORD_0) cleanly without bloating GLBs with duplicate PNGs
DUMMY_IMG = None

def ensure_dummy_image():
    global DUMMY_IMG
    if DUMMY_IMG is not None and DUMMY_IMG.name in bpy.data.images:
        return DUMMY_IMG
    img = bpy.data.images.new("WrapPlaceholder", width=4, height=4, alpha=False)
    img.pixels = [1.0] * (4 * 4 * 4)
    DUMMY_IMG = img
    return img

def clear_scene():
    global DUMMY_IMG
    DUMMY_IMG = None
    bpy.ops.wm.read_factory_settings(use_empty=True)

def make_pbr_mat(name, base_color=(1, 1, 1, 1), metallic=0.0, roughness=0.4, alpha=1.0, textured=False):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    bsdf = nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = base_color
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if alpha < 1.0:
        bsdf.inputs["Alpha"].default_value = alpha
        if hasattr(mat, 'surface_render_method'):
            mat.surface_render_method = 'BLENDED'
        else:
            mat.blend_method = 'BLEND'
    if textured:
        tex = nodes.new("ShaderNodeTexImage")
        tex.image = ensure_dummy_image()
        links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    return mat

def apply_cylindrical_uv(obj, z_min: float, z_max: float):
    """Maps cylindrical UV with seam-free per-loop calculation so u=0.25 is Front (-Y) and u=0.75 is Rear (+Y)."""
    mesh = obj.data
    if not mesh.uv_layers:
        mesh.uv_layers.new(name="UVMap")
    uv_layer = mesh.uv_layers.active.data
    denom = max(0.001, z_max - z_min)

    for poly in mesh.polygons:
        us = []
        vs = []
        for li in poly.loop_indices:
            vi = mesh.loops[li].vertex_index
            co = mesh.vertices[vi].co
            u = math.atan2(co.y, co.x) / math.tau + 0.5
            v = min(0.995, max(0.005, (co.z - z_min) / denom))
            us.append(u)
            vs.append(v)
        # Fix wrap seam at u=0 / u=1 across polygon
        if max(us) - min(us) > 0.5:
            us = [u + 1.0 if u < 0.5 else u for u in us]
        for idx, li in enumerate(poly.loop_indices):
            uv_layer[li].uv = (us[idx], vs[idx])

def create_revolved_mesh(name, profile, segs=48, dent_fn=None, superellipse_p=2.0, rx_scale=1.0, ry_scale=1.0):
    """
    profile: list of (r, z, mat_idx, sharp_ring) from bottom to top.
    superellipse_p: 2.0 = circle, >2.0 = rounded rectangle!
    """
    bm = bmesh.new()
    rings = []
    for r_idx, (rad, z, _, _) in enumerate(profile):
        ring_verts = []
        if rad <= 1e-5:
            v = bm.verts.new((0.0, 0.0, z))
            ring_verts.append(v)
        else:
            for s in range(segs):
                ang = (s / segs) * math.tau
                ca, sa = math.cos(ang), math.sin(ang)
                if abs(superellipse_p - 2.0) < 1e-3:
                    x = ca * rad * rx_scale
                    y = sa * rad * ry_scale
                else:
                    # Superellipse rounded-rect cross section
                    exp = 2.0 / superellipse_p
                    x = math.copysign(abs(ca) ** exp, ca) * rad * rx_scale
                    y = math.copysign(abs(sa) ** exp, sa) * rad * ry_scale
                if dent_fn is not None:
                    x, y, z_mod = dent_fn(x, y, z, ang)
                else:
                    z_mod = z
                ring_verts.append(bm.verts.new((x, y, z_mod)))
        rings.append(ring_verts)

    for i in range(len(profile) - 1):
        r0 = rings[i]
        r1 = rings[i + 1]
        mat_idx = profile[i][2]
        smooth = not (profile[i][3] and profile[i + 1][3])
        if len(r0) == 1 and len(r1) > 1:
            for s in range(segs):
                f = bm.faces.new((r0[0], r1[(s + 1) % segs], r1[s]))
                f.material_index = mat_idx
                f.smooth = smooth
        elif len(r1) == 1 and len(r0) > 1:
            for s in range(segs):
                f = bm.faces.new((r0[s], r0[(s + 1) % segs], r1[0]))
                f.material_index = mat_idx
                f.smooth = smooth
        elif len(r0) == segs and len(r1) == segs:
            for s in range(segs):
                sn = (s + 1) % segs
                f = bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
                f.material_index = mat_idx
                f.smooth = smooth

    bm.normal_update()
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    return obj

def soften_edges(obj, width, segments=3):
    bevel = obj.modifiers.new("Manufactured edge radius", 'BEVEL')
    bevel.width = width
    bevel.segments = segments
    bevel.harden_normals = True
    obj.modifiers.new("Weighted surface normals", 'WEIGHTED_NORMAL')

def smooth_mesh(obj):
    for face in obj.data.polygons:
        face.use_smooth = True

def export_glb(filename: str):
    out_path = os.path.join(OUT_DIR, filename)
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format='GLB',
        export_yup=True,
        export_apply=True,
        export_texcoords=True,
        export_normals=True,
        export_materials='EXPORT',
    )
    print(f"Exported {out_path} ({os.path.getsize(out_path)} bytes)")

# =====================================================================
# 01 — THE RECYCLERS: ALUMINIUM 330mL CAN (H=1.00m, W=0.66m)
# =====================================================================
def build_char_01_can():
    clear_scene()
    mat_wrap = make_pbr_mat("Mat_Body_Wrap", (0.96, 0.92, 0.02, 1), metallic=0.38, roughness=0.26, textured=True)
    mat_alu = make_pbr_mat("Mat_Raw_Alu", (0.84, 0.86, 0.89, 1), metallic=0.92, roughness=0.18)
    mat_well = make_pbr_mat("Mat_Can_Recess", (0.07, 0.08, 0.10, 1), metallic=0.55, roughness=0.38)
    rim_transform = Matrix.Translation((0, 0, 0.957)) @ Matrix.Rotation(math.radians(-8), 4, 'X') @ Matrix.Rotation(math.radians(-10), 4, 'Y') @ Matrix.Translation((0, 0, -0.957))

    # Stylized planar athletic crinkle dents on flanks (Reference 03!)
    def can_dent(x, y, z, ang):
        dent = 0.0
        for azimuth, center, width, depth in [(0.25, 0.56, 0.32, 0.24), (2.90, 0.39, 0.25, 0.17), (5.10, 0.73, 0.17, 0.08)]:
            around = math.atan2(math.sin(ang - azimuth), math.cos(ang - azimuth))
            # A tight diagonal crease bordered by a flatter compression panel.
            envelope = max(0.0, 1.0 - abs(around) / 1.1)
            crease = max(0.0, 1.0 - abs(z - center - around * 0.18) / width)
            dent += depth * envelope * crease
        tilt = max(0.0, min(1.0, (z - 0.74) / 0.17))
        base = Vector((x * (1.0 - dent), y * (1.0 - dent), z))
        return base.lerp(rim_transform @ base, tilt)

    # Profile: (radius, z, mat_idx [0=wrap, 1=alu], sharp)
    profile = [
        (0.000, 0.018, 1, False),
        (0.220, 0.018, 1, True),
        (0.255, 0.000, 1, True),   # Bottom stand ring
        (0.278, 0.008, 1, False),
        (0.326, 0.065, 0, False),  # Paint body begins
        (0.330, 0.180, 0, False),
        (0.330, 0.290, 0, False),
        (0.330, 0.390, 0, False),
        (0.330, 0.470, 0, False),
        (0.330, 0.550, 0, False),
        (0.330, 0.660, 0, False),
        (0.330, 0.835, 0, False),
        (0.312, 0.895, 0, False),  # Shoulder taper
        (0.282, 0.952, 1, True),   # Neck chime
        (0.296, 0.978, 1, True),   # Rolled top seam outer
        (0.285, 1.000, 1, True),   # Top lip peak
        (0.268, 0.996, 1, True),
        (0.262, 0.965, 1, True),   # Recessed lid wall
        (0.195, 0.965, 1, False),
        (0.185, 0.971, 1, True),   # Score groove ridge
        (0.030, 0.968, 1, False),
        (0.000, 0.968, 1, False),
    ]
    can = create_revolved_mesh("Can_Body", profile, segs=48, dent_fn=can_dent)
    can.data.materials.append(mat_wrap)
    can.data.materials.append(mat_alu)
    apply_cylindrical_uv(can, 0.060, 0.910)

    # Sculpted 3D Pull-Tab Ring & Center Rivet on Lid (Reference 03 bottom material zoom!)
    bpy.ops.mesh.primitive_cylinder_add(vertices=20, radius=0.032, depth=0.018, location=(0, 0, 0.976))
    rivet = bpy.context.active_object
    rivet.name = "Can_Rivet"
    rivet.data.materials.append(mat_alu)

    bpy.ops.mesh.primitive_torus_add(
        major_radius=0.078, minor_radius=0.017, major_segments=32, minor_segments=12,
        location=(0.0, 0.057, 1.006)
    )
    tab = bpy.context.active_object
    tab.name = "Can_PullTab"
    tab.scale = (0.82, 1.27, 0.57)
    tab.rotation_euler = (math.radians(19), 0, math.radians(12))
    tab.data.materials.append(mat_alu)
    smooth_mesh(tab)

    bpy.ops.mesh.primitive_cylinder_add(vertices=32, radius=0.1, depth=0.006, location=(0.006, -0.106, 0.973))
    recess = bpy.context.active_object
    recess.name = "Can_Drinking_Recess"
    recess.scale = (0.81, 1.17, 1)
    recess.data.materials.append(mat_well)
    bpy.context.view_layer.update()
    for part in (rivet, tab, recess):
        part.matrix_world = rim_transform @ part.matrix_world

    export_glb("char_01_can.glb")

# =====================================================================
# 02 — THE RELOADERS: BLUE REFILLABLE PUMP DISPENSER (H=1.18m, W=0.63m)
# =====================================================================
def build_char_02_pump():
    clear_scene()
    mat_wrap = make_pbr_mat("Mat_Body_Wrap", (0.06, 0.38, 1.0, 1), metallic=0.05, roughness=0.22, textured=True)
    mat_pump = make_pbr_mat("Mat_Pump_Blue", (0.012, 0.095, 0.69, 1), metallic=0.04, roughness=0.27)
    mat_stem = make_pbr_mat("Mat_Pump_Stem", (0.016, 0.053, 0.35, 1), metallic=0.08, roughness=0.20)

    # Rounded-rectangle chamfered plastic body (superellipse p=4.2 matching Reference 03!)
    profile = [
        (0.000, 0.000, 1, True),
        (0.275, 0.000, 1, True),
        (0.315, 0.045, 0, False),
        (0.315, 0.250, 0, False),
        (0.315, 0.520, 0, False),
        (0.315, 0.745, 0, False),
        (0.310, 0.762, 0, False),
        (0.265, 0.823, 0, True),
        (0.172, 0.861, 0, True),
        (0.145, 0.885, 1, False),
        (0.125, 0.920, 1, True),
        (0.000, 0.920, 1, True),
    ]
    body = create_revolved_mesh("Pump_Body", profile, segs=56, superellipse_p=4.2, rx_scale=1.0, ry_scale=0.84)
    body.data.materials.append(mat_wrap)
    body.data.materials.append(mat_pump)
    apply_cylindrical_uv(body, 0.040, 0.825)

    # Ribbed Screw Collar (z=0.90..1.02)
    bm = bmesh.new()
    segs = 48
    for r_i, z in enumerate((0.895, 1.015)):
        ring = []
        for s in range(segs):
            ang = (s / segs) * math.tau
            rib = 0.128 + (0.009 if s % 2 == 0 else 0.0)
            ring.append(bm.verts.new((math.cos(ang) * rib, math.sin(ang) * rib, z)))
        if r_i == 0:
            bot_ring = ring
        else:
            top_ring = ring
    c_bot = bm.verts.new((0, 0, 0.895))
    c_top = bm.verts.new((0, 0, 1.022))
    for s in range(segs):
        sn = (s + 1) % segs
        bm.faces.new((bot_ring[s], bot_ring[sn], top_ring[sn], top_ring[s]))
        bm.faces.new((top_ring[s], top_ring[sn], c_top))
        bm.faces.new((c_bot, bot_ring[sn], bot_ring[s]))
    bm.normal_update()
    collar_mesh = bpy.data.meshes.new("Pump_Collar")
    bm.to_mesh(collar_mesh)
    bm.free()
    collar = bpy.data.objects.new("Pump_Collar", collar_mesh)
    bpy.context.collection.objects.link(collar)
    collar.data.materials.append(mat_pump)

    # Piston Stem
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.048, depth=0.11, location=(0, 0, 1.065))
    stem = bpy.context.active_object
    stem.name = "Pump_Stem"
    stem.data.materials.append(mat_stem)

    # One molded lever keeps the pump silhouette readable from both ends.
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, -0.073, 1.148))
    head = bpy.context.active_object
    head.name = "Pump_Head"
    head.scale = (0.296, 0.348, 0.073)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    head.rotation_euler.x = math.radians(3)
    soften_edges(head, 0.031)
    head.data.materials.append(mat_pump)

    bpy.ops.mesh.primitive_cylinder_add(vertices=20, radius=0.043, depth=0.013, location=(0, -0.206, 1.103))
    outlet = bpy.context.active_object
    outlet.name = "Pump_Nozzle_Outlet"
    outlet.data.materials.append(mat_stem)

    export_glb("char_02_pump.glb")

# =====================================================================
# 03 — THE COMEBACKS: EMERALD SWING-TOP GLASS BOTTLE (H=1.45m, W=0.62m)
# =====================================================================
def build_char_03_bottle():
    clear_scene()
    mat_wrap = make_pbr_mat("Mat_Body_Wrap", (0.0, 0.65, 0.35, 1), metallic=0.08, roughness=0.14, textured=True)
    mat_glass = make_pbr_mat("Mat_Glass_Emerald", (0.008, 0.27, 0.038, 1), metallic=0.05, roughness=0.11)
    mat_ceramic = make_pbr_mat("Mat_Ceramic_White", (0.96, 0.97, 0.95, 1), metallic=0.02, roughness=0.14)
    mat_rubber = make_pbr_mat("Mat_Rubber_Red", (0.88, 0.11, 0.14, 1), metallic=0.0, roughness=0.52)
    mat_wire = make_pbr_mat("Mat_Steel_Wire", (0.84, 0.87, 0.90, 1), metallic=0.94, roughness=0.18)

    # Subtle 14-facet architectural emerald glass reflection profile (Reference 03 material zoom!)
    profile = [
        (0.000, 0.012, 1, True),
        (0.230, 0.000, 1, True),
        (0.278, 0.015, 1, True),
        (0.303, 0.038, 1, False),
        (0.310, 0.081, 1, False),
        (0.310, 0.115, 0, True),
        (0.310, 0.420, 0, False),
        (0.310, 0.745, 0, False),
        (0.303, 0.789, 1, True),
        (0.288, 0.833, 1, False),
        (0.194, 0.970, 1, True),
        (0.139, 1.070, 1, True),
        (0.131, 1.104, 1, False),
        (0.118, 1.220, 1, False),
        (0.142, 1.255, 1, True),   # Neck lug ring
        (0.122, 1.288, 1, True),
        (0.136, 1.305, 3, True),   # Red rubber gasket (mat 3)
        (0.142, 1.335, 3, True),
        (0.118, 1.345, 2, True),   # White ceramic stopper (mat 2)
        (0.148, 1.395, 2, True),
        (0.132, 1.448, 2, True),
        (0.000, 1.452, 2, True),
    ]
    bottle = create_revolved_mesh("Bottle_Body", profile, segs=18)
    bottle.data.materials.append(mat_wrap)
    bottle.data.materials.append(mat_glass)
    bottle.data.materials.append(mat_ceramic)
    bottle.data.materials.append(mat_rubber)
    apply_cylindrical_uv(bottle, 0.105, 0.765)

    # Stainless steel neck collar band + side pivot eyelets for mechanical swing-top (Reference 03!)
    bpy.ops.mesh.primitive_torus_add(major_radius=0.132, minor_radius=0.013, major_segments=28, minor_segments=10, location=(0, 0, 1.235))
    neck_ring = bpy.context.active_object
    neck_ring.name = "BailNeckCollar"
    neck_ring.data.materials.append(mat_wire)
    smooth_mesh(neck_ring)

    # Mechanical Stainless Steel Swing-Top Bail Closure (Reference 02 & 03!)
    for sx in (-1, 1):
        # Upper bail wire from ceramic cap side down to neck collar
        curve_data = bpy.data.curves.new(f"BailUpper_{sx}", type='CURVE')
        curve_data.dimensions = '3D'
        curve_data.bevel_depth = 0.014
        curve_data.bevel_resolution = 4
        sp = curve_data.splines.new('POLY')
        pts = [
            (sx * 0.10, 0.0, 1.405),
            (sx * 0.16, 0.0, 1.389),
            (sx * 0.183, 0.006, 1.334),
            (sx * 0.198, 0.021, 1.262),
            (sx * 0.168, 0.028, 1.226),
        ]
        sp.points.add(len(pts) - 1)
        for idx, p in enumerate(pts):
            sp.points[idx].co = (p[0], p[1], p[2], 1.0)
        c_obj = bpy.data.objects.new(f"BailUpper_{sx}", curve_data)
        bpy.context.collection.objects.link(c_obj)
        bpy.context.view_layer.objects.active = c_obj
        c_obj.select_set(True)
        bpy.ops.object.convert(target='MESH')
        c_obj.data.materials.append(mat_wire)
        c_obj.select_set(False)

    # Lower toggle lever loop wrapping around front/side neck
    lever_curve = bpy.data.curves.new("BailLever", type='CURVE')
    lever_curve.dimensions = '3D'
    lever_curve.bevel_depth = 0.013
    lever_curve.bevel_resolution = 4
    sp2 = lever_curve.splines.new('POLY')
    lpts = [
        (-0.155, 0.02, 1.245),
        (-0.185, -0.05, 1.145),
        (-0.105, -0.135, 1.085),
        (0.105, -0.135, 1.085),
        (0.185, -0.05, 1.145),
        (0.155, 0.02, 1.245),
    ]
    sp2.points.add(len(lpts) - 1)
    for idx, p in enumerate(lpts):
        sp2.points[idx].co = (p[0], p[1], p[2], 1.0)
    l_obj = bpy.data.objects.new("BailLever", lever_curve)
    bpy.context.collection.objects.link(l_obj)
    bpy.context.view_layer.objects.active = l_obj
    l_obj.select_set(True)
    bpy.ops.object.convert(target='MESH')
    l_obj.data.materials.append(mat_wire)

    export_glb("char_03_bottle.glb")

# =====================================================================
# 04 — THE BULKERS: BULK-FOOD GLASS JAR WITH 3D LEGUMES (H=1.24m, W=0.86m)
# =====================================================================
def build_char_04_jar():
    clear_scene()
    mat_wrap = make_pbr_mat("Mat_Body_Wrap", (1.0, 0.49, 0.05, 1), metallic=0.04, roughness=0.30, textured=True)
    mat_glass = make_pbr_mat("Mat_Glass_Clear", (0.90, 0.95, 0.96, 0.22), metallic=0.02, roughness=0.08, alpha=0.22)
    mat_thick_glass = make_pbr_mat("Mat_Glass_Rim", (0.72, 0.86, 0.78, 0.46), metallic=0.02, roughness=0.1, alpha=0.46)
    mat_gold = make_pbr_mat("Mat_Gold_Lid", (0.95, 0.72, 0.10, 1), metallic=0.88, roughness=0.22)
    mat_pea_a = make_pbr_mat("Mat_Chickpea_A", (0.77, 0.44, 0.15, 1), metallic=0.0, roughness=0.48)
    mat_pea_b = make_pbr_mat("Mat_Chickpea_B", (0.65, 0.32, 0.09, 1), metallic=0.0, roughness=0.57)
    mat_clamp = make_pbr_mat("Mat_Copper_Clamp", (0.78, 0.45, 0.20, 1), metallic=0.85, roughness=0.26)

    # 1. Outer transparent glass jar body
    jar_prof = [
        (0.000, 0.000, 1, True),
        (0.343, 0.000, 1, True),
        (0.400, 0.015, 1, False),
        (0.425, 0.046, 1, False),
        (0.430, 0.072, 0, False),
        (0.430, 0.500, 0, False),
        (0.430, 0.889, 0, False),
        (0.419, 0.931, 0, False),
        (0.377, 0.983, 1, False),
        (0.373, 1.003, 1, True),
        (0.391, 1.015, 1, True),
        (0.388, 1.039, 1, False),
        (0.355, 1.055, 1, True),
    ]
    glass = create_revolved_mesh("Jar_Glass", jar_prof, segs=48)
    glass.data.materials.append(mat_glass)
    glass.data.materials.append(mat_thick_glass)

    # 2. Wrap-around Printed Band Label (z=0.21..0.80)
    lbl_prof = [
        (0.433, 0.220, 0, True),
        (0.433, 0.500, 0, False),
        (0.433, 0.805, 0, True),
    ]
    label = create_revolved_mesh("Jar_Label", lbl_prof, segs=48)
    label.data.materials.append(mat_wrap)
    apply_cylindrical_uv(label, 0.220, 0.805)

    # 3. Smooth Rolled Brushed-Gold Lid with Beveled Rim (Reference 02 & 03!)
    lid_prof = [
        (0.382, 1.040, 0, False),
        (0.419, 1.082, 0, False),
        (0.426, 1.101, 0, True),
        (0.424, 1.205, 0, True),
        (0.402, 1.236, 0, False),
        (0.370, 1.242, 0, True),
        (0.000, 1.242, 0, True),
    ]
    lid = create_revolved_mesh("Jar_GoldLid", lid_prof, segs=24)
    lid.data.materials.append(mat_gold)

    # 4. Side Copper Wire Clamp Detail on Left Shoulder (Reference 03!)
    clamp_curve = bpy.data.curves.new("JarClamp", type='CURVE')
    clamp_curve.dimensions = '3D'
    clamp_curve.bevel_depth = 0.015
    clamp_curve.bevel_resolution = 3
    sp = clamp_curve.splines.new('POLY')
    cpts = [
        (-0.40, -0.05, 1.08),
        (-0.465, -0.05, 0.96),
        (-0.465, 0.05, 0.82),
        (-0.425, 0.05, 0.78),
    ]
    sp.points.add(len(cpts) - 1)
    for idx, p in enumerate(cpts):
        sp.points[idx].co = (p[0], p[1], p[2], 1.0)
    cl_obj = bpy.data.objects.new("JarClamp", clamp_curve)
    bpy.context.collection.objects.link(cl_obj)
    bpy.context.view_layer.objects.active = cl_obj
    cl_obj.select_set(True)
    bpy.ops.object.convert(target='MESH')
    cl_obj.data.materials.append(mat_clamp)
    cl_obj.select_set(False)

    # 5. Naturally Distributed 3D Chickpeas / Legumes Inside Jar (Section 07: NEVER uniform grid rows!)
    rng = random.Random(4204)
    bm_peas = bmesh.new()
    # Create an inner core cylinder of chickpea mass + ~155 individually jittered organic 3D chickpeas on outer shell & top pile!
    bmesh.ops.create_cone(
        bm_peas, cap_ends=True, cap_tris=True, segments=24,
        radius1=0.335, radius2=0.335, depth=0.84,
        matrix=mathutils.Matrix.Translation((0, 0, 0.47))
    )
    placed = []
    attempts = 0
    while len(placed) < 165 and attempts < 2400:
        attempts += 1
        # Concentrate visible chickpeas in lower window (z=0.05..0.24) and upper window + top heap (z=0.77..0.98)
        if rng.random() < 0.44:
            z = rng.uniform(0.055, 0.245)
            r_shell = rng.uniform(0.315, 0.372)
            ang = rng.uniform(0, math.tau)
            px, py = math.cos(ang) * r_shell, math.sin(ang) * r_shell
        else:
            z = rng.uniform(0.765, 0.975)
            if z > 0.90:
                r_shell = math.sqrt(rng.uniform(0.0, 1.0)) * 0.345
            else:
                r_shell = rng.uniform(0.310, 0.372)
            ang = rng.uniform(0, math.tau)
            px, py = math.cos(ang) * r_shell, math.sin(ang) * r_shell

        rad = rng.uniform(0.044, 0.058)
        too_close = False
        for (ox, oy, oz, orad) in placed:
            if (px - ox)**2 + (py - oy)**2 + (z - oz)**2 < ((rad + orad) * 0.74)**2:
                too_close = True
                break
        if too_close:
            continue
        placed.append((px, py, z, rad))

        ret = bmesh.ops.create_icosphere(bm_peas, subdivisions=2, radius=rad)
        verts = ret["verts"]
        # Organic chickpea beak asymmetry + random 3D rotation
        rx_s = rng.uniform(0.88, 1.14)
        ry_s = rng.uniform(0.88, 1.14)
        rz_s = rng.uniform(0.84, 1.08)
        rot_a = rng.uniform(0, math.tau)
        ca, sa = math.cos(rot_a), math.sin(rot_a)
        pea_material = 0 if rng.random() < 0.72 else 1
        for v in verts:
            for face in v.link_faces:
                face.material_index = pea_material
            vx, vy, vz = v.co.x * rx_s, v.co.y * ry_s, v.co.z * rz_s
            if vx > rad * 0.5:
                vx *= 1.16  # Little chickpea beak!
            rx = vx * ca - vy * sa
            ry = vx * sa + vy * ca
            v.co.x = px + rx
            v.co.y = py + ry
            v.co.z = z + vz

    for f in bm_peas.faces:
        f.smooth = True
    bm_peas.normal_update()
    pea_mesh = bpy.data.meshes.new("Jar_Chickpeas")
    bm_peas.to_mesh(pea_mesh)
    bm_peas.free()
    peas_obj = bpy.data.objects.new("Jar_Chickpeas", pea_mesh)
    bpy.context.collection.objects.link(peas_obj)
    peas_obj.data.materials.append(mat_pea_a)
    peas_obj.data.materials.append(mat_pea_b)

    export_glb("char_04_jar.glb")

# =====================================================================
# 05 — THE NAKED PACKS: YOGURT CUP WITH FOIL LID (H=0.66m, W=0.69m)
# =====================================================================
def build_char_05_yogurt():
    clear_scene()
    mat_wrap = make_pbr_mat("Mat_Body_Wrap", (0.98, 0.35, 0.66, 1), metallic=0.04, roughness=0.28, textured=True)
    mat_white_rim = make_pbr_mat("Mat_Cup_Rim", (0.96, 0.95, 0.96, 1), metallic=0.02, roughness=0.26)
    mat_foil = make_pbr_mat("Mat_Foil_Silver", (0.89, 0.91, 0.95, 1), metallic=0.94, roughness=0.20)

    # Tapered thermoformed yogurt pot (clearly smallest at 0.66m!)
    profile = [
        (0.000, 0.008, 1, True),
        (0.222, 0.000, 1, True),
        (0.236, 0.095, 0, True),   # Lower stepped ring (Reference 03!)
        (0.252, 0.115, 0, False),
        (0.278, 0.340, 0, False),
        (0.308, 0.585, 0, False),
        (0.348, 0.608, 1, True),   # Wide top flange lip
        (0.348, 0.625, 1, True),
        (0.305, 0.625, 1, True),
    ]
    cup = create_revolved_mesh("Yogurt_Cup", profile, segs=44, superellipse_p=2.6)
    cup.data.materials.append(mat_wrap)
    cup.data.materials.append(mat_white_rim)
    apply_cylindrical_uv(cup, 0.030, 0.595)

    # Foil follows the sealed lip until the corner folds down into a peel tab.
    bm = bmesh.new()
    segs = 48
    rings_r = [0.0, 0.10, 0.20, 0.28, 0.334, 0.345, 0.360]
    ring_verts = []
    for ri, r in enumerate(rings_r):
        if r == 0.0:
            ring_verts.append([bm.verts.new((0, 0, 0.630))])
            continue
        rv = []
        for s in range(segs):
            ang = (s / segs) * math.tau
            exp = 2.0 / 2.6
            ca, sa = math.cos(ang), math.sin(ang)
            x = math.copysign(abs(ca) ** exp, ca) * r
            y = math.copysign(abs(sa) ** exp, sa) * r
            outer = max(0.0, (r - 0.26) / 0.10)
            corner = max(0.0, (math.cos(ang + 0.98) - 0.86) / 0.14)
            crinkle = (0.001 + outer * 0.0035) * math.sin(ang * 13.0 + r * 48.0)
            z = 0.631 + crinkle + (0.004 if ri == 4 else 0.0)
            if ri == 6:
                reach = outer * corner
                x *= 1.0 + 0.18 * reach
                y *= 1.0 + 0.18 * reach
                z -= 0.113 * reach
            rv.append(bm.verts.new((x, y, z)))
        ring_verts.append(rv)

    for ri in range(len(rings_r) - 1):
        r0 = ring_verts[ri]
        r1 = ring_verts[ri + 1]
        if len(r0) == 1:
            for s in range(segs):
                f = bm.faces.new((r0[0], r1[(s + 1) % segs], r1[s]))
                f.smooth = True
        else:
            for s in range(segs):
                sn = (s + 1) % segs
                f = bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
                f.smooth = False  # Crisp faceted foil crinkles catch metallic sun glints!

    bm.normal_update()
    foil_mesh = bpy.data.meshes.new("Yogurt_Foil")
    bm.to_mesh(foil_mesh)
    bm.free()
    foil = bpy.data.objects.new("Yogurt_Foil", foil_mesh)
    bpy.context.collection.objects.link(foil)
    foil.data.materials.append(mat_foil)
    foil_uv = foil_mesh.uv_layers.new(name="UVMap")
    for loop in foil_mesh.loops:
        x, y, _ = foil_mesh.vertices[loop.vertex_index].co
        foil_uv.data[loop.index].uv = (x * 1.35 + 0.5, y * 1.35 + 0.5)

    # Solidify foil slightly so underside of peeled corner renders cleanly from all angles
    sol = foil.modifiers.new("Solidify", 'SOLIDIFY')
    sol.thickness = 0.006

    export_glb("char_05_yogurt.glb")

# =====================================================================
# 06 — THE BIG ONES: FLEXIBLE INFLATED XXL SNACK BAG (H=1.65m, W=1.10m)
# =====================================================================
def build_char_06_xxl_bag():
    clear_scene()
    mat_wrap = make_pbr_mat("Mat_Body_Wrap", (0.53, 0.22, 1.0, 1), metallic=0.24, roughness=0.24, textured=True)
    mat_seal = make_pbr_mat("Mat_Bag_Seal", (0.42, 0.15, 0.88, 1), metallic=0.30, roughness=0.28)

    # Tension pulls the inflated film diagonally in from each crimped seam.
    bm = bmesh.new()
    segs_u = 48
    segs_v = 22
    H_body_bot = 0.075
    H_body_top = 1.565

    rings = []
    for iv in range(segs_v + 1):
        tv = iv / segs_v  # 0 at bottom seal, 1 at top seal
        z = H_body_bot + tv * (H_body_top - H_body_bot)
        # Pillow inflation envelope: pinches flat (y -> thin) at top & bottom seals while flaring wide in X!
        pinch = math.sin(tv * math.pi) ** 0.62
        flare_x = 0.483 + 0.072 * (1.0 - math.sin(tv * math.pi) ** 0.8)
        depth_y = 0.020 + 0.275 * pinch

        ring = []
        for iu in range(segs_u):
            ang = (iu / segs_u) * math.tau
            ca, sa = math.cos(ang), math.sin(ang)
            # Pillow pouch cross-section: wide X, lenticular pinched side seams at ca = +-1
            bend = 0.027 * math.sin(2.0 * math.pi * tv) * pinch
            x = ca * flare_x + bend
            side_pinch = (abs(sa) ** 0.56)
            y = math.copysign(side_pinch, sa) * depth_y
            fold = 0.0
            for sign, drift, strength in [(-1, 0.21, 0.068), (1, -0.22, 0.082)]:
                path = sign * (0.80 - 0.38 * math.sin(math.pi * tv)) + drift * (tv - 0.5)
                region = (abs(tv - 0.5) * 1.4 + 0.20) * pinch
                fold += strength * region * max(0.0, 1.0 - abs(ca - path) / 0.21)
            y -= math.copysign(fold * side_pinch, sa)
            ring.append(bm.verts.new((x, y, z)))
        rings.append(ring)

    bag_uv = bm.loops.layers.uv.new("UVMap")
    for iv in range(segs_v):
        r0 = rings[iv]
        r1 = rings[iv + 1]
        for iu in range(segs_u):
            iun = (iu + 1) % segs_u
            f = bm.faces.new((r0[iu], r0[iun], r1[iun], r1[iu]))
            f.material_index = 0
            f.smooth = True
            # Printed film has a planar layout per face. Stretching spherical UVs near
            # the seals distorted the type. Use the undeformed print width instead.
            for loop, (column, row) in zip(f.loops, [(iu, iv), (iu + 1, iv), (iu + 1, iv + 1), (iu, iv + 1)]):
                x = math.cos(column / segs_u * math.tau)
                u = 0.5 + (1.0 - x) * 0.25 if iu < segs_u / 2 else (1.0 + x) * 0.25
                loop[bag_uv].uv = (u, row / segs_v)

    bm.normal_update()
    bag_mesh = bpy.data.meshes.new("XXL_Bag_Body")
    bm.to_mesh(bag_mesh)
    bm.free()
    bag = bpy.data.objects.new("XXL_Bag_Body", bag_mesh)
    bpy.context.collection.objects.link(bag)
    bag.data.materials.append(mat_wrap)

    # Top & Bottom Heat-Crimped Serrated Fin Seals (z=0.0..0.085 and z=1.555..1.650)
    for is_top, (z0, z1) in enumerate([(0.082, 0.000), (1.558, 1.650)]):
        bm_s = bmesh.new()
        n_teeth = 36
        top_f, top_b, bot_f, bot_b = [], [], [], []
        for i in range(n_teeth + 1):
            t = (i / n_teeth) * 2.0 - 1.0  # -1 .. +1
            x = t * 0.555
            zig = 0.009 if i % 2 == 0 else 0.0
            zf = z1 - zig if is_top else z1 + zig
            top_f.append(bm_s.verts.new((x, -0.020, z0)))
            top_b.append(bm_s.verts.new((x,  0.020, z0)))
            bot_f.append(bm_s.verts.new((x, -0.008, zf)))
            bot_b.append(bm_s.verts.new((x,  0.008, zf)))
        for i in range(n_teeth):
            bm_s.faces.new((top_f[i], top_f[i+1], bot_f[i+1], bot_f[i]))
            bm_s.faces.new((bot_b[i], bot_b[i+1], top_b[i+1], top_b[i]))
            bm_s.faces.new((bot_f[i], bot_f[i+1], bot_b[i+1], bot_b[i]))
        bm_s.normal_update()
        sm = bpy.data.meshes.new(f"XXL_Seal_{is_top}")
        bm_s.to_mesh(sm)
        bm_s.free()
        seal_uv = sm.uv_layers.new(name="UVMap")
        for loop in sm.loops:
            x, _, z = sm.vertices[loop.vertex_index].co
            seal_uv.data[loop.index].uv = (x / 1.11 + 0.5, (z - z0) / (z1 - z0) * 0.25)
        sobj = bpy.data.objects.new(f"XXL_Seal_{is_top}", sm)
        bpy.context.collection.objects.link(sobj)
        sobj.data.materials.append(mat_seal)

    export_glb("char_06_xxl_bag.glb")

# =====================================================================
# MODULAR COSMETIC ACCESSORIES (Reference 04 & Section 11 — ZERO FACES!)
# Each root object named cleanly at origin (0,0,0) for runtime socket attachment
# =====================================================================
def build_accessories():
    clear_scene()
    mat_gold = make_pbr_mat("Mat_Acc_Gold", (0.98, 0.76, 0.08, 1), metallic=0.88, roughness=0.20)
    mat_yellow = make_pbr_mat("Mat_Acc_Yellow", (0.96, 1.00, 0.00, 1), metallic=0.10, roughness=0.28)
    mat_emerald = make_pbr_mat("Mat_Acc_Emerald", (0.00, 0.72, 0.47, 1), metallic=0.10, roughness=0.26)
    mat_carbon = make_pbr_mat("Mat_Acc_Carbon", (0.08, 0.08, 0.10, 1), metallic=0.25, roughness=0.32)
    mat_white = make_pbr_mat("Mat_Acc_White", (0.95, 0.96, 0.94, 1), metallic=0.05, roughness=0.28)
    mat_purple = make_pbr_mat("Mat_Acc_Purple", (0.62, 0.28, 1.0, 1), metallic=0.15, roughness=0.28)

    def join_into(objs, root_name, offset_x=0.0):
        bpy.ops.object.select_all(action='DESELECT')
        for o in objs:
            o.select_set(True)
        bpy.context.view_layer.objects.active = objs[0]
        if len(objs) > 1:
            bpy.ops.object.join()
        res = bpy.context.active_object
        res.name = root_name
        res.location = (0, 0, 0)
        return res

    # 1. acc_horns — Curved Golden Sport Bull-Horns (Reference 04 Canette example!)
    horn_objs = []
    for sx in (-1, 1):
        cd = bpy.data.curves.new(f"Horn_{sx}", 'CURVE')
        cd.dimensions = '3D'
        cd.bevel_depth = 0.052
        cd.bevel_resolution = 5
        sp = cd.splines.new('NURBS')
        pts = [
            (sx * 0.22, 0.0, 0.00, 1.0),
            (sx * 0.34, 0.0, 0.08, 0.82),
            (sx * 0.38, -0.02, 0.22, 0.48),
            (sx * 0.31, -0.03, 0.34, 0.14),
        ]
        sp.points.add(len(pts) - 1)
        for i, (px, py, pz, rad) in enumerate(pts):
            sp.points[i].co = (px, py, pz, 1.0)
            sp.points[i].radius = rad
        sp.use_endpoint_u = True
        ho = bpy.data.objects.new(f"Horn_{sx}", cd)
        bpy.context.collection.objects.link(ho)
        bpy.context.view_layer.objects.active = ho
        ho.select_set(True)
        bpy.ops.object.convert(target='MESH')
        ho.data.materials.append(mat_gold)
        ho.select_set(False)
        horn_objs.append(ho)
    join_into(horn_objs, "acc_horns")

    # 2. acc_crown — 5-Point Golden Champion Crown (Reference 04 Bocal example!)
    bm = bmesh.new()
    n_pts = 10
    r_base = 0.24
    bot_v, top_v = [], []
    for i in range(n_pts):
        ang = (i / n_pts) * math.tau
        r_top = 0.285 if i % 2 == 0 else 0.235
        z_top = 0.24 if i % 2 == 0 else 0.105
        bot_v.append(bm.verts.new((math.cos(ang) * r_base, math.sin(ang) * r_base, 0.0)))
        top_v.append(bm.verts.new((math.cos(ang) * r_top, math.sin(ang) * r_top, z_top)))
    for i in range(n_pts):
        inext = (i + 1) % n_pts
        bm.faces.new((bot_v[i], bot_v[inext], top_v[inext], top_v[i]))
    bm.normal_update()
    cm = bpy.data.meshes.new("acc_crown_mesh")
    bm.to_mesh(cm)
    bm.free()
    crown = bpy.data.objects.new("acc_crown", cm)
    bpy.context.collection.objects.link(crown)
    sol = crown.modifiers.new("Sol", 'SOLIDIFY')
    sol.thickness = 0.028
    bpy.context.view_layer.objects.active = crown
    crown.select_set(True)
    bpy.ops.object.modifier_apply(modifier="Sol")
    bev_c = crown.modifiers.new("Bev", 'BEVEL')
    bev_c.width = 0.008
    bev_c.segments = 2
    bpy.ops.object.modifier_apply(modifier="Bev")
    crown.data.materials.append(mat_gold)
    crown.select_set(False)

    # 3. acc_cap — Athletic 3R Baseball Cap (White Dome + Electric Yellow Visor, Reference 04!)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=28, ring_count=14, radius=0.29, location=(0, 0, 0.02))
    dome = bpy.context.active_object
    # Flatten bottom hemisphere
    for v in dome.data.vertices:
        if v.co.z < 0.0:
            v.co.z = 0.0
        else:
            v.co.z *= 0.78
    dome.data.materials.append(mat_white)
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.28, depth=0.024, location=(0, -0.19, 0.028))
    visor = bpy.context.active_object
    visor.scale = (0.95, 0.85, 1.0)
    visor.rotation_euler = (math.radians(8), 0, 0)
    visor.data.materials.append(mat_yellow)
    join_into([dome, visor], "acc_cap")

    # 4. acc_tophat — Carbon Top Hat with Emerald Band (Reference 04!)
    bpy.ops.mesh.primitive_cylinder_add(vertices=32, radius=0.34, depth=0.028, location=(0, 0, 0.014))
    brim = bpy.context.active_object
    brim.data.materials.append(mat_carbon)
    bpy.ops.mesh.primitive_cylinder_add(vertices=32, radius=0.22, depth=0.26, location=(0, 0, 0.145))
    cyl = bpy.context.active_object
    cyl.data.materials.append(mat_carbon)
    bpy.ops.mesh.primitive_cylinder_add(vertices=32, radius=0.226, depth=0.048, location=(0, 0, 0.052))
    band = bpy.context.active_object
    band.data.materials.append(mat_emerald)
    join_into([brim, cyl, band], "acc_tophat")

    # 5. acc_headphones — Over-Top Pro DJ Headphones (Carbon Arch + Electric Yellow Pads, Reference 04!)
    bpy.ops.mesh.primitive_torus_add(major_radius=0.35, minor_radius=0.028, major_segments=32, minor_segments=12, location=(0, 0, -0.08))
    arch = bpy.context.active_object
    arch.rotation_euler = (math.radians(90), 0, 0)
    for v in arch.data.vertices:
        if v.co.y > 0.05:  # Keep upper semicircle (after 90deg X rot, local +Y -> world -Z)
            v.co.y = 0.05
    arch.data.materials.append(mat_carbon)
    hp_objs = [arch]
    for sx in (-1, 1):
        bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.11, depth=0.075, location=(sx * 0.35, 0, -0.11), rotation=(0, math.radians(90), 0))
        cup_o = bpy.context.active_object
        cup_o.data.materials.append(mat_carbon)
        bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.095, depth=0.032, location=(sx * 0.315, 0, -0.11), rotation=(0, math.radians(90), 0))
        pad_o = bpy.context.active_object
        pad_o.data.materials.append(mat_yellow)
        hp_objs.extend([cup_o, pad_o])
    join_into(hp_objs, "acc_headphones")

    # 6. acc_ribbon — White Athletic Headband & Knot (Reference 04 Yaourt example!)
    bpy.ops.mesh.primitive_torus_add(major_radius=0.28, minor_radius=0.042, major_segments=32, minor_segments=12, location=(0, 0, 0.03))
    band_r = bpy.context.active_object
    band_r.data.materials.append(mat_white)
    rib_objs = [band_r]
    for sx in (-1, 1):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=10, radius=0.095, location=(sx * 0.11, -0.26, 0.06))
        ear = bpy.context.active_object
        ear.scale = (1.25, 0.55, 0.72)
        ear.rotation_euler = (0, math.radians(sx * -22), 0)
        ear.data.materials.append(mat_white)
        rib_objs.append(ear)
    join_into(rib_objs, "acc_ribbon")

    # 7. acc_wings — Decorative Aerodynamic Sport Wings on Sides (Reference 04 Bouteille & XXL examples!)
    wing_objs = []
    for sx in (-1, 1):
        for feather in range(3):
            bpy.ops.mesh.primitive_uv_sphere_add(
                segments=16, ring_count=10, radius=0.14 - feather * 0.022,
                location=(sx * (0.38 + feather * 0.05), 0.03 * feather, -0.22 + (2 - feather) * 0.09)
            )
            w = bpy.context.active_object
            w.scale = (1.45, 0.24, 0.48)
            w.rotation_euler = (0, math.radians(sx * -(28 - feather * 10)), math.radians(sx * -10))
            w.data.materials.append(mat_white if feather < 2 else mat_purple)
            wing_objs.append(w)
    join_into(wing_objs, "acc_wings")

    export_glb("accessories.glb")

if __name__ == "__main__":
    build_char_01_can()
    build_char_02_pump()
    build_char_03_bottle()
    build_char_04_jar()
    build_char_05_yogurt()
    build_char_06_xxl_bag()
    build_accessories()
