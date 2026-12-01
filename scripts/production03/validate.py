#!/usr/bin/env python3
"""Offline receipt for the 03 exhibit. For the HTTP/browser tests see the handoff."""
import hashlib
import json
from pathlib import Path
import re
import sys

sys.dont_write_bytecode = True
from stats import summarise

ROOT = Path(__file__).resolve().parents[2]
REVIEW = ROOT / 'review/production03'
SOURCE = '1739a2ea80aad99bcc810507704c4507d9ea58df'
SHA = 'fcc99b50c9b32830070dc1517fca05936f7686f899853c0808fad3210bef1fbd'
ID = {'production': '03', 'sourceRevision': SOURCE}


def load(name):
    return json.loads((REVIEW / name).read_text())


def digest(file):
    return hashlib.sha256(file.read_bytes()).hexdigest()


def picture(rel):
    file = REVIEW / rel
    assert file.stat().st_size > 4000 and file.read_bytes()[:3] == b'\xff\xd8\xff', rel


def check():
    manifest = json.loads((ROOT / 'runtime/build.json').read_text())
    assert manifest['sourceRevision'] == SOURCE and manifest['files'][manifest['bundlePath']] == SHA
    assert all(digest(ROOT / p) == h for p, h in manifest['files'].items())
    rebuild = load('qa/reconstruction.json')
    assert rebuild['source'] == SOURCE
    assert all(digest(ROOT / p) == h for p, h in rebuild['independentBuild']['identical'].items())
    assert all(digest(REVIEW / p) == h for p, h in rebuild['independentBuild']['identicalResults'].items())
    receipt = load('qa/recu.json')
    assert receipt['executedSHA256'] == SHA and receipt['drive']['build'] == ID
    assert not receipt['errors'] and receipt['glbs'] == 17 and receipt['matched'] == len(receipt['files'])
    assert receipt['drive']['end'][1] < -62 and not receipt['drive']['autopilot']
    assert all(manifest['files'][f['key']] == f['sha256'] for f in receipt['files'])
    assert all(f['status'] == 200 and f['sha256'] == manifest['files'][f['name']] for f in receipt['revalidation'])

    seams = [f'{i:02d}-{i+1:02d}' for i in range(1, 9)]
    old, new = (load(d + '/observations.json') for d in ('before', 'after'))
    assert old['build']['production'] == '02' and new['build'] == ID
    for a, b in zip(old['rows'], new['rows']):
        assert len(a['racers']) == 12 and all(a[k] == b[k] for k in ('id', 'z', 'eye', 'rot', 'fov', 'time', 'rank'))
    for dir_, report in [('before', old), ('after', new)]:
        assert not report['errors'] and report['quality'] == 'HIGH' and [r['id'] for r in report['rows']] == seams
        strip = load(dir_ + '/traversee.json')
        assert strip['build'] == report['build'] and not strip['errors'] and len(strip['rows']) == 24
        assert all(-r['z'] >= r['boundary'] + r['offset'] for r in strip['rows'])
        for name in seams + ['traversee']:
            picture(f'{dir_}/{name}.jpg')

    race = [json.loads(row) for row in (REVIEW / 'qa/race.jsonl').read_text().splitlines()]
    stats = summarise(race)
    assert stats == load('qa/trafic.json') and stats['nonPlayerPassages'] == 198
    for site, lane in [('compacteur', 's6_return_drum'), ('palonnier', 's7_crown_lip'), ('ciseaux', 's8_mail_in')]:
        assert len(stats['byLine'][site][lane]['profiles']) >= 2
    assert stats['simultaneousBotPairs'] > 0
    field, orbit = load('qa/field.json'), load('qa/orbites.json')
    assert field['hits'] == 0 and field['lines'] >= 7000
    assert orbit['samples'] == 7776 and not orbit['hits'] and orbit['minimumLensDistance'] > 1
    drive = load('routes/conduite.json')
    assert drive['build'] == ID and drive['full']['phase'] == 'RESULTS' and not drive['full']['hits'] and not drive['errors']
    assert {(t['site'], t['alternate']) for t in drive['trials']} == {(s, a) for s in stats['byLine'] for a in (False, True)}
    for t in drive['trials']:
        assert not t['hits'] and t['respawns'] == 0 and t['merge']['grounded'] and t['samples'] == len(t['trace'])
        if t['site'] == 'ciseaux':
            assert t['gate'] == t['merge']['checkpoint'] == 7
        if t['site'] == 'palonnier' and t['alternate']:
            assert t['jump'] and t['land']
        for photo in t['photos']:
            picture('routes/' + photo['file'])
        if t['alternate']:
            picture('routes/' + t['mergeFile'])
    rivals = load('routes/rivaux.json')
    assert rivals['build'] == ID and not rivals['errors']
    assert {r['site'] for r in rivals['views']} == {'palonnier', 'ciseaux'}
    for r in rivals['views']:
        assert r['testedMeshes'] > 0 and r['clearRays'] == 6 and r['player']['deck'] != r['rival']['deck']
        picture('routes/' + r['file'])

    film = load('qa/film.json')
    rows = film['rows']
    assert film['build'] == ID and not film['errors'] and film['frames'] == len(rows) == round(film['seconds'] * 10)
    assert rows[0][0] == 'COUNTDOWN' and rows[-1][0] == 'RESULTS' and rows[-1][4] == 7
    assert set(r[4] for r in rows) == set(range(8))
    for a, b in zip(rows, rows[1:]):
        assert 0 <= round(b[1] - a[1], 3) <= .101
        if a[0] == b[0] == 'RACING':
            assert abs(b[1] - a[1] - .1) < .001
    video = REVIEW / 'course-integrale.mp4'
    assert video.read_bytes()[4:8] == b'ftyp' and video.stat().st_size > 1_000_000
    media = load('qa/media.json')
    assert digest(video) == media['sha256'] and film['frames'] == media['decodedFrames']
    native = load('qa/natif/native.json')
    assert native['title'] == receipt['badge'] and not native['enteringPress']['autopilot'] and not native['errors']
    assert native['grid']['phase'] == 'COUNTDOWN' and native['enteringPress']['z'] < -63
    for prod in ('02', '03'):
        timing = load(f'qa/temps-{prod}.json')
        assert timing['build']['production'] == prod and not timing['errors']
        assert timing['callbackSample']['n'] == 20 and [r['id'] for r in timing['matchedJunctions']] == ['05-06', '08-09']
    carnet = load('qa/carnet.json')
    assert carnet['selectedPairs'] == 8 and carnet['slider'] and carnet['thumbs'] == 16 and not carnet['errors']
    assert carnet['stream']['status'] == 206 and carnet['stream']['seconds'] == film['seconds']
    assert carnet['stream']['chapterPlayback']['time'] > 68
    browser = load('qa/browser-qa.json')
    assert not browser['errors'] and browser['interaction']['replay'] and browser['interaction']['actualWraps'] == 24
    assert all(r['phase'] == 'RESULTS' and r['rows'] == 12 and r['player']['CHECKPOINT'] == 7 for r in browser['races'])
    for rel in re.findall(r'\]\(([^)\s]+)\)', (REVIEW / 'README.md').read_text()):
        if '://' not in rel:
            assert (REVIEW / rel.split('#')[0]).exists(), rel
    return f"8 matched thresholds, 48 travel exposures, 6 branches, {stats['nonPlayerPassages']} bot passages, {len(rows)} continuous frames, HTTP/V8 and clean rebuild verified."


if __name__ == '__main__':
    print(check())
