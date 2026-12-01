"""Outillage de série : Blender 4.3 bpy (mètres, Z haut), export glTF Y haut.
Reconstruit les zones de fabrication. Les numéros, les attaches et les cotes
extérieures ne sont pas des paramètres de collision. Aucun modèle téléchargé.
"""

from math import sin, cos, pi, tau, sqrt, exp, copysign
from pathlib import Path
import math, random, bpy
from mathutils import Vector, Matrix

R = Path(__file__).resolve().parents[2]
OUT = R / "assets/models/atelier08"
OUT.mkdir(exist_ok=True)


def clear():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def mat(name, color, metal=0, rough=0.38, coat=0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    s = m.node_tree.nodes.get("Principled BSDF")
    s.inputs["Base Color"].default_value = (*color, 1)
    s.inputs["Metallic"].default_value = metal
    s.inputs["Roughness"].default_value = rough
    s.inputs["Coat Weight"].default_value = coat
    return m


def wrap():
    return mat(
        "Mat_Body_Wrap — impression sélective", (0.96, 0.96, 0.96), 0.08, 0.35, 0.24
    )


def mesh(name, vs, fs, mats, ids=None, uvs=None, smooth=True):
    g = bpy.data.meshes.new(name)
    g.from_pydata(vs, [], fs)
    g.update()
    o = bpy.data.objects.new(name, g)
    bpy.context.collection.objects.link(o)
    for m in mats:
        g.materials.append(m)
    uv = g.uv_layers.new(name="Film") if uvs else None
    for j, f in enumerate(g.polygons):
        f.use_smooth = smooth
        f.material_index = ids[j] if ids else 0
        if uv:
            for l, xy in zip(f.loop_indices, uvs[j]):
                uv.data[l].uv = xy
    return o


def skin(name, rings, ms, ids=None, vmap=None, umap=None):
    n = len(rings[0])
    fs = []
    uv = []
    fm = []
    for j in range(len(rings) - 1):
        for i in range(n):
            k = (i + 1) % n
            fs.append((j * n + i, j * n + k, (j + 1) * n + k, (j + 1) * n + i))
            fm.append(ids[j] if ids else 0)
            uv.append(
                [
                    (
                        umap(x, i) if umap else x / n,
                        vmap(y) if vmap else y / (len(rings) - 1),
                    )
                    for x, y in [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]
                ]
            )
    return mesh(name, [v for ring in rings for v in ring], fs, ms, fm, uv)


def loft(name, profile, ms, n=64, p=2, depth=1, band=None, mod=None):
    rings = []
    for j, (z, r, *which) in enumerate(profile):
        row = []
        for i in range(n):
            a = i * tau / n - pi
            c, s = cos(a), sin(a)
            r0 = max(0.0001, r)
            x = r0 * copysign(abs(c) ** (2 / p), c)
            y = r0 * depth * copysign(abs(s) ** (2 / p), s)
            row.append(mod(x, y, z, a, j) if mod else (x, y, z))
        rings.append(row)
    # Cut the film by actual perimeter, not polar angle. A superellipse with
    # an angular UV stretches type across the broad face of the pump / cup.
    rim = rings[max(range(len(profile)), key=lambda j: profile[j][1])]
    arc = [0.0]
    for i in range(n):
        arc.append(arc[-1] + math.dist(rim[i], rim[(i + 1) % n]))
    return skin(
        name,
        rings,
        ms,
        [p[2] if len(p) > 2 else 0 for p in profile],
        (
            lambda j: max(
                0.002, min(0.998, (profile[j][0] - band[0]) / (band[1] - band[0]))
            )
        )
        if band
        else None,
        (lambda i, _: arc[i] / arc[-1]) if band and p != 2 else None,
    )


def tor(name, R, r, z, m, p=(0, 0), n=64):
    profile = [(z + r * sin(a * tau / 8), R + r * cos(a * tau / 8)) for a in range(9)]
    o = loft(name, profile, [m], n)
    o.location.x, o.location.y = p
    return o


def tube(name, pts, r, m, sides=9):
    # A sweep with a transported local section; smooth tangent through bends.
    rings = []
    for i, v in enumerate(pts):
        f = Vector(pts[min(i + 1, len(pts) - 1)]) - Vector(pts[max(0, i - 1)])
        f.normalize()
        a = f.cross(
            Vector((1, 0, 0)) if abs(f.x) < 0.8 else Vector((0, 1, 0))
        ).normalized()
        b = f.cross(a)
        rings.append(
            [
                tuple(
                    Vector(v)
                    + r * (a * cos(k * tau / sides) + b * sin(k * tau / sides))
                )
                for k in range(sides)
            ]
        )
    return skin(name, rings, [m])


def bead(name, pos, dims, m, n=18):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=n, ring_count=10, location=pos)
    o = bpy.context.object
    o.name = name
    o.scale = dims
    o.data.materials.append(m)
    for f in o.data.polygons:
        f.use_smooth = True
    return o


