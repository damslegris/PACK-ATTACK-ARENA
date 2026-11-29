#!/usr/bin/env python3
"""Author the R08 drum separator and the granulator service assembly.

Run in background Blender with --python. Select -- --assembly granulator
for the service assembly. The default produces the receiver.

Blender coordinates are X east, Y south, Z up. Runtime anchors after the
glTF Y-up conversion are (-42.5, -10.5, -1084) for the receiver and
(35, -10.5, -1117) for the granulator. Both preserve the existing circulation.
"""
from argparse import ArgumentParser
from collections import defaultdict
from math import ceil, cos, pi, sin, sqrt, tau
from pathlib import Path
import sys

import bpy
import bmesh
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree


def rgb(hex_color):
    srgb = np.array([(hex_color >> shift) & 255 for shift in (16, 8, 0)], dtype=np.float32) / 255.0
    return tuple(np.where(srgb <= 0.04045, srgb / 12.92, ((srgb + 0.055) / 1.055) ** 2.4))


def surface(name, color, metal=0.0, rough=0.6):
    material = bpy.data.materials.new(name)
    material.diffuse_color = (*rgb(color), 1)
    material.use_nodes = True
    shader = material.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = material.diffuse_color
    shader.inputs["Metallic"].default_value = metal
    shader.inputs["Roughness"].default_value = rough
    return material


def packed_image(name, pixels, space):
    height, width, _ = pixels.shape
    image = bpy.data.images.new(name, width, height, alpha=False)
    image.colorspace_settings.name = space
    rgba = np.ones((height, width, 4), dtype=np.float32)
    rgba[:, :, :3] = pixels
    image.pixels.foreach_set(rgba.ravel())
    image.pack()
    return image


def periodic_noise(noise, size, wavelength):
    fy = np.fft.fftfreq(size)[:, None]
    fx = np.fft.rfftfreq(size)[None, :]
    mask = np.exp(-(fy**2 + fx**2) * wavelength**2)
    field = np.fft.irfft2(np.fft.rfft2(noise.normal(0, 1, (size, size))) * mask, s=(size, size))
    return ((field - field.mean()) / field.std()).astype(np.float32)


def finished_surface(name, color, metal, rough, finish, seed):
    """Bake procedural grain and surface variation into standard glTF maps."""
    material = surface(name, color, metal, rough)
    nodes = material.node_tree.nodes
    links = material.node_tree.links
    shader = nodes.get("Principled BSDF")
    size = 512
    dy, dx = np.mgrid[0:size, 0:size].astype(np.float32) * (tau / size)
    noise = np.random.default_rng(seed)
    if finish == "concrete":
        trowel = periodic_noise(noise, size, 53) * 0.005 + periodic_noise(noise, size, 19) * 0.0035
        pores = noise.uniform(0.0, 1.0, (size, size)) ** 30 * -0.046
        height = trowel + pores + noise.normal(0, 0.0025, (size, size))
        variation = trowel * 1.25 + pores * 0.60
    elif finish == "brush":
        strokes = noise.normal(0, 0.0043, (1, size))
        height = strokes * 0.2 + sin_field(dx, dy, 54, 2) * 0.002 + noise.normal(0, 0.0009, (size, size))
        variation = strokes + periodic_noise(noise, size, 28) * 0.0043
    else:
        orange_peel = noise.normal(0, 0.0016, (size, size))
        height = orange_peel + sin_field(dx, dy, 48, 49) * 0.0018
        variation = periodic_noise(noise, size, 78) * 0.0045 + noise.normal(0, 0.003, (size, size))

    tint = np.array([(color >> shift) & 255 for shift in (16, 8, 0)], dtype=np.float32) / 255.0
    albedo = np.clip(tint[None, None, :] * (1 + variation[..., None] * 2.1), 0, 1)
    normal = np.stack(((np.roll(height, 1, 1) - np.roll(height, -1, 1)) * 1.8,
                       (np.roll(height, 1, 0) - np.roll(height, -1, 0)) * 1.8,
                       np.ones_like(height)), axis=2)
    normal /= np.linalg.norm(normal, axis=2, keepdims=True)
    packed = np.empty_like(normal)
    packed[:, :, 0] = 1
    packed[:, :, 1] = np.clip(rough + variation * 2.4, 0.155, 0.94)
    packed[:, :, 2] = metal

    color_node = nodes.new("ShaderNodeTexImage")
    color_node.image = packed_image(name + "_Albedo", albedo, "sRGB")
    links.new(color_node.outputs["Color"], shader.inputs["Base Color"])
    channels = nodes.new("ShaderNodeSeparateColor")
    texture_node = nodes.new("ShaderNodeTexImage")
    texture_node.image = packed_image(name + "_MetalRough", packed, "Non-Color")
    links.new(texture_node.outputs["Color"], channels.inputs["Color"])
    links.new(channels.outputs["Green"], shader.inputs["Roughness"])
    links.new(channels.outputs["Blue"], shader.inputs["Metallic"])
    normal_node = nodes.new("ShaderNodeNormalMap")
    normal_tex = nodes.new("ShaderNodeTexImage")
    normal_tex.image = packed_image(name + "_Normal", 0.5 + normal * 0.5, "Non-Color")
    links.new(normal_tex.outputs["Color"], normal_node.inputs["Color"])
    links.new(normal_node.outputs["Normal"], shader.inputs["Normal"])
    return material


