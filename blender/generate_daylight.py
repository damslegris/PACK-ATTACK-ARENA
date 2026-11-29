#!/usr/bin/env python3
"""Bake the arena's daylight dome from a clear-sky gradient and cloud banks."""
from pathlib import Path

import numpy as np
from PIL import Image

def bake_daylight(output, fbm):
    WIDTH, HEIGHT = 3072, 1536
    u = np.arange(WIDTH, dtype=np.float32)[None, :] / WIDTH
    v = np.linspace(0, 1, HEIGHT, dtype=np.float32)[:, None]
    angle = (0.5 - v) * np.pi
    horizon = np.array([186, 215, 233], dtype=np.float32)
    zenith = np.array([41, 126, 210], dtype=np.float32)
    air = np.clip(np.sin(angle) * 2.4, 0, 1) ** 0.57
    sky = np.broadcast_to((horizon + (zenith - horizon) * air[..., None]), (HEIGHT, WIDTH, 3)).copy()

    coarse = fbm(HEIGHT, WIDTH, octaves=4, base_freq_x=29, base_freq_y=18, seed=92)
    fine = fbm(HEIGHT, WIDTH, octaves=4, base_freq_x=67, base_freq_y=38, seed=139)
    field = np.zeros((HEIGHT, WIDTH), np.float32)
    # Banks sit at different apparent elevations. Their cores stretch along the
    # horizon and taper vertically, so the sky does not read as uniform paint blobs.
    rng = np.random.default_rng(1887)
    for i in range(17):
        cx = (i + rng.uniform(-0.28, 0.28)) / 17.0
        cy = rng.uniform(0.359, 0.478)
        wx = rng.uniform(0.018, 0.035)
        wy = rng.uniform(0.012, 0.025)
        dx = (u - cx + 0.5) % 1.0 - 0.5
        dy = v - cy
        bank = np.exp(-((dx / (wx * 1.07)) ** 2 + ((dy - wy * 0.28) / (wy * 0.69)) ** 2))
        for offset, rise, breadth in ((-0.63, 0.13, 0.40), (-0.24, 0.39, 0.46), (0.21, 0.61, 0.42), (0.56, 0.20, 0.35)):
            cell = np.exp(-(((dx / wx - offset) / breadth) ** 2 + ((dy / wy + rise) / 0.67) ** 2))
            bank = np.maximum(bank, cell)
        field = np.maximum(field, bank * rng.uniform(0.73, 1.02))
    carved = field * (0.30 + 1.28 * coarse) + (fine - 0.47) * 0.29
    opacity = np.clip((carved - 0.36) / 0.21, 0, 1)
    opacity = opacity * opacity * (3.0 - 2.0 * opacity)
    edge = np.roll(carved, 7, axis=0) - np.roll(carved, -7, axis=0)
    light = np.clip(0.71 + 3.1 * edge + 0.49 * (fine - 0.45), 0, 1)
    cloud = np.array([167, 192, 214]) + np.array([83, 60, 40]) * light[..., None]
    sky = sky * (1 - opacity[..., None]) + cloud * opacity[..., None]
    Image.fromarray(np.clip(sky, 0, 255).astype(np.uint8), "RGB").save(output, optimize=True)


if __name__ == "__main__":
    from generate_textures import tileable_fbm_2d

    out = Path(__file__).resolve().parent.parent / "assets/textures/env/sky_atmosphere.png"
    bake_daylight(out, tileable_fbm_2d)