def write(name):
    # Keep editable, pre-export dies for the art team without baking three
    # redundant texture sets into the runtime GLB. This mode never changes a
    # shipped file. All four print masters travel as relative project links.
    import sys, os

    if "--masters" in sys.argv:
        base = Path(__file__).parent / "masters"
        base.mkdir(exist_ok=True)
        for m in bpy.data.materials:
            if not m.name.startswith("Mat_Body_Wrap"):
                continue
            surf = m.node_tree.nodes.get("Principled BSDF")
            surf.location = (100, 100)
            for k in range(4):
                file = R / "assets/textures/atelier08" / f"film_{name[-2:]}_{k}.webp"
                node = m.node_tree.nodes.new("ShaderNodeTexImage")
                node.image = bpy.data.images.load(str(file), check_existing=True)
                node.label = f"FILM {k+1} / sélectionner la livrée"
                node.location = (-420, 320 - k * 220)
                node.image.filepath = "//" + os.path.relpath(file, base)
                if not k:
                    m.node_tree.links.new(
                        node.outputs["Color"], surf.inputs["Base Color"]
                    )
        bpy.context.scene["production"] = (
            "08 — Atelier des emballages / cotation en mètres"
        )
        bpy.ops.wm.save_as_mainfile(
            filepath=str(base / (name + ".blend")), compress=True, relative_remap=False
        )
        return
    bpy.ops.export_scene.gltf(
        filepath=str(OUT / (name + ".glb")),
        export_format="GLB",
        export_yup=True,
        export_apply=True,
        export_animations=False,
        export_texcoords=True,
        export_normals=True,
        export_materials="EXPORT",
    )


def unite(objects, name):
    if not objects:
        return
    bpy.ops.object.select_all(action="DESELECT")
    for o in objects:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objects[0]
    bpy.ops.object.join()
    bpy.context.object.name = name
    return bpy.context.object


def can():
    bpy.ops.import_scene.gltf(filepath=str(R / "assets/models/char_01_can_hero08.glb"))
    al = mat("Aluminium frappé / nervures", (0.65, 0.71, 0.72), 0.87, 0.25)
    ridge = []
    # Shallow countersunk stiffeners in the formed annulus, NOT a deformed body.
    for i in range(5):
        a = 0.18 + i * pi / 5
        pts = [
            (
                0.224 * cos(a + j * 0.044),
                0.224 * sin(a + j * 0.044),
                0.975 + 0.0015 * sin(j * pi / 8),
            )
            for j in range(9)
        ]
        ridge.append(tube("Nervure annulaire", pts, 0.0038, al, 6))
    for i in range(12):
        a = tau * i / 12
        pts = [
            (
                (0.213 - 0.089 * t) * cos(a + 0.12 * t),
                (0.213 - 0.089 * t) * sin(a + 0.12 * t),
                0.015 + 0.041 * t,
            )
            for t in [0, 0.24, 0.5, 0.76, 1]
        ]
        ridge.append(tube("Embouti de fond", pts, 0.006, al, 6))
    ridge.append(tor("Contre-pli du talon", 0.242, 0.004, 0.014, al))
    unite(ridge, "Emboutis de raideur / deux fonds")
    write("tirage_01")


