"""Verify the *recorded* Production 02 receipt. No external dependencies.
This checks consistency and provenance, not a substitute for re-running WebGL.
"""
import hashlib
import json
from math import dist
from pathlib import Path
import struct

ROOT = Path(__file__).resolve().parents[2]
REVIEW = ROOT / 'review/production02'
BUNDLE = '0106663781e18fce679185d836400e744ecf60ef4aef0505520256f941894e5b'
# Title/build identity and delivery guard only; keep the gallery's historical hash above.
CORRECTED_BUNDLE = '458e3c5fb01aa5a52d12cd710b304e75a3a34f1a8190148e9ff5466f1f06634f'
LOD = '81f6fc9f2a264712dde2cea2aaec4a7b4102e2647478caa007e18690685b9d0b'
STOPS = '01-grid 02-press 03-transfer 04-hoist 05-robot 05-optics 06-die 06-buffer 07-elevator 08-cascade 09-quay 09-arrival'.split()


def load(path):
    return json.loads((REVIEW / path).read_text())


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def jpeg_size(path):
    data = path.read_bytes()
    assert data[:2] == b'\xff\xd8' and data[-2:] == b'\xff\xd9', path
    i = 2
    while data[i] == 255:
        tag = data[i+1]
        if tag in (192, 193, 194):
            height, width = struct.unpack_from('>HH', data, i+5)
            return width, height
        i += 2 + struct.unpack_from('>H', data, i+2)[0]
    raise ValueError(f'No SOF in {path}')


def check_delivery():
    """Link receipt, actual browser program, published files and saved pixels."""
    received = load('livraison/lecteur.json')
    release = json.loads((ROOT/'runtime/build.json').read_text())
    assert received['v8SourceSHA256'] == CORRECTED_BUNDLE == release['files'][release['bundlePath']]
    assert received['launch']['build']['sourceRevision'] == release['sourceRevision']
    assert received['launch']['badge'] == f"PRODUCTION {release['production']} · {release['sourceRevision'][:8]}"
    assert not received['errors'] and not received['launch']['registrations']
    paths = {r['path'] for r in received['files']}
    assert len(paths) == 103 and sum(p.endswith('.glb') for p in paths) == 17
    for r in received['files']:
        assert not r['fromServiceWorker'] and release['files'][r['path']] == r['sha256']
        assert (ROOT/r['path']).stat().st_size == r['bytes']
    assert [s['name'] for s in received['checks']] == STOPS
    for s in received['checks']:
        assert digest(REVIEW/'livraison/course'/(s['name']+'.jpg')) == s['imageSHA256']
        assert s['vsAfter']['playfieldSSIM'] > .98 and s['vsAfter']['fullMeanAbsRGB'] < 2
    matched = load('livraison/reprises.json')
    assert [s['name'] for s in matched] == STOPS[8:]
    for s in matched:
        assert s['playfieldSSIM'] > .98 and s['fullMeanAbsRGB'] < 2
        assert digest(REVIEW/'matched'/(s['name']+'.jpg')) == s['referenceSHA256']
        assert digest(REVIEW/'livraison/reprises'/(s['name']+'.jpg')) == s['imageSHA256']
    native = load('livraison/conduite.json')
    assert not native['errors'] and native['grid']['phase'] == 'COUNTDOWN'
    assert native['enteringPress']['phase'] == 'RACING' and native['enteringPress']['z'] < -63
    assert not native['enteringPress']['autopilot']
    old, stale, fixed = load('livraison/cache.json')
    assert stale['correctGallery'] and stale['executed'] == old['executed'] != stale['bundleOnDisk']
    assert stale['bundle']['wireStatus'] == 304 and stale['presses'] == 0
    assert fixed['bundle']['wireStatus'] == 200 and fixed['executed'] == CORRECTED_BUNDLE
    assert fixed['presses'] == 3 and fixed['wrongBundleRejected']
    supplemental = load('livraison/details.json')
    inspection = load('livraison/inspection.json')
    assert len(supplemental) == 11 and inspection['bundleSHA256'] == CORRECTED_BUNDLE
    assert inspection['views'] == load('qa/inspection.json')['views'] and not inspection['errors']
    for s in supplemental:
        assert digest(REVIEW/'details'/(s['name']+'.jpg')) == s['referenceSHA256']
        assert digest(REVIEW/'livraison/details'/(s['name']+'.jpg')) == s['imageSHA256']
        assert s['playfieldSSIM'] > .98 and s['fullMeanAbsRGB'] < 2
    print('Delivery receipt: 103 verified HTTP bodies, V8 fingerprint, native drive, '
          '12 continuous + 4 matched + 11 supplemental images, stale-cache regression. OK.')


