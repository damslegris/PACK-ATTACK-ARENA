"""Compose a print index from the actual, matched gameplay JPEGs (no 3D rendering)."""

import json
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

R = Path(__file__).resolve().parents[2]
D = R / "review/production05"
F = R / "assets/fonts"
face = ImageFont.truetype(str(F / "Kanit-ExtraBoldItalic.ttf"), 27)
tech = ImageFont.truetype(str(F / "SpaceMono-Bold.ttf"), 14)
notes = json.loads((D / "prises.json").read_text())
poses = json.loads((D / "avant/observations.json").read_text())["rows"]
for sheet in range(3):
    width, height, margin = 480, 270, 12
    canvas = Image.new(
        "RGB", (width * 2 + margin * 3, 78 + (height + 44) * 5 + 8), "#edefe5"
    )
    p = ImageDraw.Draw(canvas)
    p.rectangle((0, 0, canvas.width, 73), fill="#173e37")
    p.text(
        (margin, 5),
        f"CADENCES CROISÉES   /   CARNET {sheet+1:02}",
        font=face,
        fill="#f8d651",
    )
    for col, label in enumerate(("04   /   TÉMOIN", "05   /   CANDIDAT")):
        p.text((margin + (width + margin) * col, 48), label, font=tech, fill="white")
    for slot in range(5):
        idx = 5 * sheet + slot
        id, sector, title, _ = notes[idx]
        pose = poses[idx]
        assert pose["id"] == id
        top = 78 + slot * (height + 44)
        p.text(
            (margin, top),
            f'{idx+1:02}  |  {title}  ·  S{sector}  /  {round(-pose["z"])} m',
            font=tech,
            fill="#173e37",
        )
        for col, folder in enumerate(("avant", "apres")):
            with Image.open(D / folder / (id + ".jpg")) as original:
                assert original.size == (1280, 720)
                canvas.paste(
                    original.resize((width, height), Image.Resampling.LANCZOS),
                    (margin + col * (width + margin), top + 23),
                )
    canvas.save(D / f"lecture-{sheet+1}.jpg", quality=87, optimize=True)
