"""Develop paired 09/10 negatives, synchronised by keyboard tick, not by eye.
The uninterrupted take is kept byte-for-byte; only these shorts are montages."""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from subprocess import Popen, PIPE
import json, os, sys, shutil

R = Path(__file__).resolve().parents[2]
D = R / "review/production10"
old, new = map(Path, sys.argv[1:3])
read = lambda p: json.loads((p / "projection.json").read_text())
a, b = map(read, [old, new])
assert (
    a["seed"] == b["seed"] == 2026
    and a["intervals"] == b["intervals"]
    and len(b["rows"]) > 1000
)
assert (
    a["build"]["production"] == "09"
    and b["build"]["production"] == "10"
    and not (a["errors"] or b["errors"])
)
font = ImageFont.truetype(str(R / "assets/fonts/SpaceMono-Bold.ttf"), 14)
D.joinpath("films").mkdir(exist_ok=True)
shutil.copyfile(new / "course.mp4", D / "films/course.mp4")
marks = []
for name, (lo, hi) in b["intervals"].items():
    w, h = 640, 360
    enc = Popen(
        [
            os.environ.get("FFMPEG", "ffmpeg"),
            "-v",
            "error",
            "-y",
            "-f",
            "rawvideo",
            "-pix_fmt",
            "rgb24",
            "-s",
            f"{2*w}x{h+32}",
            "-r",
            "10",
            "-i",
            "pipe:0",
            "-an",
            "-c:v",
            "libx264",
            "-threads",
            "2",
            "-crf",
            "18",
            "-preset",
            "veryfast",
            "-pix_fmt",
            "yuv420p",
            "-movflags",
            "+faststart",
            str(D / "films" / f"{name}.mp4"),
        ],
        stdin=PIPE,
    )
    try:
        for i in range(lo, hi + 1):
            frame = Image.new("RGB", (2 * w, h + 32), (15, 31, 22))
            d = ImageDraw.Draw(frame)
            for k, (p, doc) in enumerate([(old, a), (new, b)]):
                with Image.open(p / "cadres" / f"{i:04d}.jpg") as im:
                    assert im.size == (w, h)
                    frame.paste(im, (k * w, 0))
                d.text(
                    (k * w + 8, h + 5),
                    f"{doc['build']['production']} / {name.upper()}     {doc['rows'][i][1]:.1f} s     Z {doc['rows'][i][2]:+.1f} m",
                    font=font,
                    fill=(241, 251, 119) if k else (221, 229, 220),
                )
            enc.stdin.write(frame.tobytes())
    finally:
        enc.stdin.close()
        assert enc.wait() == 0
    marks.append(
        {
            "file": name,
            "ticks": [lo, hi],
            "frames": hi - lo + 1,
            "maxStationDifference": max(
                abs(a["rows"][i][2] - b["rows"][i][2]) for i in range(lo, hi + 1)
            ),
        }
    )
(D / "qa/decoupage.json").write_text(
    json.dumps(
        {"old": a["build"], "new": b["build"], "shutter": 10, "marks": marks}, indent=2
    )
    + "\n"
)
