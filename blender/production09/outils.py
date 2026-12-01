"""Common dies. Editable bodies stay separate in Blender. Export collapses
rigid pieces into material primitives, keeping sockets, normals and seam UVs."""
from pathlib import Path
import sys,os,math,bpy
from mathutils import Vector,Matrix
from math import sin,cos,pi,tau,exp,sqrt,copysign
R=Path(__file__).resolve().parents[2];src=Path(__file__).resolve().parent
sys.path.insert(0,str(R/'blender/production08'))
from emballages import clear,mat,mesh,loft,tor,tube,bead,unite,skin
out=R/'assets/models/manufacture09';out.mkdir(parents=True,exist_ok=True)

def wrap(m=.10,r=.32,c=.30):return mat('Mat_Body_Wrap / pochoirs de série',(1,1,1),m,r,c)
def wire(name,pts,r,m):
    # round the bends, keeping exact hinge endpoints
    pts=list(map(Vector,pts));path=[]
    for i in range(len(pts)-1):
        a,b,c,d=[pts[min(len(pts)-1,max(0,i+k))] for k in [-1,0,1,2]]
        for j in range(4):
            t=j/4;path.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t**3))
    return tube(name,path+[pts[-1]],r,m,10)

def pack_flex(objects):
    # Captive creases; neither the sealed ends nor cosmetic sockets deform.
    for o in objects:
        if o.type!='MESH':continue
        o.shape_key_add(name='Repos');fold=o.shape_key_add(name='Pli de rappel');mat=o.matrix_world;inv=mat.inverted_safe()
        for v,new in zip(o.data.vertices,fold.data):
            p=mat@v.co;x,y,z=p;t=min(1,max(0,(z-.035)/1.46));env=sin(pi*t)**2
            p.x+=.035*env*sin(1.5*pi*t+.9*x);p.y+=copysign(.043,y)*env*(.40*cos(5*t)+.6*sin(9*x+2.4*t));p.z-=.018*env*(.2+abs(x))
            new.co=inv@p
def save(name,body=True):
    if '--masters' in sys.argv:
        if name=='corps_06':pack_flex(bpy.context.scene.objects)
        d=src/'masters';d.mkdir(exist_ok=True);bpy.context.preferences.filepaths.save_version=0
        for m in bpy.data.materials:
            if not m.name.startswith('Mat_Body_Wrap'):continue
            for k in range(4):
                f=R/'assets/textures/manufacture09'/f'estampe_{name[-2:]}_{k}.webp';node=m.node_tree.nodes.new('ShaderNodeTexImage');node.label=f'Tirage {k+1}';node.location=(-560,-k*265);node.image=bpy.data.images.load(str(f));node.image.filepath='//'+os.path.relpath(f,d)
                if k==0:m.node_tree.links.new(node.outputs['Color'],m.node_tree.nodes.get('Principled BSDF').inputs['Base Color'])
        bpy.context.scene.unit_settings.system='METRIC';bpy.ops.wm.save_as_mainfile(filepath=str(d/(name+'.blend')),compress=True,relative_remap=False);return
    if body:
        objs=list(bpy.context.scene.objects);g=bpy.data.meshes.new('Origine de sertissage');o=bpy.data.objects.new('Corps '+name,g);bpy.context.collection.objects.link(o);unite([o]+objs,'Assemblage '+name)
    if name=='corps_06':pack_flex(bpy.context.scene.objects)
    bpy.ops.export_scene.gltf(export_morph_normal=False,filepath=str(out/(name+'.glb')),export_format='GLB',export_yup=True,export_apply=True,export_animations=False,export_materials='EXPORT',export_normals=True)
