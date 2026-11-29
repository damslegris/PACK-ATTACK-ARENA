"""Create the editable hero 330 mL can and an exact game-ready GLB export.

The wall is an authored open shell. Separate formed closures make a true
retaining channel, double seam, tear-panel score, rivet and pierced pull-tab.
Run with Blender 5 in background mode, after generating the optional print atlas.
"""
from math import atan2, cos, pi, radians, sin, sqrt, tau
from pathlib import Path

import bpy
from mathutils import Matrix, Vector
from numpy import arange, cos as np_cos, empty, pi as np_pi, sin as np_sin

ROOT = Path(__file__).resolve().parents[2]
SOURCE = Path(__file__).resolve().parent
SIDE_COUNT = 96
# Both end seams are perpendicular to the axis of the drawn body.
LID_FRAME = Matrix.Identity(4)


def assembly(name):
    collection = bpy.data.collections.new(name)
    bpy.context.scene.collection.children.link(collection)
    return collection


def material(name, rgb, metallic, roughness, anisotropy=0, coat=0, finish=.22):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*rgb, 1)
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = (*rgb, 1)
    shader.inputs["Metallic"].default_value = metallic
    shader.inputs["Roughness"].default_value = roughness
    shader.inputs["Anisotropic"].default_value = anisotropy
    shader.inputs["Coat Weight"].default_value = coat
    shader.inputs["Coat Roughness"].default_value = finish
    shader.inputs["IOR"].default_value = 1.49
    return mat


def printed_surface():
    mat = material("Mat_Body_Wrap · printed lacquer over drawn aluminium",
                   (1, 1, 1), .24, .26, coat=.64, finish=.20)
    shader = mat.node_tree.nodes.get("Principled BSDF")
    image = bpy.data.images.load(str(ROOT / "assets/textures/skins/skin_01_hero08.png"),
                                 check_existing=True)
    image.pack()
    ink = mat.node_tree.nodes.new("ShaderNodeTexImage")
    ink.name = "Editable packaging print"
    ink.label = "Plate 01 • front and rear print"
    ink.image = image
    ink.location = (-610, 290)
    mat.node_tree.links.new(ink.outputs["Color"], shader.inputs["Base Color"])
    return mat


def mill_map():
    """Packed tangent-space microridges follow the circular milling direction."""
    size = 256
    # The amplitude is in tangent-normal space, not a painted reflection line.
    v = arange(size)[:, None] / size
    u = arange(size)[None, :] / size
    slopes = (.085 * np_sin(2*np_pi * (56*v + .25*np_sin(2*np_pi*2*u))) +
              .028 * np_cos(2*np_pi * (83*v + .17*np_cos(2*np_pi*5*u))))
    pixels = empty((size, size, 4), dtype="float32")
    pixels[:, :, 0] = .5
    pixels[:, :, 1] = .5 + slopes
    pixels[:, :, 2] = .5 + .5 * (1 - (2*slopes)**2)**.5
    pixels[:, :, 3] = 1
    image = bpy.data.images.new("Aluminium fine concentric milling", size, size)
    image.colorspace_settings.name = "Non-Color"
    image.pixels.foreach_set(pixels.ravel())
    image.pack()
    return image


def apply_mill(mat, image, strength):
    graph = mat.node_tree
    node = graph.nodes.new("ShaderNodeTexImage")
    node.image = image
    node.label = "Concentric press-tool microstructure"
    node.location = (-640, -120)
    normal = graph.nodes.new("ShaderNodeNormalMap")
    normal.inputs["Strength"].default_value = strength
    normal.location = (-335, -120)
    graph.links.new(node.outputs["Color"], normal.inputs["Color"])
    graph.links.new(normal.outputs["Normal"], graph.nodes.get("Principled BSDF").inputs["Normal"])


def mesh(collection, name, vertices, faces, slots, uv_faces, face_materials=None):
    data = bpy.data.meshes.new(name)
    data.from_pydata(vertices, [], faces)
    data.validate()
    data.update()
    obj = bpy.data.objects.new(name, data)
    collection.objects.link(obj)
    for material_slot in slots:
        data.materials.append(material_slot)
    uv = data.uv_layers.new(name="Production UV")
    for index, polygon in enumerate(data.polygons):
        polygon.use_smooth = True
        if face_materials:
            polygon.material_index = face_materials[index]
        for loop_index, co in zip(polygon.loop_indices, uv_faces[index]):
            uv.data[loop_index].uv = co
    return obj


def loft(collection, name, rings, slots, assignments=None):
    """Continuous quad-strip loft with explicit seam-safe manufacturing UVs."""
    count = len(rings[0])
    vertices = [co for ring in rings for co in ring]
    faces, uv_faces, face_materials = [], [], []
    for row in range(len(rings) - 1):
        for col in range(count):
            a, b = row * count, (row + 1) * count
            side = (col + 1) % count
            faces.append((a+col, a+side, b+side, b+col))
            u0, u1 = col / count, (col+1) / count
            v0, v1 = row / (len(rings)-1), (row+1) / (len(rings)-1)
            uv_faces.append(((u0,v0),(u1,v0),(u1,v1),(u0,v1)))
            face_materials.append(assignments[row] if assignments else 0)
    return mesh(collection, name, vertices, faces, slots, uv_faces, face_materials)


