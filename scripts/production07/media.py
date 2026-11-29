"""Cut the championship and solo keyboard laps by frame; decode the three delivered films."""

import hashlib
import json
import os
import subprocess
import sys
from pathlib import Path

R = Path(__file__).resolve().parents[2]
D = R / "review/production07"
Q = D / "qa"
ff = os.environ.get("FFMPEG", "ffmpeg")
lap = json.loads((Q / "montage.json").read_text())
cam = json.loads((Q / "film-dieu.json").read_text())
frames = lap["frames"]
fps = lap["fps"]
assert fps == 10
solo = json.loads((Q / "montage-solo.json").read_text())["frames"]
assert solo and all(f["ref"] == 21 for f in solo)
nsolo = len(solo)
n1 = sum(f["ref"] == 21 for f in frames)
n2 = sum(f["ref"] == 20 for f in frames)
assert [f["ref"] for f in frames] == [21] * n1 + [20] * n2 + [23] * (
    len(frames) - n1 - n2
)
if len(sys.argv) > 1:
    assert len(sys.argv) == 3, "media.py montage-course.mp4 passage-solo.mp4"
    opts = [
        "-an",
        "-c:v",
        "libx264",
        "-threads",
        "2",
        "-crf",
        "18",
        "-pix_fmt",
        "yuv420p",
        "-movflags",
        "+faststart",
    ]
    subprocess.run(
        [
            ff,
            "-v",
            "error",
            "-y",
            "-i",
            sys.argv[1],
            "-i",
            sys.argv[2],
            "-filter_complex",
            f"[0:v]trim=start_frame=0:end_frame={n1},setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=1:a=0[v]",
            "-map",
            "[v]",
            *opts,
            str(D / "impacteurs.mp4"),
        ],
        check=True,
    )
    subprocess.run(
        [
            ff,
            "-v",
            "error",
            "-y",
            "-i",
            sys.argv[1],
            "-vf",
            f"trim=start_frame={n1}:end_frame={len(frames)},setpts=PTS-STARTPTS",
            *opts,
            str(D / "presses.mp4"),
        ],
        check=True,
    )
chap = {
    "impacteurs": [
        dict(name="03 / Convoyeurs en course", refs=[21], t=0),
        dict(name="Frappe et reprise en solo", refs=[21], t=n1 / fps),
    ],
    "presses": [
        dict(name="04 / Déchargement", refs=[20, 22], t=0),
        dict(name="09 / Dernier tri", refs=[23], t=n2 / fps),
    ],
}
t = 0
chap["camera-dieu"] = []
for name, n, key, seconds in cam["filmFrames"]:
    chap["camera-dieu"].append(dict(name=name, t=t / 10))
    t += n
report = {}
for file, num, wh in [
    ("impacteurs", n1 + nsolo, "880x508"),
    ("presses", len(frames) - n1, "880x508"),
    ("camera-dieu", t, "896x504"),
]:
    p = D / (file + ".mp4")
    raw = subprocess.check_output(
        [
            ff,
            "-v",
            "error",
            "-xerror",
            "-threads",
            "1",
            "-i",
            str(p),
            "-map",
            "0:v:0",
            "-f",
            "framemd5",
            "-",
        ],
        text=True,
    )
    hashes = [
        line.rsplit(",", 1)[-1].strip()
        for line in raw.splitlines()
        if line and not line.startswith("#")
    ]
    assert (
        f"#dimensions 0: {wh}" in raw
        and "#tb 0: 1/10" in raw
        and len(hashes) == num
        and len(set(hashes)) > num * 0.65
    )
    report[file] = dict(
        sha256=hashlib.sha256(p.read_bytes()).hexdigest(),
        bytes=p.stat().st_size,
        seconds=num / 10,
        frames=num,
        distinct=len(set(hashes)),
        fps=10,
        size=wh,
        chapters=chap[file],
    )
(Q / "media.json").write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n")
print({name: v["seconds"] for name, v in report.items()})
