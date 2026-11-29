"""Build the two starting-grid sorting manipulators as fabricated assemblies.

Cast sections use registered cross-sections with integral pocket floors and
rounded ribs. Bearing cartridges and hydraulic glands have turned profiles.
Both machines preserve their original station and stay clear of the track.
"""
from math import cos, pi, sin, tau
from pathlib import Path
import sys

import bpy
from mathutils import Vector

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0,str(HERE.parent))
from build_descent_receiving import bake_contact, finished_surface, join_by_material, mesh, surface

def world(p):
    return Vector((p[0], -p[2], p[1]))


def span(title, outline, frame, material, depth=1.0, bevel=.035):
    """Construct a continuous folded shell around a hand-drawn profile."""
    return profiles(title, outline, [
        (-depth/2,.89,.86),( -depth*.42,.976,.965),(-depth*.32,1,1),
        (depth*.32,1,1),(depth*.43,.978,.968),(depth*.5,.91,.87),
    ], frame, [material], [], bevel)


def profiles(title, outline, loops, frame, materials, finish=(), bevel=.018):
    """Build welded loops in a section frame. The last face closes a true inset."""
    size=len(outline)
    origin,u,v,n=frame
    center_u=sum(p[0] for p in outline)/size
    center_v=sum(p[1] for p in outline)/size
    verts=[origin + u*(center_u+(a-center_u)*sx) + v*(center_v+(b-center_v)*sy) + n*height
           for height,sx,sy in loops for a,b in outline]
    faces=[tuple(range(size-1,-1,-1))]
    indices=[0]
    for k in range(len(loops)-1):
        for j in range(size):
            m=(j+1)%size
            faces.append((k*size+j,k*size+m,(k+1)*size+m,(k+1)*size+j))
            indices.append(finish[k] if k<len(finish) else 0)
    faces.append(tuple(range((len(loops)-1)*size,len(loops)*size)))
    indices.append(len(materials)-1)
    obj=mesh(title, verts, faces, materials[0], bevel)
    for item in materials[1:]:
        obj.data.materials.append(item)
    for poly,index in zip(obj.data.polygons,indices):
        poly.material_index=index
        poly.use_smooth=len(poly.vertices)==4
    return obj


def joint_frame(a,b):
    p,q=world(a),world(b)
    u=(q-p).normalized()
    z=Vector((0,-1,0))
    v=z.cross(u).normalized()
    return p,u,v,u.cross(v).normalized()


def screen_frame(x,y,z):
    return world((x,y,z)),Vector((1,0,0)),Vector((0,0,1)),Vector((0,-1,0))


def capsule(length, r0, r1):
    """End bosses and a curved shoulder flare across the centre of the casting."""
    fillet=10
    rounded=[(r0*cos(pi*.5+i*pi/fillet),r0*sin(pi*.5+i*pi/fillet)) for i in range(fillet+1)]
    underside=[(length*.30,-r0*.93),(length*.59,-(r0+r1)*.43),(length*.81,-r1*.95)]
    nose=[(length+r1*cos(-pi*.5+i*pi/fillet),r1*sin(-pi*.5+i*pi/fillet)) for i in range(fillet+1)]
    topside=[(length*.75,r1*1.06),(length*.50,(r0+r1)*.49),(length*.22,r0*1.06)]
    return rounded+underside+nose+topside


def casting(name,a,b,r0,r1,depth,m):
    frame=joint_frame(a,b)
    origin,u,_,front=frame
    length=(world(b)-origin).length
    outline=capsule(length,r0,r1)
    ratios=[(-.5,.92,.84),(-.44,.99,.94),(-.34,1,1),(.35,1,1),(.46,.987,.955),(.52,.92,.86)]
    profils=[(d*depth,sx,sy) for d,sx,sy in ratios]
    shell=profiles(name+' • contoured casting',outline,profils,frame,[m['paint']],[],.021)
    # Insertion at the real face envelope, with a return down into the rib pocket.
    panel=capsule(length*.69,r0*.49,r1*.50)
    face=(origin+u*(length*.16)+front*(depth*.51),frame[1],frame[2],frame[3])
    trims=[(-.10,1.06,1.0),(-.022,1.0,.9),(.032,.95,.81),(.021,.86,.56),(-.010,.78,.46)]
    profiles(name+' • pressed stiffener and relief',panel,trims,face,
             [m['ochre'],m['paint'],m['dark']],[0,1,1,0],.012)
    return shell


