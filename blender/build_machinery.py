#!/usr/bin/env python3
"""
PACK ATTACK — Blender 4.3 Signature Industrial Architecture & Articulated Machinery Pipeline
Run via: blender --background --python blender/build_machinery.py

Exports:
  - assets/models/arch_tri_or_die.glb   (Monumental rounded portal arch with banner UV & under-lights)
  - assets/models/robot_arm_sorter.glb  (Hierarchical articulated robotic arm with named pivots & grippers)
  - assets/models/fan_propeller.glb     (Signature 3-blade industrial fan with spherical blade tips, Ref 06)
  - assets/models/spinner_sweeper.glb   (4-arm mechanical sweeper with central hydraulic rotor, Ref 07)
"""
import bpy
import bmesh
import math
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "assets", "models")
os.makedirs(OUT_DIR, exist_ok=True)

DUMMY_IMG = None

def clear_scene():
    global DUMMY_IMG
    DUMMY_IMG = None
    bpy.ops.wm.read_factory_settings(use_empty=True)

def ensure_dummy_image():
    global DUMMY_IMG
    if DUMMY_IMG is not None:
        return DUMMY_IMG
    img = bpy.data.images.new("BannerPlaceholder", width=4, height=4, alpha=False)
    img.pixels = [1.0] * (4 * 4 * 4)
    DUMMY_IMG = img
    return img

def make_mat(name, color=(1, 1, 1, 1), metallic=0.1, roughness=0.4, emission=None, textured=False):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    bsdf = nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = color
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if emission is not None:
        bsdf.inputs["Emission Color"].default_value = emission
        bsdf.inputs["Emission Strength"].default_value = 3.2
    if textured:
        tex = nodes.new("ShaderNodeTexImage")
        tex.image = ensure_dummy_image()
        links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    return mat

def add_beveled_box(name, size_xyz, loc_xyz, mat, bevel_w=0.08, segs=3, parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc_xyz)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = size_xyz
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    bev = obj.modifiers.new("Bevel", 'BEVEL')
    bev.width = bevel_w
    bev.segments = segs
    bpy.ops.object.modifier_apply(modifier="Bevel")
    obj.data.materials.append(mat)
    if parent is not None:
        obj.parent = parent
    return obj

def export_glb(filename: str, apply_transforms=True):
    out_path = os.path.join(OUT_DIR, filename)
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format='GLB',
        export_yup=True,
        export_apply=apply_transforms,
        export_texcoords=True,
        export_normals=True,
        export_materials='EXPORT',
    )
    print(f"Exported {out_path} ({os.path.getsize(out_path)} bytes)")

