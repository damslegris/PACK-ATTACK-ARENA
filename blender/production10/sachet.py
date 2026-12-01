"""Developed two-panel laminate, registered wraps, inward side gussets. The
lap is a shallow fold of the back panel itself, in the OUTER print gutter;
there is no freestanding wire on either reading face."""

import math, sys, os
from pathlib import Path
import bpy

R = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(R / "blender/production09"))
import outils as die
from outils import skin, mat, clear, mesh
from math import exp, cos, sin, pi

clear()
ink = die.wrap(0.17, 0.39, 0.31)
seal = mat("Mat_Bag_Seal / soudure ultrason", (0.154, 0.040, 0.315), 0.12, 0.49, 0.17)
edge = mat("Bord du complexe / satin violet", (0.273, 0.105, 0.475), 0.19, 0.47, 0.18)


def section(s, t, rear):
    a = 2 * s - 1
    w = 0.506 * (1 + 0.033 * cos(pi * t) - 0.055 * sin(pi * t))
    vol = (1 - exp(-12 * t)) * (1 - exp(-7 * (1 - t)))
    full = 0.033 + 0.10 * (1 - t) ** 4 + 0.232 * vol
    # W-shaped returned flanks. Faces roll around a narrow edge land then turn
    # back into the side gusset, so the central lettering lies on a convex span.
    u = min(1, max(0, (s - 0.093) / 0.814))
    b = 2 * u - 1
    inset = 0.098 * vol + 0.022 * (1 - t)
    X = w * (1 - 2 * u)
    Y = full * (0.68 + 0.32 * math.sqrt(max(0, 1 - b * b)))
    if s < 0.093 or s > 0.907:
        t2 = min(s, 1 - s) / 0.093
        X = (1 if a < 0 else -1) * (w - inset * (1 - t2) ** 1.07)
        Y = full * 0.68 * t2**0.84
    else:
        side = abs(b)
        crease = (
            (
                0.027 * exp(-(((t - 0.18 - 0.19 * side + 0.064 * b) / 0.047) ** 2))
                + 0.023 * exp(-(((t - 0.67 - 0.21 * side) / 0.050) ** 2))
            )
            * side**2
            * vol
        )
        Y -= crease
        X += 0.013 * sin(8 * t + 0.24) * vol * (1 - b * b)
    # The longitudinal lap follows the back shoulder only, 4 mm between two
    # local film plies, tapering continuously into the sealed heads.
    if rear:
        Y += 0.0044 * vol * exp(-(((s - 0.114) / 0.014) ** 4))
    return (
        X if rear else -X,
        Y if rear else -Y,
        0.035 + t * 1.487 + 0.010 * vol * sin(4 * pi * s + 0.29),
    )


n = 104
rows = []
for j in range(43):
    t = j / 42
    rows.append([section((i % (n // 2)) / (n // 2), t, i < n // 2) for i in range(n)])


def uv(k, i):
    return (0.5 if i < n / 2 else 0) + ((k if i < n / 2 else k - n / 2) / n)


skin("Complexe imprimé / faces et soufflets développés", rows, [ink], umap=uv)
# Gusset returns inside the shallow foot, not through the package. Top and
# bottom use their own material: no wrap stretched over a rolled closure.
sole = [(x * 0.81, y * 0.9, 0) for x, y, _ in rows[0]]
skin("Pli de fond", [sole, rows[0]], [seal])
mesh("Semelle de film", [*sole], [tuple(range(n - 1, -1, -1))], [seal], smooth=False)
top = []
for j in range(13):
    t = j / 12
    row = []
    for i in range(n):
        x, y, _ = rows[-1][i]
        tight = 0.47 + 0.53 * (1 - t) ** 2
        rib = 0.0032 * (1 - cos(6 * pi * t))
        p = y * (tight + rib / 0.033)
        xx = x * (1 - 0.029 * exp(-(((t - 0.66) / 0.11) ** 2)))
        row.append((xx, p, 1.522 + 0.126 * t - 0.003 * t * t * (1 + cos(65 * pi * x))))
    top.append(row)
skin(
    "Sertissage / trois empreintes parallèles",
    top,
    [seal, edge],
    [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0],
)
mesh("Chant thermosoudé", top[-1], [tuple(range(n))], [edge], smooth=False)
# Preserve the 09 morph and equipment sockets. The 10 master points at the
# four actual purples, not absolute workstation paths.
if "--master" in sys.argv:
    die.pack_flex(bpy.context.scene.objects)
    m = ink
    sh = m.node_tree.nodes.get("Principled BSDF")
    out = Path(__file__).resolve().parent
    for i in range(4):
        tex = m.node_tree.nodes.new("ShaderNodeTexImage")
        f = R / "assets/textures/manufacture09" / f"estampe_06_{i}.webp"
        tex.image = bpy.data.images.load(str(f))
        tex.image.filepath = "//" + os.path.relpath(f, out)
        tex.label = f"Impression {i+1}"
        tex.location = (-480, 240 - i * 295)
        if i == 0:
            m.node_tree.links.new(tex.outputs["Color"], sh.inputs["Base Color"])
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(
        filepath=str(out / "sachet.blend"), compress=True, relative_remap=False
    )
else:
    die.out = R / "assets/models/jour10"
    die.save("corps_06")
