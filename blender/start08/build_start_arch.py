#!/usr/bin/env python3
"""Build the TRI OR DIE portal as a welded steel armature with formed cladding.

Use Blender in background mode. Coordinates are metres; the game places the
front-facing glTF assembly at (0, 0, -6.65), without scaling. Crown and aperture
are independently drawn profiles, with separate station splits for the skins.
"""
from argparse import ArgumentParser
from math import ceil, pi
from pathlib import Path
import sys

import bmesh
import bpy
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from build_descent_receiving import bake_contact, finished_surface, join_by_material, rgb, surface

ROOT = Path(__file__).resolve().parents[2]
LIB = ROOT / "assets"
FRONT = -2.03
FONT = LIB / "fonts/Kanit-BlackItalic.ttf"

# Each quartet defines one cubic tooling profile. The convex fore edge expands
# toward the base, while the clear inner wall is plumb to simplify lining.
OUTSIDE = [
    [(-10.92,.12), (-10.91,.81), (-10.88,1.60), (-10.82,2.30)],
    [(-10.82,2.30), (-10.78,3.12), (-10.68,4.03), (-10.55,4.93)],
    [(-10.55,4.93), (-10.50,5.39), (-10.40,6.12), (-10.28,6.71)],
    [(-10.28,6.71), (-9.91,9.27), (-8.53,10.68), (-6.87,10.68)],
]
INSIDE = [
    [(-8.14,.12), (-8.14,.81), (-8.14,1.59), (-8.14,2.30)],
    [(-8.14,2.30), (-8.14,3.12), (-8.14,4.04), (-8.14,4.93)],
    [(-8.14,4.93), (-8.14,5.45), (-8.14,6.23), (-8.14,6.77)],
    [(-8.14,6.77), (-8.14,7.31), (-7.38,7.84), (-6.47,7.84)],
]
STATIONS = 9


def outline(profile, station):
    if station > 5:
        x, y = outline(profile, STATIONS - station)
        return -x, y
    if station >= 4:
        x, y = profile[-1][-1]
        return (1 - 2*(station-4)) * x, y
    segment = int(station)
    t = station - segment
    s = 1-t
    a, b, c, d = profile[segment]
    return tuple(s**3*p + 3*s*s*t*q + 3*s*t*t*r + t**3*w for p,q,r,w in zip(a,b,c,d))


def patch_point(station, radial, depth):
    ix, iz = outline(INSIDE, station)
    ox, oz = outline(OUTSIDE, station)
    return (ix + (ox-ix)*radial, depth, iz + (oz-iz)*radial)


def group(name):
    collection = bpy.data.collections.new(name)
    bpy.context.scene.collection.children.link(collection)
    return collection


def mesh(group, name, verts, faces, mat, uv=None, smooth=True):
    data = bpy.data.meshes.new(name)
    data.from_pydata(verts, [], faces)
    data.update()
    bm = bmesh.new()
    bm.from_mesh(data)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(data)
    bm.free()
    obj = bpy.data.objects.new(name, data)
    group.objects.link(obj)
    data.materials.append(mat)
    layer = data.uv_layers.new(name="Tooling UV")
    for polygon in data.polygons:
        polygon.use_smooth = smooth
        axis = max(range(3), key=lambda i: abs(polygon.normal[i]))
        u, v = ((1,2),(0,2),(0,1))[axis]
        for i in polygon.loop_indices:
            vertex = data.loops[i].vertex_index
            coords = data.vertices[vertex].co
            layer.data[i].uv = uv[vertex] if uv else (coords[u]/2.7, coords[v]/2.7)
    return obj


def bevel(obj, width, segments=3, weighted=True):
    mod = obj.modifiers.new("Radii de formage", "BEVEL")
    mod.width = width
    mod.segments = segments
    mod.limit_method = "ANGLE"
    mod.angle_limit = .35
    mod.harden_normals = True
    if weighted:
        normal = obj.modifiers.new("Normales de fabrication", "WEIGHTED_NORMAL")
        normal.weight = 50
        normal.keep_sharp = True