def sin_field(dx, dy, a, b):
    return np.sin(dx * a + dy * b)


def mesh(name, points, faces, material, bevel=0, smooth=False, uv=None, period=None):
    data = bpy.data.meshes.new(name)
    data.from_pydata(points, [], faces)
    data.update()
    bm = bmesh.new()
    bm.from_mesh(data)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(data)
    bm.free()
    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    data.materials.append(material)
    uv_layer = data.uv_layers.new(name="SurfaceUV")
    for polygon in data.polygons:
        normal = polygon.normal
        axis = max(range(3), key=lambda i: abs(normal[i]))
        if smooth and abs(normal.z) < 0.94:
            polygon.use_smooth = True
        seam = False
        if period is not None:
            values = [uv[data.loops[li].vertex_index][0] for li in polygon.loop_indices]
            seam = max(values) - min(values) > period * 0.5
        for li in polygon.loop_indices:
            vertex_id = data.loops[li].vertex_index
            v = data.vertices[vertex_id].co
            if uv is not None:
                u, v = uv[vertex_id]
                uv_layer.data[li].uv = (u + period, v) if seam and u < period * 0.5 else (u, v)
            else:
                u, w = [(v.y, v.z), (v.x, v.z), (v.x, v.y)][axis]
                uv_layer.data[li].uv = (u / 4.0, w / 4.0)
    if bevel:
        modifier = obj.modifiers.new("Manufactured edge radius", "BEVEL")
        modifier.width = bevel
        modifier.segments = 2
        modifier.limit_method = "ANGLE"
        modifier.angle_limit = 0.42
        modifier.harden_normals = True
        obj.modifiers.new("Face-weighted normals", "WEIGHTED_NORMAL")
    return obj


def disk_profile(name, profile, material, start=0.0, end=tau, steps=56, bevel=0):
    """Machine or press a continuous radial cross-section, with independent UV strip."""
    closed = abs(end - start - tau) < 1e-6
    count = steps if closed else steps + 1
    points = []
    coords = []
    perimeter = [0.0]
    for i in range(1, len(profile)):
        a, b = profile[i - 1], profile[i]
        perimeter.append(perimeter[-1] + ((a[0]-b[0]) ** 2 + (a[1]-b[1]) ** 2) ** .5)
    physical_repeats = (end-start) * max(r for r, _ in profile) / 4
    repeats = ceil(physical_repeats) if closed else physical_repeats
    for i in range(count):
        theta = start + (end - start) * i / steps
        for j, (radius, z) in enumerate(profile):
            points.append((radius * cos(theta), radius * sin(theta), z))
            coords.append((i * repeats / steps, perimeter[j] / 4))
    faces = []
    n = len(profile)
    for i in range(steps):
        j = (i + 1) % count
        for k in range(n):
            nxt = (k+1) % n
            faces.append((i*n+k, j*n+k, j*n+nxt, i*n+nxt))
    if not closed:
        faces.extend((tuple(range(n)), tuple(range((count - 1) * n, count * n))))
    return mesh(name, points, faces, material, bevel, smooth=True, uv=coords, period=repeats if closed else None)


