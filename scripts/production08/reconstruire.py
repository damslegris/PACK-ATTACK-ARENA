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
output = w / "reconstruction.json"


def write(report):
    output.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n")


assert (
    a["sourceRevision"] == b["sourceRevision"]
    and a["sourceDigest"] == b["sourceDigest"]
)
assert a["files"].keys() == b["files"].keys()
for base, manifest in [(old, a), (new, b)]:
    for name, expected in manifest["files"].items():
        assert hashlib.sha256((base / name).read_bytes()).hexdigest() == expected, name
if "--depuis-glb-livres" in sys.argv:
    report = json.loads(output.read_text())
    assert len(report["geometryAudit"]) == 7 and all(
        x["equalAttributesMaterialsNodesAndOrientedFaces"]
        for x in report["geometryAudit"]
    )
    assert (old / "runtime/build.json").read_bytes() == (
        new / "runtime/build.json"
    ).read_bytes()
    report["signedPlayerRebuild"] = {
        "input": "GLB livrés, motifs et cartes recalculés, LOD recalculé depuis ces GLB, compilation dans la copie isolée",
        "lodSame": True,
        "manifestSame": True,
        "htmlSame": True,
        "bundleSame": True,
        "byteIdenticalInventory": len(a["files"]),
    }
    write(report)
    sys.exit(0)
bundle = a["bundlePath"]
report = {
    "source": a["sourceRevision"],
    "digest": a["sourceDigest"],
    "bundle": a["files"][bundle],
    "sameBundle": a["files"][bundle] == b["files"][bundle],
    "inventory": len(a["files"]),
    "different": [n for n in a["files"] if a["files"][n] != b["files"][n]],
    "method": "Separate archive, npm ci, bpy masters, local printing, meshoptimizer, TypeScript, esbuild. All files compared to SHA-256.",
}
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
write(report)