# =====================================================================
# 1. MONUMENTAL "TRI OR DIE" PORTAL ARCH (Reference 07!)
# Span: X = -9.5m .. +9.5m (clear inner opening 14.0m wide x 7.2m tall)
# =====================================================================
def build_arch_portal():
    clear_scene()
    mat_emerald = make_mat("Mat_Arch_Emerald", (0.00, 0.64, 0.40, 1), metallic=0.28, roughness=0.30)
    mat_yellow = make_mat("Mat_Arch_Yellow", (0.96, 1.00, 0.00, 1), metallic=0.18, roughness=0.30)
    mat_concrete = make_mat("Mat_Arch_Concrete", (0.82, 0.83, 0.81, 1), metallic=0.04, roughness=0.68)
    mat_dark = make_mat("Mat_Arch_SteelDark", (0.10, 0.11, 0.13, 1), metallic=0.65, roughness=0.34)
    mat_light = make_mat("Mat_Arch_Light", (1.0, 0.94, 0.76, 1), metallic=0.0, roughness=0.15, emission=(1.0, 0.90, 0.62, 1))
    mat_banner = make_mat("Mat_Arch_Banner", (1.0, 1.0, 1.0, 1), metallic=0.08, roughness=0.25, textured=True)

    # Sculpted Curved-Shoulder Portal Shell swept along a rounded U-arch path!
    # Outer curve from x=-8.6, z=1.6 -> rounded corner R=2.4 -> top beam z=9.6 -> x=+8.6, z=1.6
    bm = bmesh.new()
    # Generate centerline points & normals of U-arch in XZ plane
    arch_pts = []
    # Left leg up
    for z in [1.5, 4.2, 6.8]:
        arch_pts.append((-8.3, z, 1.0, 0.0))
    # Left rounded shoulder (center at x=-5.9, z=6.8, radius=2.4)
    for k in range(1, 14):
        ang = math.pi - (k / 14) * (math.pi * 0.5)
        cx, cz = -5.9 + math.cos(ang) * 2.4, 6.8 + math.sin(ang) * 2.4
        arch_pts.append((cx, cz, -math.cos(ang), -math.sin(ang)))
    # Top span
    for x in [-4.5, 0.0, 4.5]:
        arch_pts.append((x, 9.2, 0.0, -1.0))
    # Right rounded shoulder (center at x=+5.9, z=6.8, radius=2.4)
    for k in range(1, 14):
        ang = (math.pi * 0.5) - (k / 14) * (math.pi * 0.5)
        cx, cz = 5.9 + math.cos(ang) * 2.4, 6.8 + math.sin(ang) * 2.4
        arch_pts.append((cx, cz, -math.cos(ang), -math.sin(ang)))
    # Right leg down
    for z in [6.8, 4.2, 1.5]:
        arch_pts.append((8.3, z, -1.0, 0.0))

    # Cross-section with chamfered octagonal industrial steel profile (half-thickness W=1.35, depth Y=2.4)
    sec_local = [
        (-1.25, -1.05), (-1.05, -1.25), (1.05, -1.25), (1.25, -1.05),
        (1.25,  1.05), (1.05,  1.25), (-1.05, 1.25), (-1.25,  1.05),
    ]
    rings = []
    for (px, pz, in_x, in_z) in arch_pts:
        # Tangent vector -> outward normal (-in_x, -in_z)
        ox, oz = -in_x, -in_z
        rv = []
        for (su, sy) in sec_local:
            # su along inward->outward axis, sy along Y depth
            vx = px + ox * su
            vz = pz + oz * su
            vy = sy
            rv.append(bm.verts.new((vx, vy, vz)))
        rings.append(rv)

    n_sec = len(sec_local)
    for i in range(len(rings) - 1):
        r0, r1 = rings[i], rings[i + 1]
        for s in range(n_sec):
            sn = (s + 1) % n_sec
            f = bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
            f.smooth = False

    bm.normal_update()
    arch_mesh = bpy.data.meshes.new("Arch_Shell")
    bm.to_mesh(arch_mesh)
    bm.free()
    arch_obj = bpy.data.objects.new("Arch_Shell", arch_mesh)
    bpy.context.collection.objects.link(arch_obj)
    arch_obj.data.materials.append(mat_emerald)

    # Heavy Dark-Steel & Concrete Plinth Bases with Warm Indicator Light Bars (Reference 07!)
    for sx in (-1, 1):
        add_beveled_box(f"Arch_FootConcrete_{sx}", (3.65, 3.45, 0.42), (sx * 8.3, 0.0, 0.21), mat_concrete, bevel_w=0.06)
        add_beveled_box(f"Arch_Plinth_{sx}", (3.35, 3.15, 1.48), (sx * 8.3, 0.0, 1.12), mat_dark, bevel_w=0.09)
        add_beveled_box(f"Arch_Collar_{sx}", (3.05, 2.92, 0.28), (sx * 8.3, 0.0, 1.92), mat_yellow, bevel_w=0.04)
        # Warm glowing LED sconce strip on front & rear of base plinth (Reference 07!)
        for sy in (-1, 1):
            add_beveled_box(f"Arch_PlinthLED_{sx}_{sy}", (1.35, 0.12, 0.18), (sx * 8.3, sy * 1.58, 1.38), mat_light, bevel_w=0.02)
        # Ribbed steel stiffener collars up the legs
        for rz in (3.5, 5.5):
            add_beveled_box(f"Arch_Rib_{sx}_{rz}", (2.78, 2.78, 0.26), (sx * 8.3, 0.0, rz), mat_dark, bevel_w=0.04)

    # Recessed Front & Rear Illuminated Sign Panels (X = -6.0 .. +6.0, Z = 8.05 .. 10.15)
    add_beveled_box("Arch_SignHousing", (12.6, 2.72, 2.35), (0.0, 0.0, 9.25), mat_dark, bevel_w=0.08)

    # Front (-Y) and Rear (+Y) Banner Quads with exact [0..1] UVs so ">> TRI OR DIE >>" reads cleanly both ways!
    bm_b = bmesh.new()
    # Front quad at y = -1.38 (facing -Y)
    vf0 = bm_b.verts.new((-6.05, -1.38, 8.22))
    vf1 = bm_b.verts.new(( 6.05, -1.38, 8.22))
    vf2 = bm_b.verts.new(( 6.05, -1.38, 10.28))
    vf3 = bm_b.verts.new((-6.05, -1.38, 10.28))
    ff = bm_b.faces.new((vf0, vf1, vf2, vf3))
    # Rear quad at y = +1.38 (facing +Y)
    vr0 = bm_b.verts.new(( 6.05,  1.38, 8.22))
    vr1 = bm_b.verts.new((-6.05,  1.38, 8.22))
    vr2 = bm_b.verts.new((-6.05,  1.38, 10.28))
    vr3 = bm_b.verts.new(( 6.05,  1.38, 10.28))
    fr = bm_b.faces.new((vr0, vr1, vr2, vr3))

    uv_lay = bm_b.loops.layers.uv.new("UVMap")
    uv_coords = [(0.0, 0.0), (1.0, 0.0), (1.0, 1.0), (0.0, 1.0)]
    for face in (ff, fr):
        for idx, loop in enumerate(face.loops):
            loop[uv_lay].uv = uv_coords[idx]

    bm_b.normal_update()
    b_mesh = bpy.data.meshes.new("Arch_BannerPlanes")
    bm_b.to_mesh(b_mesh)
    bm_b.free()
    b_obj = bpy.data.objects.new("Arch_BannerPlanes", b_mesh)
    bpy.context.collection.objects.link(b_obj)
    b_obj.data.materials.append(mat_banner)

    # Warm Under-Arch Stadium Floodlights (visible in Reference 07 under the TRI OR DIE span!)
    for lx in (-3.6, 0.0, 3.6):
        add_beveled_box(f"Arch_LightHousing_{lx}", (1.7, 1.1, 0.24), (lx, 0.0, 7.92), mat_dark, bevel_w=0.03)
        add_beveled_box(f"Arch_LightLens_{lx}", (1.45, 0.85, 0.10), (lx, 0.0, 7.80), mat_light, bevel_w=0.02)

    # Crown Yellow Trim Fin on Top of Arch
    add_beveled_box("Arch_TopTrim", (13.2, 1.2, 0.28), (0.0, 0.0, 10.52), mat_yellow, bevel_w=0.04)

    export_glb("arch_tri_or_die.glb", apply_transforms=True)