def boxer(name, at, dimensions, material, bevel=0.04, yaw=0.0):
    dx, dy, dz = (dim / 2.0 for dim in dimensions)
    c, s = cos(yaw), sin(yaw)
    vertices = [(at[0] + x*c-y*s, at[1] + x*s+y*c, at[2] + z)
                for x, y in [(-dx, -dy), (dx, -dy), (dx, dy), (-dx, dy)]
                for z in (-dz, dz)]
    return mesh(name, vertices, [(0, 2, 4, 6), (1, 7, 5, 3), (0, 1, 3, 2), (2, 3, 5, 4), (4, 5, 7, 6), (6, 7, 1, 0)], material, bevel)


def pos(radius, angle, z):
    return Vector((radius * cos(angle), radius * sin(angle), z))


def beam(name, ends, widths, material, depth_factor=0.72, bevel=0.045):
    """Sweep a fabricated corner-clipped box section through an angled joint."""
    points = []
    centers = list(map(Vector, ends))
    for i, (center, width) in enumerate(zip(centers, widths)):
        ahead = (centers[min(i+1, len(centers)-1)] - centers[max(i-1, 0)]).normalized()
        binormal = ahead.cross(Vector((0, 0, 1)))
        if binormal.length < 0.001:
            binormal = ahead.cross(Vector((0, 1, 0)))
        binormal.normalize()
        back = binormal.cross(ahead).normalized()
        radius = width / 2
        depth = depth_factor * radius
        cut = min(radius, depth) * 0.25
        for u, v in [(-radius, -depth+cut), (-radius+cut, -depth), (radius-cut, -depth), (radius, -depth+cut),
                     (radius, depth-cut), (radius-cut, depth), (-radius+cut, depth), (-radius, depth-cut)]:
            points.append(center + binormal*u + back*v)
    faces = [tuple(range(8)), tuple(range(len(points)-8, len(points)))]
    for i in range(len(centers)-1):
        for j in range(8):
            k = (j+1) % 8
            faces.append((i*8+j, i*8+k, (i+1)*8+k, (i+1)*8+j))
    return mesh(name, points, faces, material, bevel)


def cylinder(name, a, b, radius, material, sides=20, other_radius=None, cap=True, bevel=0):
    a, b = Vector(a), Vector(b)
    axis = (b-a).normalized()
    rotation = Vector((0, 0, 1)).rotation_difference(axis)
    points = []
    last_radius = radius if other_radius is None else other_radius
    for center, r in [(a, radius), (b, last_radius)]:
        for i in range(sides):
            theta = tau * i / sides
            points.append(center + rotation @ Vector((r*cos(theta), r*sin(theta), 0)))
    faces = [(i, (i+1)%sides, (i+1)%sides+sides, i+sides) for i in range(sides)]
    if cap:
        faces.extend([tuple(range(sides)), tuple(range(sides, sides*2))])
    return mesh(name, points, faces, material, bevel, smooth=sides >= 12)


def pipe(name, centers, radius, material, sides=18):
    """Round elbows with parallel frames, capped before the mating flange."""
    points = []
    centers = list(map(Vector, centers))
    for i, center in enumerate(centers):
        direction = (centers[min(i+1, len(centers)-1)] - centers[max(i-1, 0)]).normalized()
        frame = Vector((0, 0, 1)).rotation_difference(direction)
        for j in range(sides):
            theta = tau * j / sides
            points.append(center + frame @ Vector((radius*cos(theta), radius*sin(theta), 0)))
    faces = [tuple(range(sides)), tuple(range(len(points)-sides, len(points)))]
    for i in range(len(centers)-1):
        for j in range(sides):
            k = (j+1) % sides
            faces.append((i*sides+j, i*sides+k, (i+1)*sides+k, (i+1)*sides+j))
    return mesh(name, points, faces, material, smooth=True)


