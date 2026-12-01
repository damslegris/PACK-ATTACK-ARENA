"""Regenerate the race comparison from full traces. No browser, no network."""

from collections import Counter, defaultdict
import json
import math
from pathlib import Path
import statistics as st
import sys

sys.dont_write_bytecode = True
R = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(R / "scripts/production04"))
from ledger import ledger  # noqa: E402 — use the archived recovery definitions

D = R / "review/production05"
Q = D / "qa"
ZONES = [
    ("Convoyeurs", 162, 296),
    ("Galeries", 296, 430),
    ("Sortie des trois portiques", 551, 604),
    ("Batterie de presses", 604, 669),
    ("Balanciers et retour", 750, 794),
    ("Descente–ligne", 1105, 1335),
    ("Après le dernier tri", 1287, 1335),
    ("Photo-finish", 1320, 1335),
]
NEW = ("C3_", "G4_", "T5_", "P6_", "B6_", "F8_", "F9_")


def distribution(seq):
    v = sorted(seq)
    return (
        dict(
            n=len(v),
            p50=round(st.median(v), 3),
            p90=v[math.ceil(len(v) * 0.9) - 1],
            max=v[-1],
            min=v[0],
        )
        if v
        else dict(n=0)
    )


def process(text):
    base = ledger(text)
    base.pop("newTools")  # historical 04 name, not 05 families
    rows = [d for line in text.splitlines() if "drive" in (d := json.loads(line))]
    assert [d["seed"] for d in rows] == list(range(2026, 2032))
    cases = defaultdict(list)
    per = []
    newhits = []
    resp = []
    byzone = {
        k: dict(all=0, rivals=0, sameLevel=0, times=[], jumps=0, dashes=0, hits=0)
        for k, _, _ in ZONES
    }
    supported = Counter()
    usage = {}
    rankRuns = []
    byfamily = defaultdict(Counter)
    for d in rows:
        racers = d["drive"]["finishers"]
        ids = {r["who"] for r in racers if not r["player"]}
        assert len(ids) == 11 and len(racers) == 12
        watch = d["watch"]
        assert len(watch["checkpoints"]) == 12 and all(
            x == [1, 2, 3, 4, 5, 6, 7] for x in watch["checkpoints"]
        )
        assert d["uniqueRanks"] == 12
        hits = [e for e in d["drive"]["impacts"] if e["who"] in ids]
        newhits += [e for e in hits if e["id"].startswith(NEW)]
        resp += [r for r in watch["resets"] if r["who"] in ids]
        pa = watch["passes"]
        pr = [e for e in pa if {e["by"], e["past"]} <= ids]
        grid = {
            "seed": d["seed"],
            "all": len(pa),
            "rivals": len(pr),
            "sameLevel": sum(e["dy"] <= 1.5 for e in pr),
            "finish48": sum(e["at"] >= 1287 for e in pr),
            "playerRank": next(r["rank"] for r in racers if r["player"]),
        }
        per.append(grid)
        for id, ticks in watch["supports"].items():
            supported[id] += sum(
                int(i) in ids and count >= 6 for i, count in ticks.items()
            )
        for i in ids:
            bins = {b["m"]: b for b in d["drive"]["passages"][i] + watch["bands"][i]}
            rankRuns.append(bins[1287]["rank"] - bins[1335]["rank"])
            for mark in (567, 583, 1314):
                b = bins[mark]
                cases[mark].append(
                    b["bed"][-1] if b["bed"] else "en vol / sans appui mesuré"
                )
            for key, lo, hi in ZONES:
                byzone[key]["times"].append(round(bins[hi]["t"] - bins[lo]["t"], 3))
        for key, lo, hi in ZONES:
            c = byzone[key]
            c["all"] += sum(lo <= e["at"] < hi for e in pa)
            c["rivals"] += sum(lo <= e["at"] < hi for e in pr)
            c["sameLevel"] += sum(lo <= e["at"] < hi and e["dy"] <= 1.5 for e in pr)
            c["hits"] += sum(lo <= -e["z"] < hi for e in hits)
            c["jumps"] += sum(
                w in ids and lo <= -z < hi for w, t, z in d["drive"]["jumps"]
            )
            c["dashes"] += sum(
                w in ids and lo <= -z < hi and k == "DASH"
                for w, t, z, k in d["drive"]["launches"]
            )
        if "throats" in d:
            for a in d["throats"]:
                id = a["id"]
                v = usage.setdefault(
                    id,
                    dict(
                        group=a["group"],
                        kind=a["kind"],
                        passages=0,
                        inStroke=0,
                        airInStroke=0,
                        recentJumpInStroke=0,
                        struckDrivers=0,
                    ),
                )
                assert a["who"] in ids
                v["passages"] += 1
                v["inStroke"] += a["stroke"]
                v["airInStroke"] += a["stroke"] and a["air"]
                v["recentJumpInStroke"] += a["stroke"] and a["recentJump"]
                v["struckDrivers"] += any(
                    e["id"] == id and e["who"] == a["who"] for e in hits
                )
    for z in byzone.values():
        z["seconds"] = distribution(z.pop("times"))
    for id, u in usage.items():
        assert u["passages"] == 66
        u["impacts"] = base["impactsByMachine"].get(id, 0)
        c = byfamily[u["kind"]]
        c.update(
            {
                k: u[k]
                for k in [
                    "passages",
                    "inStroke",
                    "impacts",
                    "struckDrivers",
                    "recentJumpInStroke",
                ]
            }
        )
        c["units"] += 1
    return dict(
        **base,
        observedPasses=per,
        windows=byzone,
        positionChanges48=dict(
            gained=sum(x > 0 for x in rankRuns),
            lost=sum(x < 0 for x in rankRuns),
            unchanged=rankRuns.count(0),
            largestGain=max(rankRuns),
            largestLoss=-min(rankRuns),
        ),
        supportsAtLeastSixTicks=supported,
        supportAtStation={k: Counter(v) for k, v in cases.items()},
        usage=usage,
        byFamily=byfamily,
        addedContacts=dict(
            n=len(newhits),
            end=Counter(e["end"] for e in newhits),
            recovery=distribution(
                e["seconds"] for e in newhits if e["end"] == "racing"
            ),
            lateral=sum(e["lateral"] >= 1.5 for e in newhits),
            lostRank=sum(
                e["end"] == "racing" and e["rankOut"] > e["rank"] for e in newhits
            ),
        ),
        afterReset=dict(
            ready=distribution(e["readyS"] for e in resp if e["readyS"] is not None),
            regain=distribution(e["regainS"] for e in resp if e["regainS"] is not None),
        ),
    )


