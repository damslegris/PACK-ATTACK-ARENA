"""Six moulds, not six transforms. All dimensions in metres, Z up. Negative
Y is the commercial face. Radius and wall/closure profiles are independent."""
from outils import *
import random

def can():
    ink=wrap(.24,.27,.65);al=mat('Aluminium / double serti',(.74,.79,.81),.92,.21);roll=mat('Aluminium / laminé radial',(.48,.55,.58),.88,.29);shadow=mat('Trait de rupture',(.078,.087,.087),.66,.38)
    # Original 08 maximum body radius .342. The double seam, material gauge,
    # score, tab aperture and rivet are dimensioned separately for a 202 end.
    loft('Fût étiré 0547 / épaulement progressif',[(.035,.219),(.048,.222),(.059,.228),(.072,.244),(.087,.259),(.102,.268),(.119,.2724),(.144,.2736),(.845,.2736),(.859,.2734),(.876,.2718),(.895,.268),(.911,.261),(.927,.251),(.941,.24),(.953,.231),(.964,.227),(.978,.226)], [ink],96,band=(.054,.961))
    loft('Talon et piqûre de fond',[(.061,.0001),(.060,.069),(.051,.124),(.036,.157),(.019,.18),(.007,.19),(.001,.198),(0,.204),(.002,.210),(.009,.217),(.022,.22),(.043,.22),(.05,.222)],[roll],88)
    loft('Bord roulé / gorge et cuvette',[(.968,.225),(.972,.231),(.976,.238),(.982,.242),(.994,.2425),(1,.239),(1.004,.234),(1.004,.229),(1.001,.224),(.995,.222),(.981,.221),(.973,.217),(.969,.209),(.968,.203),(.973,.198),(.978,.193)],[al],96)
    # Ruled disk between scored off-centre teardrop and retaining channel.
    rings=[];n=88
    for t,z in [(1,.978),(.84,.977),(.58,.979),(.26,.978),(.09,.978),(.035,.978),(0,.973),(-.035,.966),(-.09,.972),(-.3,.974),(-.98,.974),(-.999,.974)]:
        row=[]
        for i in range(n):
            a=i*tau/n;cx,cy=.002,-.082;dx,dy=cos(a),sin(a);u=cx*dx+cy*dy;edge=-u+sqrt(u*u+.194**2-cx**2-cy**2);q=.064*(1+.24*dy-.06*cos(2*a));rad=q+(edge-q)*t if t>=0 else q*(1+t);row.append((cx+rad*dx,cy+rad*dy,z))
        rings.append(row)
    skin('Flan de déchirement / rainure fermée',rings,[roll,shadow],[0,0,0,0,0,0,1,1,0,0,0]);
    # Rolled sheet, not a toroidal button. The finger end is slightly lifted;
    # the working nose stays down on the score. The rivet clamps a dished land.
    rings=[]
    for t,z in [(0,.981),(.018,.987),(.065,.992),(.12,.994),(.21,.991),(.60,.991),(.77,.995),(.89,.997),(.972,.993),(1,.988),(1,.983),(.83,.982),(.28,.977),(0,.981)]:
        row=[]
        for i in range(80):
            a=tau*i/80;c,s=cos(a),sin(a);X=.068*copysign(abs(c)**.83,c)*(1-.21*max(0,-s));Y=.040+.109*s
            x=X*(1-t)+t*.044*c;y=Y*(1-t)+t*(.087+.040*s)
            z0=z+.0236*max(0,min(1,(y+.015)/.153))**1.4-.0038*exp(-(x*x+(y+.015)**2)/.00057)
            row.append((x,y,z0))
        rings.append(row)
    # Preserve the actual height of the 08 copy (including its tab), to the
    # micrometre, by setting the lift at the free end, not scaling the body.
    peak=max(z for row in rings for x,y,z in row);datum=.976
    rings=[[(x,y,datum+(z-datum)*(1.0199447-datum)/(peak-datum)) for x,y,z in row] for row in rings]
    skin('Languette sertie : nez plat, bord replié, œil relevé',rings,[al])
    o=loft('Rivet maté sur plage emboutie',[(.974,.014),(.981,.015),(.99,.015),(.992,.022),(.995,.023),(.998,.019),(1.000,.011),(1.000,.0001)],[roll],48);o.location.y=-.014
    for k in [-1,1]:wire('Raidisseur de nez',[(k*.044,-.035,.991),(k*.043,-.010,.993),(k*.045,.013,.997)],.0022,roll)
    for a in [-.35,2.7]:wire('Nervure de cuvette',[(.167*cos(a+j*.085),.167*sin(a+j*.085),.979) for j in range(12)],.0032,roll)