def pump():
    blue = mat("PEHD cobalt", (0.014, 0.078, 0.53), 0.04, 0.28, 0.32)
    deep = mat("Polyacétal / joint", (0.008, 0.024, 0.09), 0.03, 0.39)
    light = mat("Col tournant", (0.025, 0.22, 0.74), 0.06, 0.27, 0.2)
    steel = mat("Inox de dosage", (0.48, 0.62, 0.7), 0.86, 0.26)
    prof = [
        (0.017, 0.0001, 1),
        (0.017, 0.175, 1),
        (0, 0.240, 1),
        (0.004, 0.27, 1),
        (0.017, 0.291, 1),
        (0.044, 0.308, 1),
        (0.065, 0.315),
        (0.102, 0.317),
        (0.63, 0.317),
        (0.714, 0.314),
        (0.748, 0.306),
        (0.777, 0.287, 1),
        (0.81, 0.247, 1),
        (0.847, 0.178, 1),
        (0.868, 0.14, 1),
        (0.89, 0.132, 1),
        (0.903, 0.127, 1),
        (0.905, 0.0001, 1),
    ]
    loft(
        "Flacon soufflé / épaulement et fond rentré",
        prof,
        [wrap(), blue],
        64,
        3.9,
        0.86,
        (0.05, 0.764),
    )
    loft(
        "Frette à cliquet",
        [
            (0.878, 0.124),
            (0.884, 0.139),
            (0.898, 0.142),
            (0.905, 0.14),
            (0.911, 0.135),
            (0.915, 0.147),
            (0.977, 0.147),
            (1, 0.146),
            (1.009, 0.135),
            (1.01, 0.082),
            (1.005, 0.074),
        ],
        [light],
        144,
        mod=lambda x, y, z, a, j: (
            x * (1 + 0.035 * cos(36 * a)) if 4 < j < 8 else x,
            y * (1 + 0.035 * cos(36 * a)) if 4 < j < 8 else y,
            z,
        ),
    )
    loft(
        "Piston, lèvre et butée",
        [
            (0.997, 0.073, 0),
            (1.014, 0.075, 0),
            (1.022, 0.068, 0),
            (1.024, 0.051, 1),
            (1.08, 0.051, 1),
            (1.083, 0.077, 0),
            (1.096, 0.079, 0),
        ],
        [deep, steel],
        40,
    )
    # Radiused thumb saddle flows continuously into the tapered delivery nozzle.
    rows = []
    prof = [
        (0.128, 1.121, 0.016, 0.022),
        (0.113, 1.122, 0.085, 0.04),
        (0.081, 1.125, 0.139, 0.055),
        (0.02, 1.125, 0.15, 0.057),
        (-0.061, 1.126, 0.141, 0.053),
        (-0.123, 1.13, 0.116, 0.049),
        (-0.186, 1.138, 0.078, 0.041),
        (-0.225, 1.135, 0.055, 0.034),
        (-0.251, 1.124, 0.051, 0.032),
        (-0.255, 1.119, 0.038, 0.022),
        (-0.239, 1.122, 0.032, 0.017),
    ]
    for y, z, w, h in prof:
        rows.append(
            [
                (
                    w * copysign(abs(cos(a * tau / 32)) ** 0.72, cos(a * tau / 32)),
                    y,
                    z + h * copysign(abs(sin(a * tau / 32)) ** 0.82, sin(a * tau / 32)),
                )
                for a in range(32)
            ]
        )
    # Sweep oriented towards -Y; cross section x,z has outward normal towards +Y at rear end.
    ob = skin("Levier monobloc / bec et conduit", rows, [blue, deep], [0] * 8 + [1, 1])
    import bmesh

    bm = bmesh.new()
    bm.from_mesh(ob.data)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(ob.data)
    bm.free()
    bead("Valve anti-goutte", (0, -0.241, 1.123), (0.034, 0.006, 0.019), deep)
    grip = [
        tube(
            "Strie tactile",
            [(-0.058, y, 1.178), (0, y - 0.009, 1.183), (0.058, y, 1.178)],
            0.0027,
            light,
            6,
        )
        for y in [0.029, 0.052, 0.075]
    ]
    unite(grip, "Trois stries tactiles")
    write("tirage_02")


