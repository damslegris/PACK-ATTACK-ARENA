"""Decode the complete MP4, not just its header; bind it to the frame log."""
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys

video, trace, receipt = map(Path, sys.argv[1:])
film = json.loads(trace.read_text())
output = subprocess.check_output([
    os.environ.get('FFMPEG', 'ffmpeg'), '-nostdin', '-v', 'error', '-xerror',
    '-i', str(video), '-map', '0:v:0', '-an', '-f', 'framemd5', '-'], text=True)
headers = [line for line in output.splitlines() if line.startswith('#')]
assert any('dimensions 0: 896x504' in h for h in headers)
assert any('tb 0: 1/10' in h for h in headers)
frames = [line.split(',')[-1].strip() for line in output.splitlines() if line and not line.startswith('#')]
assert len(frames) == film['frames'] == len(film['rows'])
assert len(set(frames)) > .90 * len(frames)
report = dict(sha256=hashlib.sha256(video.read_bytes()).hexdigest(), bytes=video.stat().st_size,
              decodedFrames=len(frames), distinctDecodedPictures=len(set(frames)), seconds=film['seconds'],
              viewport=film['viewport'], frameRate=10, silent=True)
receipt.write_text(json.dumps(report, indent=2) + '\n')
print(json.dumps(report))
