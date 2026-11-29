#!/usr/bin/env python3
"""Bake tileable PBR finishes for the in-game industrial complex.

ORM images store occlusion, roughness and metalness in RGB order.
Colour textures use sRGB. ORM and OpenGL tangent-space normals are linear.
"""
from pathlib import Path

import numpy as np
from PIL import Image

OUTPUT = Path(__file__).resolve().parent.parent / "assets/textures/env/pass04"


def noise(rng, size, columns, rows):
    """Periodic value noise with smooth interpolation on both axes."""
    grid = rng.uniform(-1.0, 1.0, (rows, columns)).astype(np.float32)
    x = np.arange(size, dtype=np.float32) * columns / size
    y = np.arange(size, dtype=np.float32) * rows / size
    i = x.astype(np.int32)
    j = y.astype(np.int32)
    u = x - i
    v = y - j
    u = (u * u * (3 - 2 * u))[None, :]
    v = (v * v * (3 - 2 * v))[:, None]
    nw = grid[j[:, None], i[None, :]]
    ne = grid[j[:, None], (i[None, :] + 1) % columns]
    sw = grid[(j[:, None] + 1) % rows, i[None, :]]
    se = grid[(j[:, None] + 1) % rows, (i[None, :] + 1) % columns]
    return (nw * (1 - u) + ne * u) * (1 - v) + (sw * (1 - u) + se * u) * v


def save_rgb(name, rgb):
    Image.fromarray(np.rint(np.clip(rgb, 0, 1) * 255).astype(np.uint8)).save(
        OUTPUT / (name + ".png"), optimize=True
    )


def pack_orm(name, ao, roughness, metalness):
    save_rgb(name, np.stack(np.broadcast_arrays(ao, roughness, metalness), axis=-1))


def normal_from_height(name, height, strength):
    dx = (np.roll(height, 1, axis=1) - np.roll(height, -1, axis=1)) * strength
    dy = (np.roll(height, -1, axis=0) - np.roll(height, 1, axis=0)) * strength
    normals = np.stack((dx, dy, np.ones_like(height)), axis=-1)
    normals /= np.linalg.norm(normals, axis=-1, keepdims=True)
    save_rgb(name, normals * 0.5 + 0.5)


def precast_concrete(rng):
    size = 1024
    x, y = np.meshgrid((np.arange(size, dtype=np.float32) + 0.5) / size,
                       (np.arange(size, dtype=np.float32) + 0.5) / size)
    panel_x = x * 3
    panel_y = y * 3
    panel_col = panel_x.astype(np.int32)
    panel_row = panel_y.astype(np.int32)
    u = panel_x - panel_col
    v = panel_y - panel_row
    # The joint reveals sit at roughly 21 mm wide in a 3 m cast panel.
    edge = np.minimum(np.minimum(u, 1 - u), np.minimum(v, 1 - v))
    joint = np.exp(-(edge / 0.0065) ** 2)
    chamfer = np.exp(-((edge - 0.011) / 0.006) ** 2)
    broad = noise(rng, size, 5, 6)
    cement = noise(rng, size, 33, 29)
    grit = noise(rng, size, 183, 171)
    pores = np.clip((noise(rng, size, 240, 194) - 0.58) * 2.6, 0, 1)
    pebbles = np.clip((grit - 0.37) * 1.2, 0, 1)
    panels = np.array([
        [0.024, -0.018, 0.003],
        [-0.024, 0.012, 0.035],
        [0.016, -0.008, -0.016],
    ], dtype=np.float32)[panel_row, panel_col]

    ties = np.zeros_like(x)
    lip = np.zeros_like(x)
    for center_u in (0.108, 0.892):
        for center_v in (0.115, 0.885):
            radius = np.hypot(u - center_u, v - center_v)
            ties = np.maximum(ties, np.exp(-(radius / 0.0105) ** 4))
            lip = np.maximum(lip, np.exp(-((radius - 0.012) / 0.0026) ** 2))
    grain = broad * 0.035 + cement * 0.019 + grit * 0.012
    runoff = np.exp(-edge * 16) * (0.5 + 0.5 * noise(rng, size, 26, 6))
    luminance = 1 + panels + grain - joint * 0.31 - ties * 0.22 + lip * 0.075
    luminance += chamfer * 0.032 - runoff * 0.048 - pores * 0.038
    rgb = np.array([0.824, 0.807, 0.770], dtype=np.float32) * luminance[..., None]
    save_rgb("precast_color", rgb)
    height = grit * 0.045 + cement * 0.054 + pebbles * 0.028 - pores * 0.042
    height += chamfer * 0.028 + lip * 0.045 - joint * 0.35 - ties * 0.24
    normal_from_height("precast_normal", height, 1.2)
    ao = np.clip(1 - joint * 0.53 - ties * 0.32 - runoff * 0.06 - pores * 0.09, 0, 1)
    roughness = np.clip(0.80 + cement * 0.074 + grit * 0.06 + joint * 0.09 - pebbles * 0.17, 0.63, 0.96)
    pack_orm("precast_orm", ao, roughness, 0)


def powder_coat(rng):
    size = 512
    broad = noise(rng, size, 9, 13)
    pebbled = noise(rng, size, 134, 123)
    flakes = noise(rng, size, 217, 197)
    light = np.clip(0.945 + broad * 0.04 + pebbled * 0.017 + flakes * 0.008, 0, 1)
    save_rgb("powder_color", light[..., None] * np.array([0.989, 0.995, 1.0]))
    normal_from_height("powder_normal", pebbled * 0.061 + flakes * 0.027, 1.1)
    roughness = np.clip(0.59 + broad * 0.12 + pebbled * 0.05, 0.42, 0.80)
    pack_orm("powder_orm", 1, roughness, 0.09)


def brushed_alloy(rng):
    size = 512
    long_lines = noise(rng, size, 3, 201)
    finishing_passes = noise(rng, size, 9, 53)
    diffuse = np.clip(0.90 + long_lines * 0.026 + finishing_passes * 0.039, 0, 1)
    save_rgb("alloy_color", diffuse[..., None] * np.array([0.95, 0.97, 1.0]))
    normal_from_height("alloy_normal", long_lines * 0.048 + finishing_passes * 0.047, 1.05)
    pack_orm("alloy_orm", 1, np.clip(0.52 + long_lines * 0.15 + finishing_passes * 0.17, 0.27, 0.77), 1)


def gasket(rng):
    size = 512
    texture = noise(rng, size, 155, 137)
    density = noise(rng, size, 16, 14)
    normal_from_height("rubber_normal", texture * 0.079 + density * 0.041, 1.3)
    pack_orm("rubber_orm", 1, np.clip(0.84 + density * 0.09 + texture * 0.07, 0.68, 0.98), 0)


def main():
    OUTPUT.mkdir(parents=True, exist_ok=True)
    rng = np.random.default_rng(199604)
    precast_concrete(rng)
    powder_coat(rng)
    brushed_alloy(rng)
    gasket(rng)


if __name__ == "__main__":
    main()
