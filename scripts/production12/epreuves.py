"""Compact review made strictly from real WebGL photographs. No player assets."""
import json,os,hashlib,subprocess,sys
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import numpy as np
w=Path(sys.argv[1]); dst=Path('review/production12'); media=dst/'medias';qa=dst/'qa';media.mkdir(exist_ok=True);qa.mkdir(exist_ok=True)
read=lambda p:json.loads(p.read_text());write=lambda name,data:(qa/(name+'.json')).write_text(json.dumps(data,indent=2,ensure_ascii=False)+'\n');sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest();build=read(Path('runtime/build.json'));ff=os.environ.get('FFMPEG','ffmpeg');font=ImageFont.truetype('assets/fonts/Kanit-Bold.ttf',15)
sources={'10-h':'10','10-m':'10-m','11-f':'11','11-m':'11-m','12-m':'E'};keys=['grille','poussoir','tri','caillebotis','halle','descente','sprint'];shots=[];template=read(w/'10-m'/'lecture.json')['rows'];meta={}
for label,folder in sources.items():
 j=read(w/folder/'lecture.json');assert not j['errors'] and len(j['rows'])==7;meta[label]=j['build'];
 for a,b in zip(template,j['rows']):
  for k in ['k','i','t','actors','eye','rotation','fov','buffer']:assert a[k]==b[k],(label,a['k'],k)
  assert b['gl']==0;shots.append(dict(edition=label,**{k:b[k] for k in ('k','i','t','lens','p50','ms','calls','triangles','buffer')}))
 for k in keys:
  image=Image.open(w/folder/(k+'.jpg'));assert image.size==(704,396);image.save(media/f'{label}-{k}.webp',quality=85,method=5)
assert meta['12-m']['sourceRevision']==build['sourceRevision']
for profile,prefix in [('f','PERFORMANCE'),('h','HIGH')]:
 for k in keys:Image.open(w/'E'/f'{prefix}-{k}.jpg').save(media/f'12-{profile}-{k}.webp',quality=85,method=5)
write('prises',{'scope':'704×396 DPR 1. 12 acteurs, horloges et caméra comparés exactement aux sept marques. Temps bloqués exploratoires (activité de banc parfois concurrente), pas des FPS. Pour la série chronométrée seule voir isole.json.', 'builds':meta,'matched':len(shots),'shutters':shots})

def movie(name,frames,hz):
 frames=[i.convert('RGB') for i in frames];a,b=frames[0].size;assert a%2==b%2==0 and all(im.size==(a,b) for im in frames)
 path=media/(name+'.mp4');subprocess.run([ff,'-v','error','-y','-f','rawvideo','-pixel_format','rgb24','-video_size',f'{a}x{b}','-framerate',str(hz),'-i','pipe:0','-an','-c:v','libx264','-threads','2','-pix_fmt','yuv420p','-crf','19' if name=='bords' else '24','-preset','fast','-movflags','+faststart',str(path)],input=b''.join(im.tobytes() for im in frames),check=True)
 check=subprocess.run([ff,'-v','error','-i',str(path),'-f','framemd5','-'],capture_output=True,check=True).stdout.splitlines();n=sum(line.startswith(b'0,') for line in check);assert n==len(frames);return {'file':path.name,'size':[a,b],'framesDecoded':n,'hzOfSimulation':hz,'sha256':sha(path),'bytes':path.stat().st_size}
