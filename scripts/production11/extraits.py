"""Supply exactly the requested frames; never probe past the end of a cut."""

import os, subprocess, sys
from pathlib import Path

out = Path(sys.argv[1])
roll = out / "cadres"
for name, start, end in [("depart", 4, 36), ("tri", 273, 295)]:
    images = b"".join(
        (roll / f"{i:04}.jpg").read_bytes() for i in range(start, end + 1)
    )
    subprocess.run(
        [
            os.environ["FFMPEG"],
            "-loglevel",
            "error",
            "-y",
            "-f",
            "image2pipe",
            "-vcodec",
            "mjpeg",
            "-framerate",
            "10",
            "-i",
            "pipe:0",
            "-an",
            "-c:v",
            "libx264",
            "-threads",
            "2",
            "-preset",
            "veryfast",
            "-crf",
            "19",
            "-pix_fmt",
            "yuv420p",
            "-movflags",
            "+faststart",
            str(out / f"{name}.mp4"),
        ],
        input=images,
        check=True,
    )
