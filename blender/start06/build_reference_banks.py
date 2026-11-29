#!/usr/bin/env python3
"""Fabricate the processing terraces and skyline for grid 09."""
from math import cos, pi, sin, tau
from pathlib import Path
import sys

import bpy

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path[:0] = [str(HERE.parent), str(HERE.parent / 'start05')]

from build_descent_receiving import bake_contact, finished_surface, join_by_material, mesh, rgb, surface
from build_dispatch import box, collection, pipe, tube, v


def plate(name, xy, z, material, depth=.08, bevel=.028):
    """Extrude sheet profiles with a fabricated edge radius."""
    count = len(xy)
    vertices = [v(x,y,z+d) for d in (0, depth) for x,y in xy]
    faces = [tuple(range(count)), tuple(range(count, count*2))]
    for i in range(count):
        j = (i+1) % count
        faces.append((i,j,j+count,i+count))
    return mesh(name, vertices, faces, material, bevel)


def sign(value, at, size, color, facing=0):
    label = bpy.data.curves.new(value, 'FONT')
    label.body = value
    label.font = bpy.data.fonts.load(str(ROOT/'assets/fonts/Kanit-BlackItalic.ttf'), check_existing=True)
    label.align_x = 'CENTER'
    label.align_y = 'CENTER'
    label.size = size
    label.extrude = .008
    label.bevel_depth = .004
    obj = bpy.data.objects.new(value, label)
    bpy.context.collection.objects.link(obj)
    obj.location = v(*at)
    obj.rotation_euler = (pi/2,0,facing)
    label.materials.append(color)


def recycle(center, size, material, side=None):
    # Three independent bent arrows with open spaces between their tips.
    x,y,z=center
    arrow = [(-.89,-.36),(-.24,-1.31),(.25,-1.31),(.75,-.60),
             (1.02,-.72),(.9,-.07),(.21,-.13),(.49,-.32),(.10,-.85),(-.05,-.83),(-.49,-.29)]
    for i in range(3):
        a = i*tau/3 + .16
        uv = [((u*cos(a)-w*sin(a))*size, (u*sin(a)+w*cos(a))*size) for u,w in arrow]
        if side is None:
            plate('Recycling mark • folded arrow', [(x+u,y+w) for u,w in uv],z,material,.023,.009)
        else:
            count = len(uv)
            points = [v(x+d*side,y+w,z+u*side) for d in (0,.024) for u,w in uv]
            faces = [tuple(range(count)),tuple(range(count,count*2))]
            for j in range(count):
                k=(j+1)%count
                faces.append((j,k,k+count,j+count))
            mesh('Recycling mark • side fascia',points,faces,material,.009)


def rail(x, y, near, far, yellow, dark):
    for h,r in [(1.04,.067),(.53,.051)]:
        tube('Round gallery guardrail',(x,y+h,near),(x,y+h,far),r,yellow,16)
    count = max(2, round(abs(near-far)/2.15)+1)
    for i in range(count):
        z=near+(far-near)*i/(count-1)
        tube('Welded stanchion',(x,y+.03,z),(x,y+1.04,z),.064,yellow,14)
        box('Bolt-down stanchion shoe',(x,y+.032,z),(.29,.055,.25),dark,.024)


