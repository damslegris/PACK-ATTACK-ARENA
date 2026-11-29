"""Import a deterministic WebGL snapshot and render it with Cycles.

Run Blender in background with --python and pass GLB, JSON, and output directory
after --. Add --preview for half resolution or --metal for Apple GPU compute.
"""
from argparse import ArgumentParser
import json
from math import radians, tan
from pathlib import Path
import sys

import bpy
from mathutils import Matrix, Vector

GAME_TO_BLENDER = Matrix(((1,0,0,0),(0,0,-1,0),(0,1,0,0),(0,0,0,1)))


def as_matrix(column_major):
    return Matrix([column_major[i:i+4] for i in range(0,16,4)]).transposed()


def place_camera(scene, snapshot):
    lens = bpy.data.cameras.new('Production camera • snapshot')
    camera = bpy.data.objects.new(lens.name, lens)
    scene.collection.objects.link(camera)
    camera.matrix_world = GAME_TO_BLENDER @ as_matrix(snapshot['cameraWorld'])
    lens.sensor_fit = 'VERTICAL'
    lens.sensor_height = 24
    lens.lens = lens.sensor_height / (2 * tan(radians(snapshot['fov']) / 2))
    lens.clip_start, lens.clip_end = snapshot['clip']
    scene.camera = camera


def place_sun(scene, state):
    data = bpy.data.lights.new('Daylight • game direction', 'SUN')
    data.angle = radians(.66)
    data.color = state['color']
    data.energy = 2.1
    sun = bpy.data.objects.new(data.name, data)
    scene.collection.objects.link(sun)
    sun.location = GAME_TO_BLENDER @ Vector(state['position'])
    target = GAME_TO_BLENDER @ Vector(state['target'])
    sun.rotation_euler = (target - sun.location).to_track_quat('-Z','Y').to_euler()


def place_practical(scene, state):
    data = bpy.data.lights.new('Arch practical • linear diffuser','AREA')
    data.shape = 'RECTANGLE'
    data.size = 4.2
    data.size_y = .27
    data.color = state['color']
    data.energy = 38
    lamp = bpy.data.objects.new(data.name, data)
    scene.collection.objects.link(lamp)
    lamp.location = GAME_TO_BLENDER @ Vector(state['position'])


def daylight_world(scene):
    world = bpy.data.worlds.new('Open sky • blue hemisphere')
    world.use_nodes = True
    scene.world = world
    nodes = world.node_tree.nodes
    link = world.node_tree.links.new
    nodes.clear()
    direction = nodes.new('ShaderNodeTexCoord')
    altitude = nodes.new('ShaderNodeSeparateXYZ')
    link(direction.outputs['Normal'], altitude.inputs[0])
    gradient = nodes.new('ShaderNodeValToRGB')
    stops = gradient.color_ramp
    stops.interpolation = 'EASE'
    stops.elements[0].position = 0
    stops.elements[0].color = (.36,.66,1,1)
    stops.elements[1].position = .82
    stops.elements[1].color = (.041,.38,.93,1)
    stop = stops.elements.new(.35)
    stop.color = (.13,.47,.95,1)
    angle = nodes.new('ShaderNodeMapRange')
    angle.inputs['From Min'].default_value = -.03
    angle.inputs['From Max'].default_value = .50
    angle.inputs['From Max'].default_value = 1
    angle.clamp = True
    elevation = nodes.new('ShaderNodeMath')
    elevation.operation = 'ABSOLUTE'
    link(altitude.outputs['Z'],elevation.inputs[0])
    link(elevation.outputs[0],angle.inputs['Value'])
    link(angle.outputs[0],gradient.inputs[0])
    sky = nodes.new('ShaderNodeBackground')
    sky.inputs['Strength'].default_value = .73
    sky.inputs['Color'].default_value = (.66,.80,1,1)
    visible = nodes.new('ShaderNodeBackground')
    visible.inputs['Strength'].default_value = .77
    link(gradient.outputs[0],visible.inputs[0])
    camera_ray = nodes.new('ShaderNodeLightPath')
    mix = nodes.new('ShaderNodeMixShader')
    link(camera_ray.outputs['Is Camera Ray'],mix.inputs[0])
    link(sky.outputs[0],mix.inputs[1])
    link(visible.outputs[0],mix.inputs[2])
    out = nodes.new('ShaderNodeOutputWorld')
    link(mix.outputs[0],out.inputs['Surface'])


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('glb',type=Path)
    parser.add_argument('snapshot',type=Path)
    parser.add_argument('destination',type=Path)
    parser.add_argument('--preview',action='store_true')
    parser.add_argument('--metal',action='store_true')
    args = parser.parse_args(sys.argv[sys.argv.index('--')+1:])
    frame=json.loads(args.snapshot.read_text())
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(args.glb))
    scene = bpy.context.scene
    place_camera(scene,frame)
    place_sun(scene,frame['lights']['sun'])
    place_practical(scene,frame['lights']['practical'])
    daylight_world(scene)
    scene.render.engine = 'CYCLES'
    scene.cycles.samples = 20 if args.preview else 64
    scene.cycles.adaptive_threshold = .055 if args.preview else .025
    scene.cycles.use_denoising = True
    scene.cycles.max_bounces = 7
    scene.cycles.diffuse_bounces = 3
    scene.cycles.glossy_bounces = 4
    scene.cycles.transparent_max_bounces = 12
    if args.metal:
        settings = bpy.context.preferences.addons['cycles'].preferences
        settings.compute_device_type = 'METAL'
        settings.refresh_devices()
        for device in settings.devices:
            device.use = device.type == 'METAL'
        if any(device.use for device in settings.devices):
            scene.cycles.device = 'GPU'
    scene.render.resolution_x,scene.render.resolution_y=frame['dimensions']
    scene.render.resolution_percentage = 50 if args.preview else 100
    scene.render.image_settings.file_format = 'PNG'
    scene.render.image_settings.color_mode = 'RGB'
    scene.view_settings.view_transform = 'Khronos PBR Neutral'
    scene.view_settings.exposure = .26
    args.destination.mkdir(exist_ok=True,parents=True)
    scene.render.filepath='//cycles-preview.png' if args.preview else '//cycles.png'
    if not args.preview:
        scene['Snapshot'] = json.dumps(frame)
        bpy.ops.file.pack_all()
        bpy.context.preferences.filepaths.save_version=0
        bpy.ops.wm.save_as_mainfile(filepath=str(args.destination/'cycles-start-grid.blend'),compress=True)
    scene.render.filepath=str(args.destination/('cycles-preview.png' if args.preview else 'cycles.png'))
    bpy.ops.render.render(write_still=True)


if __name__=='__main__':
    main()