def pump():
    blue=mat('PEHD soufflé bleu',(.011,.061,.41),.025,.30,.27);deep=mat('POM anthracite',(.018,.029,.048),.015,.34);col=mat('PP injecté ultramarin',(.025,.19,.70),.05,.27,.31);satin=mat('Piston POM naturel',(.26,.46,.59),.32,.255,.16)
    travel=float(os.getenv('PACK_PISTON','0.128')); top=1.093-travel
    loft('Flacon à pans galbés, fond repoussé',[(.035,.001,1),(.032,.174,1),(.001,.224,1),(0,.246,1),(.011,.267,1),(.036,.297,1),(.062,.307),(.118,.31),(.574,.315),(.639,.312),(.680,.30,1),(.715,.273,1),(.74,.229,1),(top-.165,.154,1),(top-.147,.116,1),(top-.099,.111,1),(top-.094,.093,1)], [wrap(),blue],76,3.65,.83,(.057,.685))
    loft('Col fileté / épaulement positif',[(top-.157,.11),(top-.143,.122),(top-.133,.119),(top-.13,.106),(top-.122,.106),(top-.12,.125),(top-.111,.125),(top-.103,.108)],[col],64)
    loft('Écrou de pompe cannelé',[(top-.116,.121),(top-.11,.145),(top-.1,.15),(top-.09,.15),(top-.086,.144),(top-.081,.148),(top-.028,.148),(top-.021,.144),(top-.017,.126),(top-.014,.123),(top-.013,.077),(top-.019,.069)],[col],144,mod=lambda x,y,z,a,j:(x*(1+.036*cos(36*a)) if j in (5,6) else x,y*(1+.036*cos(36*a)) if j in (5,6) else y,z));
    loft('Guide racleur / épaulement de tige',[(top-.024,.076),(top-.014,.081),(top-.003,.078),(top+.006,.062),(top+.007,.05)],[deep]);loft('Tige de dosage exposée',[(top,.051),(top+.013,.052),(1.064,.052),(1.072,.058),(1.079,.075),(1.092,.081)],[satin],48)
    rows=[]
    for y,z,w,h in [(.14,1.119,.003,.005),(.134,1.119,.051,.034),(.103,1.122,.111,.046),(.064,1.124,.144,.052),(.008,1.128,.151,.052),(-.063,1.136,.14,.047),(-.123,1.15,.107,.037),(-.187,1.16,.07,.029),(-.229,1.156,.051,.028),(-.268,1.14,.044,.029),(-.268,1.139,.031,.016),(-.247,1.143,.027,.013),(-.244,1.144,.001,.001)]:
        rows.append([(w*copysign(abs(cos(a*tau/44))**.73,cos(a*tau/44)),y,z+h*copysign(abs(sin(a*tau/44))**.80,sin(a*tau/44))) for a in range(44)])
    skin('Palette en selle / conduit rentrant',rows,[blue,deep],[0]*10+[1,1]);
    for y in [.032,.054,.076]:wire('Grain de pouce', [(-.061,y,1.174),(0,y+.008,1.179),(.061,y,1.174)],.0026,col)