def build():
    m = {
        'concrete': finished_surface('01 Limestone precast',0xDDD3C0,0,.73,'concrete',71),
        'green': finished_surface('02 Traffic green satin enamel',0x008653,.09,.36,'enamel',27),
        'green2': finished_surface('03 Guard panel mineral green',0x006548,.10,.43,'enamel',46),
        'yellow': finished_surface('04 Safety yellow powdercoat',0xFFC514,.08,.31,'enamel',66),
        'metal': finished_surface('05 Brushed machined alloy',0xA6BBC3,.65,.35,'brush',74),
        'dark': surface('06 Graphite painted structural steel',0x293A46,.29,.43),
        'rubber':surface('07 Black rubber and gaskets',0x152026,0,.79),
        'white':surface('08 White ceramic stencil',0xF3F4E8,.02,.47),
        'glass':surface('09 Blue-green low-e glazing',0x316673,.34,.23),
        'practical':surface('10 Warm opal diffuser',0xFFF2D1,.03,.28),
    }
    q=m['practical'].node_tree.nodes.get('Principled BSDF')
    q.inputs['Emission Color'].default_value=(*rgb(0xFFE4AA),1)
    q.inputs['Emission Strength'].default_value=2.55
    concrete, green, deep, yellow, metal, dark, rubber, white, glass, practical = m.values()

    for side in (-1,1):
        collection('01 · Façade de la rive' + (' ouest' if side<0 else ' est'))
        edge=7.79
        top=3.20 if side<0 else 3.45
        setbacks = [(13.1,7.33,edge),(7.33,3.85,9.25),(3.85,.48,edge),
                    (.48,-3.12,8.62),(-3.12,-11.3,10.42)]
        for near,far,bay_edge in setbacks:
            length=near-far
            span=side*(bay_edge+3.8)
            mid=(near+far)/2
            box('Retaining wall • precast load slab',(span,1.39,mid),(7.6,3.81,length),concrete,.139)
            box('Contrasting concrete crown beam',(span,top+.16,mid),(7.62,.46,length),concrete,.088)
            rail(side*(bay_edge+.13),top+.38,near-.11,far+.11,yellow,dark)
            panel_count = max(1, round(length / 3.4))
            panel_width = length / panel_count
            for j in range(panel_count):
                z = near - (j + .5) * panel_width
                color = deep if j%3==0 and bay_edge != edge else green
                box('Replaceable folded wall skin',(side*(bay_edge-.015),1.49,z),(.12,2.87,panel_width-.075),color,.045)
                for zz in (-panel_width*.42,panel_width*.42):
                    for y in (.34,2.63):
                        tube('Wall captive bolt',(side*(bay_edge-.11),y,z+zz),(side*(bay_edge-.04),y,z+zz),.039,metal,8)
        for z in (3.10,8.84):
            box('Recessed wall service light',(side*(edge-.087),2.51,z),(.12,.34,1.28),dark,.051)
            box('Satin diffuser',(side*(edge-.17),2.51,z),(.083,.12,.97),practical,.035)
        if side==1:
            recycle((side*(edge-.115),1.64,2.02),.88,white,side)
            recycle((side*(edge-.115),1.64,10.40),.69,white,side)
        else:
            # Stencil and green recycling bay alternate along the left axis.
            box('Angled two-tone branding plate',(side*(edge-.102),1.51,2.14),(.09,2.86,3.25),concrete,.05)
            sign('3R',(side*(edge-.162),1.55,2.10),2.30,dark,pi/2)
            recycle((side*(edge-.115),1.59,10.44),.77,white,side)
        box('Continuous crash curb',(side*(edge+.17),.12,1.15),(.33,.22,25.2),dark,.045)
        box('Galvanized toe guard',(side*(edge+.11),.31,1.15),(.14,.077,25.2),metal,.014)

        collection('02 · Bras de tri' + (' ouest' if side<0 else ' est'))
        arm_z = -3.75 if side < 0 else -3.18
        box('Raised robot support • stressed housing', (side*11.3,top+1.02,arm_z),(3.53,2.02,3.16),green,.14)
        box('Robot support • ribbed service door',(side*11.3,top+1.02,arm_z+1.62),(1.82,1.42,.12),dark,.07)
        for i in range(6):
            box('Cooling grille louvres',(side*11.3,top+.57+i*.17,arm_z+1.70),(1.56,.073,.085),metal,.022)
        # Concrete face returns and framed access shutters catch the directional light.
        for offset,z in [(0,-13.1),(1,-19.0)]:
            xx=side*(9.59+offset*.14)
            yy=2.12+offset*1.06
            box('Crib wall return',(xx,yy-1.1,z),(3.4,4.6,5.95),concrete,.12)
            box('Raised yellow handrail curb',(xx,yy+.75,z),(3.32,.19,5.75),concrete,.053)
            rail(side*(8.12+offset*.2),yy+.86,z+2.82,z-2.82,yellow,dark)
            tube('Ramp inner handrail',(side*7.66,(max(0,-z-12.82))*3/13+.92,z+2.82),
                 (side*7.66,(max(0,-z-7.18))*3/13+.92,z-2.82),.070,yellow,14)
            box('Emerald removable pump room panel',(side*8.08,yy-.8,z),(.14,1.88,2.99),green,.061)

        collection('03 · District de traitement' + (' ouest' if side<0 else ' est'))
        for j,(x,z,y,xw) in enumerate([(13.0,-24.8,8.2,4.5),(15.4,-33.2,10.2,5.4),(13.5,-45.7,8.2,4.6),(18.3,-55.5,11.0,5.6)]):
            if side==1:
                y+=1.1 if j%2==0 else -.3
                z+=1.9
            x*=side
            width=xw
            box('Sorting block • cast foundation',(x,2.0,z),(width+.5,7.5,6.1),concrete,.14)
            box('Sorting tower • steel chamber',(x,y-2.6,z),(width,4.76,5.3),green,.21)
            box('Yellow perimeter maintenance landing',(x,y-2.04,z),(width+.26,.18,5.60),yellow,.06)
            box('Observation gallery • selective glazing',(x,y-.87,z),(width-.32,1.13,5.06),glass,.08)
            box('Overhanging folded roof crown',(x,y+.01,z),(width+.46,.36,5.82),concrete,.11)
            for i in (-1,1):
                sx=x+i*(width*.47)
                rail(sx,y+.15,z+2.77,z-2.77,yellow,dark)
                for zz in [-1.83,0,1.83]:
                    box('Tower window mullion',(sx,y-.86,z+zz),(.10,1.19,.10),metal,.022)
            recycle((x,y-3.54,z+2.67),.83,white)
            tube('Roof stack',(x+side*.98,y+.18,z-.76),(x+side*.98,y+1.45,z-.76),.31,dark,22)
            tube('Roof stack flanged terminal',(x+side*.98,y+1.40,z-.76),(x+side*.98,y+1.53,z-.76),.41,metal,22)
            if j in (0,2):
                pipe('Large curved process duct',[(x-side*(width*.65),3.48,z+.94),
                     (x-side*(width*.65),y-1.54,z+.94),
                     (x-side*(width*.58),y-.55,z+.92),(x-side*(width*.33),y-.42,z+.92)],.36,metal)
            if j in (1,2):
                mast_x=x-side*width*.38
                tube('Processing yard service mast',(mast_x,y,z+.66),(mast_x,y+1.84,z+.66),.095,metal,12)
                box('Twin yard light housing',(mast_x,y+1.80,z+.68),(1.03,.39,.29),dark,.075)
                for dx in (-.251,.251):
                    box('Warm yard light lens',(mast_x+dx,y+1.81,z+.83),(.39,.22,.064),practical,.037)

        # Hero bins and striped steel impact corners fill the nearest visible edges.
        collection('04 · Bacs pare-chocs')
        for j,z in enumerate([4.96,-.99,-12.8]):
            xx=side*(8.41 if j<2 else 8.80)
            y=1.05 if j==0 else .61 if j==1 else 1.17
            c=yellow if j!=1 else green
            box('Moulded polymer bin • body',(xx,y,z),(1.10,1.15,1.73),c,.16)
            box('Moulded polymer bin • rim',(xx,y+.46,z),(1.19,.18,1.78),c,.077)
            for w in (-1,1):
                for h in (-1,1):
                    box('Bin corner • polyurethane bumper',(xx+w*.47,y+h*.41,z+.83),(.20,.24,.17),rubber,.049)
            if j==0:
                box('Recessed bin landing',(xx,.206,z),(1.25,.41,1.86),concrete,.07)
                for offset in (-.34,.34):
                    box('Moulded bin support skid',(xx+offset,.439,z),(.185,.15,1.33),rubber,.052)
                box('Recessed upper handle',(xx,y+.37,z+.878),(.35,.15,.065),dark,.036)
                for i in (-1,0,1):
                    u=xx+i*.30
                    plate('Chevron-coated crash face',[(u-.15,y-.42),(u+.04,y-.42),(u+.29,y+.44),(u+.10,y+.44)],z+.895,rubber,.021,.009)
            else:
                recycle((xx,y,z+.895),.29,dark if j==2 else white)


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    build()
    bpy.ops.file.pack_all()
    bpy.context.preferences.filepaths.save_version=0
    bpy.ops.wm.save_as_mainfile(filepath=str(HERE/'start06_banks.blend'))
    bpy.ops.object.select_all(action='DESELECT')
    for obj in list(bpy.context.scene.objects):
        if obj.type in {'CURVE','FONT'}:
            obj.select_set(True)
            bpy.context.view_layer.objects.active=obj
            bpy.ops.object.convert(target='MESH')
            obj.select_set(False)
    join_by_material()
    bake_contact()
    bpy.ops.export_scene.gltf(filepath=str(ROOT/'assets/models/start06_banks.glb'),
                             export_format='GLB',export_yup=True,export_apply=True,
                             export_texcoords=True,export_normals=True,
                             export_vertex_color='ACTIVE',export_all_vertex_colors=True)


if __name__=='__main__':
    main()
