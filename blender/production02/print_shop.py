"""Original enamel transfers, flexographic stock and finish lookup for the mill.
Python + Pillow + NumPy. No source plate, photograph or internet input.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import numpy as np
ROOT=Path(__file__).resolve().parents[2];OUT=ROOT/'assets/art/plant';rng=np.random.default_rng(4052)
W,H=512,256
atlas=Image.new('RGB',(4*W,4*H),'white');orm=Image.new('RGB',atlas.size,(255,164,29))
fonts=ROOT/'assets/fonts'
def font(s,f='Kanit-BlackItalic'):return ImageFont.truetype(str(fonts/(f+'.ttf')),s)
def type_(d,x,y,txt,size,fill,f='Kanit-BlackItalic',cap=500):
    while size>8 and d.textlength(txt,font=font(size,f))>cap:size-=1
    d.text((x,y),txt,font=font(size,f),fill=fill,anchor='lt')
def put(i,im):atlas.paste(im,((i%4)*W,(i//4)*H))
jobs=[('02','PRESSE','HYDRAULIQUE   /   420 T','#f2bd2c'),('03','RÉPARTITION','TABLE DE TRANSFERT   /   CV-3','#a2cbd4'),('04','LEVAGE','PONT ROULANT   /   18 M','#ebeee0'),('05','AUTOMATES','CELLULE DE TRI   /   TR-5','#ffca34'),('06','COMPACTAGE','MATRICE DOUBLE   /   860 T','#f0c29a'),('07','ÉLÉVATEURS','BATTERIE SILOS   /   +32 M','#e6efd9'),('3R','MATIÈRES','PARC INDUSTRIEL   /   TRI OR DIE','#5bdec1'),('09','EXPÉDITION','QUAI DE CHARGEMENT   /   D9','#e7eadf')]
for i,(num,title,sub,c) in enumerate(jobs):
    im=Image.new('RGB',(W,H),c);d=ImageDraw.Draw(im);ink='#162e2d';d.rectangle((0,0,W,48),fill=ink);type_(d,18,12,'P A C K   A T T A C K     /     SERVICE DES LIGNES',16,'#eceee3','ChakraPetch-Bold');type_(d,329,57,num,126,ink,cap=159);d.line((18,147,319,147),fill=ink,width=4)
    type_(d,17,66,title,58,ink,cap=300);type_(d,19,167,sub,21,ink,'ChakraPetch-Bold',475);d.rectangle((0,210,W,H),fill=ink)
    for k in range(11):d.polygon([(15+k*24,220),(28+k*24,220),(16+k*24,243),(3+k*24,243)],fill=c)
    type_(d,332,221,'3R  /  ATELIER',16,'#f5f2dd','SpaceMono-Bold',166);put(i,im)
for i in range(4):
    base=np.array([[182,137,85],[167,118,72],[191,150,106],[202,163,109]][i]);noise=rng.normal(0,3.5,(H,W,1))+rng.normal(0,.9,(1,W,1));im=Image.fromarray(np.uint8(np.clip(base+noise,0,255)));d=ImageDraw.Draw(im);ink='#4b3524'
    for j in range(1000):
        x,y=rng.integers([0,0],[W,H]);v=tuple(np.uint8(base+rng.integers(-17,17)));d.line((x,y,x+rng.integers(1,5),y+1),fill=v)
    for x in [9,13,499,504]:d.line((x,0,x,H),fill=tuple(base-16))
    if i<3:
        type_(d,25,33,['RETOUR','FIBRES','PARC 3R'][i],48,ink,cap=245);type_(d,27,99,'LOT '+['824','371','086'][i]+'  •  '+['P6','B4','L2'][i],19,ink,'SpaceMono-Bold');d.line((26,134,246,134),fill=ink,width=3)
        for x in (29,84,139):d.rounded_rectangle((x,164,x+44,210),radius=3,outline=ink,width=3)
        for x in (39,54):d.polygon([(x,193),(x,179),(x-5,179),(x+3,168),(x+10,179),(x+5,179),(x+5,193)],fill=ink)
        d.line((36,199,65,199),fill=ink,width=3);d.arc((89,174,122,197),180,360,fill=ink,width=3);d.line((105,185,105,201),fill=ink,width=3);d.polygon([(146,173),(176,173),(170,185),(161,190),(153,184)],fill=ink);d.line((161,187,161,200),fill=ink,width=3);d.line((151,201,171,201),fill=ink,width=3)
        d.rectangle((298,33,474,163),fill='#e2dac4');type_(d,307,42,'P A C K  /  L '+str(i+1),16,'#272b27','SpaceMono-Bold');d.line((305,67,466,67),fill=ink,width=2);type_(d,307,74,'DEST.  C-09',19,ink,'ChakraPetch-Bold');x=309
        while x<462:
            w=int(rng.integers(1,6));d.rectangle((x,105,x+w-1,137),fill='#302b22');x+=w+int(rng.integers(1,4))
        type_(d,307,142,'02 4103 527'+str(i),11,ink,'SpaceMono-Bold')
    else:
        d.rectangle((40,38,193,98),outline=ink,width=3);type_(d,51,51,'C / 032',31,ink,'ChakraPetch-Bold');d.line((0,232,W,232),fill=tuple(base-24),width=2)
    put(8+i,im);x=(i%4)*W;ImageDraw.Draw(orm).rectangle((x,2*H,x+W-1,3*H-1),fill=(255,234,0))
im=Image.new('RGB',(W,H),'#0e694d');d=ImageDraw.Draw(im);type_(d,37,37,'3R',218,'#f1eddd',cap=311)
for k in range(3):d.polygon([(348,42+k*60),(397,42+k*60),(452,80+k*60),(402,80+k*60)],fill='#bded40')
put(12,im)
im=Image.new('RGB',(W,H),'#142827');d=ImageDraw.Draw(im)
for k in range(-2,8):d.polygon([(k*96,0),(k*96+38,0),(k*96-80,H),(k*96-118,H)],fill='#e8be36');put(13,im)
im=Image.new('RGB',(W,H),'#e8e4d7');d=ImageDraw.Draw(im);type_(d,19,15,'QUAI',48,'#1c302c');type_(d,180,40,'09',172,'#1c302c');type_(d,24,209,'L O G I S T I Q U E    /    3 R',17,'#1c302c','SpaceMono-Bold');put(14,im)
# Four solid white lookup blocks: satin enamel, zinc, EPDM and warm glass.
d=ImageDraw.Draw(orm)
for k,(r,m) in enumerate([(134,35),(84,183),(212,4),(55,70)]):d.rectangle(((3+k/4)*W,3*H,(3+(k+1)/4)*W-1,4*H-1),fill=(255,r,m))
atlas.save(OUT/'mill-transfers.webp',quality=94,method=6);orm.resize((64,32),Image.Resampling.NEAREST).save(OUT/'mill-finish.png',optimize=True)
