"""Test each actual turntable photo, not just DOM rectangles. Crop only the
interior of the projected hero and check for visible shape/ink after resizing."""

import json, sys
from pathlib import Path
from PIL import Image, ImageStat

w = Path(sys.argv[1])
q = json.loads((w / "paddock.json").read_text())
out = []
for p in sorted(w.glob("*x*.jpg")):
    im = Image.open(p)
    a = next(
        r
        for r in q["rows"]
        if r["w"] == im.width and r["f"] == (4 if im.width == 1280 else 5)
    )
    x, x1, y, y1 = a["hero"]
    cx = (x + x1) / 2
    cy = (y + y1) / 2
    box = tuple(
        map(
            round,
            (
                cx - (x1 - x) * 0.32,
                cy - (y1 - y) * 0.31,
                cx + (x1 - x) * 0.32,
                cy + (y1 - y) * 0.31,
            ),
        )
    )
    cut = im.crop(box)
    st = ImageStat.Stat(cut)
    pigment = sum(
        1
        for r, g, b in cut.getdata()
        if (
            r > g * 1.11 and r > b * 1.08
            if a["f"] == 4
            else b > g * 1.15 and b > r * 1.08
        )
    )
    frac = pigment / (cut.width * cut.height)
    assert max(st.stddev) > 14 and frac > 0.07, (p, st.stddev, frac)
    out.append(
        dict(
            file=p.name,
            region=box,
            mean=st.mean,
            stddev=st.stddev,
            factionInkFraction=frac,
        )
    )
assert len(out) == 4
Path(sys.argv[2]).write_text(json.dumps(out, indent=2) + "\n")
