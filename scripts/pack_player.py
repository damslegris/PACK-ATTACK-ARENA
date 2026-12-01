#!/usr/bin/env python3
"""Build a double-clickable WebGL player. No server, CDNs, npm or Python at play time.

Original active files are reconstructed BYTE FOR BYTE. Before gzip, transpose
byte lanes in tightly packed glTF views where that compresses better. This is
a reversible transport filter; it never quantises, reorders or edits vertices.
"""
import argparse
import base64
import gzip
import hashlib
import json
import mimetypes
from pathlib import Path
import re
import struct
import zlib

ROOT = Path(__file__).resolve().parents[1]
MIME = {'.glb':'model/gltf-binary','.bin':'application/octet-stream','.ttf':'font/ttf','.webp':'image/webp','.mp3':'audio/mpeg'}

def filtered_glb(blob):
    length = struct.unpack_from('<I', blob, 12)[0]
    doc = json.loads(blob[20:20+length]); start = 28+length
    sizes = {5120:1,5121:1,5122:2,5123:2,5125:4,5126:4}
    arity = {'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
    output = bytearray(blob); ops = []; done = set()
    for a in doc.get('accessors', []):
        key = a.get('bufferView')
        if key is None or key in done or a['type'] not in arity: continue
        view = doc['bufferViews'][key]; stride = arity[a['type']]*sizes[a['componentType']]
        if a.get('byteOffset',0) or view['byteLength'] != stride*a['count'] or view.get('byteStride',stride) != stride or a['count'] < 180: continue
        done.add(key); off = start+view.get('byteOffset',0); n = view['byteLength']; raw = blob[off:off+n]
        planes = [raw[k::stride] for k in range(stride)]
        plain = b''.join(planes)
        delta = b''.join(bytes((x-y)&255 for x,y in zip(p,b'\0'+p)) for p in planes)
        choices = [raw,plain,delta]; mode = min(range(3), key=lambda i: len(zlib.compress(choices[i],5)))
        if mode: output[off:off+n] = choices[mode]; ops.append([off,a['count'],stride,mode])
    return output, ops

def build(out):
    out.mkdir(parents=True, exist_ok=True)
    env = (ROOT/'src/core/AssetLoader.ts').read_text()
    style = '\n'.join((ROOT/'styles'/f).read_text() for f in ('main.css','paddock.css'))
    payload = bytearray(); rows = []; hashes = {}
    for f in sorted((ROOT/'assets').rglob('*')):
        if not f.is_file() or f.suffix not in ('.png','.webp','.bin','.glb','.mp3','.ttf'): continue
        rel = f.relative_to(ROOT).as_posix()
        if rel.startswith('assets/textures/env/') and '/pass04/' not in rel and rel not in env: continue
        if f.suffix == '.ttf' and rel not in style: continue
        if f.name == 'skin_01_0.png': continue  # superseded by the protected hero wrap
        blob = f.read_bytes(); hashes[rel] = hashlib.sha256(blob).hexdigest()
        filtered, ops = filtered_glb(blob) if f.suffix=='.glb' else (blob, [])
        rows.append([rel,MIME.get(f.suffix,mimetypes.guess_type(f.name)[0]),len(payload),len(blob),ops]); payload.extend(filtered)
    compressed = gzip.compress(payload,compresslevel=9,mtime=0)
    # Decode bounded strings, not one giant string of UTF-16 characters.
    parts = [base64.b64encode(compressed[i:i+49152]).decode('ascii') for i in range(0,len(compressed),49152)]
    (out/'matieres.js').write_text('globalThis.PACK_TRACK_DATA='+json.dumps([rows,parts],separators=(',',':'))+';\n')
    (out/'pack-attack.bundle.js').write_bytes((ROOT/'runtime/pack-attack.bundle.js').read_bytes())
    boot = '''<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#111813"><title>JOUER · PACK ATTACK / TRI OR DIE</title><style>body{margin:0;background:#111813;color:#ebeee4;font:600 16px system-ui}#disk-status{position:fixed;inset:0;display:grid;place-content:center;gap:8px;background:#111813;z-index:5}#disk-status b{color:#f4ff00;font:italic 900 2em system-ui}</style></head><body><div id="disk-status" role="status"><b>PACK ATTACK</b><span>Ouverture du parc des machines…</span></div><div id="app-frame"><canvas id="game-canvas"></canvas><div id="speed-lines-overlay" class="hidden"></div><div id="ui-layer"></div></div><script src="matieres.js"></script><script>
    (async()=>{const [rows,chunks]=globalThis.PACK_TRACK_DATA;
    const slices=chunks.map(s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)));chunks.length=0;
    const stream=new Blob(slices).stream().pipeThrough(new DecompressionStream('gzip'));
    const data=await new Response(stream).arrayBuffer(), urls=new Map();
    for(const [name,mime,offset,length,ops] of rows){const view=new Uint8Array(data,offset,length);
      for(const [at,count,stride,mode] of ops){const len=count*stride,raw=view.subarray(at,at+len),tmp=new Uint8Array(len);let k=0;
        for(let a=0;a<stride;a++){let prev=0;for(let j=a;j<len;j+=stride){const b=raw[k++];tmp[j]=mode===1?b:(prev=(prev+b)&255);}}raw.set(tmp);}
      urls.set(name,URL.createObjectURL(new Blob([view],{type:mime})));}
    window.__PACK_DISK_ASSETS__=urls;delete globalThis.PACK_TRACK_DATA;
    const css=document.createElement('style');css.textContent=__CSS__.replace(/\\.\\.\\/(assets\\/[^'\")]+)/g,(_,path)=>urls.get(path)||path);document.head.append(css);
    document.querySelector('#disk-status').remove();const game=document.createElement('script');game.src='pack-attack.bundle.js';document.body.append(game);
    })().catch(err=>{console.error(err);document.querySelector('#disk-status span').textContent='Ouverture impossible. Extrayez tout le ZIP, puis utilisez un navigateur récent compatible WebGL 2.'});
    </script></body></html>'''
    (out/'JOUER.html').write_text(boot.replace('__CSS__',json.dumps(style)))
    (out/'asset-sha256.json').write_text(json.dumps(hashes,ensure_ascii=False,indent=2)+'\n')
    print(f'{len(rows)} local resources | {len(payload):,} exact bytes | {len(compressed):,} compressed bytes')

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('output',type=Path);args=p.parse_args();build(args.output)
