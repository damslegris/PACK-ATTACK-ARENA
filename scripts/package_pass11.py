#!/usr/bin/env python3
"""Assemble an offline player + self-contained evidence. Usage:
python3 scripts/package_pass11.py .cache/atelier delivery
Requires original camera pairs in before/ and edition/, verified browser QA
in qa-edition/ including ligne.mp4, physics-final.log. Never replaces a ZIP.
"""
from pathlib import Path
import argparse
import collections
import csv
import hashlib
import json
import shutil
import subprocess
import sys
import tempfile
import zipfile
from xml.sax.saxutils import escape
from pack_player import build as build_player

ROOT=Path(__file__).resolve().parents[1]
BASE='e2aa6cef71c1cdf5fa385ba0c88ff62b5a5d0aca'
LIMIT=120_000_000
SCENES=[('00-menu','Accueil','Le programme de course remplace le menu sur fond de circuit. Six portraits issus des modèles jouables.'),('01-garage','Garage','Fiche de faction et plateau gradué. Le pilote tourne réellement sur le socle ; pas de rendu fixe à la place de la 3D.'),('02-grid','Grille','Portique et bras conservés. La ligne de presses apparaît dans l’ouverture ; le chrono et le ruban de classement s’écartent au départ.'),('03-intake','Compression','Batteries de lavage, presses PC‑02 à gorge ouverte, convoyeur aérien. Les obstacles actifs restent au premier plan.'),('04-transfer','Transfert','Paliers et arbres en bout de bande, cartouches à rouleaux, colis imprimés et halles de déchargement.'),('05-optics','Tri optique','Joues de protection, cassettes de lecture et numéros de faction sur les trois voies. Les volumes de tri sont ceux du jeu d’origine.'),('06-summit','Sommet','À la crête, la nervure de l’aspiration se découpe dans le portique. L’horizon reste ouvert pour annoncer la pente.'),('07-descent','Plongée','La course s’engage entre les tronçons du collecteur. Une batterie cyclonique latérale donne l’échelle de la chute.'),('08-runout','Sprint','Le quai d’expédition et les casiers de stockage resserrent les perspectives. Le raccourci et les sorties latérales restent intacts.')]
EXTRA=[('09-levage','04 / GALERIES DE LEVAGE'),('10-compactage','06 / COMPACTAGE'),('11-transbordeur','07 / TRANSBORDEUR'),('12-expedition','09 / EXPÉDITION')]

def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def put(path,obj):path.write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n')
def read(p):return json.loads(p.read_text())

def map_svg(data):
    def xy(p):return f'{p[0]:.1f},{-p[1]:.1f}'
    route=' '.join(map(xy,data['trace']));foot='';marks='';gates='';icons=''
    for w in data['footprints']:
        c=('#e5be45' if w['name'].startswith(('Presse','Transport','Collecteur')) else '#366c57' if w['name'].startswith(('Halle','Batterie')) else '#34473f');foot+=f'<polygon points="{" ".join(map(xy,w["outline"]))}" fill="{c}" stroke="#15231a" stroke-width=".8"><title>{escape(w["name"])}</title></polygon>'
    for s in data['sections']:
        x,z=s['at'];marks+=f'<g transform="translate({x},{-z})"><circle r="8.8" fill="#122318" stroke="#bcd9bb" stroke-width="1"/><text dy="3" text-anchor="middle" fill="#ebeddf" font-size="8">{s["id"]:02d}</text></g>'
    for g in data['gates']:
        x,z=g['at'];c={'BAC_JAUNE':'#f4ff00','REEMPLOI':'#00b878','OPTIQUE':'#529dff'}[g['type']];gates+=f'<circle cx="{x}" cy="{-z}" r="2.7" fill="{c}"/>'
    for i in range(2):
        title='AVANT / VOIES CONSERVÉES' if not i else 'APRÈS / NOUVELLES EMPRISES'
        icons+=f'<g transform="translate({99+i*627},85)"><rect x="-91" y="-48" width="621" height="538" fill="url(#grid)"/><text x="-80" y="-62" fill="#c5d5c3" font-size="12">{title}</text>{foot if i else ""}<polyline points="{route}" fill="none" stroke="#0c1511" stroke-width="11" stroke-linejoin="round"/><polyline points="{route}" fill="none" stroke="#dce8d2" stroke-width="5" stroke-linejoin="round"/>{gates}{marks}</g>'
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1264 591" font-family="monospace" font-weight="bold"><rect width="1264" height="591" fill="#142119"/><defs><pattern id="grid" patternUnits="userSpaceOnUse" width="20" height="20"><path d="M20 0H0V20" fill="none" stroke="#314436" stroke-width=".7"/></pattern></defs>'+icons+'</svg>'

