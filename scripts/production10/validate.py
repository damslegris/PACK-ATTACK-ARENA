"""Read-only release assertions for a checkout without Node / Blender.
Run --publication only after adding the independent GitHub dossier receipts."""

from pathlib import Path
from collections import Counter
import json, hashlib, subprocess, sys

R = Path(__file__).resolve().parents[2]
D = R / "review/production10"
Q = D / "qa"
load = lambda p: json.loads(p.read_text())
q = lambda k: load(Q / (k + ".json"))
sha = lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
subprocess.run(
    [sys.executable, "-B", str(R / "scripts/serve.py"), "--verify-only"], check=True
)
m = load(R / "runtime/build.json")
src = m["sourceRevision"]
digest = m["files"][m["bundlePath"]]
assert m["production"] == "10" and len(m["files"]) == 236
for player in ["recu-joueur"] + (["recu"] if "--publication" in sys.argv else []):
    j = q(player)
    assert (
        j["drive"]["build"]["sourceRevision"] == src
        and j["badge"] == "PRODUCTION 10 · " + src[:8]
        and j["executedSHA256"] == digest
        and j["bundleBytes"] == (R / m["bundlePath"]).stat().st_size
    )
    assert (
        j["drive"]["start"][0] == "COUNTDOWN"
        and j["drive"]["end"][0] == "RACING"
        and j["drive"]["end"][1] < -30
        and j["drive"]["field"] == 12
        and not j["drive"]["autopilot"]
        and j["glbs"] == 16
        and j["errors"] == []
    )
    assert all(m["files"][v["key"]] == v["sha256"] for v in j["files"])
j = q("reconstruction")
assert (
    j["source"] == src
    and j["matchedFiles"] == len(m["files"])
    and j["sameBundle"] == digest
    and j["sameManifest"] == sha(R / "runtime/build.json")
    and j["races"] == sha(Q / "course.jsonl")
    and j["pickups"] == sha(Q / "collecte.json")
)
for k, minimum in [("cout", 8), ("poses", 10)]:
    a, b = (
        q(f"cout-{v}") if k == "cout" else load(D / "lab" / v / "poses.json")
        for v in ("09", "10")
    )
    assert not (a["errors"] or b["errors"])
    assert len(a["rows"]) == len(b["rows"]) == minimum
    for x, y in zip(a["rows"], b["rows"]):
        assert x["build"]["production"] == "09" and y["build"]["sourceRevision"] == src
        for key in [
            "k",
            "quality",
            "look",
            "eye",
            "rotation",
            "field",
            "fov",
            "r",
            "boost",
        ]:
            assert x[key] == y[key], key
        assert y["field"] == 12 and y["stats"]["calls"] > 100
        if k == "cout":
            assert (
                x["stats"]["buffer"] == y["stats"]["buffer"]
                and len(x["stats"]["ms"]) == len(y["stats"]["ms"]) == 3
            )
        for v in [x, y]:
            assert (
                D
                / "lab"
                / v["build"]["production"]
                / f"{v['k']}-{v['quality']}-{v['look']}.jpg"
            ).is_file()
    assert [v["boost"] > 0 for v in b["rows"] if v["k"] in ["C", "D"]] == [False, True]
a, b = [load(D / "lab" / ("postes" + ed) / "regards.json") for ed in ("09", "10")]
assert (
    b["build"]["sourceRevision"] == src
    and len(b["rows"]) == 17
    and a["rows"] == b["rows"]
    and not (a["errors"] or b["errors"])
)
for r in b["rows"]:
    for ed in ("09", "10"):
        assert (D / "lab" / ("postes" + ed) / (r["k"] + ".jpg")).is_file()
races = [json.loads(l) for l in (Q / "course.jsonl").read_text().splitlines()]
six = [v for v in races if "seed" in v]
assert len(six) == 6 and all(
    v["finishes"] == v["uniqueRanks"] == v["events"]["FINISH"] == 12
    and v["events"]["CHECKPOINT"] == 84
    for v in six
)
assert races[-1]["originalGateOutcomes"] == 42
pions = q("collecte")
assert len(pions["rows"]) == len(
    {(r["id"], r["human"]) for r in pions["rows"]}
) == 40 and all(r["events"] == 1 and r["minBottom"] > 0.14 for r in pions["rows"])
assert pions["phases"] == 128 and pions["minClear"] > 0.80
for k in [
    "regie-affiche",
    "horloge",
    "rafale",
    "positions",
    "plaques",
    "rotation",
    "corps",
    "choix",
    "navigation",
    "paddock",
    "projection",
    "organes",
]:
    j = q(k)
    assert j["build"]["sourceRevision"] == src and not j.get("errors"), k
