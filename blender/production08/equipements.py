"""Same seven approved sockets; machined mounts and tailored trims."""

from math import cos, sin, pi, tau
import bpy
from emballages import clear, mat, loft, mesh, tor, skin, tube, bead, unite, write

clear()
gold = mat("Titane anodisé or", (0.85, 0.48, 0.071), 0.78, 0.27)
carbon = mat("Composite anthracite", (0.023, 0.032, 0.033), 0.22, 0.39)
milk = mat("Coque ivoire", (0.84, 0.85, 0.8), 0.04, 0.33, 0.35)
green = mat("Tissage émeraude", (0.015, 0.44, 0.23), 0, 0.63)
yellow = mat("Émail de course", (0.93, 0.81, 0.018), 0.08, 0.3, 0.3)
silver = mat("Inserts acier", (0.56, 0.65, 0.67), 0.79, 0.27)
purple = mat("Plis de renfort violet", (0.36, 0.075, 0.61), 0.18, 0.36)
orig = set()


def end(name):
    global orig
    objs = [o for o in bpy.context.scene.objects if o not in orig]
    g = bpy.data.objects.new("acc_" + name, None)
    bpy.context.collection.objects.link(g)
    by = {}
    for o in objs:
        by.setdefault(tuple(m.name for m in o.data.materials), []).append(o)
    for k, oo in by.items():
        unite(oo, " / ".join(k)).parent = g
    orig = set(bpy.context.scene.objects)


# Curved tapered shells, with separate collets.
for k in [-1, 1]:
    rings = []
    for i in range(17):
        t = i / 16
        x = k * (0.212 + 0.183 * sin(t * pi * 0.87))
        z = 0.009 + 0.355 * t**1.48
        r = 0.066 * (1 - t) ** 0.73 + 0.001
        rings.append(
            [
                (x + r * cos(a * tau / 16), r * sin(a * tau / 16) - 0.045 * t, z)
                for a in range(16)
            ]
        )
    skin("Corne satinée", rings, [gold])
    tor("Embase sertie", 0.07, 0.012, 0.008, silver, (k * 0.212, 0), 32)
end("horns")
# Crown: rolled headband and five drawn petals with an inlaid stripe.
rings = []
n = 60
for j in range(7):
    row = []
    for i in range(n):
        a = i * tau / n
        tip = (0.5 + 0.5 * cos(5 * a)) ** 2.5
        z = [0, 0.018, 0.052, 0.099, 0.12 + 0.149 * tip, 0.121 + 0.145 * tip, 0.018][j]
        r = [
            0.225,
            0.248,
            0.247,
            0.242,
            0.254 + 0.041 * tip,
            0.245 + 0.041 * tip,
            0.225,
        ][j]
        row.append((r * cos(a), r * sin(a), z))
    rings.append(row)
skin("Couronne à pétales", rings, [gold, green], [0, 1, 0, 0, 0, 0])
tor("Jonc", 0.244, 0.008, 0.052, silver)
end("crown")
loft(
    "Calotte",
    [
        (0.006, 0.273),
        (0.047, 0.29),
        (0.102, 0.272),
        (0.15, 0.231),
        (0.193, 0.171),
        (0.22, 0.096),
        (0.226, 0.001),
    ],
    [milk],
    48,
)
loft(
    "Passepoil",
    [(0.01, 0.274), (0.014, 0.287), (0.029, 0.29), (0.032, 0.282)],
    [carbon],
    48,
)
for a in range(6):
    tube(
        "Couture double",
        [
            (r * cos(a * tau / 6), r * sin(a * tau / 6), z)
            for z, r in [
                (0.036, 0.287),
                (0.076, 0.285),
                (0.122, 0.259),
                (0.16, 0.218),
                (0.2, 0.158),
                (0.223, 0.07),
            ]
        ],
        0.0037,
        green,
        6,
    )
vs = []
fs = []
for j in range(6):
    for i in range(25):
        x = (i - 12) / 12
        y = -0.1 - 0.36 * (1 - x * x) ** 0.65 * j / 5
        vs.append(
            (x * (0.276 - 0.02 * j / 5), y, 0.035 - 0.027 * x * x - 0.014 * j / 5)
        )
        if j < 5 and i < 24:
            fs.append(tuple(j * 25 + i + k for k in [0, 25, 26, 1]))