def assemble(evidence,delivery):
    qa=evidence/'qa-edition';edited=evidence/'edition';before=evidence/'before';run=read(qa/'browser-qa.json');survey=read(qa/'site-survey.json')
    assert not run['errors'] and not run['diskPlayer']['bad'] and not run['diskPlayer']['httpRequests'] and not survey['hits']
    after_locs=read(edited/'locations.json');before_locs=read(before/'locations.json');assert len(before_locs)==len(after_locs)==6 and all(all(b[k]==a[k] for k in b) for b,a in zip(before_locs,after_locs))
    physics=[json.loads(line) for line in (evidence/'physics-final.log').read_text().splitlines() if line.startswith('{')]
    assert len(physics)==7 and all(r['finishes']==r['uniqueRanks']==12 and r['events']['CHECKPOINT']==84 for r in physics[:6]);assert len(read(qa/'frame-log.json')['frames'])==108
    commit=subprocess.check_output(['git','rev-parse','HEAD'],cwd=ROOT,text=True).strip()
    branch=subprocess.check_output(['git','branch','--show-current'],cwd=ROOT,text=True).strip()
    audit=json.loads(subprocess.check_output([sys.executable,'scripts/audit_size.py'],cwd=ROOT));audit['root']='editable project, before adding this archive';audit['strict_limit']=LIMIT
    delivery.mkdir(parents=True,exist_ok=True);archive=delivery/'PACK-ATTACK-PASS-11.zip';rev=1
    while archive.exists():rev+=1;archive=delivery/f'PACK-ATTACK-PASS-11-r{rev}.zip'
    with tempfile.TemporaryDirectory() as tmp:
        tmp=Path(tmp);book=tmp/'book';book.mkdir()
        for d in ['avant','apres','lectures','mesures','notices']: (book/d).mkdir()
        build_player(book/'jeu')
        locs={l['name']:l for l in after_locs};shots=[]
        for n,title,desc in SCENES:
            for src,dest in [(before,'avant'),(edited,'apres')]:shutil.copy2(src/(n+'.jpg'),book/dest/(n+'.jpg'))
            l=locs.get(n);shots.append([n,title,desc,(f"{l['time']:.2f} s   /   ST {l['station']:.1f} m" if l else '1440 × 900' if n[:2] in ['00','01'] else '1600 × 900')]);
        gallery=''
        for n,title in EXTRA:
            shutil.copy2(edited/(n+'.jpg'),book/'apres');gallery+=f'<div class="tile"><a href="apres/{n}.jpg"><img loading="lazy" src="apres/{n}.jpg" alt="{title}"><b>{title}</b></a></div>'
        for src,dest in [('results.jpg','resultats.jpg'),('portrait-garage.jpg','paddock-vertical.jpg'),('portrait-menu.jpg','accueil-vertical.jpg'),('ligne.mp4','ligne.mp4')]:shutil.copy2(qa/src,book/'lectures'/dest)
        shutil.copy2(ROOT/'assets/fonts/Kanit-BlackItalic.ttf',book/'lectures/titre.ttf')
        for name in ['Kanit-OFL.txt','SpaceMono-OFL.txt']:shutil.copy2(ROOT/'assets/fonts'/name,book/'notices')
        shutil.copy2(ROOT/'node_modules/three/LICENSE',book/'notices/Three-MIT.txt');(book/'notices/Provenance.txt').write_text('Current production build of PACK ATTACK for private creative review. Official reference images are NOT included. No rights to PACK ATTACK or CITEO marks are granted by this export. The game includes Three.js (MIT) and Kanit / Space Mono (SIL OFL). Cycles packshots use the actual project models. Poster and valley backdrop are original generated artwork. Plant tooling, geometry, typography and material finishes are built for this pass.\n')
        (book/'lectures/plan.svg').write_text(map_svg(survey));put(book/'mesures/taille.json',audit);put(book/'mesures/physique.json',physics)
        for src,dest in [(qa/'browser-qa.json','browser.json'),(qa/'site-survey.json','implantation.json'),(qa/'frame-log.json','film.json'),(edited/'locations.json','apres.json'),(edited/'extra.json','secteurs.json'),(before/'locations.json','avant.json')]:shutil.copy2(src,book/'mesures'/dest)
        if (edited/'levage-observation.json').exists():shutil.copy2(edited/'levage-observation.json',book/'mesures')
        shutil.copy2(evidence/'field-lods.log',book/'mesures/indices.txt');shutil.copy2(evidence/'physics-final.log',book/'mesures/regression.txt')
        with (book/'mesures/factions.csv').open('w') as file:
            w=csv.writer(file);w.writerow(['seed','playerFaction','finishes','uniqueRanks','botMedianSeconds','firstBotSeconds','lastFinishSeconds','checkpointEvents']);w.writerows([[r[k] for k in ('seed','playerFaction','finishes','uniqueRanks','botMedianSeconds','firstBotSeconds','lastFinishSeconds')]+[r['events']['CHECKPOINT']] for r in physics[:6]])
        report=(ROOT/'docs/ART_PASS_11.md').read_text();(book/'lectures/production.md').write_text(f'# Production checkpoint\n\n- Base: `{BASE}`\n- Playable final: `{commit}`\n- Branch: `{branch}`\n- Runtime SHA-256: `{sha(book/"jeu/pack-attack.bundle.js")}`\n- Editable project, uncompressed before archive: **{audit["total_bytes"]:,} bytes**.\n\n'+report)
        (book/'index.html').write_text((ROOT/'scripts/review11.html').read_text().replace('__COMMIT__',commit[:9]).replace('__SHOTS__',json.dumps(shots,ensure_ascii=False)).replace('__GALLERY__',gallery))
        (book/'LISEZ-MOI.txt').write_text(f'PACK ATTACK • PARC DES MATIÈRES\n\n1. Extrayez le ZIP intégralement.\n2. Double-cliquez sur index.html, puis JOUER HORS LIGNE. Ou ouvrez directement jeu/JOUER.html.\n3. Utilisez un navigateur récent, avec accélération graphique WebGL 2. Pas de serveur, aucun téléchargement, pas de dépendances à installer.\n4. Flèches ou ZQSD/WASD, Espace = sauter, Maj/E = dash, Échap/P = pause, R = relancer.\n\nLa revue contient de vraies captures avant et après, la vidéo de trois passages, le relevé et les mesures brutes.\nBase : {BASE}\nJouable : {commit}\n')
        expected={p.relative_to(book).as_posix():sha(p) for p in sorted(book.rglob('*')) if p.is_file()};put(book/'sha256.json',expected)
        candidate=tmp/'candidate.zip'
        with zipfile.ZipFile(candidate,'x',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
            for p in sorted(book.rglob('*')):
                if p.is_file():z.write(p,p.relative_to(book).as_posix())
        size=candidate.stat().st_size;combined=audit['total_bytes']+size
        if combined>=LIMIT:raise ValueError(f'Project + review {combined:,} is not below {LIMIT:,}')
        with zipfile.ZipFile(candidate) as z:
            assert z.testzip() is None
            for name,hash_ in expected.items():assert hashlib.sha256(z.read(name)).hexdigest()==hash_,name
        with candidate.open('rb') as src,archive.open('xb') as dest:shutil.copyfileobj(src,dest)
        print(json.dumps({'archive':str(archive),'sha256':sha(archive),'checkedFiles':len(expected)+1,'archiveBytes':size,'editableBytes':audit['total_bytes'],'combinedBytes':combined,'marginBytes':LIMIT-combined,'commit':commit},indent=2))

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('evidence',type=Path);p.add_argument('delivery',type=Path);args=p.parse_args();assemble(args.evidence.resolve(),args.delivery.resolve())
