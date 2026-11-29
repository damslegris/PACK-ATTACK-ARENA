"""Print the GitHub reading plates from actual game captures, without retouching."""

import json
import os
import statistics
import subprocess
import tempfile
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

R = Path(__file__).resolve().parents[2]
D = R / "review/production04"
rows = json.loads((D / "prises.json").read_text())
ink = "#153e34"
paper = "#f2efdf"
gold = "#f3be32"


def f(face, n):
    return ImageFont.truetype(str(R / "assets/fonts" / f"{face}.ttf"), n)


def text(im, at, s, n=24, c=ink, face="ChakraPetch-Bold"):
    ImageDraw.Draw(im).text(at, s, anchor="lt", font=f(face, n), fill=c)


def picture(im, file, at, size):
    with Image.open(file) as cap:
        im.paste(cap.resize(size, Image.Resampling.LANCZOS), at)


for k, (title, half) in enumerate(
    [("GALERIES & TRI", rows[:7]), ("COMPACTEUR & QUAI", rows[7:])]
):
    w = 960
    sh = 287
    im = Image.new("RGB", (w, 90 + len(half) * sh + 22), paper)
    d = ImageDraw.Draw(im)
    d.rectangle((0, 0, w, 80), fill=ink)
    text(im, (22, 14), "CARNET 04  /  " + title, 34, paper, "Kanit-BlackItalic")
    text(im, (24, 58), "AVANT   /   TÉMOIN 03", 14, gold, "SpaceMono-Bold")
    text(im, (485, 58), "APRÈS   /   PRODUCTION 04", 14, gold, "SpaceMono-Bold")
    for i, (key, sector, heading, *_) in enumerate(half):
        y = 90 + i * sh
        for j, folder in enumerate(["avant", "apres"]):
            picture(im, D / folder / (key + ".jpg"), (20 + j * 464, y), (448, 252))
        text(im, (21, y + 256), sector.upper() + "   •   " + heading, 18)
    im.save(D / f"lecture-{k+1}.jpg", quality=87, optimize=True)
org = [
    ("sertisseuse", "MATRICE", "Lire la descente, conserver le pad."),
    ("balancier", "BALANCIER", "Croiser derrière le tambour."),
    ("poussoir", "POUSSOIR", "Sauter la semelle à tiges."),
    ("peigne-rotatif", "PEIGNE RASANT", "Passer par-dessus le bout."),
    ("pince", "PINCE HAUTE", "Passer sous le retour."),
    ("palan", "TRANSBORDEUR", "Couper avant le colis haut."),
    ("tiroir", "TIROIR DE REPRISE", "Récupérer un saut court."),
    ("vanne", "VANNE EXPRESS", "Garder la demi-voie libre."),
    ("courrier", "DÉPART COURRIER", "Prendre la bande en phase."),
]
w = 1472
im = Image.new("RGB", (w, 1126), paper)
d = ImageDraw.Draw(im)
d.rectangle((0, 0, w, 111), fill=ink)
text(im, (30, 13), "OUTILLAGE DE COURSE.", 56, paper, "Kanit-BlackItalic")
text(
    im,
    (32, 83),
    "REGISTRE 04    /    VUES DE MAINTENANCE    •    MAILLAGES INSTALLÉS, SANS RETOUCHE",
    18,
    gold,
    "SpaceMono-Bold",
)
for i, (key, title, tag) in enumerate(org):
    x = 25 + i % 3 * 480
    y = 130 + i // 3 * 329
    picture(im, D / "atelier" / (key + ".jpg"), (x, y), (464, 261))
    text(im, (x, y + 269), f"{i+1:02d}   " + title, 25, ink, "Kanit-BlackItalic")
    text(im, (x, y + 300), tag, 17)
im.save(D / "outillage.jpg", quality=90, optimize=True)

# Encoded values in identical pixel windows: not a measure of linear light.
samples = []
for id, rect in [
    ("05-balayeuse", [25, 529, 345, 622]),
    ("07-transbordeur", [844, 532, 1152, 619]),
    ("09-contreflux", [153, 522, 454, 619]),
    ("10-soufflerie", [832, 529, 1164, 612]),
]:
    medians = []
    for side in ["avant", "apres"]:
        with Image.open(D / side / (id + ".jpg")) as frame:
            assert frame.size == (1280, 720)
            rgb = frame.crop(rect).convert("RGB")
            pixels = (
                rgb.get_flattened_data()
                if hasattr(rgb, "get_flattened_data")
                else rgb.getdata()
            )
            medians.append(
                round(
                    statistics.median(
                        0.2126 * r + 0.7152 * g + 0.0722 * b for r, g, b in pixels
                    ),
                    2,
                )
            )
    samples.append(
        dict(
            shot=id,
            boxPixels=rect,
            medianEncodedLuma03=medians[0],
            medianEncodedLuma04=medians[1],
        )
    )
(D / "qa/matieres.json").write_text(
    json.dumps(
        dict(
            method="Median weighted sRGB values (0..255) inside fixed ground patches, not physical reflectance: lights, joints and new machine shadows contribute. Original 1280 × 720 matched JPEGs.",
            samples=samples,
        ),
        indent=2,
    )
    + "\n"
)

# Decode the relevant pictures from the published MP4, not another replay.
takes = json.loads((D / "qa/reprises.json").read_text())["rows"]
chosen = []
offset = 0
for row in takes:
    frames = row["frames"]
    instant = next(i for i, frame in enumerate(frames) if frame["contact"])
    indices = [instant - 6, instant, instant + 10]
    assert 0 <= indices[0] <= indices[-1] < len(frames)
    for i in indices:
        chosen.append((offset + i, frames[i], row["take"]["title"]))
    offset += len(frames)
with tempfile.TemporaryDirectory() as tmp:
    op = "+".join("eq(n\\,%d)" % n for n, _, _ in chosen)
    subprocess.run(
        [
            os.environ.get("FFMPEG", "ffmpeg"),
            "-v",
            "error",
            "-i",
            str(D / "reprises.mp4"),
            "-vf",
            "select=" + op,
            "-fps_mode",
            "passthrough",
            "-q:v",
            "3",
            tmp + "/%02d.jpg",
        ],
        check=True,
    )
    im = Image.new("RGB", (1384, 1266), "#f4efde")
    d = ImageDraw.Draw(im)
    h = f("Kanit-BlackItalic", 31)
    label = f("ChakraPetch-Bold", 22)
    d.rectangle((0, 0, 1384, 72), fill="#193f33")
    d.text(
        (20, 10),
        "QUATRE CONTACTS    /    AVANT  •  IMPACT  •  REPRISE",
        font=h,
        fill="#f4efde",
    )
    for i, (_, frame, title) in enumerate(chosen):
        x = 15 + i % 3 * 457
        y = 85 + i // 3 * 295
        picture(im, Path(tmp) / f"{i+1:02d}.jpg", (x, y), (448, 252))
        d.text(
            (x, y + 254),
            f'{title}  /  {frame["t"]:.2f} s  /  P{frame["rank"]}',
            fill="#193f33",
            font=label,
        )
    im.save(D / "contacts.jpg", quality=88, optimize=True)