def bottle():
    glass = mat(
        "Mat_Glass_Emerald / verre pressé", (0.018, 0.29, 0.07), 0.02, 0.15, 0.7
    )
    gasket = mat("Élastomère vermillon", (0.74, 0.055, 0.025), 0, 0.53)
    cap = mat("Porcelaine émaillée", (0.94, 0.91, 0.79), 0.02, 0.19, 0.5)
    wire = mat("Fil inox étiré", (0.69, 0.76, 0.77), 0.91, 0.22)
    prof = [
        (0.066, 0.0001, 1),
        (0.06, 0.12, 1),
        (0.037, 0.189, 1),
        (0.005, 0.237, 1),
        (0, 0.259, 1),
        (0.012, 0.283, 1),
        (0.047, 0.301, 1),
        (0.086, 0.306, 1),
        (0.113, 0.307, 1),
        (0.119, 0.307),
        (0.762, 0.307),
        (0.77, 0.308, 1),
        (0.793, 0.306, 1),
        (0.843, 0.288, 1),
        (0.892, 0.259, 1),
        (0.954, 0.204, 1),
        (1.016, 0.157, 1),
        (1.074, 0.137, 1),
        (1.16, 0.122, 1),
        (1.213, 0.121, 1),
        (1.224, 0.143, 1),
        (1.251, 0.147, 1),
        (1.259, 0.129, 1),
        (1.287, 0.13, 1),
        (1.30, 0.151, 1),
        (1.325, 0.151, 1),
        (1.335, 0.118, 1),
        (1.335, 0.091, 1),
        (1.29, 0.096, 1),
    ]
    loft(
        "Verre consigné / piqûre, épaule, bague et col creux",
        prof,
        [wrap(), glass],
        64,
        band=(0.117, 0.767),
    )
    loft(
        "Joint double lèvre",
        [
            (1.315, 0.119),
            (1.32, 0.151),
            (1.329, 0.157),
            (1.335, 0.153),
            (1.337, 0.145),
            (1.344, 0.15),
            (1.351, 0.139),
        ],
        [gasket],
        56,
    )
    loft(
        "Bouchon de porcelaine",
        [
            (1.338, 0.104),
            (1.345, 0.136),
            (1.366, 0.144),
            (1.417, 0.132),
            (1.438, 0.123),
            (1.447, 0.111),
            (1.45, 0.08),
            (1.45, 0.0001),
        ],
        [cap],
        60,
    )
    parts = []
    for k in [-1, 1]:
        pts = [
            (k * 0.111, 0, 1.395),
            (k * 0.15, 0, 1.391),
            (k * 0.167, 0.008, 1.376),
            (k * 0.171, 0.012, 1.33),
            (k * 0.175, 0.018, 1.279),
            (k * 0.164, 0.038, 1.25),
            (k * 0.143, 0.048, 1.248),
        ]
        parts.append(tube("Étrier de tête", pts, 0.012, wire))
        parts.append(
            bead("Axe serti", (k * 0.143, 0.015, 1.246), (0.022, 0.029, 0.026), wire)
        )
        pts = [
            (
                k * (0.136 + 0.016 * t / 18),
                0.015 + 0.030 * cos(t * tau / 18),
                1.230 + 0.030 * sin(t * tau / 18),
            )
            for t in range(30)
        ]
        parts.append(tube("Œillet bobiné", pts, 0.009, wire))
    pts = [
        (-0.147, 0.01, 1.244),
        (-0.175, -0.055, 1.204),
        (-0.168, -0.095, 1.164),
        (-0.108, -0.148, 1.126),
        (-0.091, -0.158, 1.12),
        (0.091, -0.158, 1.12),
        (0.108, -0.148, 1.126),
        (0.168, -0.095, 1.164),
        (0.175, -0.055, 1.204),
        (0.147, 0.01, 1.244),
    ]
    parts.extend(
        [
            tube("Grenouillère", pts, 0.014, wire),
            tor("Collier", 0.129, 0.0115, 1.221, wire),
        ]
    )
    unite(parts, "Fermeture à genouillère / pivots et fil")
    write("tirage_03")


