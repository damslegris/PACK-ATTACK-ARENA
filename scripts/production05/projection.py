"""Chapter marks and stills from the delivered film, never from a dry run."""

import io
import json
import os
from pathlib import Path
import subprocess
from PIL import Image, ImageDraw, ImageFont

R = Path(__file__).resolve().parents[2]
D = R / "review/production05"
film = json.loads((D / "qa/film.json").read_text())
assert (
    film["build"]["production"] == "05"
    and film["autoPilot"] is False
    and film["rows"][-1][0] == "RESULTS"
)
assert "dry" not in film["method"] and len(film["rows"]) == film["frames"]
ffmpeg = os.environ.get("FFMPEG", "ffmpeg")


def station(mark):
    return next(i for i, row in enumerate(film["rows"]) if -row[2] >= mark)


chapters = [
    dict(title=title, station=mark, at=station(mark) / 10)
    for mark, title in [
        (162, "Convoyeurs"),
        (296, "Galeries"),
        (551, "Trois portiques"),
        (604, "Presses"),
        (748, "Balanciers"),
        (1105, "Quai"),
        (1287, "Dernier départ"),
    ]
]
(D / "chapitres.json").write_text(
    json.dumps(chapters, ensure_ascii=False, indent=2) + "\n"
)


def image(i, track="course-integrale.mp4", fps=10):
    data = subprocess.check_output(
        [
            ffmpeg,
            "-nostdin",
            "-v",
            "error",
            "-ss",
            f"{i/fps:.6f}",
            "-i",
            str(D / track),
            "-frames:v",
            "1",
            "-f",
            "image2pipe",
            "-c:v",
            "png",
            "-",
        ]
    )
    with Image.open(io.BytesIO(data)) as photo:
        assert photo.size == (896, 504)
        return photo.convert("RGB")


paper = "#ebece2"
ink = "#163b35"
title = ImageFont.truetype(str(R / "assets/fonts/Kanit-ExtraBoldItalic.ttf"), 25)
tech = ImageFont.truetype(str(R / "assets/fonts/SpaceMono-Bold.ttf"), 14)
width, height, mar = 480, 270, 12
sheet = Image.new("RGB", (2 * width + 3 * mar, 4 * (height + 51) + 78), paper)
p = ImageDraw.Draw(sheet)
p.rectangle((0, 0, sheet.width, 61), fill=ink)
p.text(
    (mar, 16),
    "SUR LA PISTE   /   IMAGES DU FILM AU CLAVIER",
    font=title,
    fill="#ffda58",
)
marks = [
    (215, "Transfert des convoyeurs"),
    (350, "Galeries opposées"),
    (568, "Sortie du tri"),
    (582, "Réception"),
    (645, "Entre deux presses"),
    (1155, "Dépêche et tablier"),
    (1304, "Appel de la pointe"),
    (1321, "Retour sur la ligne"),
]
for j, (mark, caption) in enumerate(marks):
    i = station(mark)
    pic = image(i)
    x = mar + (j % 2) * (width + mar)
    y = 69 + (j // 2) * (height + 51)
    p.text((x, y), f"{i/10:.1f} s  /  {caption}", font=tech, fill=ink)
    sheet.paste(pic.resize((width, height), Image.Resampling.LANCZOS), (x, y + 24))
sheet.save(D / "au-clavier.jpg", quality=88, optimize=True)
image(station(164)).save(D / "depart-convoyeurs.jpg", quality=90, optimize=True)

image(99, "peloton.mp4", 12).save(D / "contact-mandrins.jpg", quality=90, optimize=True)
