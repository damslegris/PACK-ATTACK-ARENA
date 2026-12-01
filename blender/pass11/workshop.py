"""Common fixtures and single-primitive cavity/material baker for the 3R plant.
Runs inside Blender 4.3 (bpy); all linear conversion is done at export.
"""
import math
from pathlib import Path
import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from math import pi, sin, cos

ROOT=Path(__file__).resolve().parents[2]
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
# sRGB paint chip, roughness, metallic
chips=[('126749',.33,.20),('ffbe16',.34,.15),('233437',.52,.36),('bac2b7',.66,.05),('a9b4b2',.26,.85),('282e2b',.82,.02),('f5f1dc',.38,.12),('e46b30',.48,.09)]
M=[]
for i,(hexcol,rough,metal) in enumerate(chips):
    m=bpy.data.materials.new('Coating %02d'%i); M.append(m)

def finish(obj,mat,bevel=0,smooth=False):
    obj.data.materials.append(M[mat]);obj.select_set(False)
    if smooth:
        for p in obj.data.polygons: p.use_smooth=len(p.vertices)<=4
    if bevel:
        b=obj.modifiers.new('Fold radius','BEVEL');b.width=bevel;b.segments=2;b.limit_method='ANGLE'
        b.harden_normals=True
        n=obj.modifiers.new('Formed normals','WEIGHTED_NORMAL');n.keep_sharp=True
    return obj

def cube(name,loc,dims,mat,bevel=.0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.name=name
    for v in o.data.vertices: v.co.x*=dims[0];v.co.y*=dims[1];v.co.z*=dims[2]
    return finish(o,mat,bevel)

def cylinder(name,p,q,r1,r2,mat,n=32,bevel=.0):
    a,b=Vector(p),Vector(q);axis=b-a
    bpy.ops.mesh.primitive_cone_add(vertices=n,radius1=r1,radius2=r2,depth=axis.length,location=(a+b)/2)
    o=bpy.context.object;o.name=name;o.rotation_euler=axis.to_track_quat('Z','Y').to_euler()
    return finish(o,mat,bevel,n>8)

def ring(z,r,th,mat,x=0,y=0):
    return cylinder('Rolled flange',(x,y,z-th/2),(x,y,z+th/2),r,r,mat,48,.016 if th>.08 else 0)

def duct(name,points,r,mat):
    curve=bpy.data.curves.new(name,'CURVE');curve.dimensions='3D';curve.resolution_u=5;curve.bevel_depth=r;curve.bevel_resolution=3
    spl=curve.splines.new('BEZIER');spl.bezier_points.add(len(points)-1)
    for p,v in zip(spl.bezier_points,points):p.co=v;p.handle_left_type=p.handle_right_type='AUTO'
    o=bpy.data.objects.new(name,curve);scene.collection.objects.link(o);curve.materials.append(M[mat]);return o

def beam(p,q,w,t,mat=2):
    a,b=Vector(p),Vector(q);o=cube('Rolled steel member',(a+b)/2,(w,t,(b-a).length),mat,.025);o.rotation_euler=(b-a).to_track_quat('Z','Y').to_euler()

def text(value,x,y,z,size,mat):
    f=bpy.data.curves.new('Foundry transfer','FONT');f.body=value;f.align_x='CENTER';f.align_y='CENTER';f.font=font;f.size=size;f.resolution_u=3
    o=bpy.data.objects.new('Fired enamel type',f);scene.collection.objects.link(o);o.location=(x,y,z);o.rotation_euler.x=pi/2;f.materials.append(M[mat]);return o

font=bpy.data.fonts.load(str(ROOT/'assets/fonts/Kanit-BlackItalic.ttf'))

def export(filename, title):
    # Realise modifiers, join and bake cavity in object space.
    bpy.ops.object.select_all(action='SELECT');bpy.context.view_layer.objects.active=next(o for o in scene.objects if o.type=='MESH')
    bpy.ops.object.convert(target='MESH');bpy.ops.object.join();o=bpy.context.object
    bpy.ops.object.transform_apply(location=True,rotation=True,scale=True);o.name=title;me=o.data
    bvh=BVHTree.FromObject(o,bpy.context.evaluated_depsgraph_get());up=Vector((0,0,1));side=Vector((0,1,0));cache={}
    def lit(v,n):
        k=(v.index,tuple(round(a,2) for a in n))
        if k in cache:return cache[k]
        u=(side if abs(n.z)>.85 else up).cross(n).normalized();w=n.cross(u);shade=0.0
        for i in range(10):
            nz=(i+.5)/10;r=math.sqrt(1-nz*nz);a=i*2.39996
            _,__,___,dist=bvh.ray_cast(v.co+n*.023,u*(cos(a)*r)+w*(sin(a)*r)+n*nz,1.48)
            if dist is not None:shade+=(1-dist/1.48)/10
        value=1-.59*shade;cache[k]=value;return value

    def linear(x):return ((x/255+.055)/1.055)**2.4 if x>10 else x/255/12.92
    rgb=[[linear(int(h[i:i+2],16)) for i in (0,2,4)] for h,_,__ in chips]
    color=me.color_attributes.new(name='Coating + cavity',type='BYTE_COLOR',domain='CORNER');uv=me.uv_layers.active or me.uv_layers.new(name='Finish index')
    for p in me.polygons:
        chip=M.index(me.materials[p.material_index]);base=rgb[chip]
        for i in p.loop_indices:
            v=me.vertices[me.loops[i].vertex_index];ao=lit(v,v.normal if p.use_smooth else p.normal)
            color.data[i].color=(*[c*ao for c in base],1);uv.data[i].uv=((chip+.5)/len(chips),.5)
    me.materials.clear();mat=bpy.data.materials.new(title+' | enamel, alloy & cement');mat.use_nodes=True;me.materials.append(mat)
    nt=mat.node_tree;bs=nt.nodes.get('Principled BSDF');col=nt.nodes.new('ShaderNodeVertexColor');col.layer_name=color.name;nt.links.new(col.outputs['Color'],bs.inputs['Base Color'])
    image=bpy.data.images.new('Tooling finishes',width=len(chips),height=1,alpha=False);image.colorspace_settings.name='Non-Color';image.pixels[:]=[v for _,r,m in chips for v in (1,r,m,1)];image.pack()
    tex=nt.nodes.new('ShaderNodeTexImage');tex.image=image;tex.interpolation='Closest';sep=nt.nodes.new('ShaderNodeSeparateColor');nt.links.new(tex.outputs['Color'],sep.inputs[0]);nt.links.new(sep.outputs['Green'],bs.inputs['Roughness']);nt.links.new(sep.outputs['Blue'],bs.inputs['Metallic'])
    out=ROOT/'assets/models'/filename;bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB',use_selection=True,export_yup=True,export_vertex_color='MATERIAL')
    print('Exported',out.name,out.stat().st_size,'bytes')