def jar():
    gl = mat("Mat_Glass_Clear", (0.79, 0.9, 0.83), 0, 0.11)
    rim = mat("Mat_Glass_Rim", (0.54, 0.72, 0.65), 0, 0.14)
    lid = mat("Mat_Gold_Lid", (0.86, 0.49, 0.052), 0.74, 0.25)
    seal = mat("Garniture / kraft", (0.38, 0.23, 0.105), 0, 0.61)
    loft(
        "Bocal soufflé épais",
        [
            (0.034, 0.0001, 1),
            (0.026, 0.277, 1),
            (0, 0.345, 1),
            (0.007, 0.378, 1),
            (0.032, 0.408, 1),
            (0.065, 0.423, 1),
            (0.099, 0.428),
            (0.87, 0.428),
            (0.905, 0.423),
            (0.943, 0.405),
            (0.977, 0.374, 1),
            (0.999, 0.37, 1),
            (1.012, 0.39, 1),
            (1.043, 0.39, 1),
            (1.054, 0.372, 1),
            (1.054, 0.335, 1),
            (1.012, 0.342, 1),
        ],
        [gl, rim],
    )
    loft(
        "Papier sérigraphié",
        [(0.236, 0.43), (0.239, 0.432), (0.759, 0.432), (0.764, 0.43)],
        [wrap()],
        72,
        band=(0.236, 0.765),
    )
    tor("Joint sous capsule", 0.395, 0.012, 1.064, seal)
    loft(
        "Capsule twist-off / raidisseur et moletage",
        [
            (1.051, 0.367),
            (1.055, 0.404),
            (1.069, 0.422),
            (1.08, 0.423),
            (1.089, 0.416),
            (1.101, 0.419),
            (1.178, 0.419),
            (1.203, 0.414),
            (1.219, 0.394),
            (1.231, 0.359),
            (1.231, 0.337),
            (1.221, 0.32),
            (1.22, 0.194),
            (1.231, 0.173),
            (1.235, 0.146),
            (1.235, 0.0001),
        ],
        [lid],
        144,
        mod=lambda x, y, z, a, j: (
            x * (1 + 0.014 * cos(48 * a)) if j in [5, 6] else x,
            y * (1 + 0.014 * cos(48 * a)) if j in [5, 6] else y,
            z,
        ),
    )
    # Actual twisted, cleft seeds; denser outer packing only where seen through the glass.
    rng = random.Random(845)
    vs = []
    fs = []
    ids = []
    mats = [
        mat("Pois ambré " + str(i), rgb, 0, 0.57 + i * 0.043)
        for i, rgb in enumerate(
            [
                (0.65, 0.36, 0.14),
                (0.79, 0.48, 0.22),
                (0.27, 0.058, 0.031),
                (0.30, 0.285, 0.085),
            ]
        )
    ]
    # Irregular mélange, with a second depth row behind the two visible
    # glass windows. No waste of 6 concentric high-poly layers under paper.
    for ring, layer in [(0, j) for j in [0, 1, 2, 6, 7, 8]] + [
        (1, j) for j in [0, 1, 2, 6, 7, 8]
    ]:
        count = (18 + layer % 4) if not ring else 14
        for i in range(count):
            a = (
                (i + layer * 0.64 + ring * 0.83 + rng.uniform(-0.23, 0.23))
                * tau
                / count
            )
            r = (0.336 if not ring else 0.252) + rng.uniform(-0.019, 0.018)
            h = (
                0.097
                + layer * 0.102
                + 0.023 * sin(3 * a + layer * 0.81)
                + rng.uniform(-0.019, 0.019)
            )
            rad = rng.uniform(0.058, 0.074)
            rot = Matrix.Rotation(rng.random() * tau, 3, "Z") @ Matrix.Rotation(
                rng.random() * pi, 3, "X"
            )
            base = len(vs)
            tint = rng.choice([0, 0, 0, 1, 1, 2, 3])
            for j in range(7):
                ph = (j + 0.018) / 6.04 * pi
                zz = cos(ph)
                for k in range(12):
                    b = k * tau / 12
                    c, s = cos(b) * sin(ph), sin(b) * sin(ph)
                    beak = max(0, c) * max(0, zz + 0.3)
                    split = exp(-20 * s * s) * max(0, c)
                    v = rot @ Vector(
                        (
                            rad
                            * (
                                (1.38 * c - 0.21 * (1 - c * c))
                                if tint == 2
                                else c * (1 - 0.24 * split) + 0.73 * beak**2
                            ),
                            rad * 0.78 * s,
                            rad
                            * (
                                (0.42 if tint == 3 else 0.72 if tint == 2 else 0.89)
                                * zz
                                + 0.22 * beak
                            ),
                        )
                    )
                    vs.append((r * cos(a) + v.x, r * sin(a) + v.y, h + v.z))
                    if j < 6:
                        fs.append(
                            tuple(
                                base + q
                                for q in [
                                    j * 12 + (k + 1) % 12,
                                    j * 12 + k,
                                    (j + 1) * 12 + k,
                                    (j + 1) * 12 + (k + 1) % 12,
                                ]
                            )
                        )
                        ids.append(tint)
    mesh("Pois secs / hile, sillon et bec", vs, fs, mats, ids)
    write("tirage_04")


