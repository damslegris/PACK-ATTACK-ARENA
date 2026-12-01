"""Prints and surfacing for the sorting line. Python + Pillow + NumPy.
All lettering is set from the project's fonts. Atlas cells have a four-pixel
bleed in the runtime UVs. Shared directional roller normal map is linear data.
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
ROOT=Path(__file__).resolve().parents[2];OUT=ROOT/'assets/art/plant';OUT.mkdir(parents=True,exist_ok=True)
rng=np.random.default_rng(31904)
def font(size,face='Kanit-BlackItalic'):return ImageFont.truetype(str(ROOT/f'assets/fonts/{face}.ttf'),size)
mono=lambda s:font(s,'SpaceMono-Bold')
def save(a,path,q):Image.fromarray(np.asarray(a).clip(0,255).astype('uint8')).save(OUT/path,quality=q,method=6)
# Removable enamel panels. Their fasteners, hems and trim remain readable in the mip chain.
CW,CH=512,224;atlas=Image.new('RGB',(4*CW,4*CH));dark='#172923';cream='#eae8d8';green='#066d4c';yellow='#ffd025'
rows=[('3R','MATIÈRES','RÉDUIRE • RÉEMPLOYER • RECYCLER'),('CITEO','TRI SPORT','CIRCUIT DES MATIÈRES'),('02','PRESSE','ATELIER DE COMPRESSION'),('03','TRANSFERT','LIGNE À ROULEAUX'),('04','LEVAGE','NAVETTES DE CHARGE'),('05','TRI OPTIQUE','SÉPARATION DES FLUX'),('06','COMPACTAGE','PRESSE TRANSVERSALE'),('07','ÉLÉVATION','ÉCHANGEUR  /  +32 M'),('08','ASPIRATION','COLLECTEUR CYCLONIQUE'),('09','EXPÉDITION','QUAI DE SORTIE')]
for i in range(16):
    im=Image.new('RGB',(CW,CH),dark);d=ImageDraw.Draw(im)
    if i<10:
        code,title,sub=rows[i];pale=i in [0,2,4,6,9]
        bg=cream if pale else green;ink=dark if pale else cream;d.rectangle((0,0,CW,CH),fill=bg)
        d.polygon([(0,0),(179,0),(118,224),(0,224)],fill=green if pale else '#ffc922');ink2=cream if pale else dark
        d.text((69,99),code,font=font(102 if len(code)<=2 else 48),fill=ink2,anchor='mm',stroke_width=0)
        d.text((16,186),'UNITÉ  /  '+str(i).zfill(2),font=mono(12),fill=ink2)
        d.text((178,43),'PA   /   PARC INDUSTRIEL',font=mono(14),fill=ink);d.line((177,68,485,68),fill=ink,width=2)
        d.text((167,108),title,font=font(min(66,int(515/max(1,len(title))))),fill=ink,anchor='lm')
        d.text((171,157),sub,font=mono(13),fill=ink)
        for k in range(4):d.polygon([(413+k*18,196),(423+k*18,196),(415+k*18,209),(405+k*18,209)],fill=ink)
    elif i==10: # ribbed loading shutter
        d.rectangle((0,0,512,224),fill='#60685f')
        for y in range(8,224,12):d.rectangle((0,y,512,y+2),fill='#414c45');d.line((0,y+3,512,y+3),fill='#839184')
        d.text((230,76),'Q—03',font=font(50),fill='#c5ccad');d.rectangle((0,200,512,224),fill=yellow)
        for x in range(-30,512,52):d.polygon([(x,201),(x+24,201),(x+43,224),(x+19,224)],fill=dark)
    elif i==11: # opaque sun-control glazing; reflected sky down to shaded interior
        for y in range(CH):
            t=y/CH;c=np.array([95,139,147])*(1-t)+np.array([30,55,59])*t;d.line((0,y,512,y),fill=tuple(c.astype(int)))
        d.polygon([(42,0),(157,0),(333,224),(251,224)],fill='#648b8d');d.polygon([(258,0),(281,0),(440,224),(416,224)],fill='#638a8c')
        for x in [0,128,256,384,507]:d.rectangle((x,0,x+5,224),fill='#22393b');d.line((x+6,0,x+6,224),fill='#9daaa2',width=2)
        for y in [5,211]:d.rectangle((0,y,512,y+6),fill='#283a37')
    elif i==12:
        d.rectangle((0,0,512,224),fill='#3b4540');d.rounded_rectangle((14,14,498,210),radius=9,fill='#182420',outline='#677269',width=3)
        for y in range(30,190,20):d.polygon([(29,y),(486,y),(475,y+10),(24,y+10)],fill='#5e6b62');d.line((29,y,485,y),fill='#7c867b',width=2)
    elif i==13:
        d.rectangle((0,0,512,224),fill=yellow);d.text((250,77),'EMBALLAGES',font=font(63),fill=dark,anchor='mm');d.text((250,140),'ET PAPIERS',font=font(59),fill=dark,anchor='mm');d.text((250,192),'CONVOYEUR   /   FLUX A',font=mono(14),fill=dark,anchor='mm')
    elif i==14:
        d.rectangle((0,0,512,224),fill=green);d.text((250,102),'TRI OR DIE',font=font(82),fill=cream,anchor='mm');d.rectangle((101,156,403,163),fill=yellow)
    else:
        for x in range(-128,600,124):d.polygon([(x,0),(x+64,0),(x-42,224),(x-106,224)],fill=yellow)
    for x in [8,503]:
        for y in [8,215]:d.ellipse((x-3,y-3,x+3,y+3),fill='#78857a');d.line((x-1,y+1,x+1,y-1),fill='#30352b')
    a=np.array(im).astype(float);a+=rng.normal(0,1.9,(CH,CW,1));atlas.paste(Image.fromarray(a.clip(0,255).astype('uint8')),((i%4)*CW,(i//4)*CH))
atlas.save(OUT/'enamel-atlas.webp',quality=92,method=6)
# Zinc roller cassettes, metre-consistent pitch, inked safety marks ride the surface.
H,W=512,768;y,x=np.mgrid[0:H,0:W];u=x/W;v=y/H;phase=(v*8)%1;metal=phase<.89
ang=(phase/.89-.5)*np.pi;crown=np.cos(ang).clip(0,1);nx=np.zeros_like(u);ny=np.where(metal,-np.sin(ang)*.8,0);nz=np.sqrt(1-ny**2);norm=np.stack([nx,ny,nz],axis=-1)*127+128
fine=rng.normal(0,1.8,(H,W))+np.sin(x*.83)*1.25;vign=1-.18*np.exp(-np.minimum(u,1-u)*15);lum=(78+crown*40)*vign+fine
for rev in [False,True]:
    col=np.stack([lum*.91,lum*1.0,lum*1.04],axis=-1);col[~metal]=[29,36,35]
    arrowY=(1-v if rev else v)-.32-np.abs(u-.5)*.82
    arrow=metal & (np.abs(u-.5)<.21) & (arrowY>0) & (arrowY<.075)
    col[arrow]=np.array([245,142 if rev else 192,40])[None,:]*(.85+.15*crown[arrow,None]);
    for edge in [u<.046,u>.954]:col[edge]=np.array([51,63,62])+fine[edge,None]
    rims=(np.abs(u-.047)<.004)|(np.abs(u-.953)<.004);col[rims]=[185,189,173]
    save(col,'rollers-return.webp' if rev else 'rollers-drive.webp',92)
norm[(u<.045)|(u>.955)]=[128,128,255];Image.fromarray(norm.clip(0,255).astype('uint8')).save(OUT/'rollers-normal.png',optimize=True)
# Printed kraft side, with fibre grain and worn pallet corners, not floating blank labels.
H,W=384,640;y,x=np.mgrid[:H,:W];edge=np.minimum(np.minimum(x,W-x),np.minimum(y,H-y));base=159+rng.normal(0,3.5,(H,W))+2*np.sin(x*.54)-16*np.exp(-edge/7)
im=Image.fromarray(np.stack([base*1.15,base*.87,base*.60],axis=-1).clip(0,255).astype('uint8'));d=ImageDraw.Draw(im);k='#4f4230'
d.rectangle((304,0,353,107),fill='#c8a874');d.line((327,0,327,107),fill='#b49165',width=2)
d.text((45,77),'3R',font=font(108),fill=k);d.text((49,207),'MATIÈRES EN BOUCLE',font=mono(16),fill=k);d.line((48,238,261,238),fill=k,width=2)
for px in [510,550]:d.rectangle((px,55,px+10,93),fill=k);d.polygon([(px-9,61),(px+5,39),(px+19,61)],fill=k)
d.line((502,97,570,97),fill=k,width=3);d.rounded_rectangle((390,197,599,330),radius=4,fill='#e4e0c8');d.text((403,205),'LOT   CY—03',font=mono(19),fill=k);d.line((404,241,583,241),fill=k,width=2)
for px in range(404,584,5):d.rectangle((px,254,px+int(rng.integers(1,4)),294),fill=k)
d.text((405,301),'TRI   /   006.812.42',font=mono(12),fill=k);im.save(OUT/'parcel-stock.webp',quality=91,method=6)