def flange(name, center, outward, radius, steel, detail, bolt_count=8):
    center, outward = Vector(center), Vector(outward).normalized()
    q = Vector((0, 0, 1)).rotation_difference(outward)
    cylinder(name + " welded collar", center - outward*0.17, center + outward*0.17, radius, steel, sides=24, bevel=.025)
    for i in range(bolt_count):
        theta = tau * i / bolt_count
        pivot = center + q @ Vector((radius * 0.82 * cos(theta), radius * 0.82 * sin(theta), 0))
        cylinder(name + " captive hex", pivot+outward*.172, pivot+outward*.258, radius*.085, detail, sides=6)


def make_drum(concrete, ivory, ink, emerald, aluminium, panels, rubber, yellow, lamp):
    disk_profile("Reinforced annular footing", [(0.04,0),(22.15,0),(22.15,3.70),(20.88,5.66),
                                               (19.5,5.82),(0.04,5.82)], concrete, steps=64)
    disk_profile("Service ring labyrinth edge", [(17.8,6.64),(21.1,6.64),(21.1,6.94),(20.56,6.94),
                                                  (20.44,7.72),(17.8,7.72)], ink, steps=64)
    disk_profile("Lower service deck", [(7.9,6.95),(20.42,6.95),(20.42,7.53),(7.9,7.53)], aluminium, steps=64)
    disk_profile("Internal impact foundation", [(1.0,6.3),(11.6,6.3),(10.85,11.7),(8.1,12.4),(1.0,12.4)], concrete)
    disk_profile("Raised maintenance gallery bed", [(7.7,21.55),(16.35,21.55),(16.65,22.15),
                                                     (16.65,22.60),(7.7,22.6)], ink)
    disk_profile("Heavy forming chamber housing", [(1.0,12.1),(9.3,12.1),(11.3,14.7),(9.0,18.5),
                                                    (8.0,23.25),(1.0,23.25)], panels)
    disk_profile("Access catwalk floor", [(14.75,22.35),(16.85,22.35),(17.18,22.55),(17.18,22.74),
                                           (14.75,22.74)], aluminium)
    disk_profile("Foundation sound-isolation panel", [(15.22,6.18),(20.85,6.18),(21.03,6.50),
                                                        (21.03,6.64),(15.22,6.64)], rubber)
    disk_profile("Formed weather shield", [(0.2,28.6),(18.55,28.6),(18.55,29.6),(17.72,30.45),
                                           (13.25,31.16),(10.1,32.12),(7.25,33.50),(0.2,33.50)], ink, steps=72)

    for index in range(12):
        theta = tau * index / 12
        left, right = theta - tau/24 + 0.012, theta + tau/24 - 0.012
        # A continuous metal backing closes the shell. Separately fabricated face
        # panels create deep reveals and readable color transitions between bays.
        disk_profile("Pressed ceramic enamel sector", [(16.9,24.0),(17.45,24.33),(19.52,26.04),
                    (19.63,26.59),(19.67,28.44),(19.48,29.18),(18.64,30.04),(17.7,29.72),
                    (18.65,28.70),(18.69,26.85),(16.6,25.07)], ivory, left, right, 7, bevel=.045)
        disk_profile("Sector gaskets and stepped fascia", [(19.72,27.00),(19.77,27.02),(19.77,27.58),
                    (19.70,27.69),(19.64,27.61),(19.64,27.04)], emerald, left, right, 7)
        disk_profile("Weather shield standing-seam sector", [(11.2,31.80),(13.1,31.15),(17.79,30.51),(18.59,30.21),
                    (18.64,30.36),(17.86,30.70),(13.17,31.42),(11.4,32.00)], aluminium, left, right, 7)
        angle = theta + 0.22
        cylinder("Roof seam angle cap", pos(11.4, angle, 31.98), pos(18.15, angle, 30.77), .072, aluminium, sides=8)

        # Structural cheeks are fabricated box sections with a wide curved knee
        # and bolted collector plates at the head. Seam, wall and torque arms are distinct materials.
        if index % 2 == 0 or index % 3 == 0:
            angle = theta - 0.14
            beam("Box-section receiver support",
                 [pos(19.10,angle,7.85), pos(19.05,angle+.025,9.7), pos(17.15,angle+.11,15.7),
                  pos(17.18,angle+.12,19.7), pos(18.25,angle+.138,24.6)],
                 [3.80, 3.44, 2.42, 2.50, 3.45], ivory, depth_factor=0.74)
            beam("Inner receiver brace", [pos(17.30,angle+.34,8.12),pos(16.72,angle+.08,13.8),
                                         pos(17.30,angle+.11,15.8)], [0.92,0.85,1.05], ink)
            for z, r, tilt in [(7.83, 19.12, .02), (24.07, 18.17, .138)]:
                center = pos(r,angle+tilt,z)
                boxer("Slotted cheek splice plate", center, (2.86, 3.82, .48), aluminium, .09, angle+tilt)
                for tang in [-.34, -.105, .105, .34]:
                    p = pos(r + 1.08, angle + tilt + tang * 0.16, z+.26)
                    cylinder("Cheek plate anchor bolt", p, p+Vector((0,0,.18)), .135, ink, sides=6)

        # Purge louvres sit behind an open service frame with believable dark volume.
        if index in (0, 1, 4, 8, 9, 10, 11):
            center = pos(19.32, theta, 25.98)
            boxer("Radial inspection access recess", center, (.27, 2.04, .95), ink, .07, theta)
            for i in range(4):
                boxer("Purge louvre slat", center + pos(.18,theta,i*.179-.26),(.086, 1.85, .061), aluminium, .012, theta)
        angle = theta - 0.16
        foot = pos(16.78, angle, 22.75)
        end = pos(16.78, angle, 24.02)
        cylinder("Walkway stanchion", foot, end, .064, aluminium, sides=8)
        cylinder("Walkway top grab rail", end, pos(16.78, angle+tau/12, 24.02), .073, aluminium, sides=8)
        cylinder("Walkway lower grab rail", end+Vector((0,0,-.55)),
                 pos(16.78,angle+tau/12,23.47), .045, aluminium, sides=8)

    # Offset headhouse at the point where the transfer bridge enters the cone.
    # The other side has two capped exhaust risers and service hatches.
    beam("Receiving throat welded hood", [(-1.5,.65,29.2), (1.35,.62,33.15), (3.80,.59,34.0)],
         [9.2,8.1,6.4], ivory, depth_factor=.78, bevel=.12)
    boxer("Drive gallery louvred casing", (-4.0,-1.4,34.25), (7.2,5.6,3.4), panels, .18, -0.17)
    boxer("Drive gallery reversible fascia", (-4.0,-4.02,34.38), (6.37,.55,2.50), ink, .11, -0.17)
    for i in range(8):
        boxer("Drive cooling fins", (-6.7+i*.69, -4.39-i*.112, 34.37), (.17,.73,2.15), aluminium, .033, -.17)
    boxer("Drive gallery overflow plate", (-4.15,-1.34,36.08), (7.65,5.86,.42), emerald, .105, -.17)
    for x,y in [(-7.0,4.7),(-2.92,5.0)]:
        cylinder("Secondary pressure exhaust collar", (x,y,32.73), (x,y,33.16),1.26,ink, sides=20)
        cylinder("Pressure exhaust riser", (x,y,32.9), (x,y,35.75),.93, aluminium, sides=22)
        for z in [33.22,34.06,35.57]:
            cylinder("Machined exhaust neck band",(x,y,z),(x,y,z+.18),1.025,ink, sides=22)
        cylinder("Exhaust cap", (x,y,35.73),(x,y,36.08),1.40,emerald, sides=24, other_radius=1.26)

    # Screen-drum cartridge partly exposed inside the open loading bay. The winding
    # path is contact-safe scenery and sits behind the pass-three perimeter ramp.
    direction = -pi*.29
    def screen(radial, across, z):
        return pos(radial,direction,z) + pos(across,direction+pi/2,0)

    for side in [-1,1]:
        x = side*4.7
        beam("Screen cartridge cheek", [screen(14,x,10.4), screen(14,x,15.5), screen(13.4,x,19.82)],
             [1.50,1.23,1.61], ink, bevel=.07)
        boxer("Lock-out cheek trim", screen(14.71,x,11.01),(.41,1.14,.28), yellow,.035,direction)
        beam("Screen mount fixed jaw", [screen(12.2,x,7.89),screen(14,x,10.1)], [1.32,1.37], ivory)

    for r,z,width,radius in [(14.6,12.38,8.6,1.54),(13.58,15.35,9.65,1.98)]:
        a,b=screen(r,-width/2,z),screen(r,width/2,z)
        cylinder("Screen main perforated roller body", a,b,radius, rubber,sides=32)
        for i in range(19):
            t=i/18
            center=a.lerp(b,t)
            norm=(b-a).normalized()
            cylinder("Screen flight rings",center-norm*.042,center+norm*.042,radius+.036,aluminium,sides=25)
        for side in [-1,1]:
            c=screen(r,side*(width/2+.02),z)
            direction_side=(b-a).normalized()*side
            flange("Bearing cover serrated bolt circle",c,direction_side,radius+.17,emerald,aluminium,bolt_count=10)
            cylinder("Bearing steel keeper", c+direction_side*.22,c+direction_side*.55,radius*.57,ink,sides=20,bevel=.05)
            cylinder("Bearing steel shaft", c+direction_side*.46,c+direction_side*.76,radius*.29,aluminium,sides=16)

    # Downspout/return line captures from the maintenance side and joins the
    # screen assembly at a machined box manifold with bolted face flanges.
    points=[screen(9.2,-5.21,28.7),screen(11.0,-5.21,23.8),screen(13.4,-5.21,21.3),
            screen(15.2,-5.21,19.77),screen(15.2,-5.21,17.3),screen(15.2,-5.21,12.4),
            screen(14.57,-5.21,10.31),screen(12.4,-5.21,9.68)]
    pipe("Painted cyclone downspout",points,.72,emerald)
    for i in [0,2,4,5,7]:
        p=points[i]
        direction_pipe=points[min(i+1,len(points)-1)]-points[max(i-1,0)]
        flange("Downspout captive service joint",p,direction_pipe,.96,ink,aluminium,8)
    boxer("Access interlock cabinet",screen(14.0,4.7,12.93),(2.02,1.18,2.71),panels,.12,direction)
    boxer("Access interlock inset door",screen(15.08,4.7,12.95),(.16,1.02,2.14),ink,.05,direction)
    for z in [12.48,12.83,13.18]:
        boxer("Status light",screen(15.2,4.79,z),(.15,.14,.105),lamp,.015,direction)
    for angle in [-1.74,-1.35,-.93,-.53,-.12,.44]:
        middle=pos(16.99,angle,23.11)
        boxer("Gallery recessed luminaires",middle,(.35,2.17,.114),ink,.025,angle)
        boxer("Gallery thermal white panel",middle+Vector((0,0,-.064)),(.26,1.92,.045),lamp,.016,angle)


