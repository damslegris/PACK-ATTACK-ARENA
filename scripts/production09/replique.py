"""Independent build versus the delivery tree, BEFORE substituting any bytes.
Raw GLB identities plus materialised primitive attributes and oriented faces.
Separate mode verifies the exact build/LOD from the shipped signed inputs."""

from pathlib import Path
from collections import Counter
import json, sys, struct, hashlib

R = Path(__file__).resolve().parents[2]
other = Path(sys.argv[1])
out = Path(sys.argv[2])
sig = lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
a, b = [json.loads((p / "runtime/build.json").read_text()) for p in (R, other)]
assert (
    a["sourceDigest"] == b["sourceDigest"]
    and a["sourceRevision"] == b["sourceRevision"]
    and a["files"].keys() == b["files"].keys()
)
for base, doc in [(other, b), (R, a)]:
    assert all(sig(base / k) == v for k, v in doc["files"].items())
if "--depuis-glb" in sys.argv:
    report = json.loads(out.read_text())
    assert a == b
    report["signedInputsExact"] = True
    out.write_text(json.dumps(report, indent=2) + "\n")
    sys.exit(0)


def read(p):
    raw = p.read_bytes()
    n = struct.unpack_from("<I", raw, 12)[0]
    return json.loads(raw[20 : 20 + n]), raw[28 + n :]


def stream(g, bin, i):
    a = g["accessors"][i]
    v = g["bufferViews"][a["bufferView"]]
    p = v.get("byteOffset", 0) + a.get("byteOffset", 0)
    n = {"VEC4": 4, "VEC3": 3, "VEC2": 2, "SCALAR": 1}[a["type"]]
    fmt = {5126: "f", 5125: "I", 5123: "H", 5121: "B"}[a["componentType"]]
    sz = struct.calcsize("<" + fmt) * n
    stride = v.get("byteStride", sz)
    return [bin[p + k * stride : p + k * stride + sz] for k in range(a["count"])]


def primitives(g, bin):
    out = []
    for mesh in g["meshes"]:
        m = {}
        for p in mesh["primitives"]:
            at = {
                **p["attributes"],
                **{
                    f"morph_{k}_{a}": v
                    for k, target in enumerate(p.get("targets", []))
                    for a, v in target.items()
                },
            }
            cols = [stream(g, bin, at[k]) for k in sorted(at)]
            points = [b"".join(v) for v in zip(*cols)]
            index = [int.from_bytes(x, "little") for x in stream(g, bin, p["indices"])]
            tri = Counter()
            for a, b, c in zip(index[::3], index[1::3], index[2::3]):
                t = (points[a], points[b], points[c])
                tri[min(t, t[1:] + t[:1], t[2:] + t[:2])] += 1
            m[g["materials"][p["material"]]["name"]] = tri
        out.append(m)
    return out


rows = []
for k in a["files"]:
    if not k.startswith("assets/models/manufacture09/"):
        continue
    u, x = read(R / k)
    v, y = read(other / k)
    same = a["files"][k] == b["files"][k]
    structural = all(
        u.get(key) == v.get(key)
        for key in [
            "nodes",
            "scenes",
            "materials",
            "samplers",
            "textures",
            "extensionsUsed",
        ]
    )
    eq = same or structural and primitives(u, x) == primitives(v, y)
    rows.append(dict(file=k, equalMaterialBindsAndOrientedCorners=eq, byteEqual=same))
report = dict(
    source=a["sourceRevision"],
    inventory=len(a["files"]),
    different=[k for k in a["files"] if a["files"][k] != b["files"][k]],
    sameBundle=a["files"][a["bundlePath"]] == b["files"][b["bundlePath"]],
    geometry=rows,
    signedInputsExact=False,
)
out.write_text(json.dumps(report, indent=2) + "\n")
assert all(r["equalMaterialBindsAndOrientedCorners"] for r in rows), report
