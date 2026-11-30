from pathlib import Path
import json, subprocess, hashlib, re, os

D = Path(__file__).resolve().parents[2] / "review/production10"
lib = {}
for p in sorted((D / "films").glob("*.mp4")):
    t = subprocess.run(
        [
            os.environ.get("FFMPEG", "ffmpeg"),
            "-hide_banner",
            "-i",
            str(p),
            "-f",
            "null",
            "-",
        ],
        stderr=subprocess.PIPE,
        check=True,
        text=True,
    ).stderr
    sz = re.search(r"Video:.*? (\d{2,4})x(\d{2,4})", t)
    tm = re.search(r"Duration: (\d+):(\d+):([\d.]+)", t)
    frames = re.findall(r"frame=\s*(\d+)", t)
    assert sz and tm and frames and not "Audio: " in t
    h, m, s = tm.groups()
    lib[str(p.relative_to(D))] = {
        "sha256": hashlib.sha256(p.read_bytes()).hexdigest(),
        "bytes": p.stat().st_size,
        "frames": int(frames[-1]),
        "dimensions": list(map(int, sz.groups())),
        "seconds": int(h) * 3600 + int(m) * 60 + float(s),
    }
assert len(lib) == 7, len(lib)
(D / "qa/media.json").write_text(json.dumps(lib, indent=2) + "\n")
