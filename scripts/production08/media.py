"""Independent decode of the media actually delivered, not encoder progress logs.
Run `--write` in the authoring checkout only; by default compare to the receipt.
"""

from pathlib import Path
import json
import os
import sys
import subprocess
import hashlib

D = Path(__file__).resolve().parents[2] / "review/production08"
q = lambda n: json.loads((D / "qa" / (n + ".json")).read_text())
cuts = json.loads(Path(__file__).with_name("coupes.json").read_text())
expected = {
    **{f"cinema/{k}.mp4": (hi - lo + 1, 10) for k, (lo, hi) in cuts.items()},
    "cinema/tournette.mp4": (q("tournette")["after"]["frames"], 10),
    "regie/navigation.mp4": (q("film-A")["frames"], 10),
    "cinema/course.mp4": (q("projection")["pictures"], 5),
}
ff = os.environ.get("FFMPEG", "ffmpeg")


def raw(p, *args):
    return subprocess.check_output(
        [ff, "-v", "error", "-xerror", "-i", str(D / p), *args, "pipe:1"]
    )


H = lambda p: hashlib.sha256((D / p).read_bytes()).hexdigest()
result = {}
for p, (n, hz) in expected.items():
    stride = 64 * 36 * 3
    b = raw(
        p,
        "-map",
        "0:v",
        "-vf",
        "scale=64:36",
        "-an",
        "-fps_mode",
        "passthrough",
        "-f",
        "rawvideo",
        "-pix_fmt",
        "rgb24",
    )
    assert len(b) == stride * n, (p, len(b) // stride, n)
    frames = [b[i : i + stride] for i in range(0, len(b), stride)]
    distinct = len(set(frames))
    blanks = sum(max(f) - min(f) < 8 for f in frames)
    # End card and short stationary camera holds are legitimate.
    assert distinct >= n * 0.65 and not blanks, (p, distinct, blanks)
    result[p] = dict(
        frames=n, fps=hz, seconds=n / hz, distinct=distinct, blank=blanks, sha256=H(p)
    )
p = "cinema/timbres.m4a"
a = raw(p, "-map", "0:a", "-ac", "1", "-ar", "44100", "-f", "s16le")
sec = len(a) / 88200
assert abs(sec - q("son")["samples"] / q("son")["rate"]) < 0.05
result[p] = dict(seconds=sec, sha256=H(p), samplesAt44100=len(a) // 2)
r = D / "qa/media.json"
if "--write" in sys.argv:
    r.write_text(json.dumps(result, indent=2) + "\n")
else:
    old = json.loads(r.read_text())
    # Scaler / decoder updates can give subtly different RGB rounding.
    assert set(old) == set(result)
    for p, v in result.items():
        assert (
            old[p]["sha256"] == v["sha256"]
            and abs(old[p]["seconds"] - v["seconds"]) < 0.05
        )
print(
    "Décodage complet :",
    ", ".join(f'{p}: {v["seconds"]:.2f}s' for p, v in result.items()),
)