def shell(collection, name, first, last, section, material, thickness_bevel=0):
    # Use support rings as part of the tooling profile instead of an automatic
    # uniform chamfer on the structural envelope. Keep the crown's long spans
    # simple and subdivide the formed corners more densely.
    cuts = [first]
    for whole in range(int(first), ceil(last)):
        left, right = max(first, whole), min(last, whole+1)
        count = ceil((right-left)*(44 if whole in (3, 5) else 14))
        cuts.extend(left + (right-left)*i/count for i in range(1,count+1))
    n = len(section)
    verts = [patch_point(t,r,y) for t in cuts for r,y in section]
    length = 0
    uv = []
    for i, t in enumerate(cuts):
        center = Vector(patch_point(t,.5,0))
        length += (center - previous).length if i else 0
        uv.extend((length/2.7, (r*2.5 + y*.22)/2.7) for r,y in section)
        previous = center
    faces = [tuple(range(n)), tuple(reversed(range(len(verts)-n, len(verts))))]
    for row in range(len(cuts)-1):
        a, b = row*n, (row+1)*n
        for i in range(n):
            j = (i+1)%n
            faces.append((a+i,b+i,b+j,a+j))
    obj = mesh(collection,name,verts,faces,material,uv)
    if thickness_bevel:
        bevel(obj,thickness_bevel)
    return obj


