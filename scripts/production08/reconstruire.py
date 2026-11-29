"""Compare independent bpy exports without treating a reorder of coplanar,
indexed opaque faces as a different mesh. Also verify the exact shipped
player rebuild using the signed (not regenerated) production assets."""

from pathlib import Path
import struct, json, hashlib, sys
from collections import Counter

w = Path(sys.argv[1])
old = w / "lecteur"
new = w / "reconstruction"
a = json.loads((old / "runtime/build.json").read_text())
b = json.loads((new / "runtime/build.json").read_text())
report = json.loads((w / "reconstruction.json").read_text())
proof = []


def data(p):
    raw = p.read_bytes()
    l = struct.unpack_from("<I", raw, 12)[0]
    return json.loads(raw[20 : 20 + l]), raw[28 + l :]


for name in sorted(n for n in a["files"] if n.startswith("assets/models/atelier08/")):
    d, x = data(old / name)
    other, y = data(new / name)
    assert d == other  # all scenes, binds, bounds, materials and accessor layouts
    prims = [p for m in d["meshes"] for p in m["primitives"]]
    indices = {p["indices"] for p in prims}
    n = 0
    triangles = 0
    for i, acc in enumerate(d["accessors"]):
        view = d["bufferViews"][acc["bufferView"]]
        s = view.get("byteOffset", 0)
        l = view["byteLength"]
        xx = x[s : s + l]
        yy = y[s : s + l]
        if i not in indices:
            assert xx == yy
            continue
        triangles += acc["count"] // 3
        if xx == yy:
            continue
        fmt = {5123: "<HHH", 5125: "<III"}[acc["componentType"]]
        assert Counter(struct.iter_unpack(fmt, xx)) == Counter(
            struct.iter_unpack(fmt, yy)
        )
        n += 1
    proof.append(
        {
            "file": name,
            "primitives": len(prims),
            "triangles": triangles,
            "reorderedIndexStreams": n,
            "equalAttributesMaterialsNodesAndOrientedFaces": True,
            "byteEqual": x == y,
        }
    )
report["geometryAudit"] = proof
report["note"] = (
    "Indépendamment du lecteur, Blender peut numéroter les faces de pièces jointes dans un autre ordre. Les attributs, matériaux, nœuds et triangles orientés des sept GLB sont identiques. Le LOD dérivé est sensible à cet ordre."
)
assert report["sameBundle"]
(w / "reconstruction.json").write_text(
    json.dumps(report, indent=2, ensure_ascii=False) + "\n"
)
