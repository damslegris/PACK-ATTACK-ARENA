"""Contrôle de distribution sans installation, compilation ni écriture dans le lecteur."""

import json
import hashlib
import subprocess
import sys
from pathlib import Path

R = Path(__file__).resolve().parents[2]
D = R / "review/production07"
Q = D / "qa"


def J(p):
    return json.loads(p.read_text())


def H(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()


def q(s):
    return J(Q / (s + ".json"))


m = J(R / "runtime/build.json")
assert m["production"] == "07" and len(m["sourceRevision"]) == 40
subprocess.run(
    [sys.executable, str(R / "scripts/serve.py"), "--verify-only"], check=True
)
source = m["sourceRevision"]
assert q("reconstruction")["files"][m["bundlePath"]] == m["files"][m["bundlePath"]]
items = J(D / "manifest.json")
assert [v["id"] for v in items] == [20, 21, 22, 23] and items[0]["machines"] == items[
    2
]["machines"]
assert len({tuple(v["machines"]) for v in items}) == 3
old, new = [J(D / k / "prises.json") for k in ["avant", "apres"]]
assert (
    old["build"]["production"] == "06"
    and new["build"]["sourceRevision"] == source
    and not old["errors"]
    and not new["errors"]
)
imgs = J(D / "reperes/origine.json")
assert [a["ref"] for a in old["rows"]] == [20, 21, 22, 23]
for a, b, v in zip(old["rows"], new["rows"], imgs, strict=True):
    id = a["ref"]
    assert v["file"] == f"{id}.png" and H(D / "reperes" / f"{id}.jpg") == v["jpgSHA256"]
    assert all(
        a[k] == b[k] for k in ["ref", "eye", "rot", "fov", "s", "x", "t", "viewport"]
    )
    assert all((D / f / f"{id}.jpg").stat().st_size > 30000 for f in ["avant", "apres"])
    assert H(D / "avant" / f"{id}.jpg") != H(D / "apres" / f"{id}.jpg")
for name in ["course", "solo", "navigateur", "survol", "film-dieu", "organes", "regie"]:
    assert q(name)["build"]["sourceRevision"] == source
for name in [
    "course",
    "solo",
    "navigateur",
    "survol",
    "film-dieu",
    "regie",
    "solo-natif",
    "course-native",
]:
    assert not q(name)["errors"]
r = q("bilan")
assert (
    r["07"]["cpuTime"]["n"] == 66
    and r["runs"] == 352
    and r["gates"] == 42
    and all(s["hits"] and s["passages"] == 66 for s in r["tools07"].values())
)
assert (
    r["keyboard"]["course"]["roster"] == 12
    and r["keyboard"]["solo"]["rank"] == 0
    and not r["keyboard"]["solo"]["storage"]
)
org = q("organes")
assert (
    len(org["align"]) == 57
    and not org["blocked"]
    and max(v["maxM"] for v in org["align"]) < 0.002
)
assert (
    all(v["volumes"] == 9 and not v["parts"] for v in q("gabarits"))
    and not q("site")["hits"]
    and q("site")["lines"] >= 8100
)
for name in ["survol", "film-dieu"]:
    v = q(name)
    assert all(
        x["tools"] == x["visibleTools"] == 53 for x in [v["oblique"], v["vertical"]]
    )
    assert all(
        all(
            n in ("Ligne ouverte", "Préavis ambre") or n.endswith(" / silhouette")
            for n in a["missing"]
        )
        for a in [v["oblique"], v["vertical"]]
    )
    assert (
        abs(v["ray"][1] + 1) < 1e-12
        and abs(v["precision"] - 0.05) < 1e-8
        and v["org"][:3] == v["restored"][:3]
    )
    y = [r["eye"][1] for r in v["recorded"]]
    assert min(y) < -18.9 and max(y) > 2600
assert set(q("media")) == {"presses", "impacteurs", "camera-dieu"} and q("media")[
    "impacteurs"
]["frames"] == sum(f["ref"] == 21 for f in q("montage")["frames"]) + len(
    q("montage-solo")["frames"]
)
assert any(
    e.get("machine") == "V6_bielle" and e["kind"] == "OBSTACLE_HIT"
    for e in q("solo")["events"]
)
for name, v in q("media").items():
    assert H(D / (name + ".mp4")) == v["sha256"] and v["distinct"] > 0.65 * v["frames"]
for name in [
    "campus-aerien",
    "campus-vertical",
    "quai-eleve",
    "presse-detail",
    "sous-structure",
    "pupitre",
]:
    assert (D / "camera" / (name + ".jpg")).stat().st_size > 40000
assert q("cout-07")["samples"][-1]["buffer"] == [1920, 1080] and q("cout-06")[
    "samples"
][-1]["buffer"] == [1920, 1080]
assert q("cpu-07")["build"]["sourceRevision"] == source
recu = q("recu")
assert (
    recu["executedSHA256"] == m["files"][m["bundlePath"]]
    and not recu["errors"]
    and recu["glbs"] == 16
    and recu["matched"] == 105
)
if "--publication" in sys.argv:
    g = q("galerie")
    assert (
        g["checkout"] == recu["checkout"]
        and g["plates"] == 12
        and g["fullViews"] == 6
        and len(g["plays"]) == 3
        and all(v["range"] == 206 and v["invalid"] == 416 for v in g["plays"])
        and not g["errors"]
    )
print(
    "07 : quatre paires de vues, trois postes, six machines, sept tris, campus inspectable, films et lecteur cohérents."
)