def cup():
    white = mat("Polystyrène thermoformé", (0.91, 0.87, 0.83), 0, 0.35, 0.32)
    foil = mat("Mat_Foil_Silver / sertissage", (0.78, 0.81, 0.85), 0.86, 0.34)
    dk = mat("Laque du revers", (0.6, 0.5, 0.55), 0.18, 0.48)
    prof = [
        (0.025, 0.0001, 1),
        (0.025, 0.128, 1),
        (0.003, 0.18, 1),
        (0, 0.207, 1),
        (0.006, 0.224, 1),
        (0.023, 0.229, 1),
        (0.032, 0.221, 1),
        (0.067, 0.228, 1),
        (0.091, 0.242),
        (0.13, 0.253),
        (0.467, 0.292),
        (0.561, 0.307),
        (0.585, 0.312, 1),
        (0.593, 0.324, 1),
        (0.598, 0.344, 1),
        (0.61, 0.347, 1),
        (0.619, 0.341, 1),
        (0.622, 0.307, 1),
        (0.603, 0.299, 1),
    ]
    loft(
        "Pot étiré, jonc de pied et lèvre roulée",
        prof,
        [wrap(), white],
        64,
        2.9,
        band=(0.087, 0.586),
    )
    rings = []
    n = 80
    for k, r in enumerate(
        [0.001, 0.075, 0.16, 0.232, 0.284, 0.302, 0.32, 0.34, 0.352, 0.353, 0.34]
    ):
        row = []
        for i in range(n):
            a = i * tau / n
            c, s = cos(a), sin(a)
            corner = max(0, (cos(a + 0.84) - 0.88) / 0.12)
            reach = max(0, (r - 0.285) / 0.067) * corner
            z = (
                0.623
                + 0.005 * sin(a * 9 + r * 25) * (r / 0.35) ** 2
                + 0.004 * sin(a * 21 - r * 36) * (r / 0.35) ** 3
                + 0.005 * exp(-(((r - 0.32) / 0.014) ** 2))
                - 0.093 * reach**1.5
                - (0.004 if k >= 9 else 0)
            )
            row.append(
                (
                    r * copysign(abs(c) ** 0.66, c) * (1 + 0.17 * reach),
                    r * copysign(abs(s) ** 0.66, s) * (1 + 0.17 * reach),
                    z,
                )
            )
        rings.append(row)
    o = skin(
        "Opercule embouti / pli de pelage et ourlet",
        rings[::-1],
        [foil, dk],
        [1] + [0] * 9,
    )
    uv = o.data.uv_layers.active
    for loop in o.data.loops:
        x, y, _ = o.data.vertices[loop.vertex_index].co
        uv.data[loop.index].uv = (x * 1.4 + 0.5, y * 1.4 + 0.5)
    write("tirage_05")


