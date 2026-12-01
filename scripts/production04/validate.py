"""Offline receipt for this edition. Re-run live tests via README.md in this directory."""

import hashlib
import json
import re
import sys
from urllib.parse import urlsplit, unquote
from xml.etree import ElementTree as ET
from pathlib import Path

sys.dont_write_bytecode = True
from ledger import ledger  # noqa: E402 — leave no __pycache__ in the reader checkout

R = Path(__file__).resolve().parents[2]
D = R / "review/production04"
Q = D / "qa"


def load(p):
    return json.loads(p.read_text())


def sha(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()


build = load(R / "runtime/build.json")
source = "4743b677c1de4227100661172562cbdfdaa55b37"
stamp = dict(production="04", sourceRevision=source)
assert all(build[k] == v for k, v in stamp.items())
assert len(build["files"]) == 132
for path, digest in build["files"].items():
    assert sha(R / path) == digest, path
recu = load(Q / "recu.json")
assert recu["badge"].strip() == "PRODUCTION 04 · " + source[:8]
assert recu["executedSHA256"] == build["files"][build["bundlePath"]]
assert (
    recu["matched"] == len(recu["files"]) == 104
    and recu["glbs"] == 16
    and not recu["errors"]
)
assert all(
    f["status"] == 200 and f["sha256"] == build["files"][f["name"]]
    for f in recu["revalidation"]
)
assert (
    len(recu["revalidation"]) == 6
    and sum(f["bytes"] for f in recu["files"]) == recu["bytes"]
)
assert recu["drive"]["field"] == 12 and not recu["drive"]["autopilot"]
assert not any(f["key"].endswith("fan_propeller.glb") for f in recu["files"])
for f in recu["files"]:
    assert f["sha256"] == build["files"][f["key"]]
rows = load(D / "prises.json")
a = load(D / "avant/observations.json")
b = load(D / "apres/observations.json")
assert (
    a["build"]["production"] == "03"
    and b["build"] == stamp
    and not a["errors"]
    and not b["errors"]
)
assert len(rows) == len(a["rows"]) == len(b["rows"]) == 14
photos = load(D / "atelier/poses.json")
assert len(photos["images"]) == 14 and photos["build"] == stamp and not photos["errors"]
assert len({row[0] for row in rows}) == 14 and {r["id"] for r in photos["images"]} == {
    r[-1] for r in rows
}
for row, w, v in zip(rows, a["rows"], b["rows"]):
    assert row[0] == v["id"] == w["id"] and all(
        w[k] == v[k] for k in ("eye", "rot", "time", "z", "fov", "rank")
    )
    assert len(w["racers"]) == 12
    for p in (
        D / "avant" / (row[0] + ".jpg"),
        D / "apres" / (row[0] + ".jpg"),
        D / "atelier" / (row[-1] + ".jpg"),
    ):
        assert p.stat().st_size > 12000, p
stats = load(Q / "peloton.json")
assert stats["03"] == json.loads(
    json.dumps(ledger((Q / "temoin-03.jsonl").read_text()))
) and stats["04"] == json.loads(json.dumps(ledger((Q / "course-04.jsonl").read_text())))
for ed in ("03", "04"):
    assert stats[ed]["finishTimes"]["n"] == 66 and all(
        g["finish"] == g["ranks"] == 12 and g["cp"] == 84 for g in stats[ed]["grids"]
    )
assert (
    stats["04"]["newTools"]["contacts"] == 45
    and stats["04"]["cpuResets"] < stats["03"]["cpuResets"]
)
assert (
    stats["04"]["pairReversalsToFinish"]["1287"]
    > stats["03"]["pairReversalsToFinish"]["1287"]
)
assert "2" not in stats["04"]["resetsByCP"]
bench = load(Q / "banc.json")
assert (
    len(bench["works"]) == 10
    and len(bench["arms"]) == 4
    and len(bench["drives"]) == 3
    and len(bench["tables"]) == 3
)
assert all(w["aiIdentical"] and w["minOpenCenterBandM"] > 0.53 for w in bench["works"])
assert all(d["min"] < 0 < d["max"] for d in bench["drives"])
assert all(
    t["shapeNeutral"] < 2.8 and t["control"] < 0.26
    for t in load(Q / "retablissement.json")
)
assert len(load(Q / "trajectoires.json")) == 27 and all(
    not x["reset"] for x in load(Q / "ia-palans.json")["rows"]
)
assert len(load(Q / "ia-palans.json")["rows"]) == 40
org = load(Q / "organes.json")
assert (
    org["build"] == stamp
    and not org["blocked"]
    and org["phase"] == "RESULTS"
    and max(x["maxM"] for x in org["align"]) < 0.002
)
assert load(Q / "champ.json")["hits"] == 0 and not load(Q / "orbites.json")["hits"]
ui = load(Q / "navigateur.json")
assert (
    ui["build"] == stamp
    and ui["interaction"]["replay"]
    and len(ui["races"]) == 3
    and not ui["errors"]
)
assert all(r["rows"] == 12 and r["player"]["CHECKPOINT"] == 7 for r in ui["races"])
nat = load(Q / "natif/native.json")
assert (
    not nat["errors"]
    and nat["grid"]["phase"] == "COUNTDOWN"
    and nat["enteringPress"]["phase"] == "RACING"
    and not nat["enteringPress"]["autopilot"]
)
rebuild = load(Q / "reconstruction.json")
for f, digest in rebuild["files"].items():
    assert sha(R / f) == digest, f
for f, digest in rebuild["measurements"].items():
    assert sha(Q / f) == digest, f
for ed in ("03", "04"):
    tim = load(Q / f"temps-{ed}.json")
    assert (
        tim["build"]["production"] == ed
        and len(tim["matchedJunctions"]) == 8
        and tim["callbackSample"]["n"] == 20
        and not tim["errors"]
    )
    assert tim["matchedJunctions"][-1]["buffer"] == [1920, 1080]
    assert load(Q / f"cpu-{ed}.json")["build"]["production"] == ed
movie = load(Q / "film.json")
assert (
    movie["build"] == stamp
    and movie["rows"][0][0] == "COUNTDOWN"
    and movie["rows"][-1][0] == "RESULTS"
    and movie["rows"][-1][-1] == 7
)
receipt = load(Q / "media.json")
assert (
    sha(D / "course-integrale.mp4") == receipt["sha256"]
    and receipt["decodedFrames"] == movie["frames"]
)
reel = load(Q / "reprises.json")
assert (
    reel["build"] == stamp
    and len(reel["rows"]) == 4
    and all(
        not r["frames"][0]["contact"] and r["frames"][-1]["contact"]
        for r in reel["rows"]
    )
)
clip = load(Q / "media-reprises.json")
assert sha(D / "reprises.mp4") == clip["sha256"] and clip["decodedFrames"] == 160
assert not movie["errors"] and not reel["errors"]
for r in reel["rows"]:
    take = r["take"]
    assert any(
        all(ev[key] == take[key] for key in ("t", "machine", "driver", "racerIndex"))
        for ev in org["events"]
    )
assert sorted({p["name"] for p in load(Q / "trajectoires.json")}) == sorted(
    [
        "G4",
        "D4",
        "P4",
        "P4 tiroir",
        "Q9 haut",
        "Q9 bas",
        "X9 express",
        "X9 bande G",
        "X9 bande D",
    ]
)
carnet = load(Q / "carnet.json")
assert carnet["checkout"] == recu["checkout"] and not carnet["errors"]
assert (
    carnet["selectedPairs"] == carnet["details"] == 14
    and carnet["keyboardDivider"]
    and carnet["rangeOutside"] == 416
)
assert len(carnet["chapters"]) == 6 and all(
    r["status"] == 206
    and r["playback"]["width"] == 896
    and r["range"].endswith("/" + str((D / r["file"]).stat().st_size))
    for r in carnet["media"]
)
ET.parse(D / "partition.svg")
for doc in [
    D / "README.md",
    D / "mesures.md",
    D / "plan-de-course.md",
    D / "checkpoint.md",
    R / "scripts/production04/README.md",
]:
    for dest in re.findall(r"\]\(([^)\s]+)\)", doc.read_text()):
        url = urlsplit(dest)
        if not url.scheme and url.path:
            assert (doc.parent / unquote(url.path)).is_file(), f"{doc.name}: {dest}"

print(
    f"PRODUCTION 04 · {source[:8]} — 132 fichiers du jeu, V8 et HTTP, 14 couples, 14 détails, 6 + 6 grilles, bancs, caméra, interactions, mesures et deux films conformes."
)