def bottle():
    g=mat('Mat_Glass_Emerald / verre de réemploi',(.012,.22,.079),.01,.115);edge=mat('Verre massique / talon et lèvre',(.008,.145,.057),0,.18,.55);m=mat('Fil étiré inox brillant',(.68,.75,.73),.89,.22);cer=mat('Grès émaillé ivoire',(.89,.88,.76),0,.17,.55);gum=mat('Joint comprimé corail',(.86,.07,.032),0,.5)
    prof=[(.065,.001,1),(.061,.083,1),(.041,.16,1),(.012,.199,1),(0,.220,1),(.006,.238,1),(.027,.253,1),(.056,.259),(.089,.263),(.128,.265),(.749,.265),(.789,.264),(.834,.26),(.873,.253),(.913,.241),(.958,.222),(1.009,.193),(1.067,.156),(1.103,.134),(1.139,.119),(1.184,.109),(1.249,.102),(1.315,.102),(1.321,.115,1),(1.332,.119,1),(1.344,.113),(1.356,.108),(1.388,.11),(1.395,.128,1),(1.41,.134,1),(1.426,.133,1),(1.433,.12,1),(1.432,.084,1),(1.402,.082,1),(1.343,.084,1)]
    loft('Champenoise consignée / piqûre, col long et intérieur',prof,[g,edge],88)
    loft('Sérigraphie sur panse',[(.164,.2652),(.166,.2658),(.736,.2658),(.738,.2652)],[wrap()],88,band=(.164,.738));tor('Bague de frottement',.2605,.004,.092,edge);tor('Appui de caisse',.2606,.003,.818,edge)
    loft('Joint captif',[(1.421,.114),(1.426,.139),(1.438,.141),(1.444,.135),(1.446,.128),(1.455,.131)],[gum]);loft('Bouchon à traverse porcelaine',[(1.439,.086),(1.447,.126),(1.456,.131),(1.483,.126),(1.521,.112),(1.545,.11),(1.552,.101),(1.555,.081),(1.555,.001)],[cer],72)
    tor('Sangle d’ancrage sous bague',.109,.009,1.314,m)
    for k in [-1,1]:
        bead('Portée du pivot',(k*.109,-.014,1.325),(.027,.025,.022),edge);wire('Anse du bouchon',[(k*.098,0,1.501),(k*.132,0,1.497),(k*.148,-.006,1.471),(k*.152,.003,1.407),(k*.157,.025,1.375),(k*.137,.046,1.361)],.0105,m);wire('Spire / broche latérale',[(k*(.122+.022*j/28),.018+.029*cos(j*tau/20),1.348+.03*sin(j*tau/20)) for j in range(28)],.009,m)
        # A through pin, an eye around its axle and two shoulders on the
        # porcelain face make the kinematic chain readable at studio distance.
        wire('Tourillon sous le levier',[(k*.099,.016,1.348),(k*.148,.016,1.348)],.012,m)
        wire('Œil fermé du levier',[(k*.147,.016+.025*cos(j*tau/32),1.348+.025*sin(j*tau/32)) for j in range(33)],.007,m)
        bead('Rosette sur la traverse émaillée',(k*.117,0,1.501),(.017,.019,.020),m,24)
    wire('Levier rabattable', [(-.14,.016,1.36),(-.162,-.048,1.319),(-.141,-.115,1.264),(-.081,-.147,1.223),(0,-.15,1.217),(.082,-.147,1.223),(.141,-.115,1.264),(.162,-.048,1.319),(.14,.016,1.36)],.013,m)

