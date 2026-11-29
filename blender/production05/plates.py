"""Original silk-screen masters for the sequencing equipment, not HUD art."""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
ROWS = [
    ("03 A", "ALLOTIR", "MAGASIN  /  INDEXAGE BILATÉRAL", "box"),
    ("C", "CLIQUET", "ARRÊT ESCAMOTABLE  /  SAUT BAS", "up"),
    ("03 B", "DOUBLE EFFET", "TIROIR À DEUX TIGES", "slide"),
    ("04 A", "CALIBRER", "PASSAGE SOUS MATRICE", "die"),
    ("B", "CLOCHE", "BALANCIER  /  PALIER LIBRE", "swing"),
    ("04 B", "DISTRIBUER", "CHAÎNE À TAQUETS", "box"),
    ("05 A", "DÉGROUPER", "BASCULE À ROULEAUX", "box"),
    ("05 B", "MANDRINS", "TABLE HAUTE  /  RETOUR DES NOYAUX", "box"),
    ("06 A", "ÉBAUCHE", "PRESSE 01  /  ENTRÉE GAUCHE", "die"),
    ("06 C", "REPRISE", "PRESSE 03  /  GRANDE COURSE", "die"),
    ("06 D", "DÉTOURER", "PRESSE 04  /  COURSE COURTE", "die"),
    ("06 E", "ÉCHAPPEMENT", "BUTÉE DROITE  /  DÉCHARGE", "swing"),
    ("06 F", "VOLANT", "BUTÉE GAUCHE  /  RETOUR", "swing"),
    ("08 F", "AFFRANCHIR", "PASSAGE SOUS LE TIMBRE", "die"),
    ("09 F", "SACOCHES", "DÉPART DES DÉPÊCHES", "box"),
    ("09 G", "BASCULER", "DERNIÈRE LEVÉE  /  LIGNE", "up"),
]
W, H = 424, 156
INK = "#193b3a"
WHITE = "#f4ead0"
AMBER = "#ffd24e"
JADE = "#0c685d"


def font(px, name):
    return ImageFont.truetype(str(ROOT / "assets/fonts" / f"{name}.ttf"), px)


canvas = Image.new("RGB", (4 * W, 4 * H))
for i, (station, word, note, icon) in enumerate(ROWS):
    bg, fg = (AMBER, INK) if icon in ("die", "swing") else (WHITE, INK)
    cell = Image.new("RGB", (W, H), bg)
    pen = ImageDraw.Draw(cell)
    pen.rounded_rectangle((4, 4, W - 5, H - 5), 8, outline=fg, width=3)
    pen.rectangle((12, 11, 411, 34), fill=JADE)
    pen.text(
        (23, 13),
        f"3R  /  POSTE {station}       ATELIER DE CADENCE",
        font=font(14, "SpaceMono-Bold"),
        fill=WHITE,
    )
    px = 58
    while pen.textlength(word, font=font(px, "Kanit-BlackItalic")) > 282:
        px -= 1
    pen.text((17, 54), word, font=font(px, "Kanit-BlackItalic"), fill=fg, anchor="lt")
    pen.line((15, 116, 407, 116), fill=fg, width=2)
    pen.text((17, 124), note, font=font(15, "ChakraPetch-Bold"), fill=fg, anchor="lt")

    def line(*pts, w=6):
        pen.line(pts, width=w, fill=fg, joint="curve")

    if icon == "swing":
        pen.arc((324, 30, 409, 108), 40, 144, fill=fg, width=3)
        line((368, 49), (350, 84))
        pen.ellipse((337, 74, 362, 99), fill=fg)
    elif icon == "box":
        pen.rectangle((346, 52, 389, 84), outline=fg, width=4)
        pen.rectangle((365, 52, 372, 66), fill=fg)
        line((334, 99), (399, 99))
        line((389, 89), (399, 99), (389, 107), w=4)
    elif icon == "die":
        line((337, 48), (397, 48))
        line((354, 50), (354, 71))
        line((379, 50), (379, 71))
        pen.rectangle((342, 69, 391, 81), fill=fg)
        line((334, 103), (399, 103))
    else:
        for x in (341, 361, 381):
            if icon == "up":
                line((x - 7, 91), (x, 69), (x + 7, 91))
            else:
                line((x - 3, 59), (x + 9, 78), (x - 3, 97))
    canvas.paste(cell, (i % 4 * W, i // 4 * H))
canvas.save(ROOT / "assets/art/plant/cadences-05.webp", quality=93, method=6)