# =====================================================================
# 2. ARTICULATED INDUSTRIAL SORTING ROBOTIC ARM (Reference 07 & Sec 16!)
# Named Hierarchical Pivots: Robot_Base -> Pivot_Turret -> Pivot_Shoulder
#   -> Pivot_Elbow -> Pivot_Wrist -> Gripper_Left / Gripper_Right
# =====================================================================
def build_robot_arm():
    clear_scene()
    mat_yellow = make_mat("Mat_Robot_Yellow", (0.98, 0.78, 0.02, 1), metallic=0.25, roughness=0.28)
    mat_carbon = make_mat("Mat_Robot_Carbon", (0.11, 0.12, 0.14, 1), metallic=0.72, roughness=0.32)
    mat_steel = make_mat("Mat_Robot_Steel", (0.78, 0.81, 0.85, 1), metallic=0.90, roughness=0.22)
    mat_emerald = make_mat("Mat_Robot_Emerald", (0.00, 0.72, 0.46, 1), metallic=0.20, roughness=0.30)

    # Root Base Pedestal
    bpy.ops.mesh.primitive_cylinder_add(vertices=12, radius=1.05, depth=0.45, location=(0, 0, 0.225))
    base = bpy.context.active_object
    base.name = "Robot_Base"
    base.data.materials.append(mat_carbon)

    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.82, depth=0.35, location=(0, 0, 0.55))
    ring = bpy.context.active_object
    ring.name = "Robot_BaseRing"
    ring.data.materials.append(mat_yellow)
    ring.parent = base

    # Pivot_Turret (rotates around vertical axis at z=0.72)
    turret = bpy.data.objects.new("Pivot_Turret", None)
    turret.location = (0, 0, 0.72)
    bpy.context.collection.objects.link(turret)
    turret.parent = base

    add_beveled_box("Turret_Housing", (1.25, 1.35, 0.95), (0, 0, 0.48), mat_yellow, bevel_w=0.08, parent=turret)
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.42, depth=1.42, location=(0, 0, 0.78), rotation=(0, math.radians(90), 0))
    sh_drum = bpy.context.active_object
    sh_drum.name = "Shoulder_Drum"
    sh_drum.data.materials.append(mat_carbon)
    sh_drum.parent = turret

    # Pivot_Shoulder at turret z=0.78
    shoulder = bpy.data.objects.new("Pivot_Shoulder", None)
    shoulder.location = (0, 0, 0.78)
    bpy.context.collection.objects.link(shoulder)
    shoulder.parent = turret

    add_beveled_box("Lower_Boom", (0.68, 0.62, 2.85), (0, 0, 1.35), mat_yellow, bevel_w=0.07, parent=shoulder)
    # Hydraulic Piston Detail
    bpy.ops.mesh.primitive_cylinder_add(vertices=16, radius=0.13, depth=1.9, location=(0, -0.46, 1.15), rotation=(math.radians(10), 0, 0))
    hyd = bpy.context.active_object
    hyd.name = "Hydraulic_Cylinder"
    hyd.data.materials.append(mat_steel)
    hyd.parent = shoulder

    # Pivot_Elbow at top of Lower Boom (z=2.65 relative to shoulder)
    elbow = bpy.data.objects.new("Pivot_Elbow", None)
    elbow.location = (0, 0, 2.65)
    bpy.context.collection.objects.link(elbow)
    elbow.parent = shoulder

    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.36, depth=0.98, location=(0, 0, 0), rotation=(0, math.radians(90), 0))
    el_drum = bpy.context.active_object
    el_drum.name = "Elbow_Drum"
    el_drum.data.materials.append(mat_carbon)
    el_drum.parent = elbow

    add_beveled_box("Upper_Forearm", (0.52, 2.45, 0.52), (0, -1.15, 0.0), mat_yellow, bevel_w=0.06, parent=elbow)
    add_beveled_box("Forearm_Stripe", (0.55, 0.55, 0.55), (0, -1.15, 0.0), mat_emerald, bevel_w=0.03, parent=elbow)

    # Pivot_Wrist at tip of Forearm (y=-2.35 relative to elbow)
    wrist = bpy.data.objects.new("Pivot_Wrist", None)
    wrist.location = (0, -2.35, 0)
    bpy.context.collection.objects.link(wrist)
    wrist.parent = elbow

    bpy.ops.mesh.primitive_cylinder_add(vertices=20, radius=0.28, depth=0.44, location=(0, 0, -0.18))
    w_hub = bpy.context.active_object
    w_hub.name = "Wrist_Hub"
    w_hub.data.materials.append(mat_carbon)
    w_hub.parent = wrist

    # Articulated Industrial Grippers (Gripper_Left & Gripper_Right)
    for side, gname in [(-1, "Gripper_Left"), (1, "Gripper_Right")]:
        gpiv = bpy.data.objects.new(gname, None)
        gpiv.location = (side * 0.20, 0, -0.36)
        bpy.context.collection.objects.link(gpiv)
        gpiv.parent = wrist

        add_beveled_box(f"{gname}_Upper", (0.14, 0.24, 0.52), (side * 0.12, 0, -0.22), mat_steel, bevel_w=0.025, parent=gpiv)
        add_beveled_box(f"{gname}_Tip", (0.14, 0.24, 0.36), (side * 0.04, 0, -0.56), mat_carbon, bevel_w=0.025, parent=gpiv)

    # Preserve hierarchy (export_apply=False so named pivots remain rotatable in Three.js!)
    export_glb("robot_arm_sorter.glb", apply_transforms=False)

