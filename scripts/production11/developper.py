"""Pack the 2D CubeUV and the constant-resolution octahedral roughness slices.
Opaque lossless PNG carries sqrt(linear / 6). Row zero stays texture row zero.
Usage: python developper.py /tmp/sonde"""
import json, sys
from pathlib import Path
from PIL import Image

out = Path(__file__).resolve().parents[2] / 'assets/art/client11'
out.mkdir(exist_ok=True)
for name in ('cube', 'octa'):
    root = Path(sys.argv[1]); spec = json.loads((root/(name+'.json')).read_text())
    data = Image.frombytes('RGBA', (spec['width'], spec['height']), (root/(name+'.rgba')).read_bytes()).convert('RGB')
    assert all(lo < 80 and hi > 70 for lo, hi in data.getextrema()), data.getextrema()
    data.save(out/(name+'.png'), optimize=True)
