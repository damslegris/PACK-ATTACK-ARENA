"""24 two-sided print masters. Reuse the approved emblems, not screenshots.
Artwork is set at 2k, reduced once for mip stability; no illumination baked in."""

from pathlib import Path
import math, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont

R = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(R / "blender"))
from generate_textures import draw_emblem, FACTIONS

out = R / "assets/textures/atelier08"
out.mkdir(exist_ok=True)
D = (20, 25, 23)
P = (243, 242, 229)
W, H = 2048, 1024
from functools import lru_cache


@lru_cache(None)
def ft(n, m=False):
    return ImageFont.truetype(
        str(
            R
            / "assets/fonts"
            / ("SpaceMono-Bold.ttf" if m else "Kanit-BlackItalic.ttf")
        ),
        n,
    )


def mix(a, b, k):
    return tuple(round(a[i] * (1 - k) + b[i] * k) for i in range(3))


for fi, f in enumerate(FACTIONS):
    for s in range(4):
        col = [
            (252, 224, 12),
            (18, 86, 229),
            (8, 123, 69),
            (255, 137, 28),
            (249, 122, 178),
            (133, 56, 228),
        ][fi]
        ink = D if fi in [0, 3, 4] else P
        accent = mix(col, ink, 0.42)
        im = Image.new("RGB", (W, H), col)
        d = ImageDraw.Draw(im)
        brand = f["name"].replace("THE ", "")
        code = f["id"]
        for h in [0, 1024]:

            def poly(pts, c):
                d.polygon([(x + h, y) for x, y in pts], fill=c)

            def rect(box, c):
                x, y, u, v = box
                d.rectangle((h + x, y, h + u, v), fill=c)

            def text(x, y, txt, sz, fill=ink, mono=False):
                d.text((h + x, y), txt, font=ft(sz, mono), fill=fill, anchor="lt")

            # Keep longitudinal print travel clear of the commercial face. Patterned
            # side gussets, shoulder flash and shorter face panel read around a corner.
            if s == 0:
                if fi == 4:
                    poly([(95, 0), (963, 0), (790, 1024), (436, 1024)], P)
                elif fi == 5:
                    poly([(0, 0), (380, 0), (0, 510)], (85, 34, 157))
                else:
                    for x in [-230, -101] if fi != 1 else [-218, -142, -76]:
                        poly(
                            [
                                (x + 242, 0),
                                (x + 296, 0),
                                (x + 24, 1024),
                                (x - 30, 1024),
                            ],
                            ink if fi != 2 else accent,
                        )
            elif s == 1:
                if fi in [1, 3]:
                    for y in range(0, H, 88):
                        for x in range(0, 1024, 88):
                            if (x // 88 + y // 88) % 2:
                                rect((x, y, min(1023, x + 87), y + 87), ink)
                elif fi in [4, 5]:
                    for j in range(-2, 9):
                        poly(
                            [
                                (0, j * 152),
                                (513, j * 152 + 109),
                                (1024, j * 152),
                                (1024, j * 152 + 49),
                                (513, j * 152 + 158),
                                (0, j * 152 + 49),
                            ],
                            mix(col, P, 0.65),
                        )
                else:
                    for x in range(-410, 1460, 192):
                        poly(
                            [(x, 0), (x + 84, 0), (x - 280, 1024), (x - 364, 1024)], ink
                        )
            elif s == 2:
                if fi == 0:
                    for y in range(0, H, 68):
                        for x in range(0, 1024, 68):
                            if (x // 68 + y // 68) % 2:
                                rect((x, y, min(1023, x + 67), y + 67), ink)
                elif fi == 4:
                    for y in range(0, H, 33):
                        for x in range(0, 1024, 33):
                            r = 3 + 9 * y / H
                            d.ellipse((h + x - r, y - r, h + x + r, y + r), fill=P)
                else:
                    for j in range(-3, 23):
                        pts = [
                            (
                                h + x,
                                j * 57
                                + math.sin(x * 0.006 + j * 0.32) * 71
                                + math.sin(x * 0.012 - j * 0.45) * 19,
                            )
                            for x in range(0, 1025, 8)
                        ]
                        d.line(pts, fill=accent, width=8)
            else:
                poly(
                    [(-120, 1024), (626, 0), (1024, 0), (930, 426), (336, 1024)],
                    P if fi != 4 else D,
                )
            if s > 0 and fi != 5:
                poly(
                    [(202, 68), (861, 68), (710, 907), (102, 907)],
                    col if fi != 4 or s != 3 else (253, 164, 201),
                )
                poly([(855, 81), (869, 81), (721, 906), (707, 906)], accent)
            if fi != 5:
                # Condensed ink on the shallow jar / cup band, expanded
                # vertically rather than shearing the bib across a shoulder.
                mask = Image.new("L", (700, 390))
                ImageDraw.Draw(mask).text(
                    (0, 0),
                    code,
                    font=ft(354 if fi in [3, 4] else 323),
                    fill=255,
                    anchor="lt",
                )
                mask = mask.resize(
                    (int(700 * [0.93, 0.92, 0.98, 0.59, 0.72][fi]), 390),
                    Image.Resampling.LANCZOS,
                )
                im.paste(ink, (h + [249, 249, 239, 308, 285][fi], 135), mask)
                draw_emblem(d, f["emblem"], h + 596, 505, 157, ink, wrap=True)
                text(215, 686, f["tag"], 94)
                text(216, 797, f["sub"], 45, ink, True)
            else:
                poly(
                    [
                        (91, 320),
                        (365, 149),
                        (939, 57),
                        (847, 445),
                        (296, 655),
                        (65, 611),
                    ],
                    P,
                )
                poly([(939, 57), (847, 445), (683, 487)], (193, 168, 227))
                text(184, 190, "06", 185, D)
                text(168, 353, "XXL", 267, D)
                rect((162, 681, 736, 863), (79, 29, 161))
                text(182, 698, "GRAND", 69, P)
                text(181, 778, "FORMAT", 71, P)
                draw_emblem(d, "xxl", h + 685, 777, 88, P)
            # Front and rear keep the same bib number; the reverse carries the trim code.
            rect((200, 75, 803, 83), ink)
            text(212, 94, brand if h == 0 else "PACK ATTACK  /  " + code, 22, ink, True)
            rect((44, 927, 974, 984), D)
            text(
                62,
                938,
                "PA  /  " + code + "     " + ["SÉRIE", "CADENCE", "TRAME", "SPLIT"][s],
                29,
                P,
                True,
            )
            for j in range(4):
                poly(
                    [
                        (764 + j * 44, 939),
                        (783 + j * 44, 939),
                        (768 + j * 44, 969),
                        (749 + j * 44, 969),
                    ],
                    col if j <= s else (93, 100, 91),
                )
            for n in range(13):
                rect((918, 182 + 12 * n, 951 if n % 4 else 971, 184 + 12 * n), ink)
            rect((863, 679, 960, 857), P)
            for n in range(21):
                rect((873, 690 + n * 7, 950, 691 + n * 7 + (n * 7 + fi + s) % 4), D)
        im.resize((1536, 768), Image.Resampling.LANCZOS).save(
            out / f"film_{code}_{s}.webp", quality=94, method=6
        )
# Compact tangent fields: material-specific looped microstructure, sampled only
# in the hero finish, never noise added to the photographs.
rng = np.random.default_rng(808)
y, x = np.mgrid[:256, :256]
for name, h in [
    (
        "satin",
        0.7 * np.sin(y * math.tau / 256 * 56 + 0.4 * np.sin(x * math.tau / 256 * 3))
        + 0.17 * rng.normal(size=x.shape),
    ),
    (
        "moule",
        rng.normal(0, 0.37, x.shape)
        + 0.45 * np.sin(x * math.tau / 256 * 7) * np.sin(y * math.tau / 256 * 5),
    ),
    (
        "papier",
        0.49 * np.sin((x + y) * math.tau / 256 * 31) + rng.normal(0, 0.28, x.shape),
    ),
]:
    dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * 0.25
    dy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * 0.25
    v = np.stack([-dx, -dy, np.ones(x.shape)], -1)
    v /= np.linalg.norm(v, axis=-1, keepdims=True)
    Image.fromarray((127.5 + 127.5 * v).astype("uint8")).save(out / (name + ".png"))