def make_granulator(ivory, ink, emerald, aluminium, panels, yellow, lamp):
    """Track-facing granulator service cage for the existing 8.6 m tower."""
    theta = -pi * .63

    def place(radius, tangent, height):
        return pos(radius, theta, height) + pos(tangent,theta+pi/2,0)

    # Forked distribution stack. Two sealed branch pairs mate into one continuous
    # vertical manifold and their expansion flanges sit on separate structural arms.
    a = [place(7.25,-2.55,31.6),place(8.90,-2.55,31.6),place(10.62,-2.55,30.92),
         place(11.52,-2.55,28.8),place(11.52,-2.55,25.34),place(11.52,-2.55,21.24),
         place(10.87,-2.55,19.84),place(9.43,-2.55,19.0),place(7.33,-2.55,19.0)]
    b = [place(7.60,2.51,28.65),place(9.5,2.51,28.65),place(11.16,2.51,27.65),
         place(11.52,2.51,26.14),place(11.52,2.51,22.8),place(11.52,2.51,20.04),
         place(10.42,2.51,18.74),place(8.2,2.51,18.1)]
    pipe("Backpressure exhaust trunk",a,1.146,aluminium,24)
    pipe("Supply duct shell",b,.94,emerald,24)
    for points, r, material in [(a,1.49,ink),(b,1.24,aluminium)]:
        for i in (0,1,4,len(points)-2):
            axis=points[min(len(points)-1,i+1)]-points[max(0,i-1)]
            flange("Gasketed bolted duct flange",points[i],axis,r,material,aluminium,10)

    for side in (-1,1):
        tangent = side*4.25
        beam("Cast manifold support bracket", [place(7.20,tangent,17.75),place(10.11,tangent,19.20),
                                              place(11.52,tangent,22.9)], [1.28,1.45,.93], ivory)
        beam("Manifold support truss", [place(7.80,tangent,24.21),place(11.16,tangent,23.8)], [.63,.60], ink)
    boxer("Fabricated pressure splitter housing",place(9.21,0,21.83),(3.7,8.72,4.37),panels,.21,theta)
    boxer("Service cage fascia perimeter",place(11.21,0,21.83),(.70,8.11,3.86),ink,.094,theta)
    boxer("Service cage flange inspection cover",place(11.65,0,21.83),(.24,7.42,3.18),ivory,.16,theta)
    boxer("Service cage recessed air intake",place(11.78,0,21.83),(.13,6.81,2.82),ink,.10,theta)
    for side in (-1,1):
        for i in range(5):
            boxer("Ventilator inspection louvre",place(11.87,side*1.43,20.77+i*.48),(.25,2.71,.133),
                  aluminium,.031,theta)
        for z in (20.31,23.33):
            center=place(11.80,side*3.35,z)
            cylinder("Inspection panel captive head",center,center+pos(.09,theta,0),.11,panels,sides=6)
        boxer("Inspection access hatch mechanism",place(11.92,side*4.10,22.00),(.16,.24,.75),yellow,.025,theta)

    # Treaded gallery has a dark welded arc bracket and machined open-facing
    # handrails. The existing pier and adjacent racing deck remain untouched.
    start,end=theta-.68,theta+.68
    disk_profile("Treaded half-gallery",[(8.02,24.14),(10.52,24.14),(10.72,24.37),(10.72,24.65),(8.02,24.65)],
                 aluminium,start,end,16)
    disk_profile("Gallery welded fascia return",[(10.40,23.87),(10.79,23.87),(10.79,24.37),(10.63,24.56),(10.52,24.34)],
                 ink,start,end,16)
    for index in range(11):
        angle=start+(end-start)*index/10
        cylinder("Gallery upright",pos(10.69,angle,24.45),pos(10.69,angle,25.85),.088,aluminium,sides=8)
        if index<10:
            next_angle=start+(end-start)*(index+1)/10
            for height, radius in [(25.85,.09),(25.21,.063)]:
                cylinder("Gallery curved tube handrail",pos(10.69,angle,height),pos(10.69,next_angle,height),radius,aluminium,sides=8)
    for angle in [theta-.55,theta+.55]:
        beam("Gallery thrust angle", [pos(8.3,angle,22.31),pos(10.48,angle,24.31)], [.46,.42], panels)
        center=pos(10.69,angle,24.10)
        boxer("Task light mount",center,(.31,1.22,.19),ink,.04,angle)
        boxer("Task light diffuser",center+Vector((0,0,-.116)),(.26,1.05,.06),lamp,.022,angle)