# =====================================================================
# 3. GIANT 3-BLADE INDUSTRIAL FAN WITH SPHERICAL TIPS (Reference 06!)
# =====================================================================
def build_fan_propeller():
    clear_scene()
    mat_yellow = make_mat("Mat_Fan_Yellow", (0.96, 0.88, 0.00, 1), metallic=0.22, roughness=0.26)
    mat_carbon = make_mat("Mat_Fan_Carbon", (0.10, 0.11, 0.13, 1), metallic=0.68, roughness=0.32)
    mat_emerald = make_mat("Mat_Fan_Emerald", (0.00, 0.72, 0.46, 1), metallic=0.20, roughness=0.30)

    root = bpy.data.objects.new("Fan_Root", None)
    bpy.context.collection.objects.link(root)

    # Heavy Pylon Stand (Rotor height at z=3.4m)
    add_beveled_box("Fan_BasePlate", (2.2, 1.8, 0.32), (0, 0, 0.16), mat_carbon, bevel_w=0.05, parent=root)
    add_beveled_box("Fan_Pylon", (0.58, 0.68, 3.25), (0, 0.32, 1.78), mat_carbon, bevel_w=0.06, parent=root)
    add_beveled_box("Fan_Collar", (0.74, 0.84, 0.42), (0, 0.32, 1.40), mat_yellow, bevel_w=0.04, parent=root)

    # Outer Protective Ring Struts (3 radial struts matching Reference 06!)
    bpy.ops.mesh.primitive_torus_add(major_radius=2.55, minor_radius=0.11, major_segments=40, minor_segments=12, location=(0, 0, 3.40), rotation=(math.radians(90), 0, 0))
    ring = bpy.context.active_object
    ring.name = "Fan_GuardRing"
    ring.data.materials.append(mat_carbon)
    ring.parent = root

    # Pivot_Rotor at (0, -0.10, 3.40) — spins around Y axis in Blender (Z axis in Three.js!)
    rotor = bpy.data.objects.new("Pivot_Rotor", None)
    rotor.location = (0, -0.08, 3.40)
    bpy.context.collection.objects.link(rotor)
    rotor.parent = root

    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.52, depth=0.68, location=(0, 0, 0), rotation=(math.radians(90), 0, 0))
    hub = bpy.context.active_object
    hub.name = "Fan_Hub"
    hub.data.materials.append(mat_carbon)
    hub.parent = rotor

    bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=12, radius=0.42, location=(0, -0.30, 0))
    cone = bpy.context.active_object
    cone.name = "Fan_Nose"
    cone.data.materials.append(mat_yellow)
    cone.parent = rotor

    # 3 Pitched Blades + Iconic Spherical Yellow Counterweight Tips (Reference 06!)
    for i in range(3):
        ang = math.radians(i * 120)
        ca, sa = math.cos(ang), math.sin(ang)
        arm_piv = bpy.data.objects.new(f"BladePivot_{i}", None)
        arm_piv.rotation_euler = (0, ang, 0)
        bpy.context.collection.objects.link(arm_piv)
        arm_piv.parent = rotor

        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, 1.35))
        blade = bpy.context.active_object
        blade.name = f"Fan_Blade_{i}"
        blade.scale = (0.46, 0.10, 2.15)
        blade.rotation_euler = (0, 0, math.radians(24))
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        bev = blade.modifiers.new("Bev", 'BEVEL')
        bev.width = 0.03
        bev.segments = 2
        bpy.ops.object.modifier_apply(modifier="Bev")
        blade.data.materials.append(mat_yellow)
        blade.parent = arm_piv

        bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=14, radius=0.48, location=(0, 0, 2.55))
        tip = bpy.context.active_object
        tip.name = f"Fan_SphereTip_{i}"
        tip.data.materials.append(mat_yellow if i < 2 else mat_emerald)
        tip.parent = arm_piv

    export_glb("fan_propeller.glb", apply_transforms=False)

