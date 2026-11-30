"""Open the editable masters in Blender; do not resave or pack any files."""

from pathlib import Path
import sys, json, bpy

R = Path(__file__).resolve().parents[2]
rows = []
for p in sorted((R / "blender/production09/masters").glob("*.blend")):
    bpy.ops.wm.open_mainfile(filepath=str(p))
    meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    imgs = []
    for im in bpy.data.images:
        if im.source != "FILE" or not im.filepath:
            continue
        target = Path(bpy.path.abspath(im.filepath)).resolve()
        assert (
            im.filepath.startswith("//")
            and target.is_file()
            and (R / "assets/textures/manufacture09") in target.parents
        ), (p, im.name, im.filepath)
        imgs.append(str(target.relative_to(R)))
    if p.stem.startswith("corps"):
        expected = {
            f"assets/textures/manufacture09/estampe_{p.stem[-2:]}_{i}.webp"
            for i in range(4)
        }
        assert set(imgs) == expected
        assert any(o.data.uv_layers for o in meshes)
    assert meshes
    rows.append(dict(master=p.name, meshes=len(meshes), images=imgs))
assert len(rows) == 7
Path(sys.argv[1]).write_text(
    json.dumps({"blender": bpy.app.version_string, "opened": rows}, indent=2) + "\n"
)
