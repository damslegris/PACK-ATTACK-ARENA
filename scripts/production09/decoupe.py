"""Compare silhouettes from the SHIPPED index streams. Orthographic geometric
coverage only (glass counts as solid); this is not a shaded screenshot or FPS."""

from pathlib import Path
from PIL import Image, ImageDraw
import numpy as np, struct, json, sys, math

R = Path(__file__).resolve().parents[2]
raw = (R / "assets/art/plant/field-indices.bin").read_bytes()
offset = struct.unpack_from("<I", raw, 4)[0]
table = json.loads(raw[8:offset])
rows = []
for f in range(1, 7):
    name = f"corps_0{f}"
    depot = "jour10" if f == 6 and "--jour10" in sys.argv[2:] else "manufacture09"
    data = (R / f"assets/models/{depot}/{name}.glb").read_bytes()
    l = struct.unpack_from("<I", data, 12)[0]
    g = json.loads(data[20 : 20 + l])
    b = data[28 + l :]
    assert len(g["nodes"]) == 1 and set(g["nodes"][0]) == {"mesh", "name"}

    def arr(k, cols=1):
        a = g["accessors"][k]
        v = g["bufferViews"][a["bufferView"]]
        dtype = {5126: "<f4", 5123: "<u2", 5125: "<u4"}[a["componentType"]]
        assert (
            not v.get("byteStride")
            or v["byteStride"] == cols * np.dtype(dtype).itemsize
        )
        return np.frombuffer(
            b,
            dtype=dtype,
            count=a["count"] * cols,
            offset=v.get("byteOffset", 0) + a.get("byteOffset", 0),
        ).reshape(-1, cols)

    pts = []
    indices = [[], []]
    shift = 0
    for mi, m in enumerate(g["meshes"]):
        for pi, p in enumerate(m["primitives"]):
            pos = arr(p["attributes"]["POSITION"], 3)
            hi = arr(p["indices"]).reshape(-1)
            entry = table.get(f"{name}:{mi}:{pi}")
            low = (
                hi
                if not entry
                else np.frombuffer(
                    raw, dtype=f"<u{entry[2]}", offset=offset + entry[0], count=entry[1]
                )
            )
            assert max(low) < len(pos)
            pts.append(pos)
            indices[0].append(shift + hi.astype(int))
            indices[1].append(shift + low.astype(int))
            shift += len(pos)
    v = np.concatenate(pts)
    index = [np.concatenate(i).reshape(-1, 3) for i in indices]
    scores = []
    for yaw, pitch in [
        (0, 0.08),
        (0.71, 0.12),
        (math.pi / 2, 0.08),
        (math.pi, 0.08),
        (0.35, 1.08),
    ]:
        x = v[:, 0] * math.cos(yaw) - v[:, 2] * math.sin(yaw)
        y = -v[:, 1] * math.cos(pitch) + (
            v[:, 0] * math.sin(yaw) + v[:, 2] * math.cos(yaw)
        ) * math.sin(pitch)
        xy = np.stack((x, y), axis=-1)
        xy -= xy.min(0)
        xy = 2 + xy * (251 / max(xy.max(0)))
        ims = []
        for ix in index:
            im = Image.new("1", (256, 256), 0)
            draw = ImageDraw.Draw(im)
            for tri in xy[ix].reshape(-1, 6).tolist():
                draw.polygon(tri, fill=1)
            ims.append(np.asarray(im, dtype=bool))
        a, b = ims
        scores.append(
            dict(
                yaw=yaw,
                pitch=pitch,
                common=int((a & b).sum()),
                union=int((a | b).sum()),
                iou=float((a & b).sum() / (a | b).sum()),
            )
        )
    rows.append(dict(id=f, full=len(index[0]), field=len(index[1]), views=scores))
report = dict(
    method="Silhouette masks for actual full vs bound field index stream, 256 px square; all primitives opaque; no material, illumination, screen-space blur or physics. Both masks use the SAME scale, angle and origin for each view.",
    rows=rows,
)
Path(sys.argv[1]).write_text(json.dumps(report, indent=2) + "\n")
print(
    "IoU minima", [(r["id"], round(min(v["iou"] for v in r["views"]), 4)) for r in rows]
)
assert all(v["iou"] > 0.97 for r in rows for v in r["views"])