o = mesh("Visière pressée", vs, fs, [yellow])
o.modifiers.new("Épaisseur", "SOLIDIFY").thickness = 0.012
bead("Bouton", (0, 0, 0.226), (0.031, 0.031, 0.012), green)
end("cap")
for k in [-1, 1]:
    bead("Coussin acoustique", (k * 0.303, 0, -0.06), (0.047, 0.103, 0.117), carbon)
    bead("Coquille", (k * 0.348, 0, -0.055), (0.043, 0.108, 0.124), yellow)
    bead("Noyau", (k * 0.383, 0, -0.056), (0.015, 0.069, 0.083), silver)
    for j in [-1, 1]:
        tube(
            "Fourche",
            [
                (k * 0.33, j * 0.079, -0.05),
                (k * 0.347, j * 0.082, 0.004),
                (k * 0.344, j * 0.052, 0.045),
                (k * 0.329, 0, 0.062),
            ],
            0.009,
            carbon,
        )
pts = [
    (0.331 * cos(i * pi / 34), 0, 0.05 + 0.223 * sin(i * pi / 34)) for i in range(35)
]
tube("Arceau garni", pts, 0.024, carbon)
tube("Nervure d’arceau", [(x, 0.012, z + 0.019) for x, y, z in pts], 0.007, silver)
end("headphones")
loft(
    "Chapeau feutré",
    [
        (0.006, 0.001),
        (0.005, 0.297),
        (0.013, 0.341),
        (0.027, 0.346),
        (0.036, 0.327),
        (0.035, 0.219),
        (0.051, 0.213),
        (0.232, 0.221),
        (0.268, 0.232),
        (0.279, 0.216),
        (0.276, 0.001),
    ],
    [carbon],
    56,
)
loft(
    "Ruban gros grain",
    [(0.047, 0.217), (0.053, 0.223), (0.098, 0.219), (0.102, 0.216)],
    [green],
)
tor("Passepoil", 0.219, 0.004, 0.1, gold)
end("tophat")
loft(
    "Bande tissée",
    [
        (0.003, 0.243),
        (0.011, 0.281),
        (0.024, 0.289),
        (0.073, 0.281),
        (0.083, 0.27),
        (0.08, 0.25),
        (0.007, 0.242),
    ],
    [milk],
    56,
)
tor("Liseré", 0.284, 0.004, 0.037, purple)
bead("Nœud serré", (0.13, -0.237, 0.044), (0.07, 0.04, 0.048), purple)
for k in [-1, 1]:
    tube(
        "Pan replié",
        [
            (0.13, -0.237, 0.042),
            (0.13 + k * 0.049, -0.26, 0.03),
            (0.13 + k * 0.093, -0.27, -0.026),
            (0.13 + k * 0.136, -0.254, -0.089),
        ],
        0.023,
        milk,
    )
end("ribbon")
# Three folded aerodynamic lamellae per side; roots emerge from the clamp.
for k in [-1, 1]:
    bead("Bride de maintien", (k * 0.205, 0, -0.069), (0.102, 0.049, 0.083), carbon)
    for j in range(3):
        x = k * (0.22 + j * 0.028)
        z = -0.13 + j * 0.06
        verts = [
            (x, -0.032, z),
            (x + k * 0.10, -0.047, z - 0.026),
            (x + k * (0.25 + j * 0.026), 0.013, z + 0.072 + j * 0.032),
            (x + k * 0.098, 0.028, z + 0.074),
            (x, -0.012, z + 0.035),
            (x + k * 0.122, -0.063, z + 0.027),
        ]
        o = mesh(
            "Ailette nervurée",
            verts,
            [(0, 1, 5), (1, 2, 5), (2, 3, 5), (3, 4, 5), (4, 0, 5)],
            [milk if j else purple],
            smooth=False,
        )
        o.modifiers.new("Tôle composite", "SOLIDIFY").thickness = 0.009
end("wings")
write("equipements")