def join_by_material():
    """Bake bevels and collapse each material group to a single runtime mesh."""
    by_material = defaultdict(list)
    depsgraph = bpy.context.evaluated_depsgraph_get()
    for obj in list(bpy.context.scene.objects):
        if obj.type != "MESH":
            continue
        material = obj.data.materials[0]
        if obj.modifiers:
            evaluated = obj.evaluated_get(depsgraph)
            new_data = bpy.data.meshes.new_from_object(evaluated, preserve_all_data_layers=True, depsgraph=depsgraph)
            obj.modifiers.clear()
            obj.data = new_data
        by_material[material].append(obj)

    for material, objects in by_material.items():
        bpy.ops.object.select_all(action="DESELECT")
        for obj in objects:
            obj.select_set(True)
        root = objects[0]
        bpy.context.view_layer.objects.active = root
        if len(objects) > 1:
            bpy.ops.object.join()
        root.name = "R08 · " + material.name



def bake_contact():
    """Bake small-scale assembly visibility at vertices, without a runtime pass."""
    objects = [obj for obj in bpy.context.scene.objects if obj.type == "MESH"]
    vertices, faces = [], []
    for obj in objects:
        index = len(vertices)
        vertices.extend(obj.matrix_world @ v.co for v in obj.data.vertices)
        faces.extend(tuple(index + i for i in face.vertices) for face in obj.data.polygons)
    bvh = BVHTree.FromPolygons(vertices, faces)
    samples = []
    for i in range(12):
        height = sqrt((i + 0.5) / 12)
        radius = sqrt(1 - height ** 2)
        angle = i * 2.39996322972865
        samples.append((radius * cos(angle), radius * sin(angle), height))
    reach = 1.95
    for obj in objects:
        data = obj.data
        color = data.color_attributes.new(name="Assembly Contact", type="FLOAT_COLOR", domain="POINT")
        data.color_attributes.active_color = color
        data.color_attributes.render_color_index = data.color_attributes.active_color_index
        normal_matrix = obj.matrix_world.to_3x3().inverted().transposed()
        for vertex in data.vertices:
            normal = (normal_matrix @ vertex.normal).normalized()
            axis = Vector((0, 0, 1)) if abs(normal.z) < 0.93 else Vector((1, 0, 0))
            tangent = normal.cross(axis).normalized()
            bitangent = normal.cross(tangent)
            origin = obj.matrix_world @ vertex.co + normal * 0.025
            blocked = 0.0
            for x, y, z in samples:
                ray = tangent*x + bitangent*y + normal*z
                _, _, _, distance = bvh.ray_cast(origin, ray, reach)
                if distance is not None:
                    blocked += 1 - distance / reach
            shade = 1 - 0.40 * blocked / len(samples)
            color.data[vertex.index].color = (shade, shade, shade, 1.0)


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path)
    parser.add_argument("--assembly", choices=("receiver", "granulator"), default="receiver")
    opts = parser.parse_args(sys.argv[sys.argv.index("--")+1:] if "--" in sys.argv else [])
    name = "descent_receiving_drum.glb" if opts.assembly == "receiver" else "descent_granulator.glb"
    out = opts.output or Path(__file__).resolve().parents[1] / "assets/models" / name
    bpy.ops.wm.read_factory_settings(use_empty=True)

    concrete = finished_surface("Precast warm mineral", 0xA39E92, 0.02, 0.79, "concrete", 11)
    ivory = finished_surface("Bone enamel porcelain steel", 0xD3D8CD, 0.14, 0.43, "enamel", 19)
    ink = surface("Black oxide frame and splines", 0x232C31, .35, .66)
    emerald = finished_surface("Deep emerald painted steel", 0x007F69, .12, .34, "enamel", 31)
    aluminium = finished_surface("Machined bright silver", 0xA7B0AE, .79, .37, "brush", 47)
    panels = surface("Zinc blue gray casing", 0x627776, .43, .50)
    rubber = surface("Carbon rubber and screen beds", 0x303639, .04, .81)
    yellow = surface("Signal yellow enamel locks", 0xEEE200, .14, .40)
    lamp = surface("Thermal white maintenance light", 0xFFF2CF, 0.0, .47)
    lamp_shader = lamp.node_tree.nodes.get("Principled BSDF")
    lamp_shader.inputs["Emission Color"].default_value = (*rgb(0xFFE1B3), 1)
    lamp_shader.inputs["Emission Strength"].default_value = 2.5
    if opts.assembly == "receiver":
        make_drum(concrete, ivory, ink, emerald, aluminium, panels, rubber, yellow, lamp)
    else:
        make_granulator(ivory, ink, emerald, aluminium, panels, yellow, lamp)
    join_by_material()
    bake_contact()
    out.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.export_scene.gltf(filepath=str(out), export_format="GLB", export_yup=True, export_apply=True,
                             export_texcoords=True, export_normals=True, export_materials="EXPORT",
                             export_vertex_color="ACTIVE", export_all_vertex_colors=True)
    print(f"Exported {out} ({out.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