def pouch():
    seal = mat(
        "Mat_Bag_Seal — soudure transverse", (0.195, 0.031, 0.46), 0.26, 0.39, 0.33
    )
    bond = mat("Cordons de laminage", (0.41, 0.116, 0.7), 0.3, 0.31, 0.3)
    rings = []
    n = 72
    h = 38
    for k in range(h + 1):
        t = k / h
        pinch = sin(t * pi) ** 0.64
        row = []
        for i in range(n):
            a = i * tau / n
            c, s = cos(a), sin(a)
            x = c * (0.543 - 0.065 * pinch) + 0.013 * sin(t * tau) * pinch
            z = 0.078 + 1.49 * t
            gus = exp(-(((abs(c) - 0.945) / 0.046) ** 2))
            fold = 0.066 * exp(
                -(((abs(c) - (0.41 + 0.49 * abs(t - 0.47) * 1.9)) / 0.071) ** 2)
            )
            y = copysign(
                (abs(s) ** 0.47) * (0.019 + 0.267 * pinch)
                - pinch * (0.101 * gus + fold * (0.33 + abs(t - 0.5))),
                s,
            )
            y += 0.012 * sin(2 * a + 9 * t) * pinch
            row.append((x, y, z))
        rings.append(row)

    def U(col, face):
        c = cos(col * tau / n)
        return 0.5 + (1 - c) * 0.25 if face < n / 2 else (1 + c) * 0.25

    skin("Film trilaminé / pinces en V et soufflets", rings, [wrap()], umap=U)
    for top in [False, True]:
        vs = []
        fs = []
        ids = []
        count = 88
        for j in range(6):
            t = [0, 0.18, 0.69, 0.94, 1, 1][j]
            for i in range(count + 1):
                x = (i / count - 0.5) * 1.086
                z = (1.567 + 0.082 * t if top else 0.079 * (1 - t)) + (
                    1 if not top else -1
                ) * (0.0065 if i % 2 else 0) * t
                y = (-1 if j < 5 else 1) * (
                    0.019 - 0.011 * t + 0.0038 * cos(i * pi / 2) * sin(t * pi)
                )
                vs.append((x, y, z))
                if j < 5 and i < count:
                    fs.append(
                        tuple(
                            j * (count + 1) + i + k
                            for k in [0, 1, count + 2, count + 1]
                        )
                    )
                    ids.append(1 if j == 4 else 0)
        a = mesh("Mâchoire / pas de soudure " + str(top), vs, fs, [seal, bond], ids)
        sol = a.modifiers.new("Revers de soudure", "SOLIDIFY")
        sol.thickness = 0.008
    pts = [
        (
            0.085 + 0.005 * sin(6 * k / h),
            rings[k][n // 4][1] + 0.006,
            0.078 + 1.49 * k / h,
        )
        for k in range(h + 1)
    ]
    tube("Ourlet dorsal soudé", pts, 0.009, seal, 7)
    write("tirage_06")


if __name__ == "__main__":
    for fn in [can, pump, bottle, jar, cup, pouch]:
        clear()
        fn()