# =====================================================================
# 4. 4-ARM ROTATING MECHANICAL SWEEPER (Reference 07 "ÉVITER"!)
# =====================================================================
def build_spinner_sweeper():
    clear_scene()
    mat_yellow = make_mat("Mat_Sweep_Yellow", (0.96, 0.92, 0.00, 1), metallic=0.18, roughness=0.30)
    mat_carbon = make_mat("Mat_Sweep_Carbon", (0.10, 0.11, 0.13, 1), metallic=0.55, roughness=0.35)
    mat_emerald = make_mat("Mat_Sweep_Emerald", (0.00, 0.72, 0.46, 1), metallic=0.22, roughness=0.30)

    root = bpy.data.objects.new("Sweeper_Root", None)
    bpy.context.collection.objects.link(root)

    bpy.ops.mesh.primitive_cylinder_add(vertices=28, radius=1.15, depth=0.22, location=(0, 0, 0.11))
    plinth = bpy.context.active_object
    plinth.name = "Sweeper_Plinth"
    plinth.data.materials.append(mat_carbon)
    plinth.parent = root

    rotor = bpy.data.objects.new("Pivot_Rotor", None)
    rotor.location = (0, 0, 0.78)
    bpy.context.collection.objects.link(rotor)
    rotor.parent = root

    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.68, depth=1.05, location=(0, 0, 0))
    hub = bpy.context.active_object
    hub.name = "Sweeper_Hub"
    hub.data.materials.append(mat_yellow)
    hub.parent = rotor

    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.72, depth=0.24, location=(0, 0, 0.36))
    cap = bpy.context.active_object
    cap.name = "Sweeper_HubCap"
    cap.data.materials.append(mat_carbon)
    cap.parent = rotor

    # 4 Striped Bumper Arms (arm length 4.2m from center, total sweep diameter 8.4m!)
    for arm_i in range(4):
        ang = math.radians(arm_i * 90)
        apiv = bpy.data.objects.new(f"SweepArm_{arm_i}", None)
        apiv.rotation_euler = (0, 0, ang)
        bpy.context.collection.objects.link(apiv)
        apiv.parent = rotor

        # 5 alternating Yellow / Carbon segments + collared joint rings along X = 0.65 .. 4.05 (References 05 & 07!)
        for seg in range(5):
            sx = 0.92 + seg * 0.64
            bpy.ops.mesh.primitive_cylinder_add(
                vertices=28, radius=0.30, depth=0.63,
                location=(sx, 0, 0), rotation=(0, math.radians(90), 0)
            )
            c = bpy.context.active_object
            c.name = f"SweepSeg_{arm_i}_{seg}"
            for p in c.data.polygons:
                p.use_smooth = True
            c.data.materials.append(mat_yellow if seg % 2 == 0 else mat_carbon)
            c.parent = apiv

        # Flanged Yellow Industrial Bumper Drum End-Cap (exact Reference 05 "OBSTACLE MÉCANIQUE"!)
        bpy.ops.mesh.primitive_cylinder_add(
            vertices=32, radius=0.45, depth=0.34,
            location=(4.06, 0, 0), rotation=(0, math.radians(90), 0)
        )
        end_cap = bpy.context.active_object
        end_cap.name = f"SweepCap_{arm_i}"
        bev = end_cap.modifiers.new("Bev", 'BEVEL')
        bev.width = 0.055
        bev.segments = 3
        bpy.ops.object.modifier_apply(modifier="Bev")
        for p in end_cap.data.polygons:
            p.use_smooth = True
        end_cap.data.materials.append(mat_yellow)
        end_cap.parent = apiv

        bpy.ops.mesh.primitive_cylinder_add(
            vertices=24, radius=0.22, depth=0.38,
            location=(4.08, 0, 0), rotation=(0, math.radians(90), 0)
        )
        end_hub = bpy.context.active_object
        end_hub.name = f"SweepCapSocket_{arm_i}"
        end_hub.data.materials.append(mat_carbon)
        end_hub.parent = apiv

    export_glb("spinner_sweeper.glb", apply_transforms=False)


