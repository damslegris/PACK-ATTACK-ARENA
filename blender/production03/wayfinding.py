"""Original station enamels and racing-line diagrams. Pillow; repo fonts only.
The technical diagrams read left to right as elevations, arrows on the stock
itself point down-course. One clamped atlas and a single material in game.
"""
from pathlib import Path
from PIL import Image, ImageFont, ImageDraw
R=Path(__file__).resolve().parents[2]; W,H=512,192
A=Image.new('RGB',(W*4,H*4)); ink='#12372f';white='#f3efda';leaf='#126952';gold='#ffcd40';mint='#b9e8ca'
rows=[('A1','RÉCEPTION','RECALAGE DES CORPS','intake'),('T2','RÉPARTITEUR','TRÉMIE À DEUX BOUCHES','fork'),('P4','PALANS','MAGASIN DES ÉLINGUES','rope'),('C5','CONTRÔLE','PASSAGE EN CELLULE','optical'),('F6','CYCLONES','SÉPARATION DES FINES','air'),('T7','TENDEUR','BATTERIE DE LEVAGE','wheel'),('08','ÉVENT','VERS LES CLARIFICATEURS','air'),('Q9','MESSAGERIE','RÉPARTITION À NIVEAUX','cross'),('M6','REPRISE','ENTRÉE À GAUCHE','dip'),('M6','LIT BAS','ROULEAUX DE RETOUR','dip'),('E7','CHAÎNE HAUTE','SAUT CENTRAL','jump'),('E7','SAUT','JOINT DE DILATATION','jump'),('Q9','SOUS QUAI','ENTRÉE À GAUCHE','cross'),('Q9','TABLIER','VOIE LARGE','upper'),('Q9','RÉUNION','VERS LES EXPÉDITIONS','merge'),('3R','FILTRES','COLLECTEUR DE POUSSIÈRES','air')]
def f(n,face='Kanit-BlackItalic'):return ImageFont.truetype(str(R/'assets/fonts'/f'{face}.ttf'),n)
for k,(idx,title,cap,sym) in enumerate(rows):
    dark=k in (1,3,5,7,11,13,15);bg=ink if dark else (gold if k in (8,10,12) else white);fc=white if dark else ink;line=gold if dark else leaf
    im=Image.new('RGB',(W,H),bg);d=ImageDraw.Draw(im);d.rectangle((7,7,504,184),outline=fc,width=2)
    d.text((19,11),'USINE 3R    /    RÉGIE DES FLUX',font=f(16,'ChakraPetch-Bold'),fill=fc,anchor='lt');d.line((16,36,496,36),fill=fc,width=2)
    n=74
    while d.textlength(title,font=f(n))>336:n-=1
    d.text((15,55),title,font=f(n),fill=fc,anchor='lt');d.text((20,150),cap,font=f(19,'ChakraPetch-Bold'),fill=fc,anchor='lt');d.text((486,12),idx,font=f(20,'SpaceMono-Bold'),fill=fc,anchor='rt');d.line((359,49,359,167),fill=fc,width=2)
    def L(points,clr=fc,w=8):d.line(points,fill=clr,width=w,joint='curve')
    if sym in ('cross','upper','merge','dip','fork','intake','jump'):
        L([(371,111),(407,111),(447,111),(487,111)],fc,7)
        if sym=='jump':L([(371,109),(402,85),(425,69)],line,9);L([(444,70),(486,111)],line,9)
        elif sym in ('dip','cross','upper'):L([(371,115),(404,142),(448,142),(486,115)],line,9)
        else:L([(371,144),(417,112),(486,77)],line,10)
        d.polygon([(484,101),(499,111),(484,121)],fill=fc)
    elif sym in ('air','rope','wheel'):
        d.arc((378,62,468,150),20,316,fill=fc,width=10);d.ellipse((408,94,439,125),outline=line,width=7);L([(444,72),(489,72),(489,93)],fc);L([(390,133),(390,157),(371,157)],line)
    else:
        for off in range(3):L([(378+off*33,82),(398+off*33,108),(378+off*33,134)],line,9)
    A.paste(im,(k%4*W,k//4*H))
A.save(R/'assets/art/plant/aiguillages-03.webp',quality=94,method=6)
