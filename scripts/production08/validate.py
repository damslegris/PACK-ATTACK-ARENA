"""Read-only acceptance check, standard Python, no game or gallery build."""

from pathlib import Path
import json
import sys
import hashlib
import subprocess

root = Path(__file__).resolve().parents[2]
d = root / "review/production08"
q = lambda k: json.loads((d / "qa" / (k + ".json")).read_text())
sha = lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
m = json.loads((root / "runtime/build.json").read_text())
subprocess.run(
    [sys.executable, "-B", str(root / "scripts/serve.py"), "--verify-only"], check=True
)
source = m["sourceRevision"]
bundle = m["files"][m["bundlePath"]]
assert m["production"] == "08" and len(m["files"]) == 168
for k in [
    "conduite",
    "selections-course",
    "interface",
    "navigation",
    "solo",
    "projection",
    "son",
    "cout-08",
    "cpu-08",
    "postes-08",
]:
    r = q(k)
    assert r["build"]["sourceRevision"] == source and not r.get("errors"), k
assert q("film-A")["build"]["sourceRevision"].startswith("9f542c3")
assert q("poses-atelier")["editions"][1]["sourceRevision"].startswith("6b3b720")
assert sha(d / "qa/course-08.jsonl") == sha(
    root / "review/production07/qa/course-07.jsonl"
)
a = q("temoin-07")
b = q("conduite")
assert all(a[k] == b[k] for k in ["changes", "events", "timeline"])
f = q("projection")
assert f["changes"] == b["changes"] and f["rows"][-1][0] == "RESULTS"
assert [e["kind"] for e in f["events"]] == [e["kind"] for e in b["events"]] and len(
    f["rows"]
) >= len(b["timeline"])
s = q("solo")
assert (
    s["phase"] == "INSPECTION"
    and s["roster"] == 1
    and not s["brains"]
    and not s["rank"]
    and not s["recordsChanged"]
    and s["finished"]
)
rows = q("selections-course")["rows"]
assert {(r["id"], r["skin"]) for r in rows} == {
    (i, j) for i in range(6) for j in range(4)
}
assert all(r["field"] == 12 and r["materials"] for r in rows) and {
    r["cosmetic"] for r in rows
} == set(range(8))
assert (
    q("site")["lines"] == 8120 and not q("site")["hits"] and not q("organes")["blocked"]
)
assert len(q("gabarits")) == 6 and not any(v["parts"] for v in q("gabarits"))
orb = q("orbite-bord")
assert (
    orb["samples"] == 7776
    and not orb["hits"]
    and max(orb["maxProjectedX"], orb["maxProjectedY"]) < 1
)
for k in ["navigation", "film-A"]:
    nav = q(k)
    assert nav["frames"] == 113 and [v["lens"] for v in nav["trace"]][1:5] == [
        "OrthographicCamera"
    ] * 3 + ["PerspectiveCamera"]
colors = q("obturation")["gains"]
assert (
    all(t["centre"] < 0.1 for t in colors.values())
    and colors["1.45"]["flancG"] > colors["1.15"]["flancG"] > colors["0.55"]["flancG"]
)
assert q("son")["rms"]["mute"] < 0.0002 and q("son")["rms"]["tri"] > 0.002
assert len(q("masters")["opened"]) == 7 and all(
    (root / "blender/production08/masters" / v["master"]).is_file()
    and all((root / i).is_file() for i in v["images"])
    for v in q("masters")["opened"]
)
r = q("reconstruction")
assert (
    r["sameBundle"]
    and r["bundle"] == bundle
    and all(
        v["equalAttributesMaterialsNodesAndOrientedFaces"] for v in r["geometryAudit"]
    )
    and r["signedPlayerRebuild"]["byteIdenticalInventory"] == len(m["files"])
)
assert (
    q("tournages-studio")["imageCount"] == 192
    and len(q("tournages-studio")["selections"]) == 24
)
assert (
    len(list((d / "studio").glob("*/*.jpg"))) == 192
    and len(list((d / "planches").glob("*/*.jpg"))) == 12
)
for k in ["studio", "atelier", "route"]:
    before = d / k / "07"
    after = d / k / "08"
    assert {p.name for p in before.glob("*.jpg")} == {
        p.name for p in after.glob("*.jpg")
    }
    for p in before.glob("*.jpg"):
        other = after / p.name
        assert (
            p.stat().st_size > 3000
            and other.stat().st_size > 3000
            and sha(p) != sha(other)
        ), str(p)
for p, v in q("media").items():
    assert sha(d / p) == v["sha256"], p
old = q("cout-07")["rows"]
new = q("cout-08")["rows"]
assert [v["r"] for v in old] == [v["r"] for v in new]
t = new[-1]
assert (
    t["fluid"]["calls"] == t["withoutShutter"]["calls"] + 1
    and t["medium"]["actors"]["high"] > 0
)
assert (
    q("postes-07")["samples"][-1]["buffer"]
    == q("postes-08")["samples"][-1]["buffer"]
    == [1920, 1080]
)
wall = q("roue-libre")
assert (
    wall["start"]["build"]["sourceRevision"] == source
    and wall["raceIntervals"] >= 18
    and not wall["errors"]
)
for k in ["recu-lecteur"] + (["recu"] if "--publication" in sys.argv else []):
    r = q(k)
    assert (
        not r["errors"]
        and r["badge"].endswith(source[:8])
        and r["executedSHA256"] == bundle
        and r["glbs"] == 16
        and r["matched"] == 109
    )
if "--publication" in sys.argv:
    g = q("galerie")
    assert (
        not g["errors"]
        and g["checkout"] == q("recu")["checkout"]
        and g["imagesStudio"] == 192
        and g["mobile"] == 390
    )
    assert {p["file"] for p in g["plays"]} == set(q("media")) and all(
        p.get("range") == 206 and p.get("invalid") == 416 for p in g["plays"]
    )
print(
    "08 : programme, tirages, navigation, course appariée, films, coûts et réception cohérents."
)
