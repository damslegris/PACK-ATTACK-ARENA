"""Proofs are crops or reductions of decoded browser frames, no relighting."""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import sys

R = Path(__file__).resolve().parents[2]
font = lambda n: ImageFont.truetype(str(R / "assets/fonts/SpaceMono-Bold.ttf"), n)


def sheet(out, rows, w, h, crop=None):
    im = Image.new("RGB", (w * len(rows[0]), (h + 22) * len(rows)), (18, 29, 25))
    d = ImageDraw.Draw(im)
    for y, row in enumerate(rows):
        for x, (label, file) in enumerate(row):
            a = Image.open(file)
            a = a.crop(crop) if crop else a
            a.thumbnail((w, h), Image.Resampling.LANCZOS)
            xx = x * w + (w - a.width) // 2
            yy = y * (h + 22)
            im.paste(a, (xx, yy))
            d.text((x * w + 5, yy + h), label, font=font(13), fill=(230, 238, 219))
    Path(out).parent.mkdir(parents=True, exist_ok=True)
    im.save(out, quality=91, subsampling=0)


if __name__ == "__main__":
    w = Path(sys.argv[1])
    d = Path(sys.argv[2])
    a = sys.argv[3]
    b = sys.argv[4]
    names = ["ALU", "POMPE", "CONSIGNE", "VRAC", "POT", "XXL"]
    for key, suffix, co in [
        ("ensemble", "-1-1", (163, 0, 557, 520)),
        ("obturations", None, (65, 50, 655, 485)),
    ]:
        rows = [
            [
                (
                    f"{edition} / {i+1:02} {n}",
                    w / v / (f"{i+1}{suffix}.jpg" if suffix else f"detail-{i+1}.jpg"),
                )
                for i, n in enumerate(names)
            ]
            for edition, v in [("08", a), ("09", b)]
        ]
        sheet(d / (key + ".jpg"), rows, 215, 244, co)
