"""Offline integrity of this edition. The live experiments are in README.md.

--before-gallery-receipt bootstraps the first full publication only. The
ordinary command always requires the independent, post-publication HTTP run.
"""

import argparse
import hashlib
import json
import re
import sys
from pathlib import Path
from urllib.parse import urlsplit, unquote
from xml.etree import ElementTree as ET

sys.dont_write_bytecode = True
from compare import comparison, report as race_note  # noqa: E402
from temps import report as timing_note  # noqa: E402

R = Path(__file__).resolve().parents[2]
D = R / "review/production05"
Q = D / "qa"
cli = argparse.ArgumentParser(description=__doc__)
cli.add_argument("--before-gallery-receipt", action="store_true")
bootstrap = cli.parse_args().before_gallery_receipt


def load(p):
    return json.loads(p.read_text())


def qa(file):
    return load(Q / (file + ".json"))


def sha(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()


source = "3a473da9434a08985b5e89843bd9237472171e5f"
stamp = dict(production="05", sourceRevision=source)
base = dict(production="04", sourceRevision="4743b677c1de4227100661172562cbdfdaa55b37")
manifest = load(R / "runtime/build.json")
bundle = manifest["files"][manifest["bundlePath"]]
assert bundle == "80578d8aba165519287a1035b619145fe99a865d7bd57774f20fc64801005b9b"
assert all(manifest[k] == v for k, v in stamp.items()) and len(manifest["files"]) == 133
for file, digest in manifest["files"].items():
    assert sha(R / file) == digest, file
rebuilt = qa("reconstruction")
assert (
    rebuilt["source"] == source
    and rebuilt["localAndRebuiltBundle"] == rebuilt["independentRebuild"] == bundle
    and rebuilt["identicalInventoryFiles"] == 133
)
assert (
    rebuilt["manifest"] == sha(R / "runtime/build.json")
    and rebuilt["enamel"]
    == rebuilt["reproducedEnamel"]
    == manifest["files"]["assets/art/plant/cadences-05.webp"]
)
assert (
    rebuilt["sourceDigest"] == manifest["sourceDigest"]
    and rebuilt["identicalRaceOutputExcludingExtraObservation"]
    and rebuilt["observations"] == 1584
)
http = qa("recu")
assert (
    http["badge"] == "PRODUCTION 05 · " + source[:8]
    and http["executedSHA256"] == bundle
    and not http["errors"]
)
assert (
    http["drive"]["build"] == stamp
    and http["drive"]["field"] == 12
    and not http["drive"]["autopilot"]
    and http["drive"]["end"][1] < -62
)
assert (
    http["matched"] == len(http["files"]) == 105
    and http["glbs"] == 16
    and http["bytes"] == sum(f["bytes"] for f in http["files"])
)
assert (
    all(manifest["files"][f["key"]] == f["sha256"] for f in http["files"])
    and len({f["key"] for f in http["files"]}) == 105
)
assert len(http["revalidation"]) == 7 and all(
    f["status"] == 200 and manifest["files"][f["name"]] == f["sha256"]
    for f in http["revalidation"]
)
assert any(f["key"] == "assets/art/plant/cadences-05.webp" for f in http["files"])
# Photography: compare the lens and exact race instant, not merely file names.
takes = load(D / "prises.json")
a, b = [load(D / folder / "observations.json") for folder in ("avant", "apres")]
assert (
    len({v[0] for v in takes}) == len(a["rows"]) == len(b["rows"]) == 15
    and not a["errors"]
    and not b["errors"]
)
assert (
    a["build"] == base
    and b["build"] == stamp
    and a["quality"] == b["quality"] == "HIGH"
)
for row, w, v in zip(takes, a["rows"], b["rows"], strict=True):
    assert row[0] == w["id"] == v["id"] and w["lane"] is None and len(w["racers"]) == 12
    assert all(w[key] == v[key] for key in ("eye", "rot", "time", "z", "fov", "rank"))
    for folder in ("avant", "apres"):
        assert (D / folder / (row[0] + ".jpg")).stat().st_size > 12000
ET.parse(D / "partition.svg")
assert all((D / f"lecture-{i}.jpg").is_file() for i in range(1, 4))
# Compare exact observational results, not just favourable aggregates.
summary = comparison()
assert (D / "chronometrage.md").read_text() == race_note(summary)
assert json.loads(json.dumps(summary)) == qa("comparaison")
for ed, s in summary.items():
    assert s["finishTimes"]["n"] == 66 and len(s["observedPasses"]) == 6
    assert all(g["finish"] == g["ranks"] == 12 and g["cp"] == 84 for g in s["grids"])
fresh = summary["05"]
assert sum(v["units"] for v in fresh["byFamily"].values()) == len(fresh["usage"]) == 24
assert len({v["group"] for v in fresh["usage"].values()}) == 12 and fresh[
    "addedContacts"
]["n"] == sum(v["impacts"] for v in fresh["usage"].values())
assert (
    fresh["supportsAtLeastSixTicks"]["s5_table_recue"] > 0
    and fresh["supportsAtLeastSixTicks"]["s9_belt_reception"] > 0
)
assert (
    fresh["pairReversalsToFinish"][1287] > 0
    and fresh["windows"]["Photo-finish"]["rivals"] > 0
)
c = qa("contact")
assert len(c["works"]) == 34 and len(c["arms"]) == 4 and len(c["tables"]) == 3
assert {w["id"] for w in c["works"]} >= set(fresh["usage"]) and all(
    w["aiIdentical"] and w["minOpenCenterBandM"] > 0.53 for w in c["works"]
)
assert (
    all(not any(e[0] == "RESPAWN" for e in t["events"]) for t in qa("lines"))
    and len(qa("lines")) == 27
)
brains = qa("pilotes")["rows"]
assert len(brains) == 40 and all(r["reset"] == 0 for r in brains)
assert all(r["control"] < 0.26 and r["shapeNeutral"] < 2.8 for r in qa("recovery"))
trials = qa("trials")
t = trials["trials"]
duels = trials["duels"]
assert trials["placed"] and len(t) == 44 and not any(r["reset"] for r in t)
assert (
    len(duels) == 4
    and all(not r["reset"] and r["passes"] for r in duels)
    and {r["ranks"][0] for r in duels} == {1, 2}
)
assert all(
    any(r["beds"].get(id, 0) >= 6 for r in t)
    for id in ("s5_table_recue", "s5_retour_pesee", "s9_belt_reception")
)
defects = qa("defauts-pointe")
assert (
    defects["deliveredSource"] == source
    and defects["failuresBefore"] == len(defects["cases"]) == 3
    and defects["failuresAfter"] == 0
)
for pair in defects["cases"]:
    assert (
        pair["earlier"]["reset"]
        and pair["diagnosticEvents"][-1]["event"] == "RESPAWN"
        and pair["current"] in t
    )

e = trials["ejection"]
assert (
    e["backOnDock"]
    and e["resets"] == 0
    and min(e["lowerSupportedTicks"], e["outsideTicks"]) > 0
)
assert (
    len(trials["presses"]) == 8
    and min(v["advanceSeconds"] for v in trials["presses"]) > 0.65
    and len(trials["cross"]) == 2
)
org = qa("organes")
assert (
    org["build"] == stamp
    and org["phase"] == "RESULTS"
    and not org["blocked"]
    and org["samples"] > 1500
)
assert len(org["align"]) == 38 and all(
    w["samples"] == 120 and w["maxM"] < 0.002 for w in org["align"]
)
field = qa("champ")
assert field["hits"] == 0 and not field["spotHits"] and field["lines"] == 8068
orbit = qa("orbit")
assert orbit["samples"] == 7776 and not orbit["hits"]
ui = qa("navigateur")
assert (
    ui["build"] == stamp
    and not ui["errors"]
    and ui["audio"]["decoded"] == 20
    and ui["audio"]["playing"]
)
assert (
    all(ui["interaction"].values())
    and len(ui["races"]) == 3
    and all(
        r["phase"] == "RESULTS" and r["rows"] == 12 and r["player"]["CHECKPOINT"] == 7
        for r in ui["races"]
    )
)
lower = load(D / "quai-bas/observations.json")
assert lower["start"]["build"] == stamp and not lower["errors"]
assert [p["id"] for p in lower["rows"]] == ["entree", "charge", "remontee"]
for row, mark in zip(lower["rows"], [1148, 1154, 1163], strict=True):
    assert (
        mark <= -row["z"] < mark + 1
        and row["y"] < 0
        and (D / "quai-bas" / (row["id"] + ".jpg")).is_file()
    )
native = qa("natif/native")
assert (
    not native["errors"]
    and native["grid"]["phase"] == "COUNTDOWN"
    and native["enteringPress"]["phase"] == "RACING"
    and not native["enteringPress"]["autopilot"]
    and native["title"] == http["badge"]
)
# Both tracks really decode; the receipts link the decoded frames to the files.
film = qa("film")
media = qa("media")
assert (
    film["build"] == stamp
    and film["autoPilot"] is False
    and not film["errors"]
    and "dry" not in film["method"]
)
assert {k[2] for k in film["changes"]} == {
    "ArrowUp",
    "ArrowLeft",
    "ArrowRight",
    "Space",
    "ShiftLeft",
}
assert (
    film["rows"][0][0] == "COUNTDOWN"
    and film["rows"][-1][0] == "RESULTS"
    and film["rows"][-1][4] == 7
)
assert (
    film["frames"] == len(film["rows"]) == media["decodedFrames"]
    and sha(D / "course-integrale.mp4") == media["sha256"]
)
assert (
    media["distinctDecodedPictures"] > 0.9 * film["frames"] and media["frameRate"] == 10
)
chapters = load(D / "chapitres.json")
assert len(chapters) == 7
for ch in chapters:
    assert (
        ch["at"]
        == next(i for i, r in enumerate(film["rows"]) if -r[2] >= ch["station"]) / 10
    )
reel = qa("peloton-film")
clip = qa("media-peloton")
assert reel["build"] == stamp and not reel["errors"] and len(reel["rows"]) == 4
assert clip["decodedFrames"] == 160 and sha(D / "peloton.mp4") == clip["sha256"]
for r in reel["rows"]:
    take = r["take"]
    assert (
        len(r["frames"]) == 40
        and r["frames"][0]["contact"] is False
        and r["frames"][-1]["contact"] is True
    )
    assert any(
        all(take[k] == h[k] for k in ("t", "machine", "driver", "racerIndex"))
        for h in org["events"]
    )
for ed, version in [("04", base), ("05", stamp)]:
    tim = qa("temps-" + ed)
    cpu = qa("cpu-" + ed)
    assert tim["build"] == cpu["build"] == version and len(cpu["windows"]) == 4
    assert (
        len(tim["matchedJunctions"]) == 8
        and tim["matchedJunctions"][-1]["buffer"] == [1920, 1080]
        and not tim["errors"]
    )
assert (D / "mesures.md").read_text() == timing_note()
if not bootstrap:
    carnet = qa("carnet")
    assert (
        carnet["checkout"] == http["checkout"]
        and not carnet["errors"]
        and carnet["pairs"] == 15
        and carnet["matchedFiles"] == 37
        and carnet["scoreRows"] == 6
    )
    assert (
        carnet["keyboardToggle"]
        and carnet["wrap"]
        and carnet["rangeOutside"] == 416
        and carnet["chapters"] == chapters
    )
    assert all(
        r["status"] == 206
        and r["playback"]["width"] == 896
        and r["range"].endswith("/" + str((D / r["file"]).stat().st_size))
        for r in carnet["media"]
    )
for doc in [
    D / "README.md",
    D / "parcours.md",
    D / "chronometrage.md",
    D / "mesures.md",
    R / "scripts/production05/README.md",
]:
    for dest in re.findall(r"\]\(([^)\s]+)\)", doc.read_text()):
        u = urlsplit(dest)
        if u.scheme or not u.path:
            continue
        if bootstrap and u.path == "qa/carnet.json":
            continue
        assert (doc.parent / unquote(u.path)).is_file(), f"{doc.name}: {dest}"
print(
    f"PRODUCTION 05 · {source[:8]} — 133 fichiers, exécutable V8, 15 couples 04/05, 6 + 6 grilles, 24 organes, caméras, 44 trajets / 4 duels, mesures et deux films conformes."
    + (" Reçu HTTP du carnet à produire." if bootstrap else " Carnet livré vérifié.")
)