def turned(name,base,direction,profile,material,sides=40):
    """Revolve a machinist's section with explicitly stepped flange and seal seats."""
    center=world(base)
    axis=world(direction).normalized()
    e0=axis.cross(Vector((0,0,1)))
    if e0.length<.2:
        e0=axis.cross(Vector((0,1,0)))
    e0.normalize()
    e1=axis.cross(e0)
    verts=[center+axis*d+(e0*cos(tau*i/sides)+e1*sin(tau*i/sides))*r for d,r in profile for i in range(sides)]
    faces=[tuple(range(sides-1,-1,-1))]
    for k in range(len(profile)-1):
        for i in range(sides):
            j=(i+1)%sides
            faces.append((k*sides+i,k*sides+j,(k+1)*sides+j,(k+1)*sides+i))
    faces.append(tuple(range((len(profile)-1)*sides,len(profile)*sides)))
    obj=mesh(name,verts,faces,material,.007)
    for face in obj.data.polygons:
        face.use_smooth=len(face.vertices)==4
    return obj


def line(name,a,b,r,material,sides=28):
    length=(world(b)-world(a)).length
    direction=tuple(q-p for p,q in zip(a,b))
    return turned(name,a,direction,[(0,r*.90),(.025,r),(length-.025,r),(length,r*.90)],material,sides)


def hose(name,points,r,material):
    curve=bpy.data.curves.new(name,'CURVE')
    curve.dimensions='3D'
    curve.resolution_u=16
    curve.bevel_resolution=5
    curve.bevel_depth=r
    spline=curve.splines.new('BEZIER')
    spline.bezier_points.add(len(points)-1)
    for p,coord in zip(spline.bezier_points,points):
        p.co=world(coord)
        p.handle_left_type='AUTO'
        p.handle_right_type='AUTO'
    obj=bpy.data.objects.new(name,curve)
    bpy.context.collection.objects.link(obj)
    curve.materials.append(material)


def joint(point,r,width,m):
    x,y,z=point
    axis=(0,0,1)
    turned('Structural pin • forged load path',point,axis,
           [(-width*.61,r*.73),(-width*.49,r*.81),(width*.49,r*.81),(width*.61,r*.73)],m['pin'])
    for side in (-1,1):
        pos=(x,y,z+side*(width*.5-.04))
        direction=(0,0,side)
        turned('Cast bearing boss and flange',pos,direction,
               [(0,r*.96),(.055,r),(.122,r*.97),(.18,r*.83),(.227,r*.73)],m['paint'])
        turned('Inset steel bearing • inner seat',(x,y,pos[2]+side*.203),direction,
               [(0,r*.66),(.025,r*.66),(.045,r*.57),(.085,r*.52)],m['machined'])
        turned('Dark hexagonal retainer',(x,y,pos[2]+side*.285),direction,
               [(0,r*.36),(.034,r*.36),(.053,r*.26)],m['dark'],8)
        for i in range(5):
            a=tau*i/5+.22
            bolt=(x+cos(a)*r*.83,y+sin(a)*r*.83,pos[2]+side*.183)
            turned('Captive M16 fastener',bolt,direction,[(0,.044),(.025,.044),(.033,.036)],m['pin'],8)


