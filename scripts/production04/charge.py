"""Compare what the two game clients actually requested and drew, not repo sizes."""

import json
from pathlib import Path

D = Path(__file__).resolve().parents[2] / "review/production04"


def load(p):
    return json.loads(p.read_text())


witness, current = [load(p / "qa/recu.json") for p in [D.parent / "production03", D]]


def to_map(r):
    return {e["key"]: e for e in r["files"]}


a, b = to_map(witness), to_map(current)
diffs = []
for key in sorted(a.keys() | b.keys()):
    before = a.get(key)
    after = b.get(key)
    if (before or {}).get("sha256") == (after or {}).get("sha256"):
        continue

    def size(row):
        return (row or {}).get("bytes", 0)

    diffs.append(
        dict(
            path=key,
            bytes03=size(before),
            bytes04=size(after),
            difference=size(after) - size(before),
        )
    )
plates = []
for old, new in zip(
    load(D / "avant/observations.json")["rows"],
    load(D / "apres/observations.json")["rows"],
    strict=True,
):
    assert old["id"] == new["id"] and old["eye"] == new["eye"]
    plates.append(
        dict(
            id=old["id"],
            calls=[old["calls"], new["calls"]],
            triangles=[old["triangles"], new["triangles"]],
        )
    )
assert sum(e["difference"] for e in diffs) == current["bytes"] - witness["bytes"]
(D / "qa/charge.json").write_text(
    json.dumps(
        dict(
            method="Unique HTTP resources that were received, by content key. Drawing counters are the matched HIGH 1280x720 exposures, not FPS.",
            bytes03=witness["bytes"],
            bytes04=current["bytes"],
            unchanged=sum(
                e.get("sha256") == a.get(k, {}).get("sha256") for k, e in b.items()
            ),
            changed=diffs,
            plates=plates,
        ),
        indent=2,
    )
    + "\n"
)
