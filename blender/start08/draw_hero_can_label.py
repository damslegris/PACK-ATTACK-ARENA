"""Draw the starting can's editable two-face print artwork using the project fonts."""
from math import cos, pi, sin
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
FONTS = ROOT / "assets/fonts"
W, H = 2048, 1024
YELLOW = (255, 222, 3)
BLACK = (13, 19, 22)
WHITE = (236, 241, 233)


def font(name, size):
    return ImageFont.truetype(str(FONTS / name), size)


def polygon(draw, points, fill):
    draw.polygon([(round(x * W), round(y * H)) for x, y in points], fill=fill)


def recycling(draw, cx, cy):
    # Three individually folded arrow ribbons form the 3R symbol.
    # The setback at the inside corner creates the negative-space triangle.
    ribbon = [(-.51, -.41), (-.26, -.92), (-.06, -.96), (.32, -.96),
              (.56, -.44), (.72, -.49), (.53, .03), (.01, -.15),
              (.15, -.24), (-.05, -.64), (-.22, -.33)]
    for k in range(3):
        a = k * 2 * pi / 3
        c, s = cos(a), sin(a)
        staggered = [(x*.83, -0.53 + (y + 0.53)*.83) for x,y in ribbon]
        points = [(cx + .072 * (x*c-y*s), cy + .177 * (x*s+y*c)) for x,y in staggered]
        polygon(draw, points, BLACK)


def face(draw, u, left):
    draw.text((round(u*W), round(.218*H)), "01", BLACK,
              font=font("Kanit-ExtraBoldItalic.ttf", 281), anchor="mm", stroke_width=1)
    recycling(draw, u, .565)
    number = "330 mL  /  ALU"
    draw.text((round(u*W), round(.848*H)), number, BLACK,
              font=font("Kanit-Bold.ttf", 47), anchor="mm")

    # Bold seam stripe runs off the printable face rather than through the symbol.
    polygon(draw, [(u-.168,.96), (u-.163,.84), (u-.111,.66),
                   (u-.070,.75), (u-.113,.99)], BLACK)
    polygon(draw, [(u-.186,.885), (u-.176,.837), (u-.126,.668),
                   (u-.119,.693), (u-.172,.901)], WHITE)
    polygon(draw, [(u+.107,.031), (u+.127,.01), (u+.137,.010),
                   (u+.107,.183), (u+.088,.183)], BLACK)

    # Narrow industrial side marks remain off each principal read.
    x = u + (.162 if left else -.164)
    draw.text((round(x*W), round(.32*H)), "PACK / 01", BLACK,
              font=font("SpaceMono-Bold.ttf", 41), anchor="mm")
    barcode = [3, 2, 6, 2, 4, 2, 3, 6, 2, 5, 3, 2, 7, 2]
    cursor = round(x*W)-51
    for index, width in enumerate(barcode):
        if index % 3 != 1:
            draw.rectangle((cursor, 413, cursor + width, 499), fill=BLACK)
        cursor += width + 4


def main():
    image = Image.new("RGB", (W, H), YELLOW)
    draw = ImageDraw.Draw(image)
    face(draw, .25, True)
    face(draw, .75, False)
    image.save(ROOT / "assets/textures/skins/skin_01_hero08.png", optimize=True)


if __name__ == "__main__":
    main()
