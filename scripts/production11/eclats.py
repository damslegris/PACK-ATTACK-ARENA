"""Three tiny alpha cut-outs from the approved poster, never repaint the poster."""

from pathlib import Path
from PIL import Image, ImageDraw

root = Path(__file__).resolve().parents[2]
im = Image.open(root / "assets/art/recyclers-keyart.webp").convert("RGBA")
scale = im.width / 850
atlas = Image.new("RGBA", (192, 64))
for i, polygon in enumerate(
    [
        [
            (764, 31),
            (777, 36),
            (788, 43),
            (797, 55),
            (801, 64),
            (794, 64),
            (789, 67),
            (781, 59),
            (770, 55),
            (767, 46),
        ],
        [
            (87, 414),
            (94, 419),
            (100, 426),
            (105, 439),
            (111, 446),
            (108, 449),
            (101, 445),
            (96, 441),
            (92, 431),
        ],
        [
            (807, 407),
            (813, 402),
            (816, 404),
            (824, 414),
            (827, 424),
            (821, 437),
            (813, 442),
            (811, 433),
            (811, 422),
        ],
    ]
):
    mask = Image.new("L", im.size)
    ImageDraw.Draw(mask).polygon(
        [(round(x * scale), round(y * scale)) for x, y in polygon], fill=255
    )
    chip = im.crop(mask.getbbox())
    chip.putalpha(mask.crop(mask.getbbox()))
    chip.thumbnail((58, 58), Image.Resampling.LANCZOS)
    atlas.paste(chip, (64 * i + (64 - chip.width) // 2, (64 - chip.height) // 2))
atlas.save(root / "assets/art/client11/chutes.png", optimize=True)
