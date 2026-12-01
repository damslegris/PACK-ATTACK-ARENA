"""Production 02 | Toolroom. Run in Blender 4.3 (or python with bpy 4.3).
Rigid components in their own pivot frames. One paint/finish draw per moving
component; deterministic local cavity bake, turned profiles, pressings, hose
routes and cut lettering. No library meshes. Coordinates here are Z up.
"""
from pathlib import Path
import sys, math
from math import sin, cos, pi, tau
import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'pass11'))
from workshop import ROOT, M, chips, scene, cube, cylinder, duct, beam, text, finish

made = set()
paint = bpy.data.materials.new('Émail, nitrile et acier | finition par îlot')
paint.use_nodes = True
nt = paint.node_tree
bs = nt.nodes.get('Principled BSDF')
vcol = nt.nodes.new('ShaderNodeVertexColor'); vcol.layer_name='Coating'
nt.links.new(vcol.outputs['Color'],bs.inputs['Base Color'])
im=bpy.data.images.new('Finitions linéaires',width=len(chips),height=1,alpha=False)
im.colorspace_settings.name='Non-Color';im.pixels[:]=[v for _,r,m in chips for v in (1,r,m,1)];im.pack()
t=nt.nodes.new('ShaderNodeTexImage');t.image=im;t.interpolation='Closest';s=nt.nodes.new('ShaderNodeSeparateColor');nt.links.new(t.outputs['Color'],s.inputs[0]);nt.links.new(s.outputs['Green'],bs.inputs['Roughness']);nt.links.new(s.outputs['Blue'],bs.inputs['Metallic'])

def linear(x): return ((x/255+.055)/1.055)**2.4 if x>10 else x/255/12.92
rgb=[[linear(int(h[i:i+2],16)) for i in (0,2,4)] for h,_,_ in chips]

def freeze(name):
    bpy.ops.object.select_all(action='DESELECT')
    new=[o for o in scene.objects if o.name not in made]
    for o in new:o.select_set(True)
    bpy.context.view_layer.objects.active=next(o for o in new if o.type=='MESH')
    bpy.ops.object.convert(target='MESH');bpy.ops.object.join();o=bpy.context.object
    bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    o.name=name;made.add(name);me=o.data;bvh=BVHTree.FromObject(o,bpy.context.evaluated_depsgraph_get())
    col=me.color_attributes.new(name='Coating',type='BYTE_COLOR',domain='CORNER');uv=me.uv_layers.active or me.uv_layers.new(name='Finish');cache={}
    for p in me.polygons:
        chip=M.index(me.materials[p.material_index]);base=rgb[chip]
        for i in p.loop_indices:
            v=me.vertices[me.loops[i].vertex_index];n=v.normal if p.use_smooth else p.normal;key=(v.index,tuple(round(a,2) for a in n))
            if key not in cache:
                u=Vector((0,1,0) if abs(n.z)>.8 else (0,0,1)).cross(n).normalized();w=n.cross(u);shade=0
                for j in range(7):
                    h=(j+.5)/7;r=math.sqrt(1-h*h);a=j*2.399963
                    hit=bvh.ray_cast(v.co+n*.005,u*(cos(a)*r)+w*(sin(a)*r)+n*h,.64)[3]
                    if hit is not None:shade+=(1-hit/.64)/7
                cache[key]=1-.59*shade
            col.data[i].color=(*[c*cache[key] for c in base],1);uv.data[i].uv=((chip+.5)/len(chips),.5)
    me.materials.clear();me.materials.append(paint);print('Toolroom:',name,len(me.polygons),flush=True)

def disc(z0,z1,r0,r1,chip,n=32,x=0,y=0):return cylinder('Retaining ring',(x,y,z0),(x,y,z1),r0,r1,chip,n,.009 if r0>.12 else 0)
def turn(zr,chip,x=0,y=0,n=36):
    # Continuous cut lathe with concentric shoulders, lands and recessed ends.
    pts=[(x+r*cos(tau*i/n),y+r*sin(tau*i/n),z) for z,r in zr for i in range(n)];faces=[tuple(range(n-1,-1,-1))]
    for j in range(len(zr)-1):
        for i in range(n): k=(i+1)%n;faces.append((j*n+i,j*n+k,(j+1)*n+k,(j+1)*n+i))
    faces.append(tuple((len(zr)-1)*n+i for i in range(n)));me=bpy.data.meshes.new('Turned section');me.from_pydata(pts,[],faces);me.update();o=bpy.data.objects.new('Flanged turning',me);scene.collection.objects.link(o);return finish(o,chip,0,True)