films=[]
for edition,folder in [('10','10-m'),('11','11-m'),('12','E')]:films.append(movie('roulage-'+edition,[Image.open(w/folder/f'm{i}.jpg') for i in [*range(276,286),*range(321,331)]],10))
films.append(movie('virage',[Image.open(w/'E'/f'virage-{i}.jpg') for i in range(72)],30)); modes=read(w/'aa'/'lecture.json');assert not modes['errors'];compare=[];residual={};
for i in range(321,329):
 board=Image.new('RGB',(1104,264),'#17231b');d=ImageDraw.Draw(board)
 for c,(key,label) in enumerate([('edge','Discontinuités · 11'),('post','Directionnel · 12'),('4','Couverture · MSAA 4×')]):
  pic=Image.open(w/'aa'/f'aa-{key}-{i}.jpg').crop((168,130,536,366));board.paste(pic,(c*368,28));d.text((c*368+7,3),label,font=font,fill='#daff97');residual.setdefault(key,[]).append(np.asarray(pic.convert('L'),dtype=float));
 compare.append(board)
films.append(movie('bords',compare,10));write('films',films);aa_numbers={}
for key in ['edge','post']:
 err=np.stack(residual[key])-np.stack(residual['4']);aa_numbers[key]={'meanAbsLumaVs4':round(float(np.abs(err).mean()),2),'meanAbsDeltaOfResidual':round(float(np.abs(np.diff(err,axis=0)).mean()),2)}
write('bords',{'build':modes['build'],'requests':modes['motion'],'blockedMs':{r['k']:r['ms'] for r in modes['rows']},'screenCrop':[168,130,368,236],'frames':8,'codeValuesOf255':aa_numbers,'limits':'Deux JPEG différents, trajectoire de caméra identique. Écart de luminance et de ses variations devant le témoin 4× : pas une mesure indépendante du mouvement, du scintillement perçu ou du temps de présentation.'});compare[3].save(media/'bords.webp',quality=94)
# CSS-sized crops, never interpolated after a capture. Record WebGL pixel dimensions separately.
defs=read(w/'definition-E'/'lecture.json');assert not defs['errors'] and len(defs['rows'])==6 and all(r['buffer'][1]==int(r['k'].split('-')[-1]) for r in defs['rows'])
write('definitions',{'build':defs['build'],'css':[1600,925],'rows':[{k:r[k]for k in ['k','i','t','buffer','ms','gl','fov','eye']}for r in defs['rows']]});
for name in ['tri','grille']:
 board=Image.new('RGB',(360*3,264),'#19271e');d=ImageDraw.Draw(board)
 for col,h in enumerate([730,900,1080]):
  im=Image.open(w/'definition-E'/f'{name}-{h}.jpg');assert im.size==(1600,925);rect=(345,10,705,246) if name=='tri' else (605,309,965,545);board.paste(im.crop(rect),(360*col,28));d.text((360*col+6,2),str(h)+' lignes · même fenêtre CSS',font=font,fill='#d9ff9e')
 board.save(media/('definition-'+name+'.webp'),quality=95)
print(f'{len(shots)} marques, {len(films)} films décodés, {sum(p.stat().st_size for p in media.iterdir())} octets de médias')
# Lossless control: same poses, DOM speed overlay hidden in both, only optical
# pass on/off. Image y grows downwards; the shader's target y grows upwards.
lens=read(w/'E'/'lens.json');a=np.asarray(Image.open(w/'E'/'optique.png').convert('RGB'),dtype=float);b=np.asarray(Image.open(w/'E'/'temoin.png').convert('RGB'),dtype=float);assert a.shape==b.shape==(396,704,3);v,u=np.mgrid[0:396,0:704];u=(u+.5)/704;v=1-(v+.5)/396;ax,ay=lens['aim'];err=np.abs(a-b);center=(np.abs(u-ax)<.105)&(np.abs(v-ay)<.13);edge=(np.abs(u-.5)>.37);c=float(err[center].mean());e=float(err[edge].mean());assert c<1 and e>2,(c,e);write('propulsion',dict(lens,centerMeanAbsRgb=c,edgeMeanAbsRgb=e,centerPixels=int(center.sum()),edgePixels=int(edge.sum()),range=255,method='PNG sans perte. Mêmes acteur/caméra/temps ; lentille seule, avec puis sans. Pas un jugement perceptuel.'))
