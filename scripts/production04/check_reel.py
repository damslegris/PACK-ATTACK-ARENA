import hashlib
import json
import os
import subprocess
import sys
from pathlib import Path

video, record, out = map(Path, sys.argv[1:])
r = json.loads(record.read_text())
raw = subprocess.check_output(
    [
        os.environ.get("FFMPEG", "ffmpeg"),
        "-v",
        "error",
        "-xerror",
        "-i",
        str(video),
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
    s.split(",")[-1].strip() for s in raw.splitlines() if s and not s.startswith("#")
]
assert "#dimensions 0: 896x504" in raw and "#tb 0: 1/12" in raw
assert (
    len(frames) == sum(len(v["frames"]) for v in r["rows"]) == 160
    and len(set(frames)) > 155
)
assert all(
    not v["frames"][0]["contact"] and v["frames"][-1]["contact"] for v in r["rows"]
)
out.write_text(
    json.dumps(
        dict(
            sha256=hashlib.sha256(video.read_bytes()).hexdigest(),
            bytes=video.stat().st_size,
            decodedFrames=len(frames),
            distinct=len(set(frames)),
            seconds=len(frames) / 12,
            viewport=[896, 504],
            fps=12,
            silent=True,
        ),
        indent=2,
    )
    + "\n"
)