def bolts(z,r,count,size,x=0,y=0):
    for i in range(count):disc(z,z+.042,size,size,4,6,x+r*cos(tau*i/count),y+r*sin(tau*i/count))
def shell(contour,x0,x1,chip,bevel=.045):
    # A cast side plate described in the linkage YZ plane, not a scaled box.
    n=len(contour);pts=[(x,y,z) for x in (x0,x1) for y,z in contour];fs=[tuple(range(n-1,-1,-1)),tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    me=bpy.data.meshes.new('Cast web');me.from_pydata(pts,[],fs);me.update();o=bpy.data.objects.new('Cast web',me);scene.collection.objects.link(o);return finish(o,chip,bevel)
def bearing(z,y,r,wide,chip):
    cylinder('Through pin',(-wide/2,y,z),(wide/2,y,z),r,r,2,32,.016)
    for d in (-1,1):
        for at,rad,len_,mat in [(wide*.5,r*.94,.065,chip),(wide*.5+.065,r*.68,.044,4),(wide*.5+.109,r*.37,.03,2)]:
            cylinder('Bearing cartridge',(d*at,y,z),(d*(at+len_),y,z),rad,rad,mat,28)
        for i in range(6):
            yy=y+.78*r*cos(tau*i/6);zz=z+.78*r*sin(tau*i/6);cylinder('Captive head',(d*(wide*.5+.055),yy,zz),(d*(wide*.5+.083),yy,zz),.036,.036,4,6)

# Anchored waist, with an actual gap under the revolving saddle.
turn([(0,.95),(.06,1.03),(.17,1.03),(.21,.85),(.29,.83),(.39,.76),(.68,.72),(.74,.84),(.82,.84)],2);bolts(.17,.935,12,.063)
for i in range(8):
    a=i*tau/8;beam((.78*cos(a),.78*sin(a),.22),(.69*cos(a),.69*sin(a),.68),.11,.12,0)
disc(.8,.86,.83,.83,4);disc(.86,.92,.74,.74,1);freeze('Base_TR')
# Turret, pivot centre +1.22 in local height. Clevis open in the middle.
turn([(0,.73),(.07,.81),(.19,.81),(.26,.68)],0)
for d in (-1,1):shell([(-.60,.18),(.64,.18),(.59,.60),(.39,1.31),(.18,1.52),(-.19,1.52),(-.43,1.27)],d*.48,d*.69,0)
bearing(1.22,0,.33,1.39,6);cube('Control lid',(0,.54,.43),(.78,.30,.37),2,.06);freeze('Turret_TR')
# Differential knuckles. Tall cast trunk for grippers; twin spars for vacuum picker.
for twin in (False,True):
    L=3.18 if not twin else 2.94;chip=1 if not twin else 6
    outline=[(-.49,-.14),(-.39,-.34),(.25,-.34),(.49,-.07),(.47,.35),(.29,1.12),(.20,L-.60),(.32,L-.16),(.23,L+.19),(.02,L+.34),(-.23,L+.26),(-.37,L+.05),(-.37,L-.46),(-.28,L-1.05),(-.44,.82)]
    for a,b in ([(-.40,-.21),(.21,.40)] if twin else [(-.385,.385)]):shell(outline,a,b,chip)
    for d in (-1,1):
        shell([(-.32,.42),(.27,.38),(.14,1.12),(.086,L-.56),(-.22,L-.52),(-.13,1.13)],d*.386,d*.41,2,.021)
        shell([(-.23,.53),(.18,.48),(.06,1.16),(-.10,L-.71),(-.13,1.48)],d*.411,d*.433,chip,.012)
    bearing(0,0,.41,.82,0);bearing(L,0,.33,.85,chip)
    for d in (-1,1):duct('Oil line',[(d*.29,.34,.28),(d*.46,.52,.81),(d*.43,.37,1.95),(d*.39,.33,L-.29),(d*.41,.16,L+.16)],.045,5)
    freeze('Lift_V' if twin else 'Lift_G')
for twin in (False,True):
    L=2.64 if twin else 2.48;chip=6 if twin else 1
    for d in (-1,1):
        shell([(.34,.12),(.19,.32),(-.12,.39),(-.71,.26),(-L+.24,.17),(-L,.20),(-L-.21,.04),(-L-.18,-.14),(-L+.02,-.24),(-L+.46,-.15),(-.68,-.22),(-.13,-.34),(.17,-.29)],d*.20,d*.35,chip,.037)
    cylinder('Linear housing',(0,-.23,0),(0,-1.34,0),.23,.21,0,24,.025);cylinder('Ram',(0,-1.25,0),(0,-L,0),.11,.11,4,24)
    bearing(0,-L,.19,.71,6)
    for j in range(3):duct('Energy chain',[(.12*j-.12,.14,.12),(.12*j-.12,-.21,.44),(.12*j-.12,-.82,.40),(.12*j-.12,-L+.32,.30),(.12*j-.12,-L,.14)],.048,5)
    freeze('Reach_V' if twin else 'Reach_G')
# Wrist has two alternative end effectors on the same keyed coupling.
turn([(-.42,.27),(-.39,.34),(-.30,.34),(-.27,.25),(-.22,.24),(-.17,.31),(-.08,.31),(0,.2)],4);disc(-.55,-.42,.27,.26,0);freeze('Coupler')
cube('Parallel carriage',(0,0,-.54),(.98,.54,.29),1,.055)
for y in [-.17,.17]:cylinder('Jaw guide',(-.47,y,-.72),(.47,y,-.72),.055,.055,4,12)
freeze('Parallel_tool')
for d,key in [(-1,'L'),(1,'R')]:
    cube('Toe',(d*.10,0,-.32),(.18,.46,.59),2,.045);cube('Polyurethane liner',(d*.01,0,-.49),(.13,.45,.23),7,.031);freeze('Finger_'+key)
cube('Manifold',(0,0,-.57),(1.03,.76,.25),0,.053)
for x in [-.35,.35]:
    for y in [-.23,.23]:
        turn([(-1.02,.19),(-.97,.19),(-.90,.12),(-.88,.16),(-.81,.09),(-.76,.105),(-.72,.067),(-.68,.078)],5,x,y,20)
        duct('Vacuum line',[(x,y,-.69),(x*.93,y*1.5,-.50),(x*.68,y*1.44,-.39),(x*.27,y*.54,-.39)],.028,7)
freeze('Vacuum_tool')
# Positive displacement stop: visible rod, folded backplate, elastomer bumper.
# 3 x 1.5 x 1.4 envelope / floor origin. Static check stop, not a moving hazard.
for x in [-1.03,1.03]:
    cube('Mounting shoe',(x,0,.11),(.90,1.33,.20),2,.055)
    shell([(-.58,.16),(.53,.16),(.53,.42),(.30,1.31),(.08,1.47),(-.29,1.47),(-.46,1.28)],x-.22,x+.22,0,.05)
    for z in [.66,1.17]:
        cylinder('Dashpot',(x,.47,z),(x,-.31,z),.245,.245,1,24,.023);cylinder('Chrome piston',(x,-.30,z),(x,-.57,z),.148,.148,4,24)
    for dx in [-.31,.31]:
        for y in [-.47,.47]:disc(.20,.255,.055,.055,4,6,x+dx,y)
cube('Bottom crosshead',(0,-.49,.47),(2.88,.20,.49),1,.065)
for x in [-1.03,1.03]:
    cube('Raised cheek',(x,-.52,.96),(.84,.19,.95),1,.104)
    cube('Replaceable buffer',(x,-.633,.93),(.56,.12,.56),5,.086)
    cylinder('Damping sleeve',(x,-.46,1.2),(x,-.65,1.2),.22,.20,4,24,.014)
    cylinder('Crosshead lock',(x,-.65,1.2),(x,-.69,1.2),.13,.13,2,6)
for x in [-.54,.54]:cube('Reflector',(x,-.605,.53),(.36,.022,.09),6,.016)
cylinder('Visible tie rod',(-1.02,-.29,.93),(1.02,-.29,.93),.081,.081,4,20)
text('FREIN   /   02',0,-.595,.36,.14,2);freeze('Buffer_H2')
# Low check rollers at the mouths of transfer tables. Captive shaft & two
# shock rings, not the tall crash stop compressed into a brown rectangle.
for d in [-1,1]:
    x=d*1.23;cube('Bolted sole',(x,.0,.11),(.52,.78,.22),2,.04)
    shell([(-.34,.16),(.32,.16),(.23,.66),(.08,.79),(-.12,.77),(-.26,.59)],x-.15,x+.15,0,.033)
cylinder('Arresting drum',(-1.34,0,.51),(1.34,0,.51),.24,.24,4,24,.02)
for x in [-.79,0,.79]:
    cylinder('Urethane wheel',(x-.27,0,.51),(x+.27,0,.51),.308,.308,1,28,.046)
    cylinder('Tread',(x-.18,0,.51),(x+.13,0,.51),.311,.311,5,28,.01)
freeze('Stop_CV')
# Spring-loaded deflector. Two bent bumpers and open sides for the crash
# cartridges to read from the elevated approach to the downhill curve.
cube('Anvil',(0,.10,.13),(2.86,1.24,.26),2,.071)
for x in [-.98,.98]:
    shell([(-.48,.2),(.59,.2),(.52,.83),(.23,1.43),(-.05,1.44),(-.39,.91)],x-.25,x+.25,0,.038)
    cylinder('Coil core',(x,.44,.66),(x,-.26,1.19),.11,.11,4,20)
    for k in range(6):
        v=k/6;cylinder('Elastomer spring ring',(x,.39-.61*v,.70+.46*v),(x,.33-.61*v,.75+.46*v),.20,.20,1,24,.012)
for x in [-.72,.72]:
    ob=cube('Chamfered deflector',(x,-.37,.84),(1.49,.35,1.07),1,.10);ob.rotation_euler=(.25,0,(1 if x<0 else -1)*.22)
    for k in range(3):
        ob=cube('Guard strip',(x,-.50-(k-1)*.07,.55+.25*k),(1.39,.18,.12),5,.045);ob.rotation_euler.z=(1 if x<0 else -1)*.22
freeze('Deflector_D8')
# One sweeper wing, unit radius on installation, hub and keyed blade separate.
turn([(0,.63),(.08,.72),(.18,.72),(.21,.60),(.37,.55),(.54,.54),(.59,.63),(.67,.63)],0);bolts(.18,.64,8,.056);freeze('Bearing_DR')
turn([(-.20,.54),(-.13,.69),(.10,.69),(.22,.50),(.30,.45),(.33,.28)],1);bolts(.30,.37,6,.05);freeze('Rotor_DR')
cube('Box spar',(1.7,0,0),(2.25,.35,.34),1,.073)
for x in [1.05,1.78,2.51]:
    cylinder('Buffer sleeve',(x-.29,0,0),(x+.29,0,0),.30,.30,5,24,.032)
    cylinder('Safety inset',(x+.10,0,0),(x+.19,0,0),.304,.304,1,24)
cylinder('Cap',(2.80,0,0),(3,0,0),.24,.15,1,24,.03);freeze('Wing_DR')
# Ribbed electric geared motor with bolted cover and casting feet. Across X.
for x in [-.48,.49]:cube('Motor foot',(x,0,-.31),(.24,.80,.18),2,.033)
cylinder('Motor body',(-.48,0,0),(.40,0,0),.31,.31,0,32,.024)
for j in range(12):
    a=j*tau/12;cube('Cooling fin',(-.04,.32*cos(a),.32*sin(a)),(.71,.055,.07),0,.013)
cylinder('Fan guard',(-.62,0,0),(-.48,0,0),.31,.34,4,28,.015);cube('Reduction case',(.47,0,0),(.37,.69,.73),1,.09)
cylinder('Output spline',(.61,0,.07),(.82,0,.07),.15,.12,4,20);cube('Terminal box',(-.16,0,.35),(.36,.29,.19),2,.025);freeze('Motor_M7')

bpy.ops.object.select_all(action='SELECT')
out=ROOT/'assets/models/toolroom_02.glb'
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB',export_yup=True,export_vertex_color='MATERIAL',export_cameras=False,export_lights=False)
print('Finished',len(made),'components;',out.stat().st_size,'bytes')
