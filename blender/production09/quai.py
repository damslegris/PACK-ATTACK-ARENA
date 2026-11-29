"""Pad-printed enamel destination signs. Typeset at the installed board's
aspect ratio, not the UV atlas aspect. No billboards made from screenshots."""
from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
R=Path(__file__).resolve().parents[2];O=R/'assets/textures/manufacture09';G='#0A7858';P='#EBECE6';Y='#F4FF00';K='#172724'
blocks=[('ARRIVÉE','TRI OR DIE     /     CELLULE 09',6.1,G,P),('EXPÉDITION','3R    /    TERMINAL DES MATIÈRES',5.1,K,P),('QUAI  A','RÉEMPLOI  /  CONSIGNE',2.9,P,K),('QUAI  B','MATIÈRES  /  TRIÉES',2.9,P,K),('QUAI  C','CHARGEMENT  /  3R',2.9,P,K),('09','LIGNE',.82,Y,K),('CITEO','RÉCEPTION  /  3R',2.8,G,P),('3R','EXPÉDITION',1.23,K,Y),('RETOUR','TRANSPORT  /  NAVETTE',3.4,G,P),('A–C','ACCÈS  /  QUAI',3,K,P),('SORTIE','SECTEUR 09',3.4,K,P),('PACK ATTACK','CHAMPIONNAT  /  3R',5.1,Y,K)]
def ft(n,b=False):return ImageFont.truetype(str(R/'assets/fonts'/('SpaceMono-Bold.ttf' if b else 'Kanit-BlackItalic.ttf')),n)
a=Image.new('RGB',(2048,1024),P)
for i,(word,sub,ar,bg,fg) in enumerate(blocks):
 w=1600;h=round(w/ar);im=Image.new('RGB',(w,h),bg);d=ImageDraw.Draw(im);f=ft(round(h*.65));f=ft(round(f.size*min(1,w*.83/d.textlength(word,font=f))));d.text((w*.5,h*.57),word,font=f,fill=fg,anchor='mm');t=ft(min(round(h*.097),50),True);d.text((w*.5,h*.165),sub,font=t,fill=fg,anchor='mm');d.rectangle((w*.105,h*.84,w*.895,h*.855),fill=fg)
 for k in range(3):
    x=w*(.025+.023*k);d.polygon([(x,h*.32),(x+w*.013,h*.32),(x+w*.002,h*.64),(x-w*.011,h*.64)],fill=fg)
 a.paste(im.resize((512,256),Image.Resampling.LANCZOS),(i%4*512,i//4*256))
a.save(O/'reception.webp',quality=96,method=5)
