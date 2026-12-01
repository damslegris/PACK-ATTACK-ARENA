"""Rigid re-indexing of the original game tooling. No tessellation, UV change
or material reassignment. Keep the original AO and the entirety of each slew
cartridge. Both jaws travel with their links; the plinths stay on the banks.
The old .blend files use a newer file header than the 4.3 workshop."""

from pathlib import Path
import struct, json, numpy as np

R = Path(__file__).resolve().parents[2]
d = R / "assets/models"
out = d / "jour10"
out.mkdir(exist_ok=True)


def read(name):
    b = (d / f"{name}.glb").read_bytes()
    n = struct.unpack_from("<I", b, 12)[0]
    return json.loads(b[20 : 20 + n]), bytearray(b[28 + n :])


def write(name, g, b):
    b += bytes(-len(b) % 4)
    g["buffers"] = [{"byteLength": len(b)}]
    j = json.dumps(g, separators=(",", ":")).encode()
    j += b" " * (-len(j) % 4)
    (out / f"{name}.glb").write_bytes(
        struct.pack("<4s4I", b"glTF", 2, len(j) + len(b) + 28, len(j), 0x4E4F534A)
        + j
        + struct.pack("<II", len(b), 0x004E4942)
        + b
    )


def arr(idx):
    a = g["accessors"][idx]
    bv = g["bufferViews"][a["bufferView"]]
    T = {5121: "u1", 5123: "<u2", 5125: "<u4", 5126: "<f4"}[a["componentType"]]
    n = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4}[a["type"]]
    stride = bv.get("byteStride", np.dtype(T).itemsize * n)
    return np.ndarray(
        (a["count"], n),
        T,
        buffer=b,
        offset=bv.get("byteOffset", 0) + a.get("byteOffset", 0),
        strides=(stride, np.dtype(T).itemsize),
    )


g, b = read("start06_banks")
changed = {}
for m in g["meshes"]:
    for p in m["primitives"]:
        name = g["materials"][p["material"]]["name"]
        if not name.startswith(("06 Graphite", "10 Warm opal")):
            continue
        q = arr(p["attributes"]["POSITION"])
        x, y, z = q.T
        ok = (abs(x + 7.65) < 0.15) & (abs(y - 2.51) < 0.176) & (abs(z - 3.10) < 0.65)
        changed[name] = int(ok.sum())
        q[ok, 0] += 0.084
assert len(changed) == 2 and min(changed.values()) > 0, changed
write("rives", g, b)
print("West housing / diffuser moved", changed)
g, b = read("start08_robots")
new = json.loads(json.dumps(g))
new.update(meshes=[], nodes=[], accessors=[], bufferViews=[])
data = bytearray()


def view(raw, target=None):
    data.extend(bytes(-len(data) % 4))
    p = len(data)
    data.extend(raw)
    v = {"buffer": 0, "byteOffset": p, "byteLength": len(raw)}
    v.update({"target": target} if target else {})
    new["bufferViews"].append(v)
    return len(new["bufferViews"]) - 1


for im in new["images"]:
    v = g["bufferViews"][im["bufferView"]]
    at = v.get("byteOffset", 0)
    im["bufferView"] = view(b[at : at + v["byteLength"]])


def acc(q, idx, index=False):
    old = g["accessors"][idx]
    a = {k: v for k, v in old.items() if k in ["type", "componentType", "normalized"]}
    a.update(count=len(q), bufferView=view(q.tobytes(), 34963 if index else 34962))
    if "min" in old:
        a.update(
            min=q.min(axis=0).reshape(-1).tolist(),
            max=q.max(axis=0).reshape(-1).tolist(),
        )
    new["accessors"].append(a)
    return len(new["accessors"]) - 1


parts = {k: [] for k in ["GMobile", "DMobile", "Socle"]}
for mesh in g["meshes"]:
    for p in mesh["primitives"]:
        pos = arr(p["attributes"]["POSITION"])
        tri = arr(p["indices"]).reshape(-1, 3)
        verts = pos[tri]
        left = verts[:, 0, 0] < 0
        assert ((verts[:, :, 0] < 0) == left[:, None]).all()
        base = np.where(left, 5.26, 5.51)
        h = verts[:, :, 1] - base[:, None]
        name = g["materials"][p["material"]]["name"]
        limit = (
            0.68
            if "zinc" in name
            else 0.56
            if "graphite" in name
            else 0.6
            if "pins" in name
            else 0
        )
        fix = (
            (h.max(1) < limit + 0.004) if limit else np.full(len(tri), "plinth" in name)
        )
        for key, ok in [
            ("GMobile", left & ~fix),
            ("DMobile", ~left & ~fix),
            ("Socle", fix),
        ]:
            if not ok.any():
                continue
            ids, local = np.unique(tri[ok].ravel(), return_inverse=True)
            at = {k: acc(arr(idx)[ids], idx) for k, idx in p["attributes"].items()}
            parts[key].append(
                {
                    "attributes": at,
                    "indices": acc(
                        local.astype(tri.dtype).reshape(-1, 1), p["indices"], True
                    ),
                    "material": p["material"],
                }
            )
roots = []
for key, prims in parts.items():
    idx = len(new["meshes"])
    new["meshes"].append({"name": key + " fonte", "primitives": prims})
    i = len(new["nodes"])
    roots.append(i)
    if key == "Socle":
        new["nodes"].append({"name": key, "mesh": idx})
        continue
    pivot = [-11.3, 5.26, -3.75] if key[0] == "G" else [11.3, 5.51, -3.18]
    new["nodes"] += [
        {"name": key, "translation": pivot, "children": [i + 1]},
        {"name": key + " fonderie", "translation": [-x for x in pivot], "mesh": idx},
    ]
new["scenes"] = [{"nodes": roots}]
write("porteurs", new, data)
print("Swivels, spindles and fixed plinths:", [(k, len(v)) for k, v in parts.items()])
