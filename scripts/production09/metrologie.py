"""Measure actual vertices of assembled glTF (including node transforms).
No use of nominal faction dimensions, accessory coordinates or screenshots."""

from pathlib import Path
import json, struct, sys

R = Path(__file__).resolve().parents[2]


def glb(p):
    b = p.read_bytes()
    l = struct.unpack_from("<I", b, 12)[0]
    return json.loads(b[20 : 20 + l]), b[28 + l :]


def measure(p):
    g, b = glb(p)
    lo = [1e20] * 3
    hi = [-1e20] * 3
    span = [1.0, -1.0]
    tri = 0
    morphs = 0

    def compose(a, n):
        m = n.get("matrix")
        x, y, z, w = n.get("rotation", [0, 0, 0, 1])
        s = n.get("scale", [1, 1, 1])
        t = n.get("translation", [0, 0, 0])
        if not m:
            m = [
                v * s[i // 4] if i < 12 else v
                for i, v in enumerate(
                    [
                        1 - 2 * (y * y + z * z),
                        2 * (x * y + w * z),
                        2 * (x * z - w * y),
                        0,
                        2 * (x * y - w * z),
                        1 - 2 * (x * x + z * z),
                        2 * (y * z + w * x),
                        0,
                        2 * (x * z + w * y),
                        2 * (y * z - w * x),
                        1 - 2 * (x * x + y * y),
                        0,
                        *t,
                        1,
                    ]
                )
            ]
        return [
            sum(a[i % 4 + 4 * k] * m[4 * (i // 4) + k] for k in range(4))
            for i in range(16)
        ]

    def node(ni, world):
        nonlocal tri, morphs
        n = g["nodes"][ni]
        m = compose(world, n)
        if "mesh" in n:
            for p in g["meshes"][n["mesh"]]["primitives"]:
                tri += g["accessors"][p["indices"]]["count"] // 3
                morphs += len(p.get("targets", []))
                a = g["accessors"][p["attributes"]["POSITION"]]
                v = g["bufferViews"][a["bufferView"]]
                mat = g["materials"][p["material"]]["name"]
                assert a["type"] == "VEC3" and a["componentType"] == 5126
                for i in range(a["count"]):
                    x, y, z = struct.unpack_from(
                        "<fff",
                        b,
                        v.get("byteOffset", 0)
                        + a.get("byteOffset", 0)
                        + i * v.get("byteStride", 12),
                    )
                    q = [
                        m[k] * x + m[k + 4] * y + m[k + 8] * z + m[k + 12]
                        for k in range(3)
                    ]
                    for k in range(3):
                        lo[k] = min(lo[k], q[k])
                        hi[k] = max(hi[k], q[k])
                    if mat.startswith("Mat_Body_Wrap"):
                        span[0] = min(span[0], q[0])
                        span[1] = max(span[1], q[0])
        for c in n.get("children", []):
            node(c, m)

    for n in g["scenes"][g.get("scene", 0)]["nodes"]:
        node(n, [1 if k % 5 == 0 else 0 for k in range(16)])
    return dict(
        file=str(p.relative_to(R)),
        aabb=[lo, hi],
        m=[round(hi[k] - lo[k], 7) for k in range(3)],
        printedWidth=span[1] - span[0],
        triangles=tri,
        morphPrimitives=morphs,
    )


rows = [
    [
        measure(R / f"assets/models/{s}_0{i}.glb")
        for s in ["atelier08/tirage", "manufacture09/corps"]
    ]
    for i in range(1, 7)
]
f = rows[0]
ratio = f[1]["printedWidth"] / f[0]["printedWidth"]
assert abs(ratio - 0.8) < 0.002 and abs(f[1]["m"][1] - f[0]["m"][1]) < 0.000001
assert all(abs(n["aabb"][0][1]) < 1e-6 for _, n in rows)
assert rows[-1][1]["morphPrimitives"] > 0
Path(sys.argv[1]).write_text(
    json.dumps(
        dict(
            method="Coordonnées des points glTF, hiérarchie appliquée, pose de repos Y vertical. Ordre X,Y,Z ; sans accessoire.",
            rows=rows,
            diameterRatio=ratio,
        ),
        ensure_ascii=False,
        indent=2,
    )
    + "\n"
)
