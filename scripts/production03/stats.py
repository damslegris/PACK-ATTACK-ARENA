"""Aggregate observed, completed bot passages. Keep unclassified gates visible."""
import collections, json, statistics, sys
from pathlib import Path
src, out=map(Path,sys.argv[1:]);data=[json.loads(l) for l in src.read_text().splitlines()];races=[d for d in data if 'seed' in d]
proof={};names={'compacteur':('s6_return_drum','s6_transfer_pit'),'palonnier':('s7_crown_lip','s7_stairs_left','s7_stairs_right'),'ciseaux':('s8_mail_in','s8_runoff')}
for site,lanes in names.items():
    rows=[r for race in races for r in race['passages'] if r['site']==site];assert len(rows)==11*len(races)
    assert all(len({r['slot'] for r in race['passages'] if r['site']==site})==11 for race in races)
    bucket=collections.defaultdict(list)
    for r in rows:
        line=r['gates'][0][0] if all(len(b)==1 for b in r['gates']) else 'non_classé'
        if line=='s7_crown_lip' and not(r['jump'] and r['land'] and r['gates'][1]==['s7_crown_catch']):line='non_classé'
        if line=='s8_mail_in' and r['gates'][1:]!=[['s8_mail_cross'],['s9_mail_out']]:line='non_classé'
        bucket[line].append(r)
    proof[site]={k:dict(completed=len(rs),profiles=dict(collections.Counter(r['profile'] for r in rs)),medianSeconds=round(statistics.median(r['seconds'] for r in rs),3),medianMetres=round(statistics.median(r['metres'] for r in rs),2),gainedRank=sum(r['entryRank']>r['exitRank'] for r in rs)) for k,rs in bucket.items()}
assert all(r['finishes']==r['uniqueRanks']==12 and r['events']['CHECKPOINT']==84 for r in races)
report={'seeds':[r['seed'] for r in races],'gridSlots':12,'nonPlayerPassages':sum(len(r['passages']) for r in races),'byLine':proof,'simultaneousBotPairs':sum(len(r['simultaneous']) for r in races),'tests':[d for d in data if 'seed' not in d]};out.write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
