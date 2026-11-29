"""One four-tool normal plate: baked powder, longitudinal mill grain, ground
EPDM, wove kraft. Called from the workshop shader in metric UV1 space."""

from pathlib import Path
import numpy as np
from PIL import Image

root = Path(__file__).resolve().parents[2]
n = 256
rng = np.random.default_rng(807)
y, x = np.mgrid[:n, :n] * np.pi * 2 / n
noise = rng.normal(0, 1, (n, n))
h = [
    0.36 * noise
    + 0.49 * np.sin(25 * x + np.sin(y * 19)) * 0.53 * np.sin(18 * y + np.cos(x * 23)),
    1.08 * np.sin(y * 73 + np.sin(2 * x) * 0.58)
    + 0.37 * np.sin(43 * y + np.sin(7 * x))
    + 0.14 * noise,
    0.72 * np.sin((x + y) * 27) ** 3 + 0.44 * np.sin((x - y) * 27) ** 3 + 0.23 * noise,
    0.37 * np.sin(x * 35 + np.sin(2 * y))
    + 0.58 * np.sin(y * 44 + 3 * np.sin(3 * x))
    + 0.38 * noise,
]
im = Image.new("RGB", (2 * n, 2 * n))
for k, a in enumerate(h):
    dx = (np.roll(a, -1, 1) - np.roll(a, 1, 1)) * 0.40
    dy = (np.roll(a, -1, 0) - np.roll(a, 1, 0)) * 0.40
    v = np.stack([-dx, -dy, np.ones_like(dx)], -1)
    v /= np.linalg.norm(v, axis=-1, keepdims=True)
    im.paste(
        Image.fromarray((127.5 + 127.5 * v).astype("uint8")),
        (n * (k % 2), n * (1 - k // 2)),
    )
im.save(root / "assets/textures/atelier08/empreintes.png", optimize=True)
