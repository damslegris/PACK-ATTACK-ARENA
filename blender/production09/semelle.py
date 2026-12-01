"""Screened polyurethane boost insert — visible arrow points down-course in the top face UV."""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
R=Path(__file__).resolve().parents[2];o=R/'assets/textures/manufacture09';w,h=512,768;im=Image.new('RGB',(w,h),'#273E36');d=ImageDraw.Draw(im)
for x in [0,448]:
 d.rectangle((x,0,x+63,h),fill='#74867C');d.rectangle((x+6,0,x+56,h),fill='#1D332D');
 for y in range(24,h,76):
    d.rectangle((x+14,y,x+50,y+23),fill='#B0CAB3');d.rectangle((x+14,y+25,x+49,y+29),fill='#07946B')
for y in [-122,140,402,664]:
 for dy,th,c in [(32,96,'#067A59'),(0,78,'#F1EE15'),(90,10,'#FDF2A1')]:
    z=y+dy;d.polygon([(76,z+121),(256,z),(436,z+121),(436,z+121+th),(256,z+th),(76,z+121+th)],c)
for y in [8,h-14]:
 for x in (10,w-26):d.rounded_rectangle((x,y,x+16,y+7),3,fill='#AFB9B1')
im.save(o/'propulseur.webp',quality=92,method=5)
