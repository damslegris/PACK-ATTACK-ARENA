"""Bake static bounced daylight for the starting surfaces in the Cycles snapshot."""
from argparse import ArgumentParser
from pathlib import Path
import sys

import bpy
from mathutils import Vector


def find_deck(scene, min_y, length):
    for obj in scene.objects:
        if obj.type != 'MESH':
            continue
        verts = [obj.matrix_world @ Vector(point) for point in obj.bound_box]
        xs, ys = ([v[index] for v in verts] for index in (0,1))
        if abs(max(xs)-min(xs)-15.6)<.025 and abs(min(ys)-min_y)<.08 and abs(max(ys)-min(ys)-length)<.20:
            return obj
    raise RuntimeError(f'Could not locate deck starting at {min_y}, length {length}')


def bake(scene, obj, path):
    source = list(obj.data.materials)
    receiver = bpy.data.materials.new('Diffuse receiver for irradiance bake')
    receiver.use_nodes = True
    diffuse = receiver.node_tree.nodes.new('ShaderNodeBsdfDiffuse')
    diffuse.inputs['Color'].default_value = (1,1,1,1)
    receiver.node_tree.links.new(diffuse.outputs[0],receiver.node_tree.nodes.get('Material Output').inputs['Surface'])
    image = bpy.data.images.new(path.stem,width=512,height=512,alpha=False,float_buffer=True)
    slot = receiver.node_tree.nodes.new('ShaderNodeTexImage')
    slot.image = image
    receiver.node_tree.nodes.active = slot
    obj.data.materials.clear()
    obj.data.materials.append(receiver)
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.context.view_layer.objects.active=obj
    bpy.ops.object.bake(type='DIFFUSE',pass_filter={'INDIRECT'},margin=3)
    image.save_render(str(path),scene=scene)
    obj.data.materials.clear()
    for material in source:
        obj.data.materials.append(material)


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('destination',type=Path)
    args = parser.parse_args(sys.argv[sys.argv.index('--')+1:])
    scene = bpy.context.scene
    scene.cycles.device = 'CPU'
    scene.cycles.samples = 80
    scene.cycles.adaptive_threshold = .03
    scene.view_settings.view_transform='Standard'
    scene.view_settings.exposure=0
    scene.render.image_settings.file_format='PNG'
    scene.render.image_settings.color_mode='RGB'
    scene.render.image_settings.color_depth='8'
    for obj in scene.objects:
        if obj.name.startswith('Racer '):
            obj.hide_render=True
    args.destination.mkdir(exist_ok=True,parents=True)
    for name,min_y,length in [('grid',-19.04,29.08),('ramp',9.96,13.08)]:
        obj=find_deck(scene,min_y,length)
        bake(scene,obj,args.destination/f'start07-bounce-{name}.png')


if __name__=='__main__':
    main()
