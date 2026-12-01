"""Read-only acceptance in the final checkout. Standard Python, no author tools."""

from pathlib import Path
from collections import Counter
import hashlib, json, subprocess, sys, re, urllib.parse

R = Path(__file__).resolve().parents[2]
D = R / "review/production09"
P = D.parent / "production08"
q = lambda k, base=D: json.loads((base / "qa" / f"{k}.json").read_text())
sha = lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
subprocess.run(
    [sys.executable, "-B", str(R / "scripts/serve.py"), "--verify-only"], check=True
)
m = json.loads((R / "runtime/build.json").read_text())
source = m["sourceRevision"]
bundle = m["files"][m["bundlePath"]]
assert m["production"] == "09" and len(m["files"]) == 206
for k in [
    "atelier",
    "franchissement",
    "lumiere-09",
    "choix",
    "conduite",
    "navigation",
    "positions-09",
    "studio-09",
    "paddock",
    "montages",
    "son",
    "rafale",
    "interface",
    "solo",
    "cout",
    "postes",
    "cpu",
    "projection",
]:
    obj = q(k)
    assert obj["build"]["sourceRevision"] == source and not obj.get("errors"), k
old = q("conduite", P)
new = q("conduite")
assert all(old[k] == new[k] for k in ["timeline", "changes", "events"])
assert (len(new["changes"]), len(new["events"]), len(new["timeline"])) == (
    498,
    146,
    1134,
)
assert new["timeline"][-1]["phase"] == "RESULTS" and new["timeline"][-1]["cp"] == 7
A = q("positions-08")
B = q("positions-09")
assert len(B["rows"]) == 13 and A["changes"] == B["changes"]
assert [[r[k] for k in ["k", "i", "a"]] for r in A["rows"]] == [
    [r[k] for k in ["k", "i", "a"]] for r in B["rows"]
]
assert sha(D / "qa/course-09.jsonl") == sha(P / "qa/course-08.jsonl")
races = [json.loads(s) for s in (D / "qa/course-09.jsonl").read_text().splitlines()]
seeds = [r for r in races if "seed" in r]
assert (
    len(seeds) == 6
    and all(r["finishes"] == r["uniqueRanks"] == 12 for r in seeds)
    and sum(r["events"]["CHECKPOINT"] for r in seeds) == 504
    and races[-1]["originalGateOutcomes"] == 42
)
assert (
    q("projection")["rows"] == q("projection", P)["rows"]
    and q("projection")["events"] == q("projection", P)["events"]
    and q("projection")["changes"] == new["changes"]
)
assert len(q("paddock")["rows"]) == 16 and all(
    v["inside"] and v["immediate"] == "garage-eyebrow" and not v["overflow"]
    for v in q("paddock")["rows"]
)
assert len(q("pixels")) == 4 and all(
    a["factionInkFraction"] > 0.07 for a in q("pixels")
)
assert len(q("montages")["rows"]) == 42 and all(
    v["available"] >= 100 and -0.16 < v["contact"] < 0.006
    for v in q("montages")["rows"]
)
assert all(abs(v) > 0.04 for v in q("montages")["flex"]["weights"])
assert (
    len(q("montages")["live"]["loads"]) == 6
    and q("montages")["live"]["loads"] != q("montages")["parked"]["loads"]
)
assert (
    len(q("choix")["rows"]) == 24
    and len({(r["id"], r["skin"]) for r in q("choix")["rows"]}) == 24
    and all(v["field"] == 12 and v["materials"] for v in q("choix")["rows"])
)
c = q("cotes")
assert (
    abs(c["diameterRatio"] - 0.8) < 0.002
    and c["rows"][0][0]["m"][1] == c["rows"][0][1]["m"][1]
)
assert (
    q("contenu")["outside"] == 0
    and q("contenu")["minimumBottomClearanceM"] > 0
    and q("contenu")["minimumRadialClearanceM"] > 0
    and q("contenu")["uniquePoints"] == 17856
)
assert len(q("maitres")["opened"]) == 7 and all(
    (R / "blender/production09/masters" / r["master"]).is_file()
    and all((R / p).is_file() for p in r["images"])
    for r in q("maitres")["opened"]
)
mask = q("silhouettes")["rows"]
assert [r["id"] for r in mask] == list(range(1, 7))
assert all(
    0 < r["field"] < r["full"]
    and len(r["views"]) == 5
    and all(
        0.98 < v["iou"] <= 1 and v["iou"] == v["common"] / v["union"]
        for v in r["views"]
    )
    for r in mask
)
rep = q("reconstruction")
assert (
    rep["signedInputsExact"]
    and rep["sameBundle"]
    and len(rep["geometry"]) == 7
    and all(v["equalMaterialBindsAndOrientedCorners"] for v in rep["geometry"])
)
assert (
    q("orbit")["samples"] == 7776
    and not q("orbit")["hits"]
    and max(q("orbit")["maxProjectedX"], q("orbit")["maxProjectedY"]) < 1
)
assert (
    not q("site")["hits"]
    and not q("organes")["blocked"]
    and len(q("organes")["align"]) == 57
)
assert len(q("gabarits")) == 6 and not any(r["parts"] for r in q("gabarits"))
s = q("solo")
assert (
    s["phase"] == "INSPECTION"
    and s["roster"] == 1
    and not (s["brains"] or s["rank"] or s["recordsChanged"])
    and s["finished"]
)
assert q("navigation")["frames"] == 113
assert (
    q("lumiere-G")["build"]["sourceRevision"].startswith("d52513ec")
    and len(q("lumiere-G")["rows"]) == 8
)
assert q("lumiere-09")["rows"] == q("lumiere-G")["rows"]
finish = q("franchissement")
assert (
    len(finish["bell"]) == 1 and finish["bell"][0]["t"] == finish["bell"][0]["finish"]
)
assert finish["cells"] == 20 and any(
    row["changed"] == 20 and row["player"] for row in finish["rows"]
)
assert any(
    row["arrived"] == 11 and not row["player"] and not row["changed"]
    for row in finish["rows"]
)
assert finish["rows"][-1]["changed"] == 0
placement = finish["marks"][0]["placement"]
assert (
    0
    <= placement["ranks"][3]
    < placement["word"][1]
    < placement["word"][3]
    < placement["toast"][1]
    < 504
)
assert q("studio-08")["light"] == q("studio-09")["light"]
assert (len(q("studio-09")["rows"]), len(q("atelier")["plans"])) == (24, 7)
for directory, n in [("studio", 48), ("atelier", 7), ("piste", 13)]:
    names = lambda e: {p.name for p in (D / directory / e).glob("*.jpg")}
    assert names("08") == names("09") and len(names("09")) == n
    assert all(
        sha(D / directory / "08" / k) != sha(D / directory / "09" / k)
        for k in names("08")
        if k != "resultats.jpg"
    )
