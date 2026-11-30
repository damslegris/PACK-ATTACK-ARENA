"""Read-only audit of the editable master AND the live package it represents."""

import bpy, json, struct, hashlib, sys
from pathlib import Path

R = Path(__file__).resolve().parents[2]
master = R / "blender/production10/sachet.blend"
bpy.ops.wm.open_mainfile(filepath=str(master))
images = []
for i in bpy.data.images:
    if i.source != "FILE" or not i.filepath:
        continue
    assert i.filepath.startswith("//") and Path(bpy.path.abspath(i.filepath)).is_file()
    images.append(i.filepath)
assert len(images) == 4 and len(set(images)) == 4
raw = (R / "assets/models/jour10/corps_06.glb").read_bytes()
n = struct.unpack_from("<I", raw, 12)[0]
g = json.loads(raw[20 : 20 + n])
keys = [
    k.name
    for o in bpy.context.scene.objects
    if o.type == "MESH" and o.data.shape_keys
    for k in o.data.shape_keys.key_blocks
]
prims = [p for m in g["meshes"] for p in m["primitives"]]
assert keys and all(
    "TEXCOORD_0" in p["attributes"]
    for p in prims
    if g["materials"][p["material"]]["name"].startswith("Mat_Body_Wrap")
)
assert any(p.get("targets") for p in prims)
from PIL import Image

portraits = []
for p in sorted((R / "assets/art/day10/portraits").glob("*.webp")):
    im = Image.open(p)
    assert (
        im.size == (256, 284)
        and im.mode == "RGBA"
        and im.getchannel("A").getextrema() == (0, 255)
    )
    portraits.append(
        dict(file=p.name, sha256=hashlib.sha256(p.read_bytes()).hexdigest())
    )
assert len(portraits) == len({v["sha256"] for v in portraits}) == 24
Path(sys.argv[1]).write_text(
    json.dumps(
        dict(
            master=hashlib.sha256(master.read_bytes()).hexdigest(),
            images=images,
            shapes=keys,
            primitives=len(prims),
            morphs=sum(bool(p.get("targets")) for p in prims),
            faces=sum(g["accessors"][p["indices"]]["count"] // 3 for p in prims),
            portraits=portraits,
        ),
        indent=2,
    )
    + "\n"
)
