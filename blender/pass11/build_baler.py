"""PC 02: a small through-feed paper baler. Blender -Y is the approach face.
Cavity-baked into one indexed material; all eight installations share the asset.
The recess, its rollers, bale, return hoses and crosshead are real geometry.
"""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from workshop import *

# Extend the tooling rack with two stock colours for compressed paper.
for coat in [('ad8656',.88,0),('e1be89',.83,0)]:
    chips.append(coat);M.append(bpy.data.materials.new('Stock '+coat[0]))

cube('Reinforced shoe',(0,0,.26),(4.12,7.15,.52),3,.14)
cube('Chassis weldment',(0,-.08,.79),(3.61,6.75,.55),2,.11)
for x in [-1.46,1.46]:
    for y in [-2.63,2.38]:
        cube('Machined foot',(x,y,.61),(.75,.88,.19),4,.045)
        for v in [-.27,.27]:cylinder('Anchor',(x+v,y,.68),(x+v,y,.78),.057,.057,2,6)
    cube('Upper wear rail',(x,-.22,1.46),(.66,6.44,.93),0,.11)
    cube('Anti-shear top strip',(x,-.22,1.93),(.73,6.52,.19),1,.055)
# Side cheeks surround a truly open throat. The roller bed recedes into the enclosure.
front=-2.72
for side in [-1,1]:
    x=side*1.53
    cube('Front column',(x,-1.31,2.96),(.78,3.02,2.38),1,.215)
    cube('Enclosure cheek',(x,1.02,2.94),(.77,2.62,2.37),0,.15)
    cube('Rubber jamb',(side*1.095,-1.07,2.91),(.13,3.25,2.15),5,.05)
    cube('Side inspection gasket',(side*1.922,-1.29,2.98),(.055,2.18,1.54),2,.07)
    cube('Raised access panel',(side*1.959,-1.29,2.98),(.057,2.05,1.43),1,.065)
    for y in [-2.12,-.51]:
        for z in [2.42,3.52]: cylinder('Crosshead fastener',(side*1.976,y,z),(side*2.01,y,z),.069,.069,4,6)
    for j in range(6):cube('Louver lip',(side*1.997,-1.85+j*.213,2.91),(.044,.084,.53),2,.021)
    cylinder('Hydraulic barrel',(x,.29,3.93),(x,.29,4.82),.265,.265,0,32,.032)
    cylinder('Gland nut',(x,.29,4.78),(x,.29,4.93),.302,.30,2,24,.019)
    cylinder('Exposed hard chrome ram',(x,.29,4.93),(x,.29,5.67),.156,.156,4,32,.018)
    cube('Ram abutment',(x,.29,5.76),(.71,.73,.23),0,.06)
    duct('Pressure return',[(x,.30,4.53),(x,.88,4.70),(x,1.46,4.44),(x,1.84,3.77),(x,2.32,3.64)],.075,5)
    # Eye-level safety strip down the leading faces, clear of the opening.
    cube('Rub strip',(x,-2.85,2.82),(.41,.077,1.64),2,.065)
    for z in [2.29,2.83,3.37]:cube('Amber reflector',(x,-2.90,z),(.27,.043,.14),1,.023)
# Fixed intake bed, restrained roller crowns, sloped bottom lip.
cube('Roller tray',(0,-1.02,1.43),(2.60,4.78,.32),5,.055)
for j in range(12):
    y=-3.29+j*.379
    cylinder('Intake roll',(-1.21,y,1.66),(1.21,y,1.66),.153,.153,4 if j%3 else 2,18,.01)
for x in [-1.33,1.33]:cube('Cheek rail',(x,-2.25,1.58),(.22,2.33,.41),0,.075)
cube('Rear reflector',(0,1.18,2.99),(2.81,.44,2.36),5,.1)
# Actual compacted strata and two straps: recognise the material in the throat.
for j in range(10):
    w=1.78+.05*math.sin(j*8);z=1.855+j*.108
    cube('Compressed paper',(math.sin(j*3)*.031,-.69+math.cos(j*2.2)*.052,z),(w,1.72,.117),8+(j%4==1),.028)
for x in [-.52,.52]:
    cube('Strap front',(x,-1.607,2.34),(.065,.025,1.11),2,.007)
    cube('Strap top',(x,-.70,2.89),(.065,1.82,.041),2,.006)
# Crown, die shadow and bolted serial plate. At player height this is the
# dominant warm face, not a freestanding label floating behind a machine.
cube('Recess lining',(0,-1.49,3.93),(2.77,2.54,.29),5,.08)
cube('Cast crosshead',(0,-1.36,4.31),(3.94,3.02,.89),1,.20)
cube('Enamel print rail',(0,-2.865,4.32),(3.46,.065,.63),6,.075)
text('PRESSE',-.33,-2.903,4.34,.66,2);text('02',1.05,-2.903,4.34,.66,0)
for x in [-1.59,1.59]:cylinder('Plate screw',(x,-2.899,4.33),(x,-2.928,4.33),.05,.05,4,6)
cube('Top gasket',(0,-1.32,4.78),(3.61,2.64,.115),2,.05)
cube('Raised overhaul cover',(0,-1.31,4.91),(2.97,2.15,.26),0,.10)
# Tapering folded hopper behind the head, rail and tie-bars higher on the skyline.
cylinder('Hopper lower neck',(0,1.38,3.81),(0,1.38,4.68),.78,1.32,0,8,.055)
cylinder('Hopper top',(0,1.38,4.66),(0,1.38,5.20),1.32,1.51,0,8,.035)
cylinder('Hopper rim',(0,1.38,5.19),(0,1.38,5.31),1.57,1.57,1,8,.025)
cylinder('Return pocket',(0,1.38,5.31),(0,1.38,5.33),1.39,1.39,5,8)
cube('Tie beam',(0,.29,5.76),(3.30,.58,.31),0,.09)
# Rear drive / removable motor fan cover.
cube('Rear pump housing',(0,2.50,2.63),(2.97,1.29,2.49),0,.17)
for i in range(8):cube('Cooling fin',(0,3.17,1.78+i*.22),(2.18,.10,.09),2,.026)
cube('Service lamp mount',(0,-2.25,3.79),(1.93,.36,.14),2,.045)
cube('Frosted diffuser',(0,-2.26,3.714),(1.68,.22,.05),6,.02)
export('baler_pc02.glb','PC02 • Presse à balles')