def check():
    runtime = digest(ROOT/'runtime/pack-attack.bundle.js')
    assert runtime in (BUNDLE, CORRECTED_BUNDLE), 'Not a reviewed runtime'
    if runtime == CORRECTED_BUNDLE:
        files = json.loads((ROOT/'runtime/build.json').read_text())['files']
        assert all(digest(ROOT/name) == expected for name, expected in files.items())
        check_delivery()
    assert digest(ROOT/'assets/art/plant/field-indices.bin') == LOD
    old, run, replay = [load(f'{d}/observations.json') for d in ('before','after','matched')]
    for q in (old, run):
        assert q['seed'] == 2026 and q['preset'] == 'HIGH' and q['viewport'] == [1440,810]
        assert not q['errors'] and [s['name'] for s in q['spots']] == STOPS
    assert not replay['errors'] and [s['name'] for s in replay['spots']] == STOPS[8:]
    delta = []
    for i, (a,b) in enumerate(zip(old['spots'], run['spots'][:8] + replay['spots'])):
        assert a['name'] == b['name'] and a['rank'] == b['rank'] and a['time'] == b['time']
        assert all(abs(a[k]-b[k]) < 1e-6 for k in ('x','y','z','fov'))
        d = dist(a['camera'], b['camera']); delta.append(d)
        assert d < .0001 and dist(a['quaternion'], b['quaternion']) < 1e-6, a['name']
        if i >= 8: assert b['replayedTicks'] == 120 and abs(b['time'] - b['startTime'] - 2) < 1e-9
        for folder in (['before','after','matched'] if i >= 8 else ['before','after']):
            assert jpeg_size(REVIEW/folder/(STOPS[i]+'.jpg')) == (1440,810)

    cases = [json.loads(row) for row in (REVIEW/'qa/race.jsonl').read_text().splitlines()]
    assert [r['seed'] for r in cases[:6]] == list(range(2026,2032))
    assert all(r['finishes']==r['uniqueRanks']==12 and r['events']['CHECKPOINT']==84 for r in cases[:6])
    assert len(cases[6]['expressLandings']) == 10 and len(cases[6]['compactorBranches']) == 2
    assert cases[7]['originalGateOutcomes'] == 42 and cases[7]['blockedFinishBypass']
    site, browser, inspection = [load(f'qa/{n}.json') for n in ('site-survey','browser-qa','inspection')]
    assert not browser['errors'] and not inspection['errors'] and inspection['bundleSHA256'] == BUNDLE
    assert site['hits'] == browser['clearance']['hits'] == 0 and site['lines'] == 6676
    assert len(browser['races']) == 3 and all(r['phase']=='RESULTS' and r['player']['CHECKPOINT']==7 for r in browser['races'])
    assert browser['audio']['decoded']==20 and browser['audio']['playing']
    trace = inspection['trace']; pose = inspection['pose']
    assert trace['endPhase']=='RESULTS' and trace['samples'] > 800 and not trace['hits'] and not trace['airborneFloorIntersections']
    assert len(pose['jaws'])==4 and pose['maxJawError']<.018 and pose['maxTransferError']<.002 and pose['maxTableError']<.002
    lo,hi = inspection['branches']; assert lo['left'] and not hi['left']
    assert not lo['respawns'] and not hi['respawns'] and lo['lens']['y']<9.02 and hi['lens']['y']>10.20
    details = [v['id'] for v in inspection['views']] + ['10-reprise-en-course','11-principal-en-course']
    assert len(details) == 11
    for key in details: assert jpeg_size(REVIEW/'details'/(key+'.jpg')) == (1440,810)
    for file in inspection['files']:
        asset = (ROOT/file['path']).resolve(); assert asset.is_relative_to(ROOT) and file['status']==200
        # The earlier HTTP receipt is immutable. Only these two response
        # bodies changed in the delivery correction; checked by digest above.
        if runtime == BUNDLE or file['path'] not in ('index.html','runtime/pack-attack.bundle.js'):
            assert asset.stat().st_size == file['bodyBytes'], file['path']

    film = load('qa/frame-log.json'); frames = film['frames']
    assert film['simulationFps']==18 and len(frames)==144
    for i,label in enumerate(('Presses','Automates','Compacteur','Plongée')):
        segment = frames[i*36:(i+1)*36]
        assert all(s['frame']==i*36+j and s['label']==label for j,s in enumerate(segment))
        assert abs(segment[-1]['time']-segment[0]['time']-35/18)<.02
    assert digest(REVIEW/'parcours.mp4') == '71c4c10c02637485c730ce2cc5cf9e2a7d73478032db8919c2010cf96f397e34'
    print(f'12 comparison pairs, max camera delta {max(delta):.8f} m. 6 simulations, 3 browser races; '
          f'{len(details)} supplemental views, {site["lines"]} clearance rays, {len(frames)} film frames. OK.')


if __name__ == '__main__':
    check()