assert (
    q("roue-libre")["start"]["build"]["sourceRevision"] == source
    and q("roue-libre")["raceIntervals"] >= 18
)
n = q("natif")
assert n["a"]["build"]["sourceRevision"] == source and not n["errors"]
assert n["survey"]["vertical"]["lens"] == "OrthographicCamera"
assert n["high"]["r"] == n["parked"]["r"] and n["resumed"]["roster"] == 1
native = q("roue-libre")
assert not native["start"]["auto"] and not native["errors"]
assert native["frames"][-1]["z"] < -23 and any(r["dash"] > 0 for r in native["frames"])
g = q("obturation")["gains"]
assert (
    all(v["centre"] < 0.1 for v in g.values())
    and g["0.55"]["flancG"] < g["1.15"]["flancG"] <= g["1.45"]["flancG"]
)
t0, t1 = q("rafale")["takes"]
assert (
    not t0["reduced"]
    and t1["reduced"]
    and t0["changes"] == t1["changes"]
    and [v["r"] for v in t0["rows"]] == [v["r"] for v in t1["rows"]]
)
assert [r["id"] for r in q("son")["marks"]] == [
    "MAJ",
    "TRI",
    "RÉCEPTION",
    "MUET",
] and q("son")["marks"][-1]["rms"] < 0.00025
assert len(q("cout")["rows"]) == 3 and q("postes")["samples"][-1]["buffer"] == [
    1920,
    1080,
]
assert len(q("media")) == 6 and all(
    sha(D / k) == v["sha256"] for k, v in q("media").items()
)
assert q("media")["cinema/course.mp4"]["frames"] == q("projection")["pictures"]
log = (D / "qa/bancs.tsv").read_text().splitlines()
assert len(log) == 20
status = dict(v.split("\t") for v in log)
redo = D / "qa/reprises.tsv"
if redo.is_file():
    retested = dict(v.split("\t") for v in redo.read_text().splitlines())
    assert set(retested) == {k for k, v in status.items() if v != "0"}
    status.update(retested)
assert all(v == "0" for v in status.values()), status
for k in ["recu-lecteur"] + (["recu"] if "--publication" in sys.argv else []):
    r = q(k)
    assert (
        r["badge"] == f"PRODUCTION 09 · {source[:8]}"
        and r["executedSHA256"] == bundle
        and r["matched"] == 113
        and r["glbs"] == 16
        and not r["errors"]
    )
    assert all(m["files"][x["key"]] == x["sha256"] for x in r["files"])
if "--publication" in sys.argv:
    g = q("galerie")
    assert (
        g["checkout"] == q("recu")["checkout"]
        and len(g["plays"]) == 6
        and not g["errors"]
        and g["mobile"] == 390
        and g["pairs"] == 68
        and all(r["range"] == 206 and r["invalid"] == 416 for r in g["plays"])
    )
    assert {r["file"] for r in g["plays"]} == set(q("media"))
for p in [
    D / "README.md",
    D / "validation.md",
    D / "cout.md",
    *([D / "publication.md"] if "--publication" in sys.argv else []),
    R / "scripts/production09/README.md",
    R / "blender/production09/README.md",
]:
    for link in re.findall(r"\[[^\]]*\]\(([^) ]+)\)", p.read_text()):
        if link.startswith(("http:", "https:", "#")):
            continue
        if "--publication" not in sys.argv and link in (
            "qa/recu.json",
            "qa/galerie.json",
        ):
            continue
        target = p.parent / urllib.parse.unquote(link.split("#")[0])
        assert target.exists(), (p, link)
print("09 : lecteur signé, tirages, course, films, mesures et réception cohérents.")