# =====================================================================
# 5. MODULAR INDUSTRIAL ARCHITECTURAL KIT (References 03, 05, 06, 07!)
# Exports assets/models/industrial_kit.glb with named root assemblies:
#   - Kit_Crate_Yellow / Kit_Crate_Emerald
#   - Kit_Pipe_Cluster
#   - Kit_Floodlight_Mast
#   - Kit_Speaker_Mast
#   - Kit_Conveyor_End
#   - Kit_Curved_Viaduct_Arch
# =====================================================================
def build_industrial_kit():
    clear_scene()
    mat_yellow = make_mat("Mat_Kit_Yellow", (0.95, 0.92, 0.02, 1), metallic=0.14, roughness=0.32)
    mat_emerald = make_mat("Mat_Kit_Emerald", (0.00, 0.68, 0.44, 1), metallic=0.18, roughness=0.30)
    mat_dark = make_mat("Mat_Kit_SteelDark", (0.12, 0.14, 0.17, 1), metallic=0.68, roughness=0.34)
    mat_alu = make_mat("Mat_Kit_BrushedAlu", (0.78, 0.81, 0.85, 1), metallic=0.86, roughness=0.26)
    mat_white = make_mat("Mat_Kit_White", (0.90, 0.91, 0.89, 1), metallic=0.08, roughness=0.40)
    mat_led = make_mat("Mat_Kit_WarmLED", (1.0, 0.95, 0.82, 1), metallic=0.0, roughness=0.12, emission=(1.0, 0.92, 0.70, 1))

    def join_kit_piece(objs, name):
        bpy.ops.object.select_all(action='DESELECT')
        for o in objs:
            o.select_set(True)
        bpy.context.view_layer.objects.active = objs[0]
        if len(objs) > 1:
            bpy.ops.object.join()
        res = bpy.context.active_object
        res.name = name
        return res

    # A. Molded Industrial Sorting Crates (Reference 07 foreground left & right!)
    for cname, main_mat in [("Kit_Crate_Yellow", mat_yellow), ("Kit_Crate_Emerald", mat_emerald)]:
        parts = []
        # Main beveled body (2.2m x 2.2m x 1.85m)
        parts.append(add_beveled_box(f"{cname}_Body", (2.15, 2.15, 1.68), (0, 0, 0.88), main_mat, bevel_w=0.09, segs=3))
        # Molded lid overhang with central recess
        parts.append(add_beveled_box(f"{cname}_Lid", (2.28, 2.28, 0.24), (0, 0, 1.78), main_mat, bevel_w=0.06, segs=2))
        # 4 Dark-steel corner pallet feet & latches
        for sx in (-1, 1):
            for sy in (-1, 1):
                parts.append(add_beveled_box(f"{cname}_Foot_{sx}_{sy}", (0.44, 0.44, 0.16), (sx * 0.84, sy * 0.84, 0.08), mat_dark, bevel_w=0.03))
        for sy in (-1, 1):
            parts.append(add_beveled_box(f"{cname}_LatchL_{sy}", (0.22, 0.10, 0.34), (-0.52, sy * 1.09, 1.66), mat_dark, bevel_w=0.02))
            parts.append(add_beveled_box(f"{cname}_LatchR_{sy}", (0.22, 0.10, 0.34), ( 0.52, sy * 1.09, 1.66), mat_dark, bevel_w=0.02))
            # Side stiffening ribs
            for rx in (-0.68, 0.0, 0.68):
                parts.append(add_beveled_box(f"{cname}_Rib_{sy}_{rx}", (0.14, 0.08, 1.15), (rx, sy * 1.08, 0.88), main_mat, bevel_w=0.02))
        join_kit_piece(parts, cname)

    # B. Flanged 90-Degree Industrial Pipe Elbow Cluster (Reference 05 left facade & detail #1!)
    pipe_parts = []
    # Curved 90-deg emerald pipe from wall (x=0, y=0, z=4.2) out to (x=0, y=-1.6, z=4.2) then down to z=0.2
    cd = bpy.data.curves.new("PipeCurve", 'CURVE')
    cd.dimensions = '3D'
    cd.bevel_depth = 0.44
    cd.bevel_resolution = 6
    sp = cd.splines.new('NURBS')
    p_coords = [
        (0.0, 0.2, 4.2, 1.0),
        (0.0, -1.25, 4.2, 1.0),
        (0.0, -1.65, 3.8, 1.0),
        (0.0, -1.65, 0.2, 1.0),
    ]
    sp.points.add(len(p_coords) - 1)
    for idx, pc in enumerate(p_coords):
        sp.points[idx].co = pc
    sp.use_endpoint_u = True
    p_obj = bpy.data.objects.new("PipeMain", cd)
    bpy.context.collection.objects.link(p_obj)
    bpy.context.view_layer.objects.active = p_obj
    p_obj.select_set(True)
    bpy.ops.object.convert(target='MESH')
    p_obj.data.materials.append(mat_emerald)
    pipe_parts.append(p_obj)

    # Bolted Yellow & Dark-Steel Flange Collars along pipe (exact Reference 05 detail #1!)
    for fz, fmat in [(3.1, mat_yellow), (1.7, mat_dark), (0.35, mat_yellow)]:
        bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.56, depth=0.22, location=(0, -1.65, fz))
        fl = bpy.context.active_object
        fl.data.materials.append(fmat)
        pipe_parts.append(fl)
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.58, depth=0.24, location=(0, -0.55, 4.2), rotation=(math.radians(90), 0, 0))
    fl_top = bpy.context.active_object
    fl_top.data.materials.append(mat_dark)
    pipe_parts.append(fl_top)
    pipe_parts.append(add_beveled_box("PipeWallPlate", (1.45, 0.24, 1.45), (0, 0.0, 4.2), mat_dark, bevel_w=0.04))
    join_kit_piece(pipe_parts, "Kit_Pipe_Cluster")

    # C. Stadium Floodlight Mast (Reference 07 flanking TRI OR DIE arch!)
    fl_parts = []
    fl_parts.append(add_beveled_box("FL_Base", (1.15, 1.15, 0.45), (0, 0, 0.225), mat_dark, bevel_w=0.05))
    bpy.ops.mesh.primitive_cylinder_add(vertices=16, radius=0.22, depth=7.6, location=(0, 0, 4.0))
    pole = bpy.context.active_object
    pole.data.materials.append(mat_dark)
    fl_parts.append(pole)
    fl_parts.append(add_beveled_box("FL_Frame", (2.65, 0.36, 1.75), (0, -0.18, 8.25), mat_dark, bevel_w=0.05))
    # 4x3 Glowing LED Emitter Cells
    for ix in range(4):
        for iz in range(3):
            cx = -0.90 + ix * 0.60
            cz = 7.75 + iz * 0.50
            fl_parts.append(add_beveled_box(f"FL_Cell_{ix}_{iz}", (0.48, 0.10, 0.38), (cx, -0.36, cz), mat_led, bevel_w=0.02))
    join_kit_piece(fl_parts, "Kit_Floodlight_Mast")

    # D. Twin-Horn Yellow Stadium PA Speaker Mast (Reference 05 detail #4!)
    sp_parts = []
    sp_parts.append(add_beveled_box("SP_Base", (0.75, 0.75, 0.26), (0, 0, 0.13), mat_dark, bevel_w=0.03))
    bpy.ops.mesh.primitive_cylinder_add(vertices=16, radius=0.12, depth=4.4, location=(0, 0, 2.2))
    sp_pole = bpy.context.active_object
    sp_pole.data.materials.append(mat_dark)
    sp_parts.append(sp_pole)
    sp_parts.append(add_beveled_box("SP_Crossbar", (1.35, 0.22, 0.22), (0, 0, 4.35), mat_dark, bevel_w=0.03))
    for sx in (-1, 1):
        bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=0.52, radius2=0.14, depth=0.82,
                                        location=(sx * 0.68, -0.22, 4.65),
                                        rotation=(math.radians(78), 0, math.radians(sx * -24)))
        horn = bpy.context.active_object
        for p in horn.data.polygons:
            p.use_smooth = True
        horn.data.materials.append(mat_yellow)
        sp_parts.append(horn)
    join_kit_piece(sp_parts, "Kit_Speaker_Mast")

    # E. Conveyor End-Roller Housing (Reference 05 "CONVOYEUR"!)
    # Normalized 1.0m width in X so it scales cleanly to any conveyor belt width!
    cv_parts = []
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.30, depth=0.92, location=(0, 0, 0.02), rotation=(0, math.radians(90), 0))
    drum = bpy.context.active_object
    for p in drum.data.polygons:
        p.use_smooth = True
    drum.data.materials.append(mat_alu)
    cv_parts.append(drum)
    for sx in (-1, 1):
        cv_parts.append(add_beveled_box(f"CV_Cheek_{sx}", (0.09, 0.82, 0.68), (sx * 0.49, 0, 0.04), mat_white, bevel_w=0.04))
        cv_parts.append(add_beveled_box(f"CV_Cap_{sx}", (0.11, 0.42, 0.32), (sx * 0.50, 0, 0.22), mat_yellow, bevel_w=0.03))
    join_kit_piece(cv_parts, "Kit_Conveyor_End")

    # F. Monumental Curved Midground Viaduct Arch Rib (References 03 & 06 background!)
    va_parts = []
    bm_v = bmesh.new()
    n_arc = 22
    R_out = 11.5
    R_in = 9.3
    for i in range(n_arc + 1):
        ang = (i / n_arc) * math.pi
        ca, sa = math.cos(ang), math.sin(ang)
        for y in (-0.95, 0.95):
            bm_v.verts.new((ca * R_in, y, sa * R_in))
            bm_v.verts.new((ca * R_out, y, sa * R_out))
    bm_v.verts.ensure_lookup_table()
    for i in range(n_arc):
        b0 = i * 4
        b1 = (i + 1) * 4
        # Inner, outer, front, rear faces
        bm_v.faces.new((bm_v.verts[b0], bm_v.verts[b1], bm_v.verts[b1+2], bm_v.verts[b0+2]))
        bm_v.faces.new((bm_v.verts[b0+1], bm_v.verts[b0+3], bm_v.verts[b1+3], bm_v.verts[b1+1]))
        bm_v.faces.new((bm_v.verts[b0], bm_v.verts[b0+1], bm_v.verts[b1+1], bm_v.verts[b1]))
        bm_v.faces.new((bm_v.verts[b0+2], bm_v.verts[b1+2], bm_v.verts[b1+3], bm_v.verts[b0+3]))
    bm_v.normal_update()
    vm = bpy.data.meshes.new("ViaductMesh")
    bm_v.to_mesh(vm)
    bm_v.free()
    vo = bpy.data.objects.new("ViaductArc", vm)
    bpy.context.collection.objects.link(vo)
    vo.data.materials.append(mat_emerald)
    va_parts.append(vo)
    # Crown yellow chevron accent block on arch apex
    va_parts.append(add_beveled_box("ViaductApex", (4.2, 2.05, 1.65), (0, 0, 10.45), mat_yellow, bevel_w=0.08))
    for sx in (-1, 1):
        va_parts.append(add_beveled_box(f"ViaductFoot_{sx}", (2.8, 2.4, 1.4), (sx * 10.4, 0, 0.7), mat_dark, bevel_w=0.08))
    join_kit_piece(va_parts, "Kit_Curved_Viaduct_Arch")

    export_glb("industrial_kit.glb", apply_transforms=True)


if __name__ == "__main__":
    build_arch_portal()
    build_robot_arm()
    build_fan_propeller()
    build_spinner_sweeper()
    build_industrial_kit()