def hydraulic(a,b,c,m):
    line('Hydraulic barrel • black oxide',a,b,.178,m['dark'])
    axis=tuple(q-p for p,q in zip(a,b))
    turned('Gland with seal band',b,axis,[(-.22,.198),(-.032,.198),(.004,.174),(.096,.129)],m['machined'])
    line('Hydraulic piston • hard chrome',b,c,.093,m['machined'])
    for pos in (a,c):
        turned('Cylinder eye clevis',pos,(0,0,1),[(-.084,.144),(.084,.144),(.105,.118)],m['dark'],28)


def jaws(c,m):
    x,y,z=c
    line('Suspended telescoping tool spindle',(x,y+.02,z),(x,y-.62,z),.227,m['machined'])
    turned('Spindle retention collar',(x,y-.40,z),(0,-1,0),[(-.02,.266),(.14,.266),(.22,.207)],m['ochre'])
    outline=[(-.50,-.05),(-.42,.10),(-.24,.16),(.24,.16),(.42,.10),(.50,-.05),
             (.46,-.23),(.25,-.29),(-.25,-.29),(-.46,-.23)]
    span('Pressure manifold • die-cast split housing',outline,screen_frame(x,y-.64,z),m['dark'],.66,.032)
    for side in (-1,1):
        points=[(side*a,b) for a,b in [
            (.24,.05),(.43,.08),(.58,-.10),(.73,-.34),(.70,-.61),(.62,-.85),
            (.51,-.88),(.36,-.80),(.44,-.65),(.45,-.43),(.25,-.23),(.17,-.13)]]
        span('Forged gripper • hooked jaw',points,screen_frame(x,y-.80,z+.03),m['dark'],.28,.035)
        joint((x+side*.33,y-.79,z+.04),.107,.41,m)
        pad=[(side*a,b) for a,b in [(.43,-.62),(.46,-.72),(.38,-.82),(.34,-.76)]]
        span('Replaceable toothed jaw pad',pad,screen_frame(x,y-.80,z+.165),m['machined'],.12,.010)


