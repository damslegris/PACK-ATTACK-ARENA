#!/usr/bin/env python3
"""
PACK ATTACK — Graphic Design & PBR Surface Texture Generator
Produces:
  1. 24 Character Skin Wrap Textures (6 Factions x 4 Official Skins, 360-degree layout)
  2. Industrial Environment Textures (Concrete slabs, 3R murals, Conveyors, Boost pads,
     Arch banners, CITEO Sorting Portal signs, Hazard markings, Starting/Finish grids)
  3. Brand SVGs / UI Graphic Assets
All rendered at 2x supersampling and Lanczos-downsampled for crisp athletic typography.
"""
import math
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageChops, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONT_DIR = os.path.join(ROOT, "assets", "fonts")
SKIN_DIR = os.path.join(ROOT, "assets", "textures", "skins")
ENV_DIR = os.path.join(ROOT, "assets", "textures", "env")
UI_DIR = os.path.join(ROOT, "assets", "textures", "ui")

os.makedirs(SKIN_DIR, exist_ok=True)
os.makedirs(ENV_DIR, exist_ok=True)
os.makedirs(UI_DIR, exist_ok=True)

# Official Electric Emerald & Faction Palette (References 01, 02, 05)
COL_YELLOW = (244, 255, 0)       # #F4FF00 Electric Yellow
COL_EMERALD = (0, 184, 120)      # #00B878 Emerald Green
COL_CARBON = (16, 16, 16)        # #101010 Carbon Black
COL_WHITE = (235, 236, 230)      # #EBECE6 Industrial White
COL_CONCRETE = (217, 217, 214)   # #D9D9D6 Concrete Grey

FACTIONS = [
    {
        "id": "01",
        "slug": "can",
        "name": "THE RECYCLERS",
        "tag": "ALU",
        "sub": "330 mL",
        "primary": COL_YELLOW,
        "secondary": (18, 18, 18),
        "accent": (255, 255, 255),
        "dark_ink": True,
        "emblem": "recycle",
    },
    {
        "id": "02",
        "slug": "pump",
        "name": "THE RELOADERS",
        "tag": "RECHARGE",
        "sub": "INFINI",
        "primary": (16, 98, 255),
        "secondary": (242, 246, 255),
        "accent": (0, 210, 255),
        "dark_ink": False,
        "emblem": "droplet",
    },
    {
        "id": "03",
        "slug": "bottle",
        "name": "THE COMEBACKS",
        "tag": "CONSIGNE",
        "sub": "750 mL",
        "primary": (0, 111, 48),
        "secondary": (242, 248, 244),
        "accent": (244, 255, 0),
        "dark_ink": False,
        "emblem": "consigne",
    },
    {
        "id": "04",
        "slug": "jar",
        "name": "THE BULKERS",
        "tag": "VRAC",
        "sub": "RÉEMPLOI",
        "primary": (255, 126, 12),
        "secondary": (20, 18, 16),
        "accent": (255, 232, 190),
        "dark_ink": True,
        "emblem": "wheat",
    },
    {
        "id": "05",
        "slug": "yogurt",
        "name": "THE NAKED PACKS",
        "tag": "SANS",
        "sub": "SUREMBALLAGE",
        "primary": (250, 88, 168),
        "secondary": (244, 242, 244),
        "accent": (20, 20, 24),
        "dark_ink": True,
        "emblem": "dashed_sq",
    },
    {
        "id": "06",
        "slug": "xxl",
        "name": "THE BIG ONES",
        "tag": "XXL",
        "sub": "GRAND FORMAT",
        "primary": (136, 56, 255),
        "secondary": (244, 242, 252),
        "accent": (22, 16, 36),
        "dark_ink": False,
        "emblem": "arrows_out",
    },
]

def load_font(name: str, size: int):
    return ImageFont.truetype(os.path.join(FONT_DIR, name), size)

# =====================================================================
# VECTOR-CRISP EMBLEM & PATTERN HELPERS
# =====================================================================

def draw_diagonal_stripes(draw: ImageDraw.ImageDraw, box, col, stripe_w=48, gap=48, slope=0.75, target_img=None):
    x0, y0, x1, y1 = int(box[0]), int(box[1]), int(box[2]), int(box[3])
    bw, bh = max(1, x1 - x0), max(1, y1 - y0)
    sub = Image.new("RGBA", (bw, bh), (0, 0, 0, 0))
    sd = ImageDraw.Draw(sub)
    span = int(bw + abs(bh * slope) + stripe_w * 2)
    for offset in range(-int(abs(bh * slope)) - stripe_w * 2, span, stripe_w + gap):
        pts = [
            (offset, bh),
            (offset + stripe_w, bh),
            (offset + stripe_w + bh * slope, 0),
            (offset + bh * slope, 0),
        ]
        sd.polygon(pts, fill=col)
    if target_img is not None:
        target_img.alpha_composite(sub, (x0, y0))
    else:
        # Fallback if only draw passed: access underlying image via mask bitmap
        draw.bitmap((x0, y0), sub.split()[3], fill=col)

def draw_checkerboard(draw: ImageDraw.ImageDraw, box, col_a, col_b, cell=44):
    x0, y0, x1, y1 = box
    draw.rectangle(box, fill=col_a)
    rows = int(math.ceil((y1 - y0) / cell))
    cols = int(math.ceil((x1 - x0) / cell))
    for r in range(rows):
        for c in range(cols):
            if (r + c) % 2 == 1:
                rx0 = x0 + c * cell
                ry0 = y0 + r * cell
                draw.rectangle((rx0, ry0, min(x1, rx0 + cell), min(y1, ry0 + cell)), fill=col_b)

def draw_chevrons_v(draw: ImageDraw.ImageDraw, box, col, thickness=36, spacing=84):
    x0, y0, x1, y1 = box
    xm = (x0 + x1) * 0.5
    w_half = (x1 - x0) * 0.5
    for y in range(y0 - spacing * 2, y1 + spacing * 2, spacing):
        pts = [
            (x0, y + w_half * 0.55),
            (xm, y),
            (x1, y + w_half * 0.55),
            (x1, y + w_half * 0.55 + thickness),
            (xm, y + thickness),
            (x0, y + w_half * 0.55 + thickness),
        ]
        draw.polygon(pts, fill=col)

def draw_topo_waves(draw: ImageDraw.ImageDraw, box, col, width=8, count=14):
    x0, y0, x1, y1 = box
    w = x1 - x0
    h = y1 - y0
    for i in range(count):
        base_y = y0 + (i + 0.5) * (h / count)
        pts = []
        steps = 80
        for s in range(steps + 1):
            t = s / steps
            px = x0 + t * w
            py = base_y + math.sin(t * math.tau * 2.0 + i * 0.65) * 34 + math.cos(t * math.tau * 4.0 - i * 0.4) * 14
            pts.append((px, py))
        draw.line(pts, fill=col, width=width)

