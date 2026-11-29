"""Comparable read-only measures; no feedback into the two drivers."""

from collections import Counter
from pathlib import Path
import json, math, statistics as st

R = Path(__file__).resolve().parents[2]
D = R / "review/production06"
Q = D / "qa"
BORDS = [-20, 36, 158, 296, 434, 604, 796, 964, 1156, 1336]


def dist(v):
    v = sorted(v)
    return (
        {
            "n": len(v),
            "p50": round(st.median(v), 3),
            "p90": v[math.ceil(0.9 * len(v)) - 1],
            "max": v[-1],
        }
        if v
        else {"n": 0}
    )


def peloton(file):
    rows = [
        a
        for line in file.read_text().splitlines()
        if "drive" in (a := json.loads(line))
    ]
    assert [d["seed"] for d in rows] == list(range(2026, 2032))
    hits = []
    resets = []
    passes = []
    all_swaps = 0
    times = []
    strict = [0, 0]
    live = Counter()
    stocks = Counter()
    sweeps = Counter()
    counts = Counter()
    grids = []
    heights = Counter()
    g4 = Counter()
    for d in rows:
        pilots = d["drive"]["finishers"]
        ids = {p["who"] for p in pilots if not p["player"]}
        assert len(ids) == 11 and {p["rank"] for p in pilots} == set(range(1, 13))
        times.extend(p["time"] for p in pilots if not p["player"])
        w = d["watch"]
        assert w["checkpoints"] == [[1, 2, 3, 4, 5, 6, 7]] * 12
        passes.extend(e for e in w["passes"] if {e["by"], e["past"]} <= ids)
        all_swaps += len(w["passes"])
        hits.extend(e for e in d["drive"]["impacts"] if e["who"] in ids)
        resets.extend(e for e in w["resets"] if e["who"] in ids)
        counts.update(d["events"])
        ranks = {p["who"]: p["rank"] for p in pilots}
        bands = {
            i: {x["m"]: x for x in d["drive"]["passages"][i] + w["bands"][i]}
            for i in ids
        }
        for i in ids:
            heights["bas" if bands[i][1167]["y"] < 1 else "haut"] += 1
            g4[
                "gauche"
                if bands[i][366]["x"] < -2.3
                else "droite"
                if bands[i][366]["x"] > 2.3
                else "centre"
            ] += 1
            for j in ids:
                if j <= i:
                    continue
                for k, m in enumerate((1287, 1320)):
                    strict[k] += (bands[i][m]["t"] - bands[j][m]["t"]) * (
                        bands[i][1335]["t"] - bands[j][1335]["t"]
                    ) < 0
        for q in d.get("throats", []):
            if q["id"].startswith("V6_") or q["id"] in ("G4_verrou", "F8_depiler"):
                stocks[q["id"]] += 1
                sweeps[q["id"]] += q["stroke"]
                live[q["id"]] += q["air"]
        grids.append(
            {
                "seed": d["seed"],
                "ranks": d["uniqueRanks"],
                "finish": d["lastFinishSeconds"],
                "allPasses": len(w["passes"]),
                "resets": w["resets"],
            }
        )
    return dict(
        finishes=len(rows) * 12,
        orderedCP=7 * 12 * len(rows),
        cpuTime=dist(times),
        cpuHits=len(hits),
        recover=dist([e["seconds"] for e in hits if e["end"] == "racing"]),
        ends=Counter(e["end"] for e in hits),
        cpuResets=len(resets),
        regain=dist([e["regainS"] for e in resets if e["regainS"] is not None]),
        allPasses=all_swaps,
        rivalPasses=len(passes),
        afterSort=sum(e["at"] >= 1287 for e in passes),
        after1320=sum(e["at"] >= 1320 for e in passes),
        strict=strict,
        events=counts,
        grids=grids,
        g4=g4,
        quai=heights,
        sectorPasses=[
            sum(a <= e["at"] < b for e in passes) for a, b in zip(BORDS, BORDS[1:])
        ],
        tools={
            k: {
                "passages": total,
                "inSweep": sweeps[k],
                "air": live[k],
                "hits": sum(e["id"] == k for e in hits),
            }
            for k, total in stocks.items()
        },
    )


def analyse():
    p05 = peloton(R / "review/production05/qa/course-05.jsonl")
    p06 = peloton(Q / "course-06.jsonl")
    course = json.loads((Q / "course.json").read_text())
    solo = json.loads((Q / "solo.json").read_text())
    rows = course["rows"]
    sec = []
    seams = []
    for i, (a, b) in enumerate(zip(BORDS, BORDS[1:]), 1):
        sample = [v for v in rows if a <= -v["z"] < b and v["phase"] == "RACING"]
        ev = [e for e in course["events"] if a <= -e["z"] < b]
        sec.append(
            {
                "id": i,
                "kmh50": round(3.6 * st.median(max(0, v["v"]) for v in sample), 1),
                "jump": sum(e["kind"] == "JUMP" for e in ev),
                "hit": sum(e["kind"] == "OBSTACLE_HIT" for e in ev),
                "pad": sum(e["kind"] == "BOOST_PAD" for e in ev),
                "passes": p06["sectorPasses"][i - 1],
            }
        )
        if i < 9:
            pre = next(v for v in rows if -v["z"] >= b - 9)
            post = next(v for v in rows if -v["z"] >= b + 9)
            seams.append(
                {
                    "entre": f"{i:02}→{i+1:02}",
                    "m": b,
                    "seconds": round(post["t"] - pre["t"], 2),
                    "entryKmh": round(pre["v"] * 3.6, 1),
                    "exitKmh": round(post["v"] * 3.6, 1),
                }
            )
    p = sorted(p06["tools"].items())
    ids = [v for k, v in p if k.startswith("V6_")]
    temps = json.loads((Q / "traversees.json").read_text())["report"]
    tr = {
        k: dist([v["seconds"] for v in temps if v["line"] == k])
        for k in sorted({v["line"] for v in temps})
    }
    return {
        "05": p05,
        "06": p06,
        "newInstalled": len(ids),
        "newRivalHits": sum(v["hits"] for v in ids),
        "newTouched": sum(v["hits"] > 0 for v in ids),
        "sectors": sec,
        "seams": seams,
        "placed": tr,
        "keyboard": {
            key: {
                "finish": next(e["t"] for e in val["events"] if e["kind"] == "FINISH"),
                "rank": val["rank"],
                "events": Counter(e["kind"] for e in val["events"]),
            }
            for key, val in [("course", course), ("solo", solo)]
        },
    }


if __name__ == "__main__":
    d = analyse()
    (Q / "bilan.json").write_text(json.dumps(d, ensure_ascii=False, indent=2) + "\n")
    for k in ["05", "06"]:
        print(
            k,
            {
                p: d[k][p]
                for p in (
                    "cpuTime",
                    "cpuHits",
                    "cpuResets",
                    "recover",
                    "regain",
                    "allPasses",
                    "rivalPasses",
                    "afterSort",
                    "after1320",
                    "strict",
                    "g4",
                    "quai",
                )
            },
        )
        print(d[k]["events"])
    print(d["newRivalHits"], d["newTouched"], d["sectors"], d["seams"])
