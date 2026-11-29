"""Enamels on the castings, not interface. Original 3R works drawings, repo fonts."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
R=Path(__file__).resolve().parents[2]; W,H=424,156
rows=[('D3','AIGUILLE','INDEXAGE  /  VERS LES PALANS','push'),('G4','POUSSOIR','RESSAUT BAS  /  LIGNE INTÉRIEURE','push'),('D4','BATTANT','GALET LIBRE  /  CONTRE-TEMPS','swing'),('S4','SERTIR','MARQUAGE SOUS PRESSION','die'),('T5','TRANSBORDER','CHARGE SUSPENDUE','lift'),('P6','EMBOUTIR','COURSE VERTICALE','die'),('B6','BALANCIER','PALIER À DEUX FLASQUES','swing'),('Q9','ÉJECTEUR','TAQUET DU QUAI SUPÉRIEUR','push'),('X9','DÉPÊCHES','EXPÉDITION À LA VOLÉE','lift'),('V7','SOUFFLAGE','CAISSON DE MISE EN PRESSION','air'),('R5','PEIGNE','BRAS RASANT  /  SAUT','swing'),('M5','PINCE','CHARGE HAUTE  /  PASSAGE','lift'),('V4','CONTREFLUX','CABESTAN RÉVERSIBLE','belt'),('L9','PROPULSEUR','VOLANT DIFFÉRENTIEL','belt'),('B','REFLUX','FREIN DE LIGNE','push'),('04','USINE 3R','BUREAU DES MÉTHODES','die')]
def font(n,face):return ImageFont.truetype(str(R/'assets/fonts'/f'{face}.ttf'),n)
A=Image.new('RGB',(4*W,4*H));ink='#123936';white='#f6efda';gold='#ffd149'
for i,(ident,title,cap,sym) in enumerate(rows):
 bg=gold if i in (2,3,5,6,10) else white if i in (0,1,9,14) else ink;fg=ink if bg!=ink else white
 im=Image.new('RGB',(W,H),bg);d=ImageDraw.Draw(im);d.rounded_rectangle((3,3,W-4,H-4),radius=9,outline=fg,width=3)
 d.text((14,10),'MANUFACTURE  3R     /     CELLULE '+ident,fill=fg,font=font(14,'SpaceMono-Bold'),anchor='lt');d.line((12,32,411,32),fill=fg,width=2)
 size=64
 while d.textlength(title,font=font(size,'Kanit-BlackItalic'))>300:size-=1
 d.text((11,47),title,font=font(size,'Kanit-BlackItalic'),fill=fg,anchor='lt');d.text((14,123),cap,font=font(15,'ChakraPetch-Bold'),fill=fg,anchor='lt');d.line((318,43,318,112),fill=fg,width=2)
 def L(p,w=6):d.line(p,fill=fg,width=w,joint='curve')
 if sym in ('die','lift'):
  L([(337,48),(398,48)]);L([(356,49),(356,76)]);L([(382,49),(382,76)]);d.rectangle((344,75,393,87),fill=fg);L([(334,107),(400,107)],4)
 elif sym=='swing':
  d.arc((329,39,406,114),35,145,fill=fg,width=4);L([(369,47),(349,87)]);d.ellipse((337,79,358,99),fill=fg);d.ellipse((361,40,376,55),outline=fg,width=3)
 else:
  for x in (343,366,389):L([(x-8,55),(x+6,78),(x-8,101)],7)
 for x in (9,W-10):
  for y in (10,H-11):d.ellipse((x-2,y-2,x+2,y+2),fill=fg)
 A.paste(im,(i%4*W,i//4*H))
A.save(R/'assets/art/plant/organes-04.webp',quality=93,method=6)
