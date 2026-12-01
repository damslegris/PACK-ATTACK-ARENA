"""Two-metre cell sky visibility. Only stationary occluders are rasterised.
R=hemisphere open sky, G=broad key visibility, B=short-range accessibility.
The finished light field is addressed in WORLD space, including on moving packs.
No light is baked into albedo. No runtime ray marching or large AO buffer."""

import numpy as np, math, json, sys
from pathlib import Path
from PIL import Image

R = Path(__file__).resolve().parents[2]
work = Path(sys.argv[1])
t = json.loads((work / "volume.json").read_text())
nx, ny, nz = (t[k] for k in ("nx", "ny", "nz"))
occ = np.fromfile(work / "surfaces.bin", np.uint8).reshape(ny, nz, nx)
f = np.float32


# Open boundary (not wrap). Rays leave the site under unoccluded sky.
def trace(v, dist):
    hit = np.ones_like(occ, dtype=f)
    near = hit.copy()
    prev = None
    for s in np.arange(1.18, dist, 0.85):
        shift = tuple(int(round(s * k)) for k in v)
        if shift == prev:
            continue
        prev = shift
        dest = tuple(slice(max(0, -k), min(n, n - k)) for k, n in zip(shift, occ.shape))
        src = tuple(slice(max(0, k), min(n, n + k)) for k, n in zip(shift, occ.shape))
        hit[dest] = np.minimum(hit[dest], 1 - occ[src])
        if s <= 4:
            near[:] = hit
    return hit, near


sky = np.zeros_like(occ, dtype=f)
local = sky.copy()
sun = sky.copy()
N = 21
for i in range(N):
    y = math.sqrt((i + 0.5) / N)
    r = math.sqrt(1 - y * y)
    a = 2.4 * i
    h, d = trace([y, r * math.sin(a), r * math.cos(a)], 19)
    sky += h / N
    local += d / N
for i in range(7):
    a = i * 2.4
    v = np.array([34.0, 31.0, -48.0]) + np.array(
        [5 * math.cos(a), 8 * math.sin(a), 3 * math.cos(a)]
    )
    h, _ = trace(v / np.linalg.norm(v), 28)
    sun += h / 7
rgb = np.uint8(np.clip(np.stack([sky, sun, local], -1) * 255 + 0.5, 0, 255))
atlas = rgb.reshape(4, 8, nz, nx, 3).transpose(0, 2, 1, 3, 4).reshape(nz * 4, nx * 8, 3)
Image.fromarray(atlas).save(R / "assets/art/day10/verriere.png", optimize=True)
print(
    t,
    "occupied",
    int(occ.sum()),
    "sky min/max/mean",
    float(sky.min()),
    float(sky.max()),
    float(sky.mean()),
)
