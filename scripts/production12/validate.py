"""Local/publication gate, standard library only; no WebGL claims from hashes."""
from pathlib import Path
import json,hashlib,sys,subprocess
root=Path(__file__).resolve().parents[2];d=root/'review/production12';qa=d/'qa';read=lambda n:json.loads((qa/(n+'.json')).read_text());sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest();build=json.loads((root/'runtime/build.json').read_text());assert build['production']=='12';revision=build['sourceRevision'];assert len(revision)==40
subprocess.run([sys.executable,'-B',str(root/'scripts/serve.py'),'--verify-only'],check=True)
matched=read('prises');assert matched['builds']['12-m']['sourceRevision']==revision and matched['matched']==35
assert all(r['buffer']==[704,396] for r in matched['shutters']);assert sum(1 for f in (d/'medias').glob('*-?-*.webp'))==49
for r in read('films'):
 p=d/'medias'/r['file'];assert p.stat().st_size==r['bytes'] and sha(p)==r['sha256'] and r['framesDecoded']>0
c=read('contrats');assert c['build']['sourceRevision']==revision and c['hudCenters']==16 and c['skinsChecked']==24 and set(c['status'].values())=={'0'};assert c['maxErrorCssPx']<.06 and c['adaptation']['initial']==c['adaptation']['end']
g=read('graines');assert sha(root/'review/production10/qa/course.jsonl')==g['sha256'] and sum(r['finishes']for r in g['runs'])==72 and sum(r['events']['CHECKPOINT']for r in g['runs'])==504
loop=read('soumissions');assert [r['draws']for r in loop['rows']]==[12,6,3] and len(set(r['t']for r in loop['rows']))==1;assert read('horloges')['replay'] and read('continu')['marks']==len(json.loads((root/'review/production10/qa/projection.json').read_text())['rows']);assert all(r['gl']==0 and r['buffer'][1]==int(r['k'].split('-')[-1])for r in read('definitions')['rows']);assert read('propulsion')['edgeMeanAbsRgb']>read('propulsion')['centerMeanAbsRgb'];assert read('natif')['partial'] and read('natif')['result']['total']['submissions']>0
for v in read('isole').values():assert all(len(row['ms'])==5 and row['gl']==0 and row['buffer']==[704,396] for row in v['rows'])
receipt=read('lecteur');assert receipt['badge']=='PRODUCTION 12 · '+revision[:8] and not receipt['errors'] and receipt['executedSHA256']==read('reconstruction')['bundle']==build['files'][build['bundlePath']];assert read('reconstruction')['files']==len(build['files']);assert receipt['glbs']==16 and receipt['drive']['field']==12
if '--publication' in sys.argv:room=read('salle');assert room['picturesDecoded']==49 and len(room['movies'])==5 and room['status']==206 and not room['errors']
print('12 : lecteur signé, sept marques appariées, deux définitions témoins + 900, AA, cadence, 6 graines et retour indépendant conformes.')
