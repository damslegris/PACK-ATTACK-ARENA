"""Shadow footprints of the shipped GLBs, projected along the site's actual
sun vector. Six stocks × sixteen course headings. Per-pack dynamic umbra on
Fluid without re-rendering the plant or allocating a second shadow atlas."""

from pathlib import Path
import numpy as np, struct, json, math
from PIL import Image, ImageDraw, ImageFilter

R = Path(__file__).resolve().parents[2]
N = 128
out = Image.new("L", (N * 16, N * 6))
for i in range(6):
    f = (
        R
        / "assets/models"
        / ("jour10" if i == 5 else "manufacture09")
        / f"corps_0{i+1}.glb"
    )
    b = f.read_bytes()
    n = struct.unpack_from("<I", b, 12)[0]
    g = json.loads(b[20 : 20 + n])
    buf = b[28 + n :]
    shapes = []

    def at(idx):
        a = g["accessors"][idx]
        v = g["bufferViews"][a["bufferView"]]
        ty = {5123: "<u2", 5125: "<u4", 5126: "<f4"}[a["componentType"]]
        return np.frombuffer(
            buf,
            ty,
            a["count"] * (3 if a["type"] == "VEC3" else 1),
            v.get("byteOffset", 0) + a.get("byteOffset", 0),
        ).reshape(a["count"], -1)

    for o in g["nodes"]:
        if "mesh" not in o:
            continue
        assert not any(
            k in o for k in ["rotation", "scale", "translation", "matrix"]
        ), o
        for p in g["meshes"][o["mesh"]]["primitives"]:
            name = g["materials"][p["material"]]["name"]
            if (
                name.startswith(("Mat_Glass_Clear", "Mat_Glass_Rim"))
                or "semoule" in name.lower()
            ):
                continue
            shapes.append(
                (at(p["attributes"]["POSITION"]).T, at(p["indices"]).reshape(-1, 3))
            )
    for k in range(16):
        a = k * math.tau / 16
        c, s = math.cos(a), math.sin(a)
        dx = (48 * c + 31 * s) / 34
        dz = (48 * s - 31 * c) / 34
        im = Image.new("L", (N * 2, N * 2))
        d = ImageDraw.Draw(im)
        for (x, y, z), ix in shapes:
            coords = (
                np.rint(
                    np.column_stack(
                        (0.5 + (-x + dx * y) / 6.8, 0.5 + (-z + dz * y) / 6.8)
                    )
                    * N
                    * 2
                )
                .astype(int)
                .tolist()
            )
            pts = [tuple(v) for v in coords]
            for u, v, w in ix:
                d.polygon([pts[u], pts[v], pts[w]], fill=255)
        out.paste(
            im.filter(ImageFilter.GaussianBlur(2.7)).resize(
                (N, N), Image.Resampling.LANCZOS
            ),
            (N * k, N * i),
        )
out.save(R / "assets/art/day10/penombres.png", optimize=True)
