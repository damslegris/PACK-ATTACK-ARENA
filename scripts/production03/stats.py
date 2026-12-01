"""Aggregate measured bot passages without crediting a missed or mixed gate."""
from collections import Counter, defaultdict
import json
from pathlib import Path
from statistics import median
import sys


def summarise(data):
    races = [d for d in data if 'seed' in d]
    assert len({r['seed'] for r in races}) == len(races) == 6
    lines = {
        'compacteur': [('s6_return_drum',), ('s6_transfer_pit',)],
        'palonnier': [('s7_crown_lip', 's7_crown_catch'),
                      ('s7_stairs_left',) * 2, ('s7_stairs_right',) * 2],
        'ciseaux': [('s8_mail_in', 's8_mail_cross', 's9_mail_out'),
                    ('s8_runoff', 's8_dispatch_bridge', 's9_dispatch_out')],
    }
    proof = {}
    for site, valid in lines.items():
        bucket = defaultdict(list)
        for race in races:
            rows = [r for r in race['passages'] if r['site'] == site]
            assert len(rows) == len({r['slot'] for r in rows}) == 11
            for r in rows:
                lane = tuple(b[0] if len(b) == 1 else None for b in r['gates'])
                completed = lane in valid
                if lane[0] == 's7_crown_lip':
                    completed = completed and r['jump'] and r['land']
                bucket[lane[0] if completed else 'non_classé'].append(r)
        proof[site] = {
            k: dict(completed=len(rs), profiles=dict(Counter(r['profile'] for r in rs)),
                    medianSeconds=round(median(r['seconds'] for r in rs), 3),
                    medianMetres=round(median(r['metres'] for r in rs), 2),
                    gainedRank=sum(r['entryRank'] > r['exitRank'] for r in rs))
            for k, rs in bucket.items()
        }
    assert all(r['finishes'] == r['uniqueRanks'] == 12 and r['events']['CHECKPOINT'] == 84 for r in races)
    return dict(seeds=[r['seed'] for r in races], gridSlots=12,
                nonPlayerPassages=sum(len(r['passages']) for r in races), byLine=proof,
                simultaneousBotPairs=sum(len(r['simultaneous']) for r in races),
                tests=[d for d in data if 'seed' not in d])


if __name__ == '__main__':
    src, out = map(Path, sys.argv[1:])
    report = summarise([json.loads(l) for l in src.read_text().splitlines()])
    out.write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
