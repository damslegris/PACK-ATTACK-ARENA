"""Decode both actual films; a frozen machine, still frame or menu is allowed in the demo."""

import hashlib, json, os, subprocess
from pathlib import Path

D = Path(__file__).resolve().parents[2] / "review/production06"
Q = D / "qa"
report = {}
for file, obs in [("passages", "montage"), ("inspection", "demonstration")]:
    p = D / (file + ".mp4")
    r = json.loads((Q / (obs + ".json")).read_text())
    raw = subprocess.check_output(
        [
            os.environ.get("FFMPEG", "ffmpeg"),
            "-v",
            "error",
            "-xerror",
            "-threads",
            "1",
            "-i",
            str(p),
            "-map",
            "0:v:0",
            "-an",
            "-f",
            "framemd5",
            "-",
        ],
        text=True,
    )
    frames = [
        s.rsplit(",", 1)[1].strip()
        for s in raw.splitlines()
        if s and not s.startswith("#")
    ]
    assert "#dimensions 0: 880x508" in raw and "#tb 0: 1/10" in raw
    assert len(frames) == len(r["frames"]) and len(set(frames)) > len(frames) * (
        0.95 if file == "passages" else 0.60
    )
    assert (
        set(f["ref"] for f in r["frames"]) == set(range(12, 20))
        if file == "passages"
        else any(
            f.get("hidden") and f.get("stopped") and f["view"] == "vol"
            for f in r["frames"]
        )
    )
    report[file] = {
        "sha256": hashlib.sha256(p.read_bytes()).hexdigest(),
        "bytes": p.stat().st_size,
        "frames": len(frames),
        "distinct": len(set(frames)),
        "seconds": len(frames) / 10,
        "size": [880, 508],
        "fps": 10,
        "silent": True,
    }
(Q / "media.json").write_text(json.dumps(report, indent=2) + "\n")
print(report)
