"""Ray cast the actual GLB wall at every unique exported pasta point (glTF Y up).
Use the outermost side, then the local bottom separately: a concave punt can
intersect an axis-out ray BEFORE the pasta even begins."""

import bpy, json, sys
from pathlib import Path
from mathutils import Vector
from mathutils.bvhtree import BVHTree

R = Path(__file__).resolve().parents[2]
p = R / "assets/models/manufacture09/corps_04.glb"
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(p))
points = set()
wall = []
faces = []
for obj in bpy.context.scene.objects:
    if obj.type != "MESH":
        continue
    g = obj.data
    old = len(wall)
    wall.extend([obj.matrix_world @ v.co for v in g.vertices])
    g.calc_loop_triangles()
    for f in g.loop_triangles:
        name = g.materials[f.material_index].name
        if name.startswith(("Mat_Glass_Clear", "Mat_Glass_Rim")):
            faces.append(tuple(old + i for i in f.vertices))
        if name.startswith(("Blé dur", "Tomate", "Épinard", "Semoule")):
            points.update(tuple(wall[old + i]) for i in f.vertices)
assert len(points) > 10000 and faces
tree = BVHTree.FromPolygons(wall, faces, all_triangles=True)
margins = []
heights = []
for x, y, z in points:
    ray = Vector((x, y, 0))
    u = ray.normalized()
    hit = tree.ray_cast(Vector((0, 0, z)) + u, -u, 2)[3]
    foot = tree.ray_cast(Vector((x, y, -1)), Vector((0, 0, 1)), 2.3)[0]
    assert hit is not None and foot is not None, (x, y, z)
    margins.append(1 - hit - ray.length)
    heights.append(z - foot.z)
report = dict(
    file=str(p.relative_to(R)),
    uniquePoints=len(points),
    minimumRadialClearanceM=min(margins),
    minimumBottomClearanceM=min(heights),
    outside=sum(min(a, b) < 0 for a, b in zip(margins, heights)),
    method="Imported GLB, Z up. Exterior-in radial ray at each actual height plus upward ray against the bottom at each XY. Distances to outer glass, not minimum wall thickness.",
)
Path(sys.argv[1]).write_text(json.dumps(report, indent=2) + "\n")
assert not report["outside"], report