def build_arm(side,z,base,m):
    x=side*11.3
    inward=-side
    # Separate foundation, rotation cartridge and load-bearing polygonal yoke.
    plinth=[(-1.46,-.20),(-1.35,.09),(-1.11,.19),(1.13,.19),(1.34,.10),(1.47,-.20),(.98,-.29),(-.98,-.29)]
    span('Robot foundation • chamfered concrete sole',plinth,screen_frame(x,base-.10,z),m['concrete'],2.85,.050)
    turned('Slew table • cast dark base',(x,base+.03,z),(0,1,0),[(0,1.13),(.10,1.20),(.40,1.15),(.56,1.01)],m['dark'],52)
    turned('Slew table • labyrinth seal',(x,base+.49,z),(0,1,0),[(0,.96),(.063,.96),(.11,.88),(.18,.88)],m['machined'],48)
    turned('Slew table • upper flange',(x,base+.63,z),(0,1,0),[(0,.88),(.06,.90),(.13,.82),(.30,.71)],m['ochre'],48)
    for i in range(10):
        a=tau*i/10
        at=(x+.98*cos(a),base+.465,z+.98*sin(a))
        turned('Slew table anchor',at,(0,1,0),[(0,.068),(.075,.068),(.089,.058)],m['machined'],8)
    a=(x+inward*.04,base+1.91,z)
    b=(x+inward*(1.89 if side<0 else 1.98),base+3.98,z-.10)
    c=(x+inward*(3.00 if side<0 else 3.12),base+2.71,z+.22)
    base_outline=[(-.76,-.17),(-.71,.27),(-.49,.63),(-.55,1.44),(-.39,1.89),
                  (-.17,2.04),(.27,2.05),(.52,1.82),(.55,1.44),(.63,.70),(.76,.16),(.70,-.16)]
    frame=screen_frame(x,base+.66,z)
    span('Shoulder yoke • curved cast side cheeks',base_outline,frame,m['paint'],1.28,.033)
    emblem=[(-.50,.20),(-.43,.65),(-.36,1.24),(-.24,1.48),(.22,1.48),(.38,1.18),(.47,.60),(.52,.23)]
    span('Yoke side inspection cover',emblem,screen_frame(x,base+.65,z+.65),m['ochre'],.16,.035)

    casting('Primary lift link',a,b,.46,.43,.95,m)
    casting('Secondary articulated link',b,c,.425,.30,.79,m)
    joint(a,.445,1.20,m)
    joint(b,.461,1.03,m)
    joint(c,.34,.82,m)
    for h in (-1,1):
        aa=(x-inward*.20,base+1.25,z+h*.55)
        bb=(x+inward*.74,base+2.38,z+h*.59)
        cc=(b[0]-inward*.31,b[1]-.33,z+h*.54)
        hydraulic(aa,bb,cc,m)

    for offset,r in ((0,.071),(.18,.047)):
        zz=z-.48-offset
        hose('Hydraulic supply • curved paired runs',[
            (x-inward*.49,base+1.52,zz),(x-inward*.83,base+2.63,zz),
            (x+inward*.27,base+3.75,zz),(b[0]-inward*.12,b[1]+.45,zz),
            (b[0]+inward*.77,b[1]+.17,zz+.14),(c[0],c[1]+.09,c[2]-.39)
        ],r,m['hose'])
    jaws(c,m)


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    mats={
        'paint':finished_surface('Crane yellow • satin powder coat',0xFFCA17,.13,.34,'enamel',76),
        'ochre':finished_surface('Cast warm yellow • service skin',0xDDA51A,.21,.37,'enamel',42),
        'machined':finished_surface('Turned bearing • satin zinc',0xA6B4B7,.74,.29,'brush',19),
        'pin':surface('Tempered steel pins',0x596367,.76,.33),
        'dark':surface('Cast graphite and gripper housings',0x222F35,.38,.40),
        'hose':surface('Reinforced hydraulic rubber',0x172326,.0,.54),
        'concrete':finished_surface('Machinery plinth • limestone concrete',0xD3CABA,.0,.75,'concrete',11),
    }
    for side,z,y,label in [(-1,-3.75,5.26,'Ouest'),(1,-3.18,5.51,'Est')]:
        collection=bpy.data.collections.new(f'Bras {label} • assemblage de tri')
        bpy.context.scene.collection.children.link(collection)
        layer=bpy.context.view_layer.layer_collection.children[collection.name]
        bpy.context.view_layer.active_layer_collection=layer
        build_arm(side,z,y,mats)
    bpy.ops.file.pack_all()
    bpy.context.preferences.filepaths.save_version=0
    bpy.ops.wm.save_as_mainfile(filepath=str(HERE/'start08_robots.blend'),compress=True)
    bpy.ops.object.select_all(action='DESELECT')
    for obj in list(bpy.context.scene.objects):
        if obj.type=='CURVE':
            obj.select_set(True)
            bpy.context.view_layer.objects.active=obj
            bpy.ops.object.convert(target='MESH')
            obj.select_set(False)

    # A multi-material stiffener must retain its intentional pocket colors.
    multis=[obj for obj in bpy.context.scene.objects if obj.type=='MESH' and len(obj.data.materials)>1]
    for obj in multis:
        for collection in tuple(obj.users_collection):
            collection.objects.unlink(obj)
    join_by_material()
    detail=bpy.data.collections.new('Recessed stiffeners')
    bpy.context.scene.collection.children.link(detail)
    for obj in multis:
        detail.objects.link(obj)
        if obj.modifiers:
            graph=bpy.context.evaluated_depsgraph_get()
            obj.data=bpy.data.meshes.new_from_object(obj.evaluated_get(graph),preserve_all_data_layers=True,depsgraph=graph)
            obj.modifiers.clear()
    bake_contact()
    bpy.ops.export_scene.gltf(filepath=str(ROOT/'assets/models/start08_robots.glb'), export_format='GLB',
                            export_yup=True,export_apply=True,export_texcoords=True,export_normals=True,
                            export_vertex_color='ACTIVE',export_all_vertex_colors=True)


if __name__=='__main__':
    main()
