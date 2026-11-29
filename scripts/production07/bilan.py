"""Relire les journaux identifiés, sans piloter le moteur ni retoucher le chronomètre."""

import json
import runpy
from collections import Counter
from pathlib import Path

R = Path(__file__).resolve().parents[2]
old = R / "review/production06/qa"
Q = R / "review/production07/qa"


def read(n):
    return json.loads((Q / (n + ".json")).read_text())


calc = runpy.run_path(str(R / "scripts/production06/bilan.py"))["peloton"]
race = Q / "course-07.jsonl"
records = list(map(json.loads, race.read_text().splitlines()))
grids = [r for r in records if "drive" in r]
assert records[-1]["originalGateOutcomes"] == 42
pairs = read("paires")["report"]
sites = {}
for case in pairs:
    for id in case["pair"]:
        strokes = [p for g in grids for p in g["throats"] if p["id"] == id]
        hits = [
            p
            for g in grids
            for p in g["drive"]["impacts"]
            if p["id"] == id
            and not next(
                v["player"] for v in g["drive"]["finishers"] if v["who"] == p["who"]
            )
        ]
        assert len(strokes) == 66 and len(hits) > 0
        sites[id] = dict(
            passages=len(strokes),
            inSweep=sum(p["stroke"] for p in strokes),
            hits=len(hits),
        )
keys = {}
for k in ["solo", "course"]:
    v = read(k)
    ev = v["events"]
    assert [e["kind"] for e in ev].count("CHECKPOINT") == 7
    keys[k] = dict(
        time=next(e["t"] for e in ev if e["kind"] == "FINISH"),
        rank=v["rank"],
        roster=v["roster"],
        bots=v["brains"],
        storage=v["recordsChanged"],
        events=Counter(e["kind"] for e in ev),
    )
res = {
    "06": calc(old / "course-06.jsonl"),
    "07": calc(race),
    "tools07": sites,
    "runs": sum(len(p["runs"]) for p in pairs),
    "gates": records[-1]["originalGateOutcomes"],
    "keyboard": keys,
}
(Q / "bilan.json").write_text(json.dumps(res, ensure_ascii=False, indent=2) + "\n")
print(keys, sites)
