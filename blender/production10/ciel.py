"""Original seamless panorama. A union of soft lobes defines the cloud banks;
light travels across the height field rather than through photographic noise.
Longitude repeats. The face of each bank catches the same WSW sun as the mill."""

import math, numpy as np
from PIL import Image
from pathlib import Path

R = Path(__file__).resolve().parents[2]
W, H = 2048, 1024
v, u = np.mgrid[:H, :W] / np.array([H, W])[:, None, None]
rng = np.random.default_rng(1019)
alt = 0.5 - v
ang = 2 * math.pi * u
lerp = lambda a, b, t: a * (1 - t) + b * t
# Cobalt overhead, turquoise behind distant whiteheads, silver at the horizon.
t = np.clip((np.maximum(alt, 0) * 2) ** 0.55, 0, 1)
sky = lerp(np.array([172, 218, 239]), np.array([12, 91, 197]), t[:, :, None])
sky += np.clip(1 - np.abs(alt - 0.047) / 0.055, 0, 1)[:, :, None] * [1, 4, 4]
height = np.zeros_like(u)
veil = np.zeros_like(u)
for x, y, w, h, n in [
    (0.02, 0.07, 0.065, 0.027, 11),
    (0.135, 0.15, 0.095, 0.065, 17),
    (0.275, 0.055, 0.085, 0.029, 13),
    (0.41, 0.09, 0.12, 0.07, 20),
    (0.585, 0.06, 0.068, 0.035, 15),
    (0.7, 0.18, 0.085, 0.059, 14),
    (0.82, 0.064, 0.086, 0.046, 16),
    (0.942, 0.13, 0.051, 0.043, 11),
    (0.34, 0.31, 0.07, 0.048, 13),
]:
    z = np.zeros_like(u)
    for i in range(n):
        dx = rng.uniform(-0.98, 0.98)
        scale = 1 - abs(dx) ** 1.4
        cx = x + w * 0.83 * dx
        cy = y * 0.90 + h * 0.78 * (0.18 + 0.38 * scale) * rng.uniform(-0.75, 1.4)
        rx = w * 0.85 * rng.uniform(0.17, 0.4) * (0.6 + 0.4 * scale)
        ry = h * 0.70 * rng.uniform(0.31, 0.92) * (0.52 + 0.48 * scale)
        X = ((u - cx + 0.5) % 1 - 0.5) / rx
        Y = (alt - cy) / ry
        warp = 0.038 * np.sin(21 * X + 3 * Y) * np.cos(7 * Y) + 0.088 * np.sin(
            6 * X - 3 * Y
        )
        d = 1 - (X * X + (Y + warp) ** 2)
        lobe = np.sqrt(np.maximum(d, 0)) * (0.54 + 0.46 * scale)
        z = np.maximum(z, lobe)
    mask = np.clip(z * 12, 0, 1)
    gx = np.roll(z, -2, 1) - np.roll(z, 2, 1)
    gy = np.roll(z, -2, 0) - np.roll(z, 2, 0)
    normal = np.clip(
        0.49 + 0.39 * z + (4.6 * gy + 1.7 * gx) / (1 + 9 * (abs(gy) + abs(gx))), 0, 1
    )
    cold = np.array([129, 166, 199])
    lit = np.array([255, 251, 237])
    color = lerp(cold, lit, np.clip(normal * 1.09, 0, 1)[:, :, None])
    sky = lerp(sky, color, mask[:, :, None])
# Far ridge, as seen only above the physical tree belt. Spherical lower half
# remains muted (the reflection probe uses it; the real site has solid grade).
for i, (base, high, col) in enumerate(
    [
        (0.012, 0.012, [155, 190, 198]),
        (0.004, 0.011, [123, 164, 166]),
        (-0.003, 0.009, [105, 151, 145]),
    ]
):
    ridge = base + high * (
        np.sin(3 * ang + i * 2)
        + 0.46 * np.sin(7 * ang + 0.6 * i)
        + 0.24 * np.sin(17 * ang + i)
    )
    sky = lerp(sky, np.array(col), np.clip((ridge - alt) * H, 0, 1)[:, :, None])
Image.fromarray(np.uint8(np.clip(sky, 0, 255))).save(
    R / "assets/art/day10/ciel.webp", quality=92, method=6
)
