"""CY-03, a skid-mounted cyclone separator. Blender 4.3 / bpy, metres.
One indexed GLB primitive. Diffuse paint + a short-range occlusion bake live in
COLOR_0; UV0 addresses swatches of a tiny packed metal/roughness strip. No
light direction is painted in, so the same machine works on either bank.
"""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from workshop import *

cube('Reinforced concrete skid',(0,0,.33),(7.7,6.8,.66),3,.14)
for x in [-2.72,2.72]:
    for y in [-2.26,2.26]:
        cube('Base shoe',(x,y,.76),(.86,.74,.18),4,.035)
        cube('Stanchion',(x,y,4.51),(.36,.40,7.39),2,.024)
        cube('Collar',(x,y,2.1),(.40,.44,.53),1,.014)
        for u in [-.31,.31]:cylinder('Holding-down bolts',(x+u,y,.84),(x+u,y,1.04),.08,.08,2,6)
    beam((x,-2.26,1.05),(x,2.26,6.58),.19,.15);beam((x,2.26,1.05),(x,-2.26,6.58),.19,.15)
# Rotary airlock, drive gearbox and floor return.
cube('Rotary feeder',(0,0,1.85),(2.25,2.46,2.30),0,.19)
cylinder('Airlock bearing',(0,-1.19,1.83),(0,-1.48,1.83),.77,.65,2,32,.036)
cylinder('Service cover',(0,-1.47,1.83),(0,-1.56,1.83),.52,.52,1,24,.023)
cube('Discharge throat',(0,0,3.16),(1.50,1.50,.67),4,.08)
for x in [-2.82,2.82]:cube('Perimeter beam',(x,0,6.94),(.36,5.7,.58),0,.045)
for y in [-2.68,2.68]:cube('Perimeter cheek',(0,y,6.94),(5.95,.36,.58),0,.045)
# Bell mouth, conical separator and overlapping rolled courses.
cylinder('Inverted cone',(0,0,3.45),(0,0,8.25),.64,2.65,0,48,.04)
for z in [4.18,5.66,7.15,8.20]:ring(z,.64+2.01*(z-3.45)/4.8+.074,.10,4)
cylinder('Settling barrel',(0,0,8.25),(0,0,12.70),2.65,2.65,0,64,.075)
for z in [8.40,10.77,12.52]:ring(z,2.71,.115,2)
ring(11.57,2.666,1.26,6);ring(10.91,2.69,.13,1)
cylinder('Spun crown',(0,0,12.71),(0,0,13.58),2.62,1.02,4,56,.035)
ring(13.59,1.13,.16,2)
duct('Formed exhaust elbow',[(0,0,13.58),(0,0,14.62),(.48,0,15.28),(1.18,0,15.48),(3.28,0,15.48)],.79,0)
for x in [1.62,3.17]:cylinder('Exhaust collar',(x-.08,0,15.48),(x+.08,0,15.48),.91,.91,4,36,.02)
# Air enters tangentially through the climbing pipe.
duct('Tangential air supply',[(-2.27,.32,9.65),(-3.68,.32,9.65),(-4.45,.32,9.0),(-4.45,.32,7.4),(-4.45,.32,3.3),(-4.48,-.1,2.18),(-4.48,-2.7,2.12)],.52,0)
for z in [3.49,6.65,8.13]:ring(z,.64,.18,1,-4.45,.32)
for z in [4.98,7.75]:cube('Pipe saddle',(-3.6,.32,z),(1.4,.32,.25),2,.03)
# Front service balcony, kick strip, actual rungs, double tube guard.
cube('Maintenance balcony',(0,-2.72,8.15),(6.55,1.55,.28),2,.06)
cube('Toe board',(0,-3.47,8.36),(6.56,.10,.30),1,.022)
for x in [-3.14,-1.58,0,1.58,3.14]:cylinder('Upright',(x,-3.46,8.36),(x,-3.46,9.43),.07,.07,1,10)
for z in [8.85,9.41]:cylinder('Handrail',(-3.23,-3.46,z),(3.23,-3.46,z),.07,.07,1,12)
for x in [-3.13,3.13]:
    beam((x,-2.19,7.22),(x,-3.38,8.04),.16,.16)
    for z in [8.85,9.41]:cylinder('Balcony return',(x,-3.45,z),(x,-1.72,z),.07,.07,1,12)
for x in [2.52,3.1]:cylinder('Fixed ladder stile',(x,-2.94,.66),(x,-2.94,9.44),.064,.064,4,10)
for i in range(25):cylinder('Knurled rung',(2.52,-2.94,1+i*.30),(3.10,-2.94,1+i*.30),.049,.049,4,10)
# The thin white field wraps the circumference; its front face has a proud nameplate.
cube('Porcelain machine fascia',(0,-2.61,11.55),(3.55,.28,1.72),6,.12)
text('3R',-.91,-2.759,11.57,1.74,0);text('CY–03',.70,-2.759,11.74,.56,2);text('ASPIRATION',.70,-2.759,11.24,.26,2)
for x in [-1.58,1.58]:
    for z in [10.92,12.16]:cylinder('Retaining cap',(x,-2.74,z),(x,-2.79,z),.046,.046,4,6)
cylinder('Pressure hatch flange',(0,-2.57,9.63),(0,-2.82,9.63),.73,.73,4,32,.043)
cylinder('Hatch rubber',(0,-2.81,9.63),(0,-2.85,9.63),.66,.66,5,32)
cylinder('Door',(0,-2.84,9.63),(0,-2.91,9.63),.57,.57,0,32,.034)
for i in range(8):
    a=i*pi/4;x=sin(a)*.65;z=9.63+cos(a)*.65;cylinder('Stud',(x,-2.81,z),(x,-2.86,z),.065,.065,2,6)
for i in range(4):
    a=i*pi/2+.78;x=2.67*cos(a);y=2.67*sin(a);beam((x,y,7.13),(x*.89,y*.89,8.48),.32,.27)

export('cyclone_cy03.glb','CY03 • Séparateur pneumatique')
