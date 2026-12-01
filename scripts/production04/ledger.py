"""Compare the same six grids. Non-player outcomes only; no fabricated contact IDs on 03."""

from collections import Counter, defaultdict
import json
import math
import statistics as S
import sys
from pathlib import Path


def ledger(text):
    rows = [
        r
        for line in text.splitlines()
        if line.startswith("{")
        for r in [json.loads(line)]
        if "drive" in r
    ]
    assert len(rows) == 6
    allhits = []
    results = []
    resets = []
    marks = defaultdict(list)
    routes = Counter()
    times = defaultdict(list)
    bymachine = Counter()
    byprofile = defaultdict(Counter)
    overtakes = Counter()
    per = []
    joint = Counter()
    partial = 0
    tableUsers = Counter()
    pairs = []
    for row in rows:
        d = row["drive"]
        drivers = {r["who"]: r for r in d["finishers"] if not r["player"]}

        def get(i, m):
            return next(b for b in d["passages"][i] if b["m"] == m)

        hs = [x for x in d["impacts"] if x["who"] in drivers]
        allhits += hs
        rs = [r for r in d["resets"] if r["who"] in drivers]
        resets += rs
        results += list(drivers.values())
        bymachine.update(h["id"] for h in hs)
        for table, slots in d.get("tables", {}).items():
            tableUsers[table] += sum(
                int(i) in drivers and ticks >= 3 for i, ticks in slots.items()
            )
        passes = Counter()
        loops = Counter((r["who"], r["cp"]) for r in rs)
        for i, r in drivers.items():
            byprofile[r["profile"]]["runs"] += 1
            byprofile[r["profile"]]["hits"] += sum(h["who"] == i for h in hs)
            for m in (325, 351, 382, 1167, 1320):
                g = get(i, m)
                lane = (
                    ("G" if g["x"] < -2 else "D" if g["x"] > 2 else "C")
                    if m != 1167
                    else ("haut" if g["y"] > 0 else "bas")
                )
                marks[m].append(lane)
            times["sprint48"].append(round(get(i, 1335)["t"] - get(i, 1287)["t"], 3))
            times["apresTri"].append(round(get(i, 1335)["t"] - get(i, 1249)["t"], 3))
            for k in drivers:
                if k <= i:
                    continue
                for m in [1249, 1287, 1320]:
                    if (get(i, m)["t"] - get(k, m)["t"]) * (
                        get(i, 1335)["t"] - get(k, 1335)["t"]
                    ) < 0:
                        passes[m] += 1
                        if m == 1287:
                            pairs.append(
                                dict(
                                    seed=row["seed"],
                                    drivers=[drivers[j]["driver"] for j in (i, k)],
                                    at1287=[get(j, m)["t"] for j in (i, k)],
                                    atFinish=[drivers[j]["time"] for j in (i, k)],
                                    ranks=[drivers[j]["rank"] for j in (i, k)],
                                )
                            )
        for r in row["passages"]:
            if not all(len(g) == 1 for g in r["gates"]):
                partial += 1
                continue
            label = r["gates"][0][0]
            routes[label] += 1
            times[label].append(r["seconds"])
            joint[label] += r["entryRank"] > r["exitRank"]
        per.append(
            dict(
                seed=row["seed"],
                finish=row["finishes"],
                ranks=row["uniqueRanks"],
                cp=row["events"]["CHECKPOINT"],
                cpuHits=len(hs),
                cpuResets=len(rs),
                maxResetsSameDriverAtCP=max(loops.values(), default=0),
                first=min(r["time"] for r in drivers.values()),
                last=max(r["time"] for r in drivers.values()),
                permanentPairReversals=passes,
                concurrentStacks=len(row["simultaneous"]),
            )
        )
        overtakes.update(passes)

    def spread(vals):
        vals = sorted(vals)
        return {
            "n": len(vals),
            "min": vals[0],
            "p50": round(S.median(vals), 3),
            "p90": vals[math.ceil(0.9 * len(vals)) - 1],
            "max": vals[-1],
        }

    new = [
        h
        for h in allhits
        if h["id"].startswith(
            (
                "aiguille",
                "indexeur",
                "battant",
                "sertisseuse",
                "transbordeur",
                "emboutisseuse",
                "balancier",
                "taquet",
                "peigne",
                "courrier",
                "rob_s5",
            )
        )
    ]
    rec = [h["seconds"] for h in allhits if h["end"] == "racing"]
    return dict(
        grids=per,
        tablesObservedAtLeast3Ticks=tableUsers,
        latePairs=pairs,
        newTools=dict(
            contacts=len(new),
            lateral1_5m=sum(h["lateral"] >= 1.5 for h in new),
            recovered=spread([h["seconds"] for h in new if h["end"] == "racing"])
            if new
            else None,
        ),
        finishTimes=spread([r["time"] for r in results]),
        cpuImpacts=len(allhits),
        cpuResets=len(resets),
        resetsByCP=Counter(r["cp"] for r in resets),
        recoveryEnds=Counter(h["end"] for h in allhits),
        groundAnd80pcRunAfterHitS=spread(rec),
        displacedSidewaysAtLeast1_5m=sum(h["lateral"] >= 1.5 for h in allhits),
        raisedAtLeast0_5m=sum(h["rise"] >= 0.5 for h in allhits),
        unsupportedDuringEpisode=sum(h["offDeck"] for h in allhits),
        rankLossOnRecoveredImpact=sum(
            h["end"] == "racing" and h["rankOut"] > h["rank"] for h in allhits
        ),
        impactsByMachine=bymachine,
        profiles=byprofile,
        galleryAndQuay={k: Counter(v) for k, v in marks.items()},
        supportedLines=routes,
        partialLines=partial,
        rankGainsOnLine=joint,
        intervals={k: spread(v) for k, v in times.items()},
        pairReversalsToFinish=overtakes,
    )


if __name__ == "__main__":
    a, b, out = map(Path, sys.argv[1:])
    data = {
        "method": "Non-player only. Recovery = first grounded, no stun, forward >=10.08 m/s after contact. Report pre-emption separately. Side displacement and rise are measured from event until recovery, not inferred velocity. Off-deck = no supported sample under that driver. Reversals = strict change of pair order between two first crossings; ties ignored.",
        "03": ledger(a.read_text()),
        "04": ledger(b.read_text()),
    }
    out.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n")
