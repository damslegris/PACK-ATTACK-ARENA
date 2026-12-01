"""Course diagram from two actual mesh surveys. Footprints = bounds, not navmesh."""
import json, sys
from pathlib import Path
from html import escape
before,after,out=map(Path,sys.argv[1:4]);a=json.loads(before.read_text());b=json.loads(after.read_text())
svg=['<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="692" viewBox="0 0 1280 692" role="img" aria-label="Plans comparés du circuit et coupe du compacteur"><rect width="1280" height="692" fill="#142321"/><g font-family="system-ui,sans-serif">']
def text(x,y,val,s,c='#eff0e5',bold=600):svg.append(f'<text x="{x}" y="{y}" fill="{c}" font-weight="{bold}" font-size="{s}">{escape(val)}</text>')
text(34,47,'PARC DES MATIÈRES    /    PLAN DES TRAVAUX',31);text(35,76,'Implantations relevées sur les meshes installés • tracé en mètres • empreintes englobantes, pas des colliders.',16,'#b1c4bd')
for n,d in enumerate([a,b]):
    off=34+n*623;svg.append(f'<rect x="{off}" y="102" width="588" height="377" rx="7" fill="#243634"/>');text(off+16,133,'01   TÉMOIN  /  D52BA78' if n==0 else '02   USINE TRAVERSÉE',20,'#f4ff00');
    svg.append(f'<clipPath id="plot{n}"><rect x="{off+6}" y="144" width="576" height="329"/></clipPath><g clip-path="url(#plot{n})">')
    def pt(p):return off+99+(p[0]+125)*.54,153+(-p[1]+38)*.54
    for g in d['footprints']:
        name=g['name'];
        if any(q in name for q in ['Vallons','Sols de service','silhouette']):continue
        pts=[pt(p) for p in g['outline']];color='#769d8d' if name.startswith(('Usine02','Mobile02','Flux','Manipulateur')) else '#b19664' if name.startswith('Campus02') else '#425c57';svg.append('<polygon points="'+' '.join(f'{u:.1f},{v:.1f}' for u,v in pts)+f'" fill="{color}" opacity=".8"/>');
    svg.append('<polyline points="'+' '.join('%.1f,%.1f'%pt(p) for p in d['trace'])+'" fill="none" stroke="#edf843" stroke-width="3.4" stroke-linejoin="round"/>');
    for sector in d['sections']:
        u,v=pt(sector['at']);svg.append(f'<circle cx="{u}" cy="{v}" r="7.5" fill="#f2f1df"/>');text(u-3.7,v+4,str(sector['id']),11,'#152b25',800)
    svg.append('</g>');svg.append(f'<path d="M{off+17} 451h27" stroke="#f4ff00" stroke-width="3"/>');text(off+16,469,'50 m',12,'#dce6d9')
text(40,523,'06    /    COUPE LONGITUDINALE DU LIT DE PRESSE',21,'#f4ff00');text(41,551,'À droite, passage continu. À gauche, dérivation entraînée, 3,40 m de large. Les deux rejoignent le même tablier.',17)
def pp(z,y):return 55+(-z-689)*42,625-(y-9.6)*46
for coords,col in [([(-689,10.2),(-716,10.5)],'#b6d0cb'),([(-689,10.2),(-694,10.2+5/90),(-700,8.96),(-704.8,8.96),(-710.8,10.2+21.8/90),(-716,10.5)],'#56dbab')]:svg.append('<polyline points="'+' '.join('%.1f,%.1f'%pp(*p) for p in coords)+f'" fill="none" stroke="{col}" stroke-width="4.5"/>')
text(55,665,'−689 m',14);text(514,679,'Palier +8,96 m',14,'#80e3bb');text(1138,665,'−716 m',14);svg.append('</g></svg>');out.write_text(''.join(svg)+'\n')
