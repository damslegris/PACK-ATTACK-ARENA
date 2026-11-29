"""Offline consistency check of the received candidate. Does not mint receipts."""

import hashlib, json, re, subprocess, sys
from pathlib import Path

sys.dont_write_bytecode = True
from bilan import analyse

R = Path(__file__).resolve().parents[2]
D = R / "review/production06"
Q = D / "qa"
read = lambda p: json.loads(p.read_text())
sha = lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
version = "0e4b053d276520b4ab2570495962a7a971076ee5"
subprocess.run(
    [sys.executable, str(R / "scripts/serve.py"), "--verify-only"], check=True
)
m = read(R / "runtime/build.json")
assert (
    m["sourceRevision"] == version
    and m["production"] == "06"
    and len(m["files"]) == 133
)
build = {"production": "06", "sourceRevision": version}
a, b = read(D / "avant/prises.json"), read(D / "apres/prises.json")
refs = read(D / "manifest.json")
origin = read(D / "references/origine.json")
assert (
    a["build"]["sourceRevision"] == "3a473da9434a08985b5e89843bd9237472171e5f"
    and b["build"] == build
)
for i, item, x, y, orig in zip(
    range(12, 20), refs, a["rows"], b["rows"], origin["images"], strict=True
):
    assert (
        orig["id"] == item["id"] == x["ref"] == y["ref"] == i
        and orig["nom"] == f"{i}.png"
        and orig["reproductionSHA256"] == sha(D / f"references/{i}.jpg")
    )
    assert all(
        x[k] == y[k]
        for k in ("s", "x", "y", "t", "v", "vx", "yaw", "pitch", "rot", "eye", "fov")
    )
    assert sha(D / f"avant/{i}.jpg") != sha(D / f"apres/{i}.jpg")
assert read(Q / "bilan.json") == analyse()
p = read(Q / "bilan.json")["06"]
assert (
    p["finishes"] == 72
    and p["orderedCP"] == 504
    and p["cpuTime"]["n"] == 66
    and p["rivalPasses"] > 0
)
for file in (
    "solo",
    "course",
    "regie",
    "organes",
    "navigateur",
    "demonstration",
    "cout-06",
    "cpu-06",
):
    assert read(Q / f"{file}.json")["build"] == build
for file, phase, field, brains, save in [
    ("solo", "INSPECTION", 1, 0, False),
    ("course", "RESULTS", 12, 11, True),
]:
    r = read(Q / f"{file}.json")
    assert (
        not r["auto"]
        and not r["errors"]
        and r["finished"]
        and r["phase"] == phase
        and r["roster"] == field
        and r["brains"] == brains
        and r["recordsChanged"] == save
    )
    assert sum(e["kind"] == "CHECKPOINT" for e in r["events"]) == 7 and any(
        e["kind"] == "BOOST_PAD" for e in r["events"]
    )
    assert any(e["kind"] == "DASH" for e in r["events"]) == save
r = read(Q / "regie.json")
assert (
    [v["n"] for v in r["docks"]] == list(range(1, 10))
    and len(r["flight"]) == 9
    and all(abs(v["projected"] - v["station"]) < 6 for v in r["flight"])
)
assert r["below"][1] < 0 < r["above"][1] and all(
    not e["prevented"] for e in r["shortcuts"]
)
assert not r["errors"] and r["normal"]["boost"]
assert all(d["before"][6] == d["after"][6] == max(0, d["n"] - 2) for d in r["docks"])
for f in ("solo-natif", "course-native"):
    assert not read(Q / (f + ".json"))["errors"]
ens = read(Q / "organes.json")
assert (
    len(ens["align"]) == 54
    and all(a["maxM"] < 0.002 for a in ens["align"])
    and not ens["blocked"]
)
assert (
    read(Q / "navigateur.json")["clearance"]["hits"] == 0
    and not read(Q / "orbit.json")["hits"]
)
assert len(read(Q / "traversees.json")["report"]) == 72
for file in ("recu-lecteur", "recu"):
    r = read(Q / f"{file}.json")
    assert (
        r["badge"] == "PRODUCTION 06 · 0e4b053d"
        and r["executedSHA256"] == m["files"][m["bundlePath"]]
        and not r["errors"]
        and r["matched"] == 105
        and r["glbs"] == 16
    )
gallery = read(Q / "galerie.json")
assert gallery["checkout"] == read(Q / "recu.json")["checkout"]
assert (
    gallery["plates"] == 24
    and gallery["chapters"] == 7
    and gallery["matched"] >= 41
    and gallery["rangeOutside"] == 416
    and not gallery["errors"]
)
geometry = read(Q / "intervalles.json")
for ed in ("05", "06"):
    u = geometry[ed]
    assert u["source"] == (version if ed == "06" else a["build"]["sourceRevision"])
    assert len(u["gaps"]) + 1 == u["distinctStations"] and len(u["sectors"]) == 9
    assert u["longerThan25m"] == sum(v["length"] > 25 for v in u["gaps"])
    assert abs(sum(v["length"] for v in u["gaps"]) - 1335) < 0.001
for k, v in read(Q / "media.json").items():
    play = next(m["playback"] for m in gallery["media"] if m["file"] == k + ".mp4")
    assert v["size"] == play["size"] and abs(v["seconds"] - play["duration"]) < 0.05
    assert (
        sha(D / (k + ".mp4")) == v["sha256"]
        and v["distinct"] > 0
        and v["frames"]
        == len(
            read(Q / ("montage.json" if k == "passages" else "demonstration.json"))[
                "frames"
            ]
        )
    )
for doc in D.glob("*.md"):
    for h in re.findall(r"\]\(([^)]+)\)", doc.read_text()):
        if not h.startswith(("http", "#")):
            assert (doc.parent / h.split("#")[0]).exists(), (doc.name, h)
print(
    "06 : 8 triplets, 6 grilles, 72 passages placés, 2 modes, 2 bandes de contrôle ; inventaire et mesures cohérents."
)