def block(collection, name, position, dims, mat, radius=.04):
    x, y, z = (d*.5 for d in dims)
    vertices = [(-x,-y,-z),(x,-y,-z),(x,y,-z),(-x,y,-z),
                (-x,-y,z),(x,-y,z),(x,y,z),(-x,y,z)]
    faces = [(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]
    obj = mesh(collection,name,vertices,faces,mat)
    obj.location = position
    if radius:
        bevel(obj,radius)
    return obj


def rivet(collection, name, p, radius, depth, mat, axis="FRONT", sides=12):
    objects = set(bpy.data.objects)
    bpy.ops.mesh.primitive_cylinder_add(vertices=sides, radius=radius, depth=depth, location=p,
                                       rotation=(pi*.5,0,0) if axis=="FRONT" else (0,0,0))
    obj = (set(bpy.data.objects) - objects).pop()
    previous = tuple(obj.users_collection)
    collection.objects.link(obj)
    for linked in previous:
        linked.objects.unlink(obj)
    obj.name = name
    obj.data.materials.append(mat)
    for poly in obj.data.polygons:
        poly.use_smooth = True
    bevel(obj,min(.013, radius*.23),2)
    return obj


def inlay(collection, name, outline, depth, thickness, mat, edge=.01):
    n = len(outline)
    vertices = [(x,depth+d,z) for d in (0,thickness) for x,z in outline]
    faces = [tuple(range(n)), tuple(reversed(range(n,2*n)))]
    faces.extend((i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n))
    obj = mesh(collection,name,vertices,faces,mat)
    bevel(obj,edge)
    return obj


def mark(collection, pale, yellow):
    font = bpy.data.fonts.load(str(FONT), check_existing=True)
    text = bpy.data.curves.new("Lettrage maîtresse", "FONT")
    text.body = "TRI OR DIE"
    text.align_x = "CENTER"
    text.align_y = "CENTER"
    text.font = font
    text.size = 2.1
    text.extrude = .026
    text.bevel_depth = .012
    text.bevel_resolution = 3
    text.resolution_u = 12
    obj = bpy.data.objects.new("Lettres moulées · TRI OR DIE", text)
    collection.objects.link(obj)
    bpy.context.view_layer.update()
    obj.scale = (9.30/obj.dimensions.x, 1.49/obj.dimensions.y, 1)
    obj.location = (0,FRONT-.044,9.44)
    obj.rotation_euler.x = pi*.5
    text.materials.append(pale)

    chevron = [(0,-.61),(.50,-.61),(1.09,0),(.50,.61),(0,.61),(.553,0)]
    for sign in (-1,1):
        for offset in (0,.92):
            outline = [(sign*(6.64+offset-x),9.42+z) for x,z in chevron]
            inlay(collection,"Chevron de guidage en émail",outline,FRONT-.037,.037,yellow,.012)
    block(collection,"Filet émaillé sous le mot-symbole",(0,FRONT-.036,8.44),
          (9.14,.052,.155),yellow,.016)
    return obj


def pocket(collection, tools, face, side, z, width, height, dark, louvers, lip, cutter_mat):
    x = side*9.26
    y = FRONT + .18 if z > 2 else -1.70
    cutter = block(tools,"Outil de découpe de cassette",(x,y-.025,z),
                   (width+.12,.91,height+.10),cutter_mat,.055)
    cutter.display_type="WIRE"
    cutter.hide_render=True
    mod = face.modifiers.new("Perçage embouti de la cassette", "BOOLEAN")
    mod.operation = "DIFFERENCE"
    mod.solver = "EXACT"
    mod.object = cutter

    block(collection,"Fond noir du conduit",(x,y+.17,z),(width+.05,.07,height+.07),dark,.035)
    # The turned sheet-metal lip sits into the Boolean opening, revealing the
    # shadowed depth behind the blades rather than a printed vent texture.
    for direction in (-1,1):
        block(collection,"Lèvre latérale de ventilation",(x+direction*(width*.5-.035),y-.083,z),
              (.070,.21,height+.067),lip,.022)
        block(collection,"Lèvre horizontale de ventilation",(x,y-.073,z+direction*height*.5),
              (width,.20,.061),lip,.018)
    rows = 5 if z > 2 else 6
    pitch = height / (rows+1)
    for i in range(rows):
        blade = block(collection,"Lame inclinée du conduit",(x,y-.032,z+(i-(rows-1)*.5)*pitch),
                      (width-.13,.16,.058),louvers,.018)
        blade.rotation_euler.x = .42
    return cutter


def build():
    main = group("01 · Ossature mécano-soudée")
    cladding = group("02 · Tôlerie galbée et interfaces")
    services = group("03 · Ventilation et accès")
    lights = group("04 · Signalétique et luminaire")
    hardware = group("05 · Fixations et soubassements")
    cutters = group("OUTILS · Découpes paramétriques")
    deep = finished_surface("Vert émeraude · peinture poudre",0x008760,.16,.31,"enamel",417)
    crown = finished_surface("Vert émeraude · retour de formage",0x006D57,.18,.36,"enamel",231)
    throat = finished_surface("Miroir intérieur du portique · émail vert",0x087861,.28,.36,"enamel",93)
    graphite = finished_surface("Acier graphite · peint sous-bassement",0x37434D,.31,.44,"enamel",55)
    brushed = finished_surface("Aluminium usiné · satin",0xABB7B3,.81,.30,"brush",132)
    yellow = finished_surface("Jaune sécurité · pare-chocs",0xFFD018,.06,.38,"enamel",84)
    pale = surface("Lettrage céramique ivoire",0xF7F5EE,.05,.30)
    graphic = surface("Jaune de signalétique",0xFFE617,.03,.32)
    rubber = surface("Joints compressibles",0x142626,0,.73)
    dark = surface("Cavités du portique",0x132524,.10,.55)
    bronze = surface("Vis anodisées · champagne",0xE8A62C,.54,.26)
    lens = surface("Diffuseur opalin chaud",0xFFF1C7,.08,.22)
    lamp = lens.node_tree.nodes.get("Principled BSDF")
    lamp.inputs["Emission Color"].default_value = (*rgb(0xFFDE97),1)
    lamp.inputs["Emission Strength"].default_value = 3.1

    shell(main,"Cadre-caisson · semelles laminées",0,9,
          ((.045,-1.57),(.14,-1.70),(.85,-1.70),(.97,-1.46),(.97,1.61),
           (.86,1.78),(.11,1.78),(.05,1.53)),graphite,.043)
    shell(cladding,"Couronne roulée avec rive de protection",.34,8.66,
          ((.935,-1.85),(.986,-1.76),(1,-1.53),(1,1.49),(.987,1.68),
           (.949,1.82),(.897,1.79),(.949,1.57),(.959,-1.51),(.899,-1.71)),
          crown,.027)
    shell(cladding,"Intrados retroussé à rayon large",.25,8.75,
          ((.118,-1.93),(.058,-1.88),(.018,-1.71),(0,-1.41),(0,1.37),(.029,1.57),
           (.086,1.68),(.149,1.63),(.08,1.37),(.071,-1.27),(.155,-1.64)),throat,.021)

    face_section = ((.060,-1.68),(.079,-1.84),(.120,-1.976),(.174,FRONT),
                    (.840,FRONT),(.909,-1.990),(.955,-1.889),(.973,-1.714),
                    (.945,-1.586),(.068,-1.585))
    frames = [
        (1.036,1.98,"Montant ouest · panneau ventilé"),
        (2.014,3.96,"Jambage courbe ouest · embouti extérieur"),
        (3.979,5.021,"Poutre signalétique · capot principal"),
        (5.04,6.986,"Jambage courbe est · embouti extérieur"),
        (7.02,7.964,"Montant est · panneau ventilé"),
    ]
    faces = [shell(cladding,name,a,b,face_section,deep) for a,b,name in frames]

    boot_section = ((.037,-1.53),(.053,-1.75),(.090,-1.907),(.147,-1.968),
                    (.833,-1.968),(.958,-1.89),(.989,-1.72),(.989,1.57),(.931,1.788),
                    (.086,1.788),(.037,1.55))
    belt_section = ((.008,-1.55),(.043,-1.802),(.105,-1.974),(.158,-2.032),
                    (.876,-2.032),(.958,-1.994),(.999,-1.802),(.999,1.53),
                    (.935,1.79),(.080,1.79),(.008,1.56))
    boots = []
    for lo,hi in [(0,.704),(8.296,9)]:
        boots.append(shell(cladding,"Sabot porteur · fonte graphite",lo,hi,boot_section,graphite))
    for lo,hi in [(.705,1.094),(7.906,8.295)]:
        shell(cladding,"Ceinture pare-chocs enveloppante",lo,hi,belt_section,yellow,.024)

    for i, (a,b,_) in enumerate(frames):
        for s in (a+.052,b-.061):
            for radial in (.225,.80):
                x,_,z=patch_point(s,radial,FRONT)
                rivet(hardware,"Axe quart de tour encastré",(x,FRONT-.015,z),.050,.030,brushed)
        # Flanged lip and compressible gasket remain readable on the rear.
        shell(cladding,"Cassette de maintenance arrière",a+.023,b-.023,
              ((.116,1.52),(.151,1.80),(.852,1.80),(.883,1.54)),crown,.027)
        if i != 2:
            shell(cladding,"Joint de compression du panneau",b-.006,b+.021,
                  ((.099,-1.739),(.152,-1.871),(.858,-1.888),(.940,-1.743)),rubber,.01)

    for side, front, boot in [(-1,faces[0],boots[0]),(1,faces[-1],boots[-1])]:
        pocket(services,cutters,front,side,3.71,1.04,.61,dark,throat,graphite,dark)
        pocket(services,cutters,boot,side,1.03,.78,.66,dark,graphite,graphite,dark)

        x=side*9.40
        block(hardware,"Socle béton à retombée",(x,0,.085),(3.05,3.72,.17),graphite,.073)
        block(hardware,"Jupe de protection du socle",(x,0,.216),(2.94,3.58,.20),graphite,.052)
        for dx in (-.92,.92):
            rivet(hardware,"Boulonnerie de la ceinture",(x+dx,-2.048,2.08),.064,.060,graphite,sides=8)
            for y in (-1.10,1.10):
                rivet(hardware,"Tirant de scellement",(x+dx,y,.308),.096,.07,brushed,"UP",6)
        for st in (2.39,3.14,3.73):
            s = st if side < 0 else STATIONS-st
            px,_,z = patch_point(s,.819,FRONT)
            rivet(hardware,"Point de montage anodisé",(px,FRONT-.035,z),.076,.058,bronze)
        block(services,"Trappe boulonnée de la console arrière",(side*9.23,1.813,3.74),
              (1.16,.090,1.35),graphite,.08)
        for dx in (-.42,.42):
            for dz in (-.47,.47):
                rivet(hardware,"Verrou de la trappe arrière",(side*9.23+dx,1.882,3.73+dz),.042,.053,brushed)

    for x in (-4.91,4.91):
        block(services,"Berceau d'accès à l'intrados",(x,.14,7.595),(2.32,2.30,.115),graphite,.072)
        block(services,"Capot affleurant de l'intrados",(x,.084,7.529),(2.18,2.02,.064),throat,.046)
        for dx in (-.87,.87):
            for y in (-.64,.72):
                rivet(hardware,"Fixation accessible de l'intrados",(x+dx,y,7.481),.044,.035,brushed,"UP",8)

    block(lights,"Rainure d'intégration du luminaire",(0,-1.281,7.636),(5.99,1.24,.138),dark,.102)
    block(lights,"Cadre du diffuseur en aluminium",(0,-1.287,7.541),(5.42,.904,.15),brushed,.075)
    block(lights,"Réflecteur intérieur du luminaire",(0,-1.300,7.456),(5.16,.750,.088),graphite,.051)
    block(lights,"Diffuseur opalin affleurant",(0,-1.307,7.408),(4.98,.616,.068),lens,.047)
    for x in (-2.83,2.83):
        rivet(hardware,"Fixation du luminaire",(x,-1.294,7.552),.056,.043,brushed,"UP")
    text = mark(lights,pale,graphic)
    return cutters, text


def activate(obj):
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=LIB/"models/start08_arch.glb")
    parser.add_argument("--source", type=Path, default=Path(__file__).with_name("start08_arch.blend"))
    opts = parser.parse_args(sys.argv[sys.argv.index("--")+1:] if "--" in sys.argv else [])
    bpy.ops.wm.read_factory_settings(use_empty=True)
    cutters, text = build()
    activate(text)
    bpy.ops.file.pack_all()
    opts.source.parent.mkdir(parents=True,exist_ok=True)
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(opts.source), compress=True)
    bpy.ops.object.convert(target="MESH")

    for obj in tuple(bpy.context.scene.objects):
        for modifier in tuple(obj.modifiers):
            if modifier.type == "BOOLEAN":
                activate(obj)
                bpy.ops.object.modifier_apply(modifier=modifier.name)
    for obj in tuple(cutters.objects):
        bpy.data.objects.remove(obj,do_unlink=True)
    bpy.data.collections.remove(cutters)
    join_by_material()
    bpy.context.view_layer.update()
    bake_contact()
    for obj in bpy.context.scene.objects:
        obj.name = obj.name.replace("R08 · ", "TRI OR DIE · ", 1)
    opts.output.parent.mkdir(parents=True,exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=str(opts.output),export_format="GLB",export_yup=True,export_apply=True,
        export_texcoords=True,export_normals=True,export_materials="EXPORT",
        export_vertex_color="ACTIVE",export_all_vertex_colors=True,
    )
    print(f"Production portal: {opts.output} ({opts.output.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