def jar():
    gl=mat('Mat_Glass_Clear / épaisse paroi',(.79,.9,.83),0,.1);rim=mat('Mat_Glass_Rim / section épaisse',(.53,.75,.65),0,.12);gum=mat('Joint orange en caoutchouc',(.95,.19,.018),0,.52);cl=mat('Inox du collier',(.68,.73,.75),.90,.235);honey=mat('Pastille émaillée / or miel',(.82,.45,.072),.38,.26,.28)
    prof=[(.051,.0001,1),(.043,.235,1),(.017,.292,1),(0,.324,1),(.007,.355,1),(.024,.381,1),(.055,.397,1),(.094,.407),(.155,.413),(.786,.413),(.833,.411),(.878,.404),(.912,.391),(.944,.365),(.964,.347),(.984,.342),(1.006,.344,1),(1.013,.361,1),(1.038,.362,1),(1.046,.347,1),(1.046,.315,1),(1.018,.312,1),(.986,.314,1)]
    # A rounded-square storage vessel, blending to a round mouth for its gasket.
    def shape(x,y,z,a,j):
        t=max(0,min(1,(.979-z)/.172));k=1/(abs(cos(a))**3.7+abs(sin(a))**3.7)**(1/3.7);return (x*(1+(k-1)*t),y*(1+(k-1)*t)*(.94+.06*(1-t)),z)
    loft('Verrine large bouche, coins doux, piédouche',prof,[gl,rim],80,mod=shape);loft('Ceinture de papier',[(.254,.4135),(.257,.415),(.701,.415),(.704,.4135)],[wrap()],80,3.7,.94,(.254,.704));tor('Collier inférieur',.345,.012,.998,cl)
    loft('Joint plat / languette de préhension',[(1.036,.317),(1.04,.368),(1.048,.375),(1.066,.375),(1.071,.367),(1.071,.323)],[gum],80,mod=lambda x,y,z,a,j:(x*(1+.14*exp(-((a+.64)/.19)**2)),y*(1+.14*exp(-((a+.64)/.19)**2)),z));
    loft('Couvercle verre moulé / dôme et étagement',[(1.058,.308,1),(1.065,.353,1),(1.072,.37,1),(1.088,.372,1),(1.10,.365),(1.113,.333),(1.143,.309),(1.175,.268),(1.19,.22),(1.194,.177,1),(1.189,.149,1),(1.187,.0001,1)],[gl,rim],80);loft('Cachet du couvercle',[(1.186,.146),(1.191,.15),(1.196,.142),(1.198,.001)],[honey],56)
    # Rear hinge and opposing over-centre latch are anchored to both bands.
    for k in [-1,1]:
        wire('Étrier de fermeture du verre',[(k*.187,.30,1.004),(k*.18,.337,1.081),(k*.185,.304,1.119),(k*.272,.152,1.153),(k*.278,0,1.159),(k*.258,-.158,1.144),(k*.182,-.291,1.106),(k*.112,-.353,1.092)],.014,cl)
        wire('Broche de charnière',[(k*.22,.272,.998),(k*.185,.35,1.012),(k*.136,.365,1.009),(k*.104,.358,1.001)],.013,cl)
    wire('Axe arrière',[(-.204,.345,1.016),(.204,.345,1.016)],.019,cl);wire('Crochet avant',[(-.118,-.35,1.093),(-.105,-.383,1.101),(.105,-.383,1.101),(.118,-.35,1.093)],.015,cl)
    for k in [-1,1]:wire('Tirant de sauterelle',[(k*.086,-.382,1.103),(k*.105,-.395,1.052),(k*.122,-.411,.995),(k*.115,-.429,.976)],.011,cl)
    wire('Palette de sauterelle', [(-.121,-.411,.99),(-.136,-.439,.966),(-.103,-.443,.879),(-.063,-.443,.856),(.063,-.443,.856),(.103,-.443,.879),(.136,-.439,.966),(.121,-.411,.99)],.018,cl);wire('Axe de genouillère',[(-.14,-.412,.982),(.14,-.412,.982)],.015,cl)
    # Loose tricolour whole-grain penne. Bias-cut lips and an open, darker
    # lumen read through glass; varied packing includes pieces seen end-on.
    rng=random.Random(9014);mats=[mat(n,c,0,r) for n,c,r in [('Blé dur',(.81,.54,.213),.63),('Épinard',(.29,.39,.115),.72),('Tomate',(.62,.202,.074),.67),('Semoule / intérieur',(.39,.233,.091),.81)]];vs=[];fs=[];ids=[];n=12
    for layer in range(8):
        if layer in (3,4):continue
        for ring,count in [(0,16),(1,10),(2,5)]:
          for i in range(count):
            a=(i+rng.uniform(-.27,.27)+layer*.45)*tau/count;r=[.326,.215,.092][ring]/(abs(cos(a))**3.4+abs(sin(a))**3.4)**(1/3.4);center=Vector((r*cos(a),r*sin(a)*.93,.133+layer*.107+rng.uniform(-.031,.029)));M=Matrix.Rotation(a+pi/2+rng.uniform(-.5,.5),3,'Z')@Matrix.Rotation(rng.uniform(-.77,.77),3,'Y');length=rng.uniform(.113,.185);rr=rng.uniform(.042,.06);start=len(vs);c=rng.choices([0,1,2],weights=[7,2,2])[0]
            for j,(along,size) in enumerate([(-.5,.94),(-.48,1),(.47,1),(.5,.94),(.5,.61),(.43,.57),(-.43,.57),(-.5,.61),(-.5,.94)]):
                for k in range(n):
                    u=tau*k/n;s=rr*size*(1+.06*cos(k*pi));vs.append(tuple(center+M@Vector((along*length+cos(u)*rr*.53,s*cos(u),s*sin(u)*.86))))
                    if j<8:fs.append(tuple(start+h for h in [j*n+k,j*n+(k+1)%n,(j+1)*n+(k+1)%n,(j+1)*n+k]));ids.append(c if j<4 or j==7 else 3)
            # Fit the WHOLE rigid cut pasta inside the inner bottle profile.
            # The shoulder gets narrower upwards; a simple polar bound at the
            # kernel centre leaked isolated tips through the window in proof B.
            piece=[Vector(v) for v in vs[start:]]
            # The punt rises to 51 mm at its centre. Lift the whole lowest
            # noodle, not its individual tips, clear of this dished floor.
            if layer==0:
                lift=max(0,.055-min(p.z for p in piece))
                for vertex in piece:vertex.z+=lift
            for step in range(13):
                good=True
                for x,y,z in piece:
                    layers=prof[4:16];rad=next((ra+(rb-ra)*(z-za)/(zb-za) for (za,ra,*_),(zb,rb,*_) in zip(layers,layers[1:]) if za<=z<=zb),.326 if z>.98 else .351)
                    t=max(0,min(1,(.979-z)/.172));a=math.atan2(y/(1-.06*t),x);support=rad*(1+((abs(cos(a))**3.7+abs(sin(a))**3.7)**(-1/3.7)-1)*t)-.014
                    if math.hypot(x,y/(1-.06*t))>support:good=False;break
                if good:break
                off=Vector((center.x*.026,center.y*.026,0));piece=[v-off for v in piece]
            vs[start:]=[tuple(v) for v in piece]
    mesh('Penne tricolores / coupe oblique et conduit',vs,fs,mats,ids)