def comparison():
    return {
        edition: process((Q / name).read_text())
        for edition, name in [("04", "temoin-04.jsonl"), ("05", "course-05.jsonl")]
    }


def fmt(v):
    return (
        f"{v:.3f}".rstrip("0").rstrip(".").replace(".", ",")
        if isinstance(v, float)
        else str(v)
    )


def report(d):
    a, b = d["04"], d["05"]
    lines = [
        "# Chronométrage : les mêmes six départs",
        "",
        "Grilles 2026 à 2031. Même ordre de grille, mêmes profils et mêmes graines, physique ordinaire à 60 Hz et deux sous-pas. **66 non-joueurs par édition** ; le douzième est un joueur de contrôle conduit par logiciel. Il est exclu des temps et contacts « rivaux ». Les deux colonnes de dépassements distinguent le peloton complet des seuls duels entre rivaux. Les essais placés et le film n’entrent pas dans ces totaux.",
        "",
        "| Mesure | 04 | 05 |",
        "|---|---:|---:|",
    ]
    for label, fn in [
        (
            "Arrivées / checkpoints ordonnés",
            lambda x: f"{sum(g['finish'] for g in x['grids'])} / {sum(g['cp'] for g in x['grids'])}",
        ),
        (
            "Temps des rivaux : médiane / p90 / maximum (s)",
            lambda x: " / ".join(
                fmt(x["finishTimes"][s]) for s in ("p50", "p90", "max")
            ),
        ),
        ("Contacts outils et obstacles", lambda x: x["cpuImpacts"]),
        ("Réinitialisations après chute ou porte manquée", lambda x: x["cpuResets"]),
        (
            "Reprises : médiane / p90 / maximum (s)",
            lambda x: " / ".join(
                fmt(x["groundAnd80pcRunAfterHitS"][s]) for s in ("p50", "p90", "max")
            ),
        ),
        (
            "Reprises interrompues par un deuxième choc",
            lambda x: x["recoveryEnds"].get("second impact", 0),
        ),
        (
            "Épisodes avec déplacement latéral ≥1,5 m",
            lambda x: x["displacedSidewaysAtLeast1_5m"],
        ),
        (
            "Épisodes suivis d’une perte de rang à la reprise",
            lambda x: x["rankLossOnRecoveredImpact"],
        ),
        (
            "Dépassements confirmés, 12 concurrents",
            lambda x: sum(g["all"] for g in x["observedPasses"]),
        ),
        (
            "Dépassements confirmés entre les 11 rivaux",
            lambda x: sum(g["rivals"] for g in x["observedPasses"]),
        ),
        (
            "Paires inversées entre 1 287 m et la ligne",
            lambda x: x["pairReversalsToFinish"].get(1287, 0),
        ),
        (
            "Paires inversées entre 1 320 m et la ligne",
            lambda x: x["pairReversalsToFinish"].get(1320, 0),
        ),
        (
            "Plus grand gain / perte de rang dans les 48 derniers mètres",
            lambda x: f"+{x['positionChanges48']['largestGain']} / −{x['positionChanges48']['largestLoss']}",
        ),
    ]:
        lines.append("| " + label + " | " + f"{fn(a)} | {fn(b)}" + " |")
    lines += [
        "",
        "Un **dépassement confirmé** part d’une avance ≥0,8 m et finit sur une avance ≥0,8 m dans l’autre sens, observée à chaque pas. Il peut y avoir une réplique. Départ avant 24 m, temps de respawn et concurrents déjà classés sont exclus. Cela mesure l’ordre longitudinal de course, y compris sur deux étages ; `sameLevel` restreint en plus la différence de hauteur à 1,5 m. Une **paire inversée** ne compare que les deux premiers franchissements de stations, sans compter les répliques intermédiaires. Les temps strictement égaux sont exclus. Ne pas additionner les deux mesures.",
        "",
        "## Fenêtres de conduite",
        "",
        "Les trois dernières fenêtres se recouvrent. Passes : peloton entier puis rivaux entre eux. Temps : médiane individuelle des rivaux, pas l’écart entre le premier et le dernier.",
        "",
        "| Portion (m) | Passes, tous 04 → 05 | Passes, rivaux 04 → 05 | Contacts 04 → 05 | Temps (s) 04 → 05 | Sauts / dash 05 |",
        "|---|---:|---:|---:|---:|---:|",
    ]
    for key, lo, hi in ZONES:
        u, v = a["windows"][key], b["windows"][key]
        lines += [
            f"| {key} · {lo}–{hi} | {u['all']} → {v['all']} | {u['rivals']} → {v['rivals']} | {u['hits']} → {v['hits']} | {fmt(u['seconds']['p50'])} → {fmt(v['seconds']['p50'])} | {v['jumps']} / {v['dashes']} |"
        ]
    lines += [
        "",
        "## Quels outils ont vraiment rencontré le peloton ?",
        "",
        "Sur chaque poste, 66 premiers franchissements. **Dans la course de l’outil** = centre de l’emballage dans l’enveloppe latérale balayée à hauteur de course, au même étage (tolérance verticale explicitée dans `throats.ts`). Ce n’est pas une collision. Un saut dans les 0,78 s précédentes n’est pas une preuve d’intention. « Touchés » = couples concurrent/grille distincts ; « chocs » inclut les seconds coups. Un outil sans choc libre reste testé par contact posé et trajectoire dégagée au banc.",
        "",
        "| Poste | Dans la course / 66 | Dont saut récent | Touchés | Chocs |",
        "|---|---:|---:|---:|---:|",
    ]
    for id, v in b["usage"].items():
        lines.append(
            f"| `{id}` | {v['inStroke']} | {v['recentJumpInStroke']} | {v['struckDrivers']} | {v['impacts']} |"
        )
    lines += ["", "## Choix des voies et pertes de temps", ""]
    for ed, x in d.items():
        gallery = x["galleryAndQuay"][325]
        quay = x["galleryAndQuay"][1167]
        cp = ", ".join(f"CP{k} : {v}" for k, v in sorted(x["resetsByCP"].items()))
        ready, regain = (x["afterReset"][k] for k in ("ready", "regain"))
        lines += [
            f"- **{ed}**, galeries gauche / centre / droite à 325 m : "
            + " / ".join(str(gallery.get(k, 0)) for k in ("G", "C", "D"))
            + f" ; quai à 1 167 m : {quay['haut']} en haut et {quay['bas']} en bas (cote au franchissement).",
            f"- **{ed}**, retours ({cp}). Médiane jusqu’à l’appui à 80 % de la course : {fmt(ready['p50'])} s ; jusqu’à la station du dernier appui perdu : {fmt(regain['p50'])} s (maximum {fmt(regain['max'])} s).",
        ]
    lines += [
        "",
        "Non-joueurs avec **au moins six pas appuyés** sur chaque lit 05 (un même concurrent peut en prendre plusieurs) :",
        "",
        "| Lit | Concurrents / 66 |",
        "|---|---:|",
    ]
    lines += [
        f"| `{k}` | {n} |" for k, n in sorted(b["supportsAtLeastSixTicks"].items())
    ]
    lines += [
        "",
        "**Reprise après choc** : première image au sol, sans stun, avançant à ≥10,08 m/s. Un second coup, une chute ou la ligne avant ce seuil ne sont pas assimilés à une reprise. La référence utilise le même observateur. [Détail par graine et par profil](qa/comparaison.json) · [brut 04](qa/temoin-04.jsonl) · [brut 05](qa/course-05.jsonl).",
    ]
    return "\n".join(lines) + "\n"


if __name__ == "__main__":
    d = comparison()
    (Q / "comparaison.json").write_text(
        json.dumps(d, ensure_ascii=False, indent=2) + "\n"
    )
    (D / "chronometrage.md").write_text(report(d))