def circular_loft(collection, name, profile, slots, transform=None, center=(0., 0.), count=SIDE_COUNT):
    rings = []
    for radius, z, _ in profile:
        ring = []
        for step in range(count):
            theta = step * tau / count - pi
            p = Vector((center[0] + radius*cos(theta), center[1] + radius*sin(theta), z))
            ring.append(tuple(transform @ p if transform is not None else p))
        rings.append(ring)
    return loft(collection, name, rings, slots, [row[2] for row in profile])


def smoothstep(lo, hi, value):
    t = min(1., max(0., (value-lo)/(hi-lo)))
    return t*t*(3-2*t)


def shell(collection, ink):
    # The central profile is cylindrical; the neck and standing chime account
    # for the only changes in radius. Rotational symmetry keeps the lid level.
    section = [
        (.271,.044),(.274,.049),(.285,.059),(.303,.074),(.322,.093),
        (.336,.111),(.342,.135),(.342,.163),(.342,.205),(.342,.340),
        (.342,.500),(.342,.660),(.342,.806),(.342,.847),(.342,.866),
        (.340,.883),(.335,.902),(.323,.922),(.305,.941),(.291,.953),
        (.285,.964),(.282,.972),(.2815,.978),
    ]
    rings = [[(radius*cos(theta), radius*sin(theta), height)
              for theta in (k*tau/SIDE_COUNT - pi for k in range(SIDE_COUNT))]
             for radius, height in section]
    obj = loft(collection, "Drawn cylindrical wall and neck", rings, [ink])
    layer = obj.data.uv_layers.active
    for face in obj.data.polygons:
        row = face.index // SIDE_COUNT
        normalized_low = (section[row][1]-.043)/.934
        normalized_high = (section[row+1][1]-.043)/.934
        for i, loop_index in enumerate(face.loop_indices):
            layer.data[loop_index].uv.y = normalized_low if i < 2 else normalized_high
    subdiv = obj.modifiers.new("Drawn shoulder • continuous subdivision surface", 'SUBSURF')
    subdiv.levels = subdiv.render_levels = 1
    subdiv.uv_smooth = 'PRESERVE_BOUNDARIES'
    return obj


def foot(collection, alloy, brushed):
    return circular_loft(collection, "Bottom end • convex dome and standing chime", [
        (.0002,.052,1),(.065,.052,1),(.136,.042,1),(.191,.028,1),
        (.214,.018,1),(.226,.010,0),(.235,.003,0),(.246,0,0),
        (.255,.001,0),(.265,.007,0),(.273,.017,0),(.275,.027,0),
        (.275,.039,0),(.271,.046,0),(.270,.048,0)
    ], [alloy,brushed])


def end_seam(collection, alloy, brushed, dark):
    return circular_loft(collection, "Top end • rolled double seam and countersink", [
        (.281,.954,1),(.285,.960,1),(.286,.968,1),(.292,.972,0),
        (.300,.977,0),(.304,.986,0),(.3035,.994,0),(.300,1.000,0),
        (.294,1.004,0),(.286,1.004,0),(.278,1.001,0),(.272,.995,0),
        (.270,.984,1),(.266,.977,1),(.261,.970,2),(.254,.967,1),
        (.245,.971,1),(.240,.975,1),(.238,.976,1),
    ], [alloy,brushed,dark], LID_FRAME)


def top_skin(collection, brushed, score, enamel):
    # True scored opening offset toward the front of the panel. A ruled patch
    # surrounds the asymmetrical teardrop and joins the rolled end channel.
    cx, cy, disk_radius = .005, -.109, .240
    rings = [[] for _ in range(12)]
    for step in range(SIDE_COUNT):
        a = step*tau/SIDE_COUNT - pi
        x, y = cos(a), sin(a)
        b = cx*x + cy*y
        outer = -b + sqrt(b*b + disk_radius*disk_radius-cx*cx-cy*cy)
        inner = .078 * (1. + .23*y + .06*cos(2*a))
        for ring_id, (interpolation, z) in enumerate([
            (-.98,.964),(-.62,.963),(-.23,.962),(-.09,.962),(-.035,.964),
            (0,.969),(.015,.975),(.035,.976),(.21,.976),(.50,.978),
            (.76,.977),(1,.976)
        ]):
            r = inner + (outer-inner)*interpolation if interpolation >= 0 else inner*(1+interpolation)
            # Slightly raised metallic tear-panel inside the milled score.
            px, py = cx + r*x*.995, cy + r*y*(1.07 if interpolation < .035 else 1)
            if interpolation > .035:
                angle = atan2(py, px)
                rounding = smoothstep(.5,1,interpolation)
                px = (1-rounding)*px + rounding*disk_radius*cos(angle)
                py = (1-rounding)*py + rounding*disk_radius*sin(angle)
            rings[ring_id].append(tuple(LID_FRAME @ Vector((px, py, z))))
    return loft(collection, "Opening • pressed teardrop blank and recessed score", rings[::-1],
                [brushed,score,enamel], [0,0,0,0,0,1,1,2,2,2,2])