assert (
    len(q("montage-F")["rows"]) == 42
    and all(r["touching"] > 0 for r in q("montage-F")["rows"])
    and q("solo-F")["phase"] == "INSPECTION"
    and q("solo-F")["roster"] == 1
    and not q("solo-F")["recordsChanged"]
)
assert (
    len(q("choix")["rows"]) == len(q("corps")["rows"]) == 24
    and q("choix")["solo"]["shiftUnbound"]
)
assert (
    len(q("maitre")["portraits"]) == 24
    and len(q("maitre")["images"]) == 4
    and q("maitre")["morphs"] == 3
)
assert min(a["iou"] for r in q("silhouettes")["rows"] for a in r["views"]) > 0.97
reg = q("regie-affiche")
assert [c["text"] for c in reg["count"]] == ["", "3", "2", "1", "GO !"]
assert {r["key"] for r in reg["rows"] if r["visible"]} == {"juste", "optique"}
assert (
    q("horloge")["frozen"]["clock"] == q("horloge")["parked"]["clock"]
    and q("horloge")["b"]["stock"]["field"] > 0
    and q("horloge")["away"]["stock"]["near"]
    and q("horloge")["away"]["stock"]["field"]
)
assert q("rotation")["pictures"] == 128
assert (
    not q("orbite")["hits"]
    and q("orbite")["samples"] == 7776
    and not q("organes")["blocked"]
    and len(q("organes")["align"]) == 57
)
assert len(q("paddock")["rows"]) == 16 and all(
    v["inside"] and v["overflow"] == 0 for v in q("paddock")["rows"]
)
route = q("positions")
assert len(route["rows"]) == 13 and route["rows"][-1]["a"]["phase"] == "RESULTS"
for s in range(1, 10):
    for suffix in ["", "-MEDIUM", "-HIGH"]:
        assert (D / "conduite" / f"{s:02d}{suffix}.jpg").is_file()
# Older photos are explicitly archived, not retouched to increase contrast.
for before, archive in [("conduite09", "piste/09"), ("studio09", "studio/09")]:
    for img in (D / before).glob("*.jpg"):
        assert sha(img) == sha(R / "review/production09" / archive / img.name), img
normal = q("plaques")["rows"]
assert (
    len(normal) == 26
    and sum(v["checks"] for v in normal) == 390
    and all(1.6 - h[3] > 0.25 for v in normal for h in v["hit"])
)
assert q("rotation")["maxNDC"] < 0.965
film = q("projection")
counts = Counter(v["kind"] for v in film["events"])
assert (
    film["seed"] == 2026
    and film["rows"][-1][0] == "RESULTS"
    and counts["CHECKPOINT"] == 7
    and counts["FINISH"] == 1
    and counts["OPTIMAL_SORT"] > 0
)
assert (
    q("decoupage")["new"]["sourceRevision"] == src and len(q("decoupage")["marks"]) == 4
)
clips = q("media")
assert (
    len(clips) == 7
    and clips["films/course.mp4"]["frames"] == film["pictures"]
    and abs(clips["films/course.mp4"]["seconds"] - film["pictures"] / 5) < 0.025
    and clips["films/soufflets.mp4"]["frames"] == 128
)
for f, r in clips.items():
    assert sha(D / f) == r["sha256"] and (D / f).stat().st_size == r["bytes"]
r = q("roue-libre")
assert (
    r["start"]["build"]["sourceRevision"] == src
    and not r["errors"]
    and r["frames"][-1]["z"] < -23
    and any(v["dash"] > 0 for v in r["frames"])
)
if "--publication" in sys.argv:
    solo = q("solo")
    assert solo["build"]["sourceRevision"] == src and not solo["errors"]
    assert (
        solo["phase"],
        solo["roster"],
        solo["brains"],
        solo["cp"],
        solo["rank"],
    ) == ("INSPECTION", 1, 0, 7, 0)
    assert solo["finished"] and not solo["recordsChanged"] and not solo["auto"]
    mounts = q("montage")
    assert mounts["build"]["sourceRevision"] == src and not mounts["errors"]
    assert len(mounts["rows"]) == 42 and all(r["touching"] > 0 for r in mounts["rows"])
    s = q("salle")
    assert (
        s["checkout"] == q("recu")["checkout"]
        and len(s["pairs"]) == 92
        and len(s["media"]) == 7
        and s["lab"]["build"]["sourceRevision"] == src
        and s["lab"]["boost"] > 0
        and s["routes"] == {"PERFORMANCE": 13, "MEDIUM": 9, "HIGH": 9}
        and s["chapterTime"] == q("chapitres")[2]["at"]
        and len(s["verified"]) >= 321
        and set(clips).issubset(s["verified"])
        and s["portraits"] == 24
        and s["mobile"] == 390
        and not s["errors"]
    )
    assert all(v["range"] == 206 and v["invalid"] == 416 for v in s["media"])
print(
    f"Réception {'publiée' if '--publication' in sys.argv else 'atelier'} : source {src[:8]}, 6 grilles, 40 collectes, 17 stations, {len(clips)} films, {film['pictures']} images continues."
)