def draw_dot_matrix(draw: ImageDraw.ImageDraw, box, col, spacing=42, radius=11):
    x0, y0, x1, y1 = box
    for y in range(y0 + spacing // 2, y1, spacing):
        for x in range(x0 + spacing // 2, x1, spacing):
            draw.ellipse((x - radius, y - radius, x + radius, y + radius), fill=col)

def draw_barcode(draw: ImageDraw.ImageDraw, x, y, w, h, bg_col, bar_col):
    draw.rectangle((x, y, x + w, y + h), fill=bg_col)
    pattern = [3, 2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 1, 3, 2, 2, 1, 3, 1, 2]
    total_units = sum(pattern)
    pad = int(w * 0.08)
    avail_h = h - pad * 2
    unit = avail_h / total_units
    cy = y + pad
    for idx, u in enumerate(pattern):
        bh = u * unit
        if idx % 2 == 0:
            draw.rectangle((x + pad, cy, x + w - pad * 1.4, cy + max(2, bh)), fill=bar_col)
        cy += bh

def draw_emblem(draw: ImageDraw.ImageDraw, kind: str, cx: float, cy: float, r: float, col, *, wrap=False):
    if kind == "recycle":
        # Three bold triangular recycling arrows arranged at 120 deg
        for i in range(3):
            ang = math.radians(-90 + i * 120)
            ang2 = math.radians(-90 + i * 120 + 78)
            p1 = (cx + math.cos(ang) * r * 0.82, cy + math.sin(ang) * r * 0.82)
            pm = (cx + math.cos((ang + ang2) * 0.5) * r * 1.02, cy + math.sin((ang + ang2) * 0.5) * r * 1.02)
            p2 = (cx + math.cos(ang2) * r * 0.78, cy + math.sin(ang2) * r * 0.78)
            draw.line([p1, pm, p2], fill=col, width=max(6, int(r * (0.35 if wrap else 0.24))), joint="curve")
            # Arrowhead at p2
            tang = ang2 + math.pi * 0.52
            ah = r * (0.44 if wrap else 0.36)
            a1 = (p2[0] + math.cos(tang) * ah * 0.8, p2[1] + math.sin(tang) * ah * 0.8)
            a2 = (p2[0] + math.cos(tang - 2.35) * ah, p2[1] + math.sin(tang - 2.35) * ah)
            a3 = (p2[0] + math.cos(tang + 2.35) * ah, p2[1] + math.sin(tang + 2.35) * ah)
            draw.polygon([a1, a2, a3], fill=col)

    elif kind == "droplet":
        # Stylized water droplet + inner highlight arc (Reference 02)
        pts = []
        for s in range(40):
            t = s / 39
            if t < 0.5:
                u = t * 2
                px = cx + math.sin(u * math.pi * 0.5) * r * 0.68
                py = cy - r * 0.95 + (u ** 1.15) * r * 1.25
            else:
                u = (t - 0.5) * 2
                ang = u * math.pi
                px = cx + math.cos(ang) * r * 0.68
                py = cy + r * 0.30 + math.sin(ang) * r * 0.68
            pts.append((px, py))
        # Mirror left side up to tip
        pts_left = [(2 * cx - px, py) for (px, py) in reversed(pts[:20])]
        full = pts + pts_left
        draw.polygon(full, outline=col, width=max(6, int(r * 0.16)))
        # Inner crescent
        draw.arc(
            (cx - r * 0.42, cy - r * 0.10, cx + r * 0.42, cy + r * 0.72),
            20, 125, fill=col, width=max(4, int(r * 0.11))
        )

    elif kind == "consigne":
        # Three circular curved arrows (Reference 02 & 03)
        w = max(6, int(r * 0.20))
        bbox = (cx - r * 0.82, cy - r * 0.82, cx + r * 0.82, cy + r * 0.82)
        for i in range(3):
            start_deg = i * 120 + 14
            end_deg = i * 120 + 92
            draw.arc(bbox, start_deg, end_deg, fill=col, width=w)
            rad = math.radians(end_deg)
            px = cx + math.cos(rad) * r * 0.82
            py = cy + math.sin(rad) * r * 0.82
            tang = rad + math.pi * 0.5
            ah = r * 0.32
            p1 = (px + math.cos(tang) * ah * 0.85, py + math.sin(tang) * ah * 0.85)
            p2 = (px + math.cos(tang - 2.3) * ah, py + math.sin(tang - 2.3) * ah)
            p3 = (px + math.cos(tang + 2.3) * ah, py + math.sin(tang + 2.3) * ah)
            draw.polygon([p1, p2, p3], fill=col)

    elif kind == "wheat":
        # Stylized plump curved wheat/grain leaves angled at -55 deg (Reference 02 & 03)
        ang = math.radians(-55)
        dx, dy = math.cos(ang), math.sin(ang)
        nx, ny = -dy, dx
        draw.line(
            [(cx - dx * r * 0.92, cy - dy * r * 0.92), (cx + dx * r * 0.55, cy + dy * r * 0.55)],
            fill=col, width=max(6, int(r * 0.11))
        )
        def draw_petal(px0, py0, dir_x, dir_y, plen, pwid):
            p_nx, p_ny = -dir_y, dir_x
            pts = []
            for k in range(16):
                u = k / 15
                w_env = math.sin(u * math.pi) ** 0.78
                pts.append((px0 + dir_x * plen * u + p_nx * pwid * w_env,
                            py0 + dir_y * plen * u + p_ny * pwid * w_env))
            for k in range(15, -1, -1):
                u = k / 15
                w_env = math.sin(u * math.pi) ** 0.78
                pts.append((px0 + dir_x * plen * u - p_nx * pwid * w_env,
                            py0 + dir_y * plen * u - p_ny * pwid * w_env))
            draw.polygon(pts, fill=col)

        for idx in range(3):
            t = -0.52 + idx * 0.44
            bx = cx + dx * r * t
            by = cy + dy * r * t
            for side in (-1, 1):
                pang = ang + side * math.radians(46)
                draw_petal(bx + nx * side * r * 0.07, by + ny * side * r * 0.07,
                           math.cos(pang), math.sin(pang), r * 0.62, r * 0.19)
        draw_petal(cx + dx * r * 0.42, cy + dy * r * 0.42, dx, dy, r * 0.64, r * 0.20)

    elif kind == "dashed_sq":
        # Dashed rounded-corner frame (Reference 02 & 03)
        w = max(6, int(r * 0.16))
        s = r * 0.78
        c = r * 0.28
        # 4 corners + 4 middle dashes
        segs = [
            [(cx - s, cy - s + c), (cx - s, cy - s), (cx - s + c, cy - s)],
            [(cx + s - c, cy - s), (cx + s, cy - s), (cx + s, cy - s + c)],
            [(cx + s, cy + s - c), (cx + s, cy + s), (cx + s - c, cy + s)],
            [(cx - s + c, cy + s), (cx - s, cy + s), (cx - s, cy + s - c)],
            [(cx - c * 0.55, cy - s), (cx + c * 0.55, cy - s)],
            [(cx - c * 0.55, cy + s), (cx + c * 0.55, cy + s)],
            [(cx - s, cy - c * 0.55), (cx - s, cy + c * 0.55)],
            [(cx + s, cy - c * 0.55), (cx + s, cy + c * 0.55)],
        ]
        for seg in segs:
            draw.line(seg, fill=col, width=w, joint="miter")

    elif kind == "arrows_out":
        # Four outward corner arrows (Reference 02 & 03 XXL emblem)
        w = max(6, int(r * 0.17))
        s = r * 0.80
        arm = r * 0.42
        for sx in (-1, 1):
            for sy in (-1, 1):
                px, py = cx + sx * s, cy + sy * s
                ix, iy = cx + sx * r * 0.24, cy + sy * r * 0.24
                draw.line([(ix, iy), (px, py)], fill=col, width=w)
                draw.line([(px - sx * arm, py), (px, py), (px, py - sy * arm)], fill=col, width=w)

# =====================================================================
# 24 CHARACTER SKIN TEXTURES (6 FACTIONS x 4 VARIATIONS, 360 WRAP)
# UV Layout: W=2048 -> 1024, H=1024 -> 512
# u=0.25 (x=512 in 2048): Front hero panel
# u=0.75 (x=1536 in 2048): Rear third-person gameplay panel
# u=0.0/0.5: Flank graphic bridges & barcodes
# =====================================================================

def generate_character_skins():
    W, H = 2048, 1024
    f_num_xl = load_font("Kanit-BlackItalic.ttf", 278)
    f_num_lg = load_font("Kanit-BlackItalic.ttf", 215)
    f_xxl = load_font("Kanit-BlackItalic.ttf", 315)
    f_title = load_font("Kanit-BlackItalic.ttf", 84)
    f_sub = load_font("Kanit-ExtraBoldItalic.ttf", 54)
    f_small = load_font("SpaceMono-Bold.ttf", 36)

    for fac in FACTIONS:
        fid = fac["id"]
        slug = fac["slug"]
        prim = fac["primary"]

        for skin_idx in range(4):
            # Yogurt base uses Industrial White upper & Pink lower/accents on skin 0
            if slug == "yogurt" and skin_idx == 0:
                bg = (244, 241, 243)
            else:
                bg = prim

            img = Image.new("RGBA", (W, H), bg + (255,))
            draw = ImageDraw.Draw(img)

            # ---- SKIN VARIATION GRAPHIC PATTERNS (Reference 04) ----
            if skin_idx == 0:
                # Skin 0: Official Hero Base (Reference 03 exact graphic composition!)
                if slug == "can":
                    # Diagonal hazard stripes on flanks (seen in 360 turnaround of 03.png!)
                    draw_diagonal_stripes(draw, (860, 80, 1180, H - 80), COL_CARBON, stripe_w=46, gap=52, slope=0.65)
                    draw.polygon([(0, H), (95, H), (185, int(H * 0.62)), (0, int(H * 0.62))], fill=COL_CARBON)
                    draw.polygon([(1850, 0), (W, 0), (W, 320), (1730, 320)], fill=(255, 255, 255, 235))
                elif slug == "pump":
                    # White diagonal slash at outer bottom-left + mini checker strip on flank
                    for cx in (512, 1536):
                        draw.polygon([(cx - 510, H), (cx - 405, H), (cx - 258, 550), (cx - 355, 594)], fill=COL_WHITE)
                    draw_checkerboard(draw, (930, 180, 1080, H - 180), prim, COL_WHITE, cell=36)
                elif slug == "bottle":
                    # Raised glass surfaces supply the highlights. Keep the printed band dark green.
                    draw_checkerboard(draw, (940, 220, 1100, H - 220), (0, 74, 34), (24, 165, 92), cell=40)
                elif slug == "jar":
                    # Orange wrap label with black/orange checker flank on right (03.png!)
                    draw_checkerboard(draw, (780, 80, 1240, H - 80), prim, COL_CARBON, cell=48)
                    draw_checkerboard(draw, (1820, 80, W, H - 80), prim, COL_CARBON, cell=48)
                elif slug == "yogurt":
                    # Pink dynamic corner wedges on white cup (03.png!)
                    draw.polygon([(0, H), (480, H), (310, int(H * 0.42)), (0, int(H * 0.22))], fill=prim)
                    draw.polygon([(760, 0), (1280, 0), (1140, H), (890, H)], fill=prim)
                    draw.polygon([(1760, H), (W, H), (W, int(H * 0.30))], fill=prim)

            elif skin_idx == 1:
                # Skin 1: Bold Racing Stripes / Checkerboard Edition (Reference 04 column 2)
                pat_col = COL_CARBON if fac["dark_ink"] else (245, 248, 255)
                if slug in ("pump", "jar"):
                    draw_checkerboard(draw, (0, int(H * 0.56), W, H), bg, pat_col, cell=56)
                elif slug == "yogurt":
                    # Bold pink & light-pink wavy bands
                    draw_topo_waves(draw, (0, 60, W, H - 60), (255, 195, 226), width=36, count=6)
                elif slug == "xxl":
                    draw_chevrons_v(draw, (0, 0, W, H), (196, 136, 255), thickness=60, spacing=170)
                else:
                    draw_diagonal_stripes(draw, (0, 0, W, H), pat_col, stripe_w=78, gap=118, slope=0.68)

            elif skin_idx == 2:
                # Skin 2: Topographic / Tech Halftone Edition (Reference 04 column 3)
                line_col = COL_CARBON if fac["dark_ink"] else (185, 235, 255)
                if slug == "can":
                    draw_checkerboard(draw, (0, int(H * 0.28), W, int(H * 0.76)), bg, COL_CARBON, cell=44)
                elif slug == "yogurt":
                    draw_dot_matrix(draw, (0, int(H * 0.35), W, H), (255, 235, 245), spacing=38, radius=11)
                else:
                    draw_topo_waves(draw, (0, 40, W, H - 40), line_col, width=10, count=14)

            elif skin_idx == 3:
                # Skin 3: Pro Athletic White-Block Split Edition (Reference 04 column 4)
                split_col = (245, 246, 242) if slug != "yogurt" else COL_CARBON
                for cx_panel in (512, 1536):
                    draw.polygon([
                        (cx_panel - 80, H),
                        (cx_panel + 360, H),
                        (cx_panel + 460, 0),
                        (cx_panel + 120, 0),
                    ], fill=split_col)
                draw_chevrons_v(draw, (860, 0, 1160, H), split_col, thickness=34, spacing=110)

            # ---- CLEAR READABLE BACKING ZONES FOR HERO GRAPHICS (FRONT u=0.25 & REAR u=0.75) ----
            # On busy patterns (skins 1-3), place an angled faction-colored plate behind the number & emblem
            # so faction number 01-06 and emblem remain 100% legible at gameplay distance (Section 11)!
            for cx in (512, 1536):
                if skin_idx in (1, 2, 3) and slug != "xxl":
                    plate_col = (244, 241, 243) if (slug == "yogurt" and skin_idx == 3) else bg
                    draw.polygon([
                        (cx - 290, 110),
                        (cx + 290, 110),
                        (cx + 215, H - 115),
                        (cx - 340, H - 115),
                    ], fill=plate_col)

                if slug == "xxl":
                    # The print follows the pouch's broad face, with the folds left visible at the edges.
                    white = (245, 240, 252)
                    lavender = (202, 183, 235)
                    violet = (83, 28, 178)
                    if skin_idx == 0:
                        draw.polygon([(cx - 512, 0), (cx - 20, 0), (cx - 260, 320), (cx - 512, 545)], fill=violet)
                        draw.polygon([(cx + 512, 470), (cx + 512, H), (cx + 150, H), (cx + 260, 780)], fill=violet)
                    if skin_idx in (2, 3):
                        draw.polygon([(cx - 404, 681), (cx + 399, 613), (cx + 402, 884), (cx - 424, 918)], fill=violet)
                    spread = (390, 356, 328, 420)[skin_idx]
                    draw.polygon([
                        (cx - spread, 282), (cx - 122, 139), (cx + spread, 78),
                        (cx + spread - 30, 440), (cx - 165, 662), (cx - spread, 660),
                    ], fill=white)
                    draw.polygon([(cx + spread, 78), (cx + spread - 30, 440), (cx + 122, 496)], fill=lavender)
                    draw.polygon([(cx - spread, 282), (cx - 266, 532), (cx - spread, 660)], fill=lavender)
                    draw.text((cx - 305, 178), "06", font=f_num_lg, fill=COL_CARBON, anchor="lt")
                    draw.text((cx - 311, 371), "XXL", font=f_xxl, fill=COL_CARBON, anchor="lt")
                    draw.text((cx - 310, 697), "GRAND", font=f_title, fill=COL_WHITE, anchor="lt")
                    draw.text((cx - 310, 788), "FORMAT", font=f_title, fill=COL_WHITE, anchor="lt")
                    draw_emblem(draw, fac["emblem"], cx + 226, 763, 119, COL_WHITE)
                    if skin_idx != 2:
                        draw_checkerboard(draw, (cx - 305, 916, cx - 61, 996), bg, COL_CARBON, cell=38)
                else:
                    # Standard crisp athletic layout (01-05) matching Reference 03!
                    num_ink = COL_CARBON if (slug == "yogurt" or fac["dark_ink"]) else COL_WHITE
                    emb_ink = COL_CARBON if (slug == "yogurt" and skin_idx == 0) else num_ink

                    # Big italic faction number top-left of panel
                    draw.text((cx - 268, 158), fid, font=f_num_xl, fill=num_ink, anchor="lt")

                    # Large faction emblem center-right of panel
                    emblem_size = 183 if slug in ("can", "jar") else 163
                    draw_emblem(draw, fac["emblem"], cx + 118, 496, emblem_size, emb_ink, wrap=True)

                    # Packaging specification text bottom-left / center
                    draw.text((cx - 257, 707), fac["tag"], font=f_title, fill=num_ink, anchor="lt")
                    draw.text((cx - 257, 812), fac["sub"], font=f_sub, fill=num_ink, anchor="lt")

                    # Vertical authentic barcode on outer left edge of panel (just like 03.png!)
                    draw_barcode(draw, cx - 367, 592, 74, 270, (246, 246, 244), COL_CARBON)

            # Flank technical badge at u=0.0 / u=0.5 so side profile is also graphic
            for fx in (42, 1066):
                badge_bg = COL_CARBON if fac["dark_ink"] else (12, 16, 24)
                badge_fg = prim if slug not in ("bottle", "yogurt") else COL_WHITE
                draw.polygon([
                    (fx, 80), (fx + 170, 80), (fx + 145, 165), (fx - 25, 165)
                ], fill=badge_bg)
                draw.text((fx + 10, 96), f"PA//{fid}", font=f_small, fill=badge_fg)

            # Downsample 2x -> 1024x512 for razor-sharp anti-aliasing and compact storage
            out = img.resize((1024, 512), Image.Resampling.LANCZOS).convert("RGB")
            out_path = os.path.join(SKIN_DIR, f"skin_{fid}_{skin_idx}.png")
            out.save(out_path, optimize=True)
            print(f"Saved {out_path} ({os.path.getsize(out_path)} bytes)")

# =====================================================================
# INDUSTRIAL ENVIRONMENT & UI TEXTURES (References 01, 05, 06, 07)
# =====================================================================

def height_to_normal_png(height_arr: np.ndarray, strength: float, out_path: str):
    """Convert a 2D float heightfield [0..1] into a seamless tangent-space RGB normal map."""
    gy = (np.roll(height_arr, -1, axis=0) - np.roll(height_arr, 1, axis=0)) * 0.5 * strength
    gx = (np.roll(height_arr, -1, axis=1) - np.roll(height_arr, 1, axis=1)) * 0.5 * strength
    nx = -gx
    ny = gy  # OpenGL +Y tangent-space convention
    nz = np.ones_like(height_arr)
    inv_len = 1.0 / np.sqrt(nx * nx + ny * ny + nz * nz)
    rgb = np.stack([
        np.clip((nx * inv_len * 0.5 + 0.5) * 255.0, 0, 255),
        np.clip((ny * inv_len * 0.5 + 0.5) * 255.0, 0, 255),
        np.clip((nz * inv_len * 0.5 + 0.5) * 255.0, 0, 255),
    ], axis=-1).astype(np.uint8)
    Image.fromarray(rgb, mode="RGB").save(out_path, optimize=True)


def tileable_fbm_2d(h: int, w: int, octaves: int = 5, base_freq_x: int = 4, base_freq_y: int = 4, seed: int = 42) -> np.ndarray:
    """Generate smooth periodic multi-octave Perlin-style value/gradient noise on [0..1]."""
    rng = np.random.default_rng(seed)
    acc = np.zeros((h, w), dtype=np.float32)
    amp = 1.0
    total_amp = 0.0
    yy = np.linspace(0.0, 1.0, h, endpoint=False, dtype=np.float32)[:, None]
    xx = np.linspace(0.0, 1.0, w, endpoint=False, dtype=np.float32)[None, :]
    for oct_idx in range(octaves):
        fx = base_freq_x * (2 ** oct_idx)
        fy = base_freq_y * (2 ** oct_idx)
        grid = rng.uniform(0.0, 1.0, size=(fy, fx)).astype(np.float32)
        gx = xx * fx
        gy = yy * fy
        ix0 = np.floor(gx).astype(np.int32) % fx
        iy0 = np.floor(gy).astype(np.int32) % fy
        ix1 = (ix0 + 1) % fx
        iy1 = (iy0 + 1) % fy
        tx = gx - np.floor(gx)
        ty = gy - np.floor(gy)
        ux = tx * tx * tx * (tx * (tx * 6.0 - 15.0) + 10.0)
        uy = ty * ty * ty * (ty * (ty * 6.0 - 15.0) + 10.0)
        c00 = grid[iy0, ix0]
        c10 = grid[iy0, ix1]
        c01 = grid[iy1, ix0]
        c11 = grid[iy1, ix1]
        nx0 = c00 + ux * (c10 - c00)
        nx1 = c01 + ux * (c11 - c01)
        val = nx0 + uy * (nx1 - nx0)
        acc += val * amp
        total_amp += amp
        amp *= 0.5
    acc /= max(1e-6, total_amp)
    return (acc - acc.min()) / max(1e-6, (acc.max() - acc.min()))


def generate_environment_textures():
    f_arch = load_font("Kanit-BlackItalic.ttf", 185)
    f_huge = load_font("Kanit-BlackItalic.ttf", 340)
    f_xl = load_font("Kanit-BlackItalic.ttf", 130)
    f_lg = load_font("Kanit-BlackItalic.ttf", 84)
    f_md = load_font("Kanit-Bold.ttf", 52)
    f_mono = load_font("SpaceMono-Bold.ttf", 44)

    # =================================================================
    # 1. PREMIUM INDUSTRIAL COMPETITION FLOOR (References 05, 06, 07!)
    #    - Albedo (concrete_track.png): modular two-tone satin anthracite/slate slabs,
    #      brushed metallic expansion strips, chamfered concrete outer shoulders,
    #      restrained painted competition markings & forward speed ticks.
    #    - Normal Map (concrete_track_norm.png): recessed slab joints + mineral grain.
    #    - Roughness Map (concrete_track_rough.png): satin 0.34 markings/steel,
    #      0.46 polished competition resin lanes, 0.68 brushed concrete shoulders.
    # =================================================================
    W = 1024
    grain_macro = tileable_fbm_2d(W, W, octaves=4, base_freq_x=6, base_freq_y=6, seed=101)
    grain_micro = tileable_fbm_2d(W, W, octaves=4, base_freq_x=32, base_freq_y=32, seed=202)

    albedo_np = np.zeros((W, W, 3), dtype=np.float32)
    rough_np = np.full((W, W), 0.50, dtype=np.float32)
    height_np = 0.55 + (grain_macro - 0.5) * 0.08 + (grain_micro - 0.5) * 0.05

    # Base modular slate-anthracite competition resin (matches 06.png & 07.png!)
    base_val = 86.0 + (grain_macro - 0.5) * 10.0 + (grain_micro - 0.5) * 7.0
    albedo_np[:, :, 0] = base_val
    albedo_np[:, :, 1] = base_val + 3.0
    albedo_np[:, :, 2] = base_val + 5.0

    # Subtle alternating modular panel bands (4x4 slab grid)
    yy_idx, xx_idx = np.meshgrid(np.arange(W), np.arange(W), indexing="ij")
    checker_panel = (((xx_idx // 256) + (yy_idx // 256)) % 2 == 0)
    albedo_np[checker_panel, 0] += 3.0
    albedo_np[checker_panel, 1] += 3.0
    albedo_np[checker_panel, 2] += 4.0
    rough_np[checker_panel] = 0.45
    rough_np[~checker_panel] = 0.53

    # Outer architectural precast concrete shoulder strips (x < 88 or x > W-88)
    shoulder_mask = (xx_idx < 86) | (xx_idx >= W - 86)
    sh_val = 144.0 + (grain_macro - 0.5) * 16.0 + (grain_micro - 0.5) * 8.0
    albedo_np[shoulder_mask, 0] = sh_val[shoulder_mask]
    albedo_np[shoulder_mask, 1] = sh_val[shoulder_mask] + 3.0
    albedo_np[shoulder_mask, 2] = sh_val[shoulder_mask] + 5.0
    rough_np[shoulder_mask] = 0.68
    height_np[shoulder_mask] += 0.08

    # Expansion joint grooves + brushed dark-steel joint bars every 256px
    for g in (0, 256, 512, 768):
        # Transverse & longitudinal expansion joints
        j_thick = 3 if g in (0, 512) else 2
        albedo_np[g:g + j_thick, :] = [57, 59, 62]
        albedo_np[:, g:g + j_thick] = [57, 59, 62]
        height_np[g:g + j_thick, :] -= 0.13
        height_np[:, g:g + j_thick] -= 0.13
        rough_np[g:g + j_thick, :] = 0.78
        rough_np[:, g:g + j_thick] = 0.78
        if g in (0, 512):
            # Brushed steel expansion lip alongside primary seam
            albedo_np[g + j_thick:g + j_thick + 3, :] = [93, 96, 97]
            rough_np[g + j_thick:g + j_thick + 3, :] = 0.30
            height_np[g + j_thick:g + j_thick + 3, :] += 0.04

    floor = Image.fromarray(np.clip(albedo_np, 0, 255).astype(np.uint8), mode="RGB")
    rough_img = Image.fromarray(np.clip(rough_np * 255.0, 0, 255).astype(np.uint8), mode="L")
    d = ImageDraw.Draw(floor)
    dr = ImageDraw.Draw(rough_img)

    # Recessed corner hex/anchor plates in each 256x256 slab
    for sx in range(0, W, 256):
        for sy in range(0, W, 256):
            for ox in (26, 230):
                for oy in (26, 230):
                    bx, by = sx + ox, sy + oy
                    d.ellipse((bx - 4, by - 4, bx + 4, by + 4), fill=(62, 65, 66), outline=(105, 107, 106), width=1)
                    dr.ellipse((bx - 6, by - 6, bx + 6, by + 6), fill=82)

    # Restrained painted competition lane lines (printed onto floor with slight wear blend, not neon!)
    paint_yellow = (231, 237, 56)
    paint_emerald = (14, 166, 112)
    paint_white = (198, 204, 206)
    d.rectangle((88, 0, 108, W), fill=paint_yellow)
    d.rectangle((W - 108, 0, W - 88, W), fill=paint_yellow)
    d.rectangle((114, 0, 122, W), fill=paint_emerald)
    d.rectangle((W - 122, 0, W - 114, W), fill=paint_emerald)
    dr.rectangle((88, 0, 122, W), fill=88)
    dr.rectangle((W - 122, 0, W - 88, W), fill=88)

    # Subtle twin lane-divider dashes + forward speed-perception micro-chevrons
    for lx in (W // 3, (2 * W) // 3):
        for dash_y in range(28, W, 128):
            d.rectangle((lx - 5, dash_y, lx + 5, dash_y + 58), fill=(118, 126, 138))
            dr.rectangle((lx - 5, dash_y, lx + 5, dash_y + 58), fill=95)
    for dash_y in range(72, W, 341):
        pts = [(W // 2 - 44, dash_y + 28), (W // 2, dash_y), (W // 2 + 44, dash_y + 28),
               (W // 2 + 44, dash_y + 44), (W // 2, dash_y + 16), (W // 2 - 44, dash_y + 44)]
        d.polygon(pts, fill=(96, 108, 118))
        dr.polygon(pts, fill=90)
    for dash_y in range(16, W, 128):
        d.rectangle((W // 2 - 6, dash_y, W // 2 + 6, dash_y + 38), fill=paint_white)
        dr.rectangle((W // 2 - 6, dash_y, W // 2 + 6, dash_y + 38), fill=90)

    floor.save(os.path.join(ENV_DIR, "concrete_track.png"), optimize=True)
    rough_img.save(os.path.join(ENV_DIR, "concrete_track_rough.png"), optimize=True)
    height_to_normal_png(height_np, strength=5.5, out_path=os.path.join(ENV_DIR, "concrete_track_norm.png"))

    # =================================================================
    # 2. ARCHITECTURAL PRECAST CONCRETE WALL + NORMAL MAP + BASE AO (512x512)
    # =================================================================
    CW = 512
    cw_macro = tileable_fbm_2d(CW, CW, octaves=4, base_freq_x=4, base_freq_y=4, seed=303)
    cw_micro = tileable_fbm_2d(CW, CW, octaves=4, base_freq_x=20, base_freq_y=20, seed=404)
    # Subtle vertical architectural weathering/AO gradient (slightly richer at bottom & top cornice)
    vy = np.linspace(0.0, 1.0, CW, dtype=np.float32)[:, None]
    ao_grad = 0.90 + 0.10 * np.sin(vy * math.pi)
    cw_val = (212.0 + (cw_macro - 0.5) * 14.0 + (cw_micro - 0.5) * 7.0) * ao_grad
    cw_rgb = np.stack([cw_val, cw_val + 1.5, cw_val - 2.0], axis=-1)
    cw_h = 0.5 + (cw_macro - 0.5) * 0.08 + (cw_micro - 0.5) * 0.05

    for g in (0, 170, 341):
        cw_rgb[:, g:g + 3] = [148, 151, 147]
        cw_rgb[:, g + 3:g + 5] = [232, 234, 230]
        cw_h[:, g:g + 3] -= 0.25
    for g in (0, 256):
        cw_rgb[g:g + 4, :] = [144, 147, 143]
        cw_rgb[g + 4:g + 6, :] = [232, 234, 230]
        cw_h[g:g + 4, :] -= 0.28

    wall = Image.fromarray(np.clip(cw_rgb, 0, 255).astype(np.uint8), mode="RGB")
    dw = ImageDraw.Draw(wall)
    for tx in (32, 138, 202, 308, 374, 480):
        for ty in (38, 218, 294, 474):
            dw.ellipse((tx - 5, ty - 5, tx + 5, ty + 5), fill=(118, 121, 118), outline=(168, 170, 166), width=1)
    wall.save(os.path.join(ENV_DIR, "concrete_wall.png"), optimize=True)
    height_to_normal_png(cw_h, strength=4.5, out_path=os.path.join(ENV_DIR, "concrete_wall_norm.png"))

    # =================================================================
    # 2B. BOLTED DARK MECHANICAL STEEL PLATE + NORMAL MAP (Reference 05 detail #5!)
    # =================================================================
    st_noise = tileable_fbm_2d(512, 512, octaves=4, base_freq_x=8, base_freq_y=8, seed=505)
    st_val = 42.0 + (st_noise - 0.5) * 10.0
    st_rgb = np.stack([st_val, st_val + 4.0, st_val + 9.0], axis=-1)
    st_h = 0.5 + (st_noise - 0.5) * 0.05
    for g in (0, 256):
        st_rgb[g:g + 4, :] = [22, 25, 30]
        st_rgb[:, g:g + 4] = [22, 25, 30]
        st_h[g:g + 4, :] -= 0.30
        st_h[:, g:g + 4] -= 0.30
    steel_img = Image.fromarray(np.clip(st_rgb, 0, 255).astype(np.uint8), mode="RGB")
    dst = ImageDraw.Draw(steel_img)
    for bx in (24, 232, 280, 488):
        for by in (24, 232, 280, 488):
            dst.ellipse((bx - 5, by - 5, bx + 5, by + 5), fill=(68, 74, 84), outline=(24, 26, 30), width=1)
    steel_img.save(os.path.join(ENV_DIR, "dark_steel_panel.png"), optimize=True)
    height_to_normal_png(st_h, strength=5.0, out_path=os.path.join(ENV_DIR, "dark_steel_norm.png"))

    # =================================================================
    # 2C. INDUSTRIAL CONTROL ROOM GLAZING WITH WARM INTERIOR GLOW (Reference 07!)
    # =================================================================
    win_img = Image.new("RGB", (512, 512), (26, 32, 38))
    dwin = ImageDraw.Draw(win_img)
    for py in range(2):
        for px_i in range(3):
            x0, y0 = 18 + px_i * 162, 22 + py * 244
            x1, y1 = x0 + 146, y0 + 220
            # Subtle warm control-room ceiling glow + cool sky reflection band
            for row in range(y0, y1):
                t = (row - y0) / max(1, (y1 - y0))
                r_c = int(68 + (1.0 - t) * 78)
                g_c = int(96 + (1.0 - t) * 68)
                b_c = int(112 + t * 34)
                dwin.line([(x0, row), (x1, row)], fill=(r_c, g_c, b_c))
            # Diagonal glass sheen
            dwin.polygon([(x0 + 18, y0), (x0 + 58, y0), (x0 + 12, y1), (x0, y1), (x0, y0 + 40)], fill=(138, 174, 192))
            dwin.rectangle((x0, y0, x1, y1), outline=(18, 22, 26), width=5)
    win_img.save(os.path.join(ENV_DIR, "window_industrial_glow.png"), optimize=True)

    # =================================================================
    # 2D. CHARACTER MICRO-PBR MAPS (FOIL CRINKLE NORMAL + BRUSHED ALU ROUGHNESS)
    # =================================================================
    crinkle_a = tileable_fbm_2d(256, 256, octaves=4, base_freq_x=10, base_freq_y=10, seed=606)
    crinkle_b = tileable_fbm_2d(256, 256, octaves=3, base_freq_x=18, base_freq_y=18, seed=707)
    # Sharp ridge abs-folding creates authentic metallic foil crease facets!
    foil_h = 1.0 - np.abs(crinkle_a * 2.0 - 1.0) * 0.65 - np.abs(crinkle_b * 2.0 - 1.0) * 0.35
    height_to_normal_png(foil_h, strength=6.5, out_path=os.path.join(ENV_DIR, "foil_crinkle_norm.png"))

    alu_n = tileable_fbm_2d(256, 256, octaves=3, base_freq_x=4, base_freq_y=64, seed=808)
    alu_rough = np.clip((0.22 + alu_n * 0.16) * 255.0, 0, 255).astype(np.uint8)
    Image.fromarray(alu_rough, mode="L").save(os.path.join(ENV_DIR, "brushed_alu_rough.png"), optimize=True)

    # =================================================================
    # 2E. SWEEPER FLOOR HAZARD ZONE DECAL (Reference 07 "ÉVITER"!)
    # =================================================================
    sw_dec = Image.new("RGBA", (512, 512), (0, 0, 0, 0))
    dsw = ImageDraw.Draw(sw_dec)
    dsw.ellipse((14, 14, 498, 498), fill=(46, 52, 60, 215), outline=(228, 236, 24, 245), width=14)
    dsw.ellipse((58, 58, 454, 454), outline=(0, 184, 120, 210), width=8)
    for ang_deg in range(0, 360, 45):
        a0 = math.radians(ang_deg)
        x_in, y_in = 256 + math.cos(a0) * 74, 256 + math.sin(a0) * 74
        x_out, y_out = 256 + math.cos(a0) * 228, 256 + math.sin(a0) * 228
        dsw.line([(x_in, y_in), (x_out, y_out)], fill=(228, 236, 24, 165), width=8)
    dsw.ellipse((176, 176, 336, 336), fill=(32, 36, 42, 240), outline=(228, 236, 24, 245), width=10)
    sw_dec.save(os.path.join(ENV_DIR, "sweeper_zone_decal.png"), optimize=True)

    from generate_daylight import bake_daylight

    bake_daylight(os.path.join(ENV_DIR, "sky_atmosphere.png"), tileable_fbm_2d)

    # 3. Signature "3R" Precast Concrete + Emerald Wall Mural with Base AO (References 05 & 07!)
    mural_bg = Image.fromarray(np.clip(cw_rgb, 0, 255).astype(np.uint8), mode="RGB").resize((2048, 1024), Image.Resampling.BILINEAR).convert("RGBA")
    dm = ImageDraw.Draw(mural_bg)
    dm.polygon([(1180, 1024), (2048, 1024), (2048, 0), (1460, 0)], fill=COL_EMERALD)
    dm.rectangle((0, 0, 168, 1024), fill=COL_YELLOW)
    draw_diagonal_stripes(dm, (0, 0, 168, 1024), COL_CARBON, stripe_w=44, gap=44, slope=0.6, target_img=mural_bg)
    dm.rectangle((0, 0, 168, 1024), outline=COL_CARBON, width=8)
    for gx in range(256, 2048, 512):
        dm.line([(gx, 0), (gx, 1024)], fill=(154, 158, 152, 190), width=5)
    dm.line([(0, 512), (2048, 512)], fill=(154, 158, 152, 190), width=5)
    dm.text((275, 215), "3R", font=f_huge, fill=COL_CARBON)
    dm.text((285, 635), "RÉDUIRE · RÉEMPLOYER · RECYCLER", font=f_md, fill=(46, 50, 48))
    draw_emblem(dm, "recycle", 1685, 512, 215, COL_YELLOW)
    # Subtle ground-contact ambient occlusion band along bottom 90px
    for y_ao in range(934, 1024):
        alpha_ao = int(((y_ao - 934) / 90.0) ** 1.6 * 85)
        dm.line([(0, y_ao), (2048, y_ao)], fill=(16, 18, 20, alpha_ao))
    mural_bg.convert("RGB").resize((1024, 512), Image.Resampling.LANCZOS).save(os.path.join(ENV_DIR, "wall_3r_mural.png"), optimize=True)

    # 4. Starting Grid Deck Graphic (Reference 07: Yellow Target Frame + Giant Recycle + Chevrons)
    sgrid = Image.new("RGB", (2048, 2048), (62, 66, 74))
    ds = ImageDraw.Draw(sgrid)
    # Asphalt/satin industrial dark grey deck
    for gy in range(0, 2048, 256):
        ds.line([(0, gy), (2048, gy)], fill=(82, 86, 94), width=4)
    for gx in range(0, 2048, 256):
        ds.line([(gx, 0), (gx, 2048)], fill=(82, 86, 94), width=4)
    # Outer yellow lane borders
    ds.rectangle((48, 0, 92, 2048), fill=COL_YELLOW)
    ds.rectangle((1956, 0, 2000, 2048), fill=COL_YELLOW)
    # Center target corner brackets + giant Electric Yellow recycle emblem (07.png!)
    bx0, by0, bx1, by1 = 360, 740, 1688, 1860
    clen = 180
    for (cx0, cy0, sx, sy) in [(bx0, by0, 1, 1), (bx1, by0, -1, 1), (bx0, by1, 1, -1), (bx1, by1, -1, -1)]:
        ds.line([(cx0, cy0 + sy * clen), (cx0, cy0), (cx0 + sx * clen, cy0)], fill=COL_WHITE, width=26)
    draw_emblem(ds, "recycle", 1024, 1300, 340, COL_YELLOW)
    # Forward directional chevrons toward the Starting Arch (top of texture = forward -Z)
    for i in range(3):
        cy = 140 + i * 165
        pts = [(700, cy + 120), (1024, cy), (1348, cy + 120), (1348, cy + 195), (1024, cy + 75), (700, cy + 195)]
        ds.polygon(pts, fill=COL_YELLOW)
    # 12 Starting slot brackets (2 rows of 6)
    for row in range(2):
        ry = 1440 + row * 280
        for col in range(6):
            rx = 210 + col * 290
            ds.arc((rx, ry, rx + 210, ry + 110), 180, 360, fill=COL_EMERALD if (row + col) % 2 else COL_YELLOW, width=14)
    sgrid.resize((1024, 1024), Image.Resampling.LANCZOS).save(os.path.join(ENV_DIR, "start_grid_deck.png"), optimize=True)

    # 5. Monumental Arch Sign Banner: ">> TRI OR DIE >>" (Reference 07!)
    arch_sign = Image.new("RGB", (2048, 384), (0, 146, 92))
    da = ImageDraw.Draw(arch_sign)
    da.rectangle((14, 14, 2034, 370), outline=COL_YELLOW, width=10)
    # Left >> chevrons
    for idx in range(2):
        ox = 95 + idx * 95
        da.polygon([(ox, 95), (ox + 65, 95), (ox + 125, 192), (ox + 65, 289), (ox, 289), (ox + 60, 192)], fill=COL_YELLOW)
    # Right >> chevrons
    for idx in range(2):
        ox = 1720 + idx * 95
        da.polygon([(ox, 95), (ox + 65, 95), (ox + 125, 192), (ox + 65, 289), (ox, 289), (ox + 60, 192)], fill=COL_YELLOW)
    da.text((1024, 192), "TRI OR DIE", font=f_arch, fill=COL_WHITE, anchor="mm")
    arch_sign.resize((1024, 192), Image.Resampling.LANCZOS).save(os.path.join(ENV_DIR, "arch_tri_or_die_banner.png"), optimize=True)

    # 6. Finish Arch Banner: Checkered + ">> ARRIVÉE · FINISH >>"
    fin_sign = Image.new("RGB", (2048, 384), COL_CARBON)
    df = ImageDraw.Draw(fin_sign)
    draw_checkerboard(df, (0, 0, 340, 384), COL_YELLOW, COL_CARBON, cell=48)
    draw_checkerboard(df, (1708, 0, 2048, 384), COL_YELLOW, COL_CARBON, cell=48)
    df.rectangle((340, 0, 1708, 384), fill=COL_EMERALD)
    df.rectangle((12, 12, 2036, 372), outline=COL_YELLOW, width=12)
    df.text((1024, 192), "TRI OR DIE", font=f_arch, fill=COL_YELLOW, anchor="mm")
    fin_sign.resize((1024, 192), Image.Resampling.LANCZOS).save(os.path.join(ENV_DIR, "arch_finish_banner.png"), optimize=True)

    # 7. Checkered Finish Floor Texture
    chk = Image.new("RGB", (512, 512), COL_WHITE)
    dc = ImageDraw.Draw(chk)
    draw_checkerboard(dc, (0, 0, 512, 512), COL_WHITE, COL_CARBON, cell=64)
    dc.rectangle((0, 0, 512, 36), fill=COL_YELLOW)
    dc.rectangle((0, 476, 512, 512), fill=COL_EMERALD)
    chk.save(os.path.join(ENV_DIR, "finish_checkered.png"), optimize=True)

    # 8. Conveyor Belt Ribbed Emerald Texture + Normal Map (References 05 & 06!)
    conv = Image.new("RGB", (512, 512), (0, 152, 98))
    dcv = ImageDraw.Draw(conv)
    conv_h = np.full((512, 512), 0.5, dtype=np.float32)
    for y in range(0, 512, 32):
        dcv.rectangle((0, y, 512, y + 10), fill=(0, 118, 76))
        dcv.rectangle((0, y + 10, 512, y + 15), fill=(28, 204, 138))
        conv_h[y:y + 10, :] = 0.25
        conv_h[y + 10:y + 18, :] = 0.78
    # Side rubber guide tracks + directional chevrons
    dcv.rectangle((0, 0, 34, 512), fill=COL_CARBON)
    dcv.rectangle((478, 0, 512, 512), fill=COL_CARBON)
    conv_h[:, :34] = 0.85
    conv_h[:, 478:] = 0.85
    for cy in (80, 336):
        pts = [(150, cy + 70), (256, cy), (362, cy + 70), (362, cy + 104), (256, cy + 34), (150, cy + 104)]
        dcv.polygon(pts, fill=COL_YELLOW)
    conv.save(os.path.join(ENV_DIR, "conveyor_belt.png"), optimize=True)
    height_to_normal_png(conv_h, strength=5.0, out_path=os.path.join(ENV_DIR, "conveyor_belt_norm.png"))

    # 9. Reverse / Hazard Conveyor Belt Texture (Orange/Black industrial warning belt)
    conv_rev = Image.new("RGB", (512, 512), (42, 44, 48))
    dcr = ImageDraw.Draw(conv_rev)
    for y in range(0, 512, 32):
        dcr.rectangle((0, y, 512, y + 12), fill=(26, 28, 32))
    for cy in (80, 336):
        pts = [(150, cy), (256, cy + 70), (362, cy), (362, cy + 34), (256, cy + 104), (150, cy + 34)]
        dcr.polygon(pts, fill=(255, 126, 12))
    dcr.rectangle((0, 0, 34, 512), fill=COL_YELLOW)
    dcr.rectangle((478, 0, 512, 512), fill=COL_YELLOW)
    conv_rev.save(os.path.join(ENV_DIR, "conveyor_reverse.png"), optimize=True)

    # 10. Boost Pad Texture (Reference 06: Black/Yellow Glowing >>>> Chevrons!)
    boost = Image.new("RGB", (512, 512), COL_CARBON)
    db = ImageDraw.Draw(boost)
    db.rectangle((10, 10, 502, 502), outline=COL_YELLOW, width=14)
    for i in range(4):
        cy = 52 + i * 108
        col = COL_YELLOW if i % 2 == 0 else COL_EMERALD
        pts = [(74, cy + 72), (256, cy), (438, cy + 72), (438, cy + 112), (256, cy + 40), (74, cy + 112)]
        db.polygon(pts, fill=col)
    boost.save(os.path.join(ENV_DIR, "boost_pad.png"), optimize=True)

    # 11. Hazard Diagonal Stripes Texture (Reference 05: Yellow & Carbon Black)
    haz = Image.new("RGB", (512, 512), COL_YELLOW)
    dh = ImageDraw.Draw(haz)
    draw_diagonal_stripes(dh, (0, 0, 512, 512), COL_CARBON, stripe_w=64, gap=64, slope=1.0)
    haz.save(os.path.join(ENV_DIR, "hazard_stripes.png"), optimize=True)

    # 12. Directional Signage Board ">>>" (Reference 05: Emerald Green with Yellow Chevrons)
    sign_chev = Image.new("RGB", (1024, 512), COL_EMERALD)
    dsc = ImageDraw.Draw(sign_chev)
    dsc.rectangle((16, 16, 1008, 496), outline=COL_YELLOW, width=12)
    for idx in range(3):
        ox = 140 + idx * 250
        dsc.polygon([(ox, 90), (ox + 120, 90), (ox + 235, 256), (ox + 120, 422), (ox, 422), (ox + 115, 256)], fill=COL_YELLOW)
    sign_chev.resize((512, 256), Image.Resampling.LANCZOS).save(os.path.join(ENV_DIR, "sign_chevrons.png"), optimize=True)

    # 13. Stadium Billboard: PACK ATTACK® Official Banner (Reference 01!)
    billboard = Image.new("RGB", (2048, 512), COL_CARBON)
    dbb = ImageDraw.Draw(billboard)
    dbb.polygon([(0, 512), (980, 512), (1140, 0), (0, 0)], fill=COL_YELLOW)
    dbb.polygon([(1020, 512), (1100, 512), (1260, 0), (1180, 0)], fill=COL_EMERALD)
    dbb.polygon([(1140, 512), (1220, 512), (1380, 0), (1300, 0)], fill=COL_EMERALD)
    dbb.text((75, 45), "PACK", font=f_arch, fill=COL_CARBON)
    dbb.text((55, 225), "ATTACK", font=f_arch, fill=COL_CARBON)
    dbb.text((1370, 125), "CITEO", font=f_xl, fill=COL_WHITE)
    dbb.text((1375, 285), "ARENA // 01", font=f_mono, fill=COL_EMERALD)
    billboard.resize((1024, 256), Image.Resampling.LANCZOS).save(os.path.join(ENV_DIR, "billboard_pack_attack.png"), optimize=True)

    # 14. Three CITEO Sorting Portal Signs (Reference 07 "ZONE DE TRI"!)
    f_portal_title = load_font("Kanit-BlackItalic.ttf", 96)
    f_portal_sub = load_font("Kanit-Bold.ttf", 38)
    portals = [
        ("portal_bac_jaune.png", COL_YELLOW, COL_CARBON, "recycle", "BAC JAUNE", "ALU · PLASTIQUE · SOUPLE"),
        ("portal_reemploi.png", COL_EMERALD, COL_WHITE, "consigne", "RÉEMPLOI", "RECHARGE · CONSIGNE · VRAC"),
        ("portal_optique.png", (16, 112, 255), COL_WHITE, "arrows_out", "TRI OPTIQUE", "CENTRE CITEO EXPRESS"),
    ]
    for fname, p_bg, p_fg, emb, title, subtitle in portals:
        p_img = Image.new("RGB", (1024, 512), p_bg)
        dp = ImageDraw.Draw(p_img)
        dp.rectangle((16, 16, 1008, 496), outline=p_fg, width=12)
        draw_emblem(dp, emb, 155, 256, 98, p_fg)
        dp.text((295, 128), title, font=f_portal_title, fill=p_fg)
        dp.text((300, 292), subtitle, font=f_portal_sub, fill=p_fg)
        p_img.resize((512, 256), Image.Resampling.LANCZOS).save(os.path.join(ENV_DIR, fname), optimize=True)

    print("All environment textures generated.")

if __name__ == "__main__":
    generate_character_skins()
    generate_environment_textures()