def catmull(points, divisions):
    for i in range(len(points)):
        a,b,c,d = (Vector(points[(i+off)%len(points)]) for off in (-1,0,1,2))
        for j in range(divisions):
            t = j / divisions
            yield .5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(d-a+3*b-3*c)*t*t*t)


def pull_tab(collection, alloy, brushed):
    # The nose lifts the scored blank; the broad rear aperture has radiused
    # thumb contact. Ring loop and rivet boss remain separately editable parts.
    outlines = [
        [(.065,.056),(.076,.099),(.053,.144),(0,.162),(-.056,.142),(-.070,.104),
         (-.064,.053),(-.036,.022),(-.026,-.049),(0,-.068),(.028,-.048),(.036,.019)],
        [(.037,.071),(.047,.102),(.035,.127),(0,.135),(-.033,.122),(-.044,.101),
         (-.036,.072),(-.023,.060),(-.013,.055),(0,.055),(.011,.057),(.024,.060)],
    ]
    outer = list(catmull(outlines[0],6))
    inner = list(catmull(outlines[1],6))
    rings = []
    yaw = Matrix.Rotation(radians(13), 4, 'Z')
    local_frame = LID_FRAME @ yaw
    for blend, height in [(0,.994),(.034,1.002),(.15,1.008),(.37,1.009),
                           (.72,1.008),(.91,1.005),(1,1.000),(1,.995),
                           (.93,.994),(.34,.991),(.10,.991),(0,.994)]:
        ring = []
        for exterior, aperture in zip(outer, inner):
            p = exterior.lerp(aperture, blend)
            # Ends follow the press sag; aperture leans upward at the tail.
            z = height + p.y*.072 - .0015*(p.x/.075)**2
            ring.append(tuple(local_frame @ Vector((p.x, p.y, z))))
        rings.append(ring)
    tab = loft(collection, "Pierced pull tab • thumb loop and opener nose", rings, [alloy,brushed],
               [0,0,0,1,0,0,0,0,1,1,0])
    rivet = circular_loft(collection, "Embossed rivet • upset collar and domed head", [
        (.023,.985,1),(.026,.990,0),(.026,1.000,0),(.023,1.005,0),(.018,1.010,0),
        (.009,1.012,0),(.0002,1.012,0),
    ], [alloy,brushed], local_frame, center=(0.,-.005), count=48)
    return tab, rivet


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    inks = assembly("01 / Drawn and printed can shell")
    buckle = assembly("02 / Rolled feet and top-end seams")
    function = assembly("03 / Scored end, forged tab and retaining rivet")
    ink = printed_surface()
    alloy = material("Mat_Hero08_Aluminum rolled bright edge", (.73,.78,.84), .96, .188, coat=.17, finish=.18)
    brushed = material("Mat_Hero08_Aluminum uncoated end stock", (.50,.56,.61), .90, .273, anisotropy=.28)
    score = material("Mat_Hero08_Score carved edge and groove", (.037,.042,.051), .77, .35)
    blank = material("Mat_Hero08_Aluminum residual tear panel", (.28,.31,.35), .88, .22, anisotropy=.22)
    mill = mill_map()
    apply_mill(brushed, mill, .31)
    apply_mill(blank, mill, .24)
    shell(inks, ink)
    foot(buckle, alloy, brushed)
    end_seam(buckle, alloy, brushed, score)
    top_skin(function, brushed, score, blank)
    pull_tab(function, alloy, brushed)

    scene = bpy.context.scene
    scene.unit_settings.system = 'METRIC'
    scene["Face artwork"] = "u=.25 and u=.75; same UV contract as the four supported runtime skins"
    scene["Play alignment"] = "Z up, origin at ground contact, original can accessory height untouched"

    bpy.context.preferences.filepaths.save_version = 0
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type == 'VIEW_3D':
                area.spaces.active.region_3d.view_distance = 2.4
                area.spaces.active.region_3d.view_location = (0,0,.50)
                area.spaces.active.shading.color_type = 'MATERIAL'
    bpy.ops.file.pack_all()
    bpy.ops.wm.save_as_mainfile(filepath=str(SOURCE / "hero_can.blend"), compress=True)
    bpy.ops.export_scene.gltf(
        filepath=str(ROOT / "assets/models/char_01_can_hero08.glb"), export_format="GLB",
        export_yup=True, export_apply=True, export_texcoords=True, export_normals=True,
        export_tangents=True, export_materials='EXPORT', export_image_format='AUTO',
    )


if __name__ == "__main__":
    main()
