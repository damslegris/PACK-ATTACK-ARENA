"""Decode every frame and audio sample in the distributed media, independently of the encoder."""

from pathlib import Path
import json, os, sys, hashlib, subprocess

D = Path(__file__).resolve().parents[2] / "review/production09"
q = lambda n: json.loads((D / "qa" / f"{n}.json").read_text())
f = q("projection")
expected = {
    **{k: (hi - lo + 1, 10) for k, (lo, hi) in f["intervals"].items()},
    "course": (f["pictures"], 5),
    "rafale": (len(q("rafale")["takes"][0]["rows"]), 10),
}
out = {}


def decode(p, *args):
    return subprocess.check_output(
        [
            os.environ.get("FFMPEG", "ffmpeg"),
            "-v",
            "error",
            "-xerror",
            "-i",
            str(p),
            *args,
            "pipe:1",
        ]
    )


def sha(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()


for key, (count, hz) in expected.items():
    k = f"cinema/{key}.mp4"
    p = D / k
    b = decode(
        p,
        "-map",
        "0:v",
        "-vf",
        "scale=64:36",
        "-fps_mode",
        "passthrough",
        "-an",
        "-pix_fmt",
        "rgb24",
        "-f",
        "rawvideo",
    )
    stride = 64 * 36 * 3
    assert len(b) == stride * count, (k, len(b), count)
    rows = [b[i : i + stride] for i in range(0, len(b), stride)]
    unique = len(set(rows))
    blank = sum(max(v) - min(v) < 8 for v in rows)
    assert unique >= count * 0.65 and not blank, (k, unique, blank)
    out[k] = dict(
        frames=count,
        fps=hz,
        seconds=count / hz,
        distinct=unique,
        blank=blank,
        sha256=sha(p),
    )
k = "cinema/timbres.m4a"
p = D / k
b = decode(p, "-map", "0:a", "-ar", "44100", "-ac", "1", "-f", "s16le")
sec = len(b) / 88200
assert abs(sec - q("son")["samples"] / q("son")["rate"]) < 0.06
out[k] = dict(seconds=sec, samplesAt44100=len(b) // 2, sha256=sha(p))
receipt = D / "qa/media.json"
if "--write" in sys.argv:
    receipt.write_text(json.dumps(out, indent=2) + "\n")
else:
    old = q("media")
    assert old.keys() == out.keys() and all(
        old[k]["sha256"] == v["sha256"] and abs(old[k]["seconds"] - v["seconds"]) < 0.05
        for k, v in out.items()
    )
print("; ".join(f"{k}: {v['seconds']:.2f} s" for k, v in out.items()))