def cup():
    base=mat('Plastique thermoformé crème',(.94,.9,.85),0,.35,.27);silver=mat('Mat_Foil_Silver / membrane tendue',(.82,.83,.8),.77,.265);edge=mat('Joint thermoscellé',(.63,.61,.59),.66,.38);p=3.55;depth=.88
    prof=[(.025,.001,1),(.024,.145,1),(.003,.187,1),(0,.203,1),(.008,.217,1),(.019,.222,1),(.035,.22,1),(.063,.228,1),(.083,.235),(.465,.293),(.548,.309),(.568,.312,1),(.578,.318,1),(.584,.329,1),(.587,.346,1),(.596,.352,1),(.605,.35,1),(.61,.344,1),(.61,.314,1),(.604,.308,1)]
    loft('Pot conique / jonc roulé et portée de soudure',prof,[wrap(),base],84,p,depth,(.08,.57));n=100;rings=[]
    for j,(r, dz) in enumerate([(.00015,0),(.13,.001),(.235,.002),(.286,.0014),(.312,.0003),(.321,.0018),(.332,.0018),(.342,0),(.344,-.0008),(.344,-.0034),(.333,-.0036),(.307,-.0037),(.00015,-.0037)]):
        row=[]
        for k in range(n):
            a=tau*k/n-pi;c,s=cos(a),sin(a);u=math.atan2(sin(a+.79),cos(a+.79));ear=exp(-(u/.196)**4)*max(0,min(1,(r-.311)/.03));rr=r+.063*ear
            z=.614+dz+.01*ear**1.6+.0017*sin(3*a+15*r)*sin(pi*min(1,r/.315))**2+.0013*cos(13*a-7*r)*exp(-((r-.277)/.035)**2)
            row.append((rr*copysign(abs(c)**(2/p),c),depth*rr*copysign(abs(s)**(2/p),s),z))
        rings.append(row)
    # Traverse outer perimeter toward the centre for an upward top surface.
    o=skin('Opercule / bord scellé, dessous et onglet',rings[::-1],[silver,edge],[1,1,1,1,1,0,1,0,0,0,0,0]);uv=o.data.uv_layers.active
    for l in o.data.loops:
        x,y,_=o.data.vertices[l.vertex_index].co;uv.data[l.index].uv=(.5+x/ .84,.5+y/.74)

