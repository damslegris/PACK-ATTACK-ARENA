"""Two physical face plates per wrap. Layout is solved in millimetres FIRST:
letters and emblems are isotropic on the developed stock, then rasterised to
its actual UV window. Roll marks live on the sides, not across the bib."""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
from math import sin,cos,pi,tau
from functools import lru_cache
import sys
R=Path(__file__).resolve().parents[2];sys.path.insert(0,str(R/'blender'))
from generate_textures import draw_emblem,FACTIONS
O=R/'assets/textures/manufacture09';O.mkdir(parents=True,exist_ok=True)
@lru_cache(None)
def face(n,t='display'):return ImageFont.truetype(str(R/'assets/fonts'/({'display':'Kanit-BlackItalic','mono':'SpaceMono-Bold','thin':'ChakraPetch-BoldItalic'}[t]+'.ttf')),max(1,round(n)))
C=['#F2DD0D','#155AE7','#007C45','#FF8926','#F58BB7','#823BDB'];D='#121C1C';P='#F4F2E7';M=['#B8AC17','#9CCFE5','#79C39E','#D25F22','#CC5185','#BE94F0'];names=['RECYCLERS','RELOADERS','COMEBACKS','BULKERS','NAKED PACKS','BIG ONES'];spec=['330 mL','RECHARGE','CONSIGNE','VRAC','SANS ÉTUI','GRAND FORMAT'];ed=[['330','DANGER','DAMIER','SPLIT'],['INFINI','COBALT','HYDRO','BLANC'],['RETOUR','ÉMERAUDE','TOPO','PRO'],['RÉSERVE','SILO','SILLONS','AMBRE'],['NU','POP','TRAME','CARBONE'],['XXL','ÉCLAIRS','ONDES','TITAN']]
# half circumference / vertical print travel (pouch is explicitly mapped to a panel rather than a half arc)
meters=[(.8595,.907),(.922,.628),(.835,.574),(1.425,.450),(.956,.49),(1.01,1.535)]
for f,(width,height) in enumerate(meters):
 w,h=1300,round(1300*height/width);col=C[f];ink=D if f in (0,3,4) else P;accent=M[f];badge=FACTIONS[f]['emblem'];code=f'{f+1:02}'
 for s in range(4):
    halves=[]
    for rear in [False,True]:
        im=Image.new('RGB',(w,h),col);d=ImageDraw.Draw(im);rear=int(rear)
        def pt(x,y):return (round(x*w),round(y*h))
        def poly(pts,color):d.polygon([pt(*p) for p in pts],color)
        def rect(a,b,c,e,cl):d.rectangle([pt(a,b),pt(c,e)],cl)
        def label(x,y,txt,size,color=ink,t='mono',anchor='mt',mx=.97):
            ff=face(size,t);ln=d.textlength(txt,font=ff);ff=face(size*min(1,mx*w/max(1,ln)),t);d.text(pt(x,y),txt,font=ff,fill=color,anchor=anchor)
        def glyph(x,y,r,cl):draw_emblem(d,badge,*pt(x,y),round(min(h,w)*r),cl,wrap=True)
        def slashes(xs,delta,thick,color):
            for x in xs:poly([(x,0),(x+thick,0),(x+thick+delta,1),(x+delta,1)],color)
        def checks(step,cl):
            dlt=step*w;ny=round(h/dlt)
            for y in range(ny+1):
                for x in range(-1,round(1/step)+1):
                    if (x+y)%2:d.rectangle([int(x*dlt),int(y*dlt),int((x+1)*dlt),int((y+1)*dlt)],cl)
        def lines(k,color,bend,dy):
            for i in range(-2,k+3):
                pts=[pt(x/90,i/k+bend*sin(tau*x/90+dy*i)+.04*sin(2*tau*x/90-i*.41)) for x in range(91)];d.line(pts,fill=color,width=max(3,h//130))
        if s==0:
            if f==0:slashes([-.24,-.11,.04,.93,1.06,1.20],-.28,.072,D)
            if f==1:poly([(0,.32),(.24,.13),(.05,.89),(0,.94)],P);slashes([.975,1.083],-.22,.055,M[1]);
            if f==2:poly([(0,.22),(.3,0),(.16,.325),(0,.43)],accent);poly([(1,.56),(.785,.84),(.868,.57),(1,.416)],accent)
            if f==3:
                for sign in [0,1]:
                    for j in range(6):poly([(sign+.006,.15+j*.171),(sign+.14,j*.171-.1),(sign+.15,j*.171),(sign+.009,j*.171+.25)],D)
            if f==4:poly([(-.17,0),(.89,0),(.65,1),(.28,1)],P);slashes([.08,.98],.19,.018,D)
            if f==5:slashes([-.2,.12,.22],-.39,.065,accent)
        elif s==1:
            if f in (0,2):slashes([i*.143 for i in range(-3,13)],-.41,.067,ink if f==0 else accent)
            elif f in (1,3):checks(.104 if f==1 else .13,accent if f==1 else D)
            elif f==4:
                for j in range(-1,9):poly([(0,j*.19),(.46,j*.19+.095),(1,j*.19-.03),(1,j*.19+.033),(.46,j*.19+.166),(0,j*.19+.062)],P)
            else:
                for j in range(-2,7):poly([(-.03,j*.24+.09),(.4,j*.24-.11),(.37,j*.24),(.93,j*.24-.17),(.30,j*.24+.146),(.34,j*.24+.041)],accent)
        elif s==2:
            if f==0:checks(.082,D)
            elif f==4:
                for yy in range(0,h,47):
                    for xx in range(-47,w+47,47):
                        r=3+16*yy/h;cx=xx+((yy//47)%2)*23;d.ellipse((cx-r,yy-r,cx+r,yy+r),D)
            elif f==2:
                for k in range(3,26):
                    d.line([pt(.09+.036*k*(1+.11*sin(3*a/90*tau))*cos(a/90*tau),.61+.052*k*sin(a/90*tau)) for a in range(91)],accent,width=max(4,h//126))
            else:lines([0,11,0,7,0,15][f],M[f],.11,.35)
        else:
            split=P if f not in (2,4,5) else D;poly([(-.4,1),(.74,0),(1.25,0),(.23,1)],split);slashes([.58,1.16],-1,.017,accent)
        # Main number and emblem occupy different negative spaces on each run.
        # Protect the core of the patterned editions; do not tile the same decal.
        if s==1:poly([(.25,.05),(.799,.05),(.70,.89),(.16,.89)],col)
        elif s==2:poly([(.27,.10),(.82,.10),(.76,.64),(.52,.87),(.187,.87)],col)
        elif s==3 and f not in (4,5):poly([(.19,.27),(.75,.09),(.8,.61),(.30,.804)],col)
        # Narrow glass label and squat paper band: lay the bidon horizontally,
        # rather than stretching a tall can's graphic to their short UV island.
        if f in (2,3,4):
            nx=.405 if f!=4 else .428;ex=.66 if f!=4 else .684
            if s==1:nx-=.016;ex-=.009
            label(nx,.255 if f==3 else .22,code,min(.50*h,.34*w),ink if f!=4 or s!=3 else P,'display',mx=.31)
            glyph(ex,.5,.115 if f!=3 else .164,ink if f!=4 or s!=3 else P)
            label(.497,.738,spec[f],.094*h,P if f==4 and s==3 else ink,'thin',mx=.38)
        elif f==5:
            poly([(.11,.40),(.26,.28),(.92,.12),(.817,.565),(.35,.744),(.099,.70)],P);poly([(.92,.12),(.817,.565),(.65,.618)],'#D5CDE2');label(.375,.30,code,.22*w,D,'display');label(.49,.429,'XXL',.35*w,D,'display',mx=.58);label(.47,.776,'GRAND FORMAT',.062*w,P,'thin');glyph(.81,.75,.059,accent)
        else:
            if s in (0,3):
                label(.494,.172,code,min(.39*h,.374*w),ink,'display',mx=.49);glyph(.53,.596,.171,ink)
            else:
                glyph(.39,.283,.104,ink);label(.508,.389,code,.348*w,ink,'display',mx=.48)
            label(.478,.788,spec[f],min(h*.071,w*.06),ink,'thin',mx=.39)
        # Repeat the bib for chase readability; reverse side gets its own fiche,
        # registration ticks and commercial side panel, not a mirrored logo.
        rect(0,.036,1,.054,ink);rect(0,.928,1,.991,D);label(.5,.943,(code+'   /   '+ed[f][s]+'    •    3R'),h*.028,P,mx=.55)
        label(.50,.082,('ATELIER 3R  /  '+ed[f][s] if rear else names[f]),min(h*.043,w*.033),ink,'thin',mx=.49)
        for j in range(8):rect(.037,.323+j*.043,.078 if j%3 else .11,.329+j*.043,ink)
        for j in range(16):rect(.875+j*.004,.71,.876+j*.004,.823-.027*(j%4==0),D)
        label(.9,.848,'R / '+code,h*.022,D,mx=.13)
        halves.append(im.resize((768,768),Image.Resampling.LANCZOS))
    film=Image.new('RGB',(1536,768));film.paste(halves[0]);film.paste(halves[1],(768,0));film.save(O/f'estampe_{code}_{s}.webp',quality=93,method=5)
    if f==4:
        # Sparse lid screen; exposed area remains aluminium, ink islands matte.
        im=Image.new('RGB',(576,512),'#CCC9C5');d=ImageDraw.Draw(im);d.polygon([(0,217),(370,32),(443,42),(0,295)],C[4]);d.polygon([(0,296),(415,64),(431,69),(0,311)],D);d.text((298,219),'05',font=face(119),anchor='mm',fill=D);d.text((292,292),'NU / '+ed[f][s],font=face(25,'mono'),anchor='mm',fill=D);draw_emblem(d,badge,402,213,26,D,wrap=True);im.save(O/f'opercule_{s}.webp',quality=91,method=5)
