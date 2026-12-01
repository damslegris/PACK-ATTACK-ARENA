#!/usr/bin/env python3
"""Build the *file:* player from the published P12 bytes. Python stdlib, no npm.
Usage: python3 -B scripts/standalone12/pack.py /outside/the/repo
"""
import argparse
import base64
import gzip
import hashlib
import json
import sys
import zipfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE.parent))
from pack_player import MIME, filtered_glb  # reversible glTF transport, not an asset edit

SOURCE = '7681c9bf051edfc6bf887f7830f7653a8c41c3b6'
BUNDLE = '23285f52862427e6dff16f240dde5f6f7982271e40f574960730c64500011f53'
ARCHIVE = 'PACK-ATTACK-P12-STANDALONE'
sha = lambda data: hashlib.sha256(data).hexdigest()


def build(out):
    if out.resolve().is_relative_to(ROOT):
        raise ValueError('Write the release outside the source checkout')
    out.mkdir(parents=True, exist_ok=True)
    manifest = json.loads((ROOT / 'runtime/build.json').read_bytes())
    assert manifest['sourceRevision'] == SOURCE

    def checked(name):
        data = (ROOT / name).read_bytes()
        if sha(data) != manifest['files'][name]:
            raise ValueError('Published resource mismatch: ' + name)
        return data

    game = checked(manifest['bundlePath'])
    assert sha(game) == BUNDLE
    # The signed network receipt covers all eager loads of P12, including audio,
    # LOD indices, fonts and CSS art. The only lazy assets are the other portraits.
    receipt = json.loads((ROOT / 'review/production12/qa/lecteur.json').read_bytes())
    assert receipt['executedSHA256'] == BUNDLE
    assets = {v['key'] for v in receipt['files'] if v['key'].startswith('assets/')}
    assets.update(f'assets/art/day10/portraits/{f:02}-{s}.webp' for f in range(1, 7) for s in range(4))
    assert len(assets) == 129 and sum(p.endswith('.glb') for p in assets) == 16
    style = '\n'.join(checked('styles/' + name).decode() for name in ('main.css', 'paddock.css'))
    template = (HERE / 'index.html').read_text(encoding='utf-8')
    # Inlining the tiny host avoids a blank page on a partial extraction. The
    # two large files are ordinary classic scripts: no CORS fetch of file URLs.
    host = (HERE / 'host.js').read_text(encoding='utf-8')
    report = (HERE / 'benchmark.js').read_text(encoding='utf-8')
    page = template.replace('/* BENCHMARK */', report).replace('/* HOST */', host).replace("'GAME_STYLESHEET'", json.dumps(style))
    rows = []
    asset_bytes = 0
    for path in sorted(assets):
        data = checked(path)
        asset_bytes += len(data)
        suffix = Path(path).suffix
        ops, codec, packed = [], 'raw', data
        if suffix in ('.glb', '.bin', '.ttf'):
            filtered, ops = filtered_glb(data) if suffix == '.glb' else (data, [])
            # Per-file members, one working buffer at a time on office machines.
            packed = gzip.compress(bytes(filtered), compresslevel=9, mtime=0)
            codec = 'gzip'
        rows.append([path, MIME.get(suffix, 'image/png'), len(data), codec, ops, base64.b64encode(packed).decode('ascii')])
    table = 'globalThis.PACK_TRACK_DATA=' + json.dumps(rows, separators=(',', ':')) + ';\n'
    files = {'index.html': page.encode(), 'Jeu/matieres.js': table.encode('ascii'),
             'Jeu/pack-attack.bundle.js': game, 'LISEZ-MOI.txt': (HERE/'LISEZ-MOI.txt').read_bytes(),
             'Licences/Three-MIT.txt': (HERE/'Three-MIT.txt').read_bytes()}
    for font in ('Kanit', 'SpaceMono'):
        name = font + '-OFL.txt'
        files['Licences/' + name] = (ROOT/'assets/fonts'/name).read_bytes()
    dest = out / (ARCHIVE + '.zip')
    with zipfile.ZipFile(dest, 'w') as z:
        for name, data in sorted(files.items()):
            entry = zipfile.ZipInfo(f'{ARCHIVE}/{name}', (2026, 1, 1, 0, 0, 0))
            entry.create_system, entry.external_attr = 3, 0o100644 << 16
            z.writestr(entry, data, compress_type=zipfile.ZIP_DEFLATED, compresslevel=9)
    with zipfile.ZipFile(dest) as z:
        assert z.testzip() is None
    print(json.dumps({'archive': dest.name, 'sha256': sha(dest.read_bytes()), 'compressedBytes': dest.stat().st_size,
                      'extractedBytes': sum(map(len, files.values())), 'entries': len(files), 'assets': len(rows),
                      'assetBytes': asset_bytes, 'sourceRevision': SOURCE, 'bundleSHA256': BUNDLE}, indent=2))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('output_dir', type=Path)
    build(parser.parse_args().output_dir)
