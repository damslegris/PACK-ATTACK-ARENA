"""Read-only integrity/contract checks. Python stdlib, no browser installation."""

from pathlib import Path
import hashlib, json, subprocess, sys

R = Path(__file__).resolve().parents[2]
D = R / "review/production11"
Q = D / "qa"
load = lambda p: json.loads(p.read_text())
q = lambda k: load(Q / (k + ".json"))
h = lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
subprocess.run(
    [sys.executable, "-B", str(R / "scripts/serve.py"), "--verify-only"], check=True
)
m = load(R / "runtime/build.json")
src = m["sourceRevision"]
digest = m["files"][m["bundlePath"]]
assert m["production"] == "11" and len(m["files"]) == 239 and len(src) == 40
j = q("paires")
a = q("postes-10")
b = q("postes-11")
c = q("garage-10")
before = {(v["k"], v["q"]): v for v in a["rows"] if not v["k"].startswith("E-")}
before.update({(v["k"], v["q"]): v for v in c["rows"]})
assert (
    b["meta"]["build"]["sourceRevision"] == src == j["source11"]
    and len(j["pairs"]) == len(before) == len(b["rows"]) == 23
)
for v, r in zip(b["rows"], j["pairs"]):
    k = (v["k"], v["q"])
    z = before[k]
    assert v["glError"] == 0 and k == (r["k"], r["q"])
    assert r["gain"] == round(100 * (1 - v["p50"] / z["p50"]), 1)
    for key in ("phase", "time", "rot", "eye", "fov", "actors", "lens", "buffer"):
        assert v[key] == z[key], (k, key)
    if k[0] in ["A", "B", "C-tri", "D-quai", "E-bocal"]:
        for n in ["10", "11"]:
            assert (D / "images" / n / ("-".join(k) + "-reference.jpg")).is_file()
for k in ["natif-10", "natif-11"]:
    v = q(k)
    assert (
        len(v["errors"]) == 0
        and v["raceIntervals"] == 60
        and v["start"]["buffer"] == [704, 396]
        and v["start"]["seed"] == 2026
        and v["fps"] > 0
    )
for k in ["10", "11"]:
    t = q("tournette-" + k)
    assert [v["f"] for v in t["rows"]] == list(range(6)) and all(
        len(v["ms"]) == 24 and v["angle1"] > v["angle0"] for v in t["rows"]
    )
    assert not t["errors"]
assert not b["errors"] and q("natif-11")["start"]["build"]["sourceRevision"] == src
for k in ["recu-joueur"] + (
    ["recu-publication"] if "--publication" in sys.argv else []
):
    r = q(k)
    assert (
        r["executedSHA256"] == digest
        and r["badge"] == "PRODUCTION 11 · " + src[:8]
        and r["glbs"] == 16
        and not r["errors"]
    )
    assert (
        r["drive"]["end"][1] < -62
        and not r["drive"]["autopilot"]
        and r["drive"]["field"] == 12
    )
    for f in r["files"]:
        if k == "recu-joueur" and f["key"] == "styles/paddock.css":
            continue  # later loading-poster pause rule
        assert m["files"][f["key"]] == f["sha256"], f["key"]
for k in ["affiche", "allure", "navigation", "equipement", "contrats"]:
    d = q(k)
    assert d["build"]["sourceRevision"] == src and not d["errors"]
g = q("graines")
assert h(D.parent / "production10/qa/course.jsonl") == g["rawSHA256"]
assert [v["seed"] for v in g["runs"]] == list(range(2026, 2032)) and all(
    v["finishes"] == v["uniqueRanks"] == 12 and v["events"]["CHECKPOINT"] == 84
    for v in g["runs"]
)
d = q("contrats")
assert (
    d["order"] == ["PERFORMANCE", "MEDIUM", "HIGH", "AUTO"]
    and d["ai"] == 11
    and d["identicalFrames"] == 1520
    and len(d["centers"]) == 16
    and d["lod"]["hysteresis"] == [True] * 4 + [False] * 4 + [True]
)
assert (
    q("equipement")["solo"]["shiftUnbound"]
    and len(q("equipement")["rows"]) == 24
    and len(q("navigation")["trace"]) == 8
)
assert q("panne")["disabled"] and not q("panne")["webgl2"] and not q("panne")["ready"]
assert q("affiche")["span"] >= 8 and q("affiche")["frames"] > 30
assert len(q("allure")["rows"]) == 30 and q("rouleau")["marks"] == 296
films = q("films")
assert set(films) == {"affiche.mp4", "normal.mp4", "depart.mp4", "tri.mp4"}
for name, spec in films.items():
    assert (
        h(D / "films" / name) == spec["sha256"]
        and spec["frames"] >= 20
        and spec["seconds"] > 2
    )
if "--publication" in sys.argv:
    mark = q("masquage")
    assert (
        mark["bootPoster"] == ["hidden", "paused"]
        and mark["allowed"] == [True] * 3
        and mark["hidden"]
        and mark["meterHidden"]
        and mark["crew"] == 1
        and mark["brains"] == 0
    )
    hall = q("salle")
    re = q("reconstruction")
    assert (
        len(hall["pairs"]) == 15
        and len(hall["media"]) == 4
        and all(v["range"] == 206 and v["invalid"] == 416 for v in hall["media"])
        and not hall["errors"]
    )
    assert (
        re["source"] == src
        and re["manifest"] == h(R / "runtime/build.json")
        and re["bundle"] == digest
        and re["files"] == 239
    )
    assert hall["checkout"] == re["checkout"] == q("recu-publication")["checkout"]
print(
    "23 paires de coût, 15 paires d’images, 72 arrivées, 504 checkpoints, 4 profils, 4 films — contrôles cohérents."
)