def pouch():
    ink=wrap();violet=mat('Mat_Bag_Seal / mors striés',(.18,.047,.41),.17,.4,.3);lip=mat('Filet de soudure',(.38,.14,.64),.26,.29);n=96;rows=[]
    # Two broad panels, pinched side walls with re-entrant gussets. The bag
    # stands on its oval bottom fold; the upper crimp is thin, not inflated.
    for j in range(39):
        t=j/38; fullness=(1-exp(-12*t))*(1-exp(-6*(1-t)));row=[]
        for k in range(n):
            a=tau*k/n;c,s=cos(a),sin(a);av=abs(s);x=.505*copysign(abs(c)**.62,c)*(1+.04*cos(t*pi)-.068*sin(t*pi))+.011*sin(8*t)*fullness;y=math.copysign(av**.43*(.032+.118*(1-t)**3+.215*fullness),s);channel=exp(-((av-.24)/.105)**2);x-=copysign(.118*fullness*channel,c);fold=exp(-((abs(c)-(.75+.15*cos(pi*t)))/.073)**2);y-=copysign(fullness*(.049*fold+.025*exp(-((t-.17-.09*c)/.05)**2)*abs(c)),s);z=.024+1.535*t+.018*fullness*sin(2*a+.2);row.append((x,y,z))
        rows.append(row)
    def u(k,i):return .5+(1-cos(k*tau/n))*.25 if i<n/2 else (1+cos(k*tau/n))*.25
    skin('Complexe souple / plis rentrants et navette de fond',rows,[ink],umap=u)
    skin('Fond en W thermosoudé',[[(x*.78,y*.86,0) for x,y,z in rows[0]],rows[0]],[violet]);skin('Membrane de fond',[[(x*.78,y*.86,0) for x,y,z in rows[0]],[(x*.01,y*.01,.021) for x,y,z in rows[0]]],[violet]);
    for k in [-1,1]:
        tube('Soudure longitudinale de soufflet',[(r[0 if k==1 else n//2][0],0,r[0][2]) for r in rows],.0055,lip,8)
    bands=[]
    for q in range(10):
        t=q/9;band=[]
        for i in range(n):
            a=i*tau/n;notch=.031*max(0,1-abs(t-.43)/.25);x=(.506-notch)*copysign(abs(cos(a))**.64,cos(a));y=(.032-.019*t+.004*cos(t*6*pi))*copysign(abs(sin(a))**.38,sin(a));band.append((x,y,1.559+.089*t-.003*t*(1+cos(44*pi*x))))
        bands.append(band)
    skin('Barrette de fermeture : trois lignes et amorces',bands,[violet,lip],[0,1,0,0,0,1,0,0,0]);skin('Chant du film',[bands[-1],[(x,0,1.648) for x,y,z in bands[-1]]],[lip]);wire('Recouvrement dorsal',[(.09,r[n//4][1]+.001,r[n//4][2]) for r in rows[::2]],.009,violet)

if __name__=='__main__':
    for i,fn in enumerate([can,pump,bottle,jar,cup,pouch],1):
        if os.getenv('PACK_BODY') and str(i)!=os.environ['PACK_BODY']:continue
        clear();fn();save(f'corps_0{i}')
