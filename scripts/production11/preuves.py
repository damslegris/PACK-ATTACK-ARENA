"""Import only the compact outputs from successful workshop runs, not frame rolls."""

import json, re, os, subprocess, hashlib, sys
from pathlib import Path
from shutil import copyfile

D = Path(__file__).resolve().parents[2] / "review/production11"
Q = D / "qa"
R = Path(sys.argv[1])
C = R / "recette"
read = lambda p: json.loads(p.read_text())
dump = lambda name, v: (Q / f"{name}.json").write_text(
    json.dumps(v, indent=2, ensure_ascii=False) + "\n"
)
sha = lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
# Verify the actual individual runs, not just the parent shell's last command.
status = dict(x.split("\t") for x in (C / "statuts.tsv").read_text().splitlines())
retry = R / "reprise-contrats"
assert all(
    status.get(k) == "0"
    for k in [
        "affiche",
        "jeu",
        "films",
        "navigation",
        "equipement",
        "panne",
        "pilote",
        "graines",
    ]
), status
contract = (retry if status["contrats"] != "0" else C / "contrats") / "contrats.json"
assert read(contract)["identicalFrames"] == 1520
copyfile(contract, Q / "contrats.json")
for fr, to in [
    ("regie/navigation.json", "navigation"),
    ("equipement/controle.json", "equipement"),
    ("panne.json", "panne"),
    ("affiche/affiche.json", "affiche"),
    ("jeu/recu.json", "recu-joueur"),
    ("films/allure.json", "allure"),
]:
    copyfile(C / fr, Q / f"{to}.json")
oldlap = read(D.parent / "production10/qa/projection.json")
drive = read(C / "films/projection.json")
n = len(drive["rows"])
assert (
    drive["rows"] == oldlap["rows"][:n]
    and drive["events"] == oldlap["events"][: len(drive["events"])]
    and not drive["errors"]
)
dump(
    "rouleau",
    dict(
        build=drive["build"],
        seed=drive["seed"],
        marks=n,
        last=drive["rows"][-1],
        intervals=drive["intervals"],
        events=drive["events"],
        compared="Lignes du début de la course continue 10, positions/chronos/rangs/CP et événements du joueur, sans décalage de tick.",
    ),
)
raw = C / "graines.log"
baseline = D.parent / "production10/qa/course.jsonl"
rows = [json.loads(x) for x in raw.read_text().splitlines() if x.startswith("{")]
seeds = [
    {
        k: v[k]
        for k in ["seed", "finishes", "uniqueRanks", "events", "lastFinishSeconds"]
    }
    for v in rows
    if "seed" in v
]
assert len(seeds) == 6 and sha(raw) == sha(baseline)
dump(
    "graines",
    {
        "rawSHA256": sha(raw),
        "comparedTo": "../../production10/qa/course.jsonl",
        "runs": seeds,
        "initialStatus": status,
        "contractReceipt": str(contract.parent.name),
    },
)
for name in ["normal", "depart", "tri", "affiche"]:
    copyfile(
        C / ("affiche" if name == "affiche" else "films") / f"{name}.mp4",
        D / "films" / f"{name}.mp4",
    )
for name, at in [("depart", "1"), ("normal", "1.2"), ("tri", "1.1")]:
    subprocess.run(
        [
            os.environ["FFMPEG"],
            "-loglevel",
            "error",
            "-y",
            "-ss",
            at,
            "-i",
            str(D / "films" / f"{name}.mp4"),
            "-frames:v",
            "1",
            "-q:v",
            "3",
            str(D / "images" / f"{name}.jpg"),
        ],
        check=True,
    )
media = {}
for p in (D / "films").glob("*.mp4"):
    rec = subprocess.run(
        [os.environ["FFMPEG"], "-hide_banner", "-i", str(p), "-f", "null", "-"],
        check=True,
        stderr=subprocess.PIPE,
        text=True,
    ).stderr
    match = re.search(r"Duration: (\d+):(\d+):([\d.]+)", rec)
    size = re.search(r"Video:.*? (\d{2,4})x(\d{2,4})", rec)
    assert size and match and "Audio: " not in rec
    h, m, s = match.groups()
    media[p.name] = dict(
        seconds=3600 * int(h) + 60 * int(m) + float(s),
        size=list(map(int, size.groups())),
        frames=int(re.findall(r"frame=\s*(\d+)", rec)[-1]),
        bytes=p.stat().st_size,
        sha256=sha(p),
    )
dump("films", media)
print(n, "marques,", len(seeds), "graines,", len(media), "films")
