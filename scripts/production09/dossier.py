"""Collect real negatives of the served editions; full JPEGs stay unretouched.
Sheet composition, text captions, and H.264 compression are the only edits."""

import argparse, json, os, shutil, subprocess, tempfile
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from planches import sheet

R = Path(__file__).resolve().parents[2]
D = R / "review/production09"
prior = R / "review/production08"
a = argparse.ArgumentParser()
a.add_argument("raw", type=Path)
a.add_argument(
    "task",
    choices=["negatifs", "controle", "extraits", "cinema", "integrale", "supplements"],
)
a.add_argument(
    "--negatifs08", type=Path, help="projection08/cadres from continuous 08 reader"
)
args = a.parse_args()
W = args.raw
L = W / "lot"
B = W / "bancsH"
F = W / "projection-livree"
ff = os.environ.get("FFMPEG", "ffmpeg")
font = lambda n: ImageFont.truetype(str(R / "assets/fonts/SpaceMono-Bold.ttf"), n)


def dest(k):
    p = D / k
    p.parent.mkdir(parents=True, exist_ok=True)
    return p


def put(p, k):
    shutil.copyfile(p, dest(k))


def jpgs(p, k, n):
    files = sorted(p.glob("*.jpg"))
    assert len(files) == n, (p, len(files), n)
    for im in files:
        put(im, Path(k) / im.name)


def read(p):
    return json.loads(p.read_text())


def save(k, obj):
    dest(k).write_text(json.dumps(obj, ensure_ascii=False, indent=2) + "\n")


def qa(p, k):
    put(p, "qa/" + k)


def encode(out, frames, fps):
    enc = subprocess.Popen(
        [
            ff,
            "-v",
            "error",
            "-y",
            "-f",
            "rawvideo",
            "-s",
            f"{frames[0].width}x{frames[0].height}",
            "-pix_fmt",
            "rgb24",
            "-framerate",
            str(fps),
            "-i",
            "pipe:0",
            "-an",
            "-c:v",
            "libx264",
            "-threads",
            "2",
            "-pix_fmt",
            "yuv420p",
            "-crf",
            "22",
            "-preset",
            "fast",
            "-movflags",
            "+faststart",
            str(dest("cinema/" + out + ".mp4")),
        ],
        stdin=subprocess.PIPE,
    )
    with enc.stdin:
        for im in frames:
            enc.stdin.write(im.tobytes())
    assert enc.wait() == 0


def pair(files, labels, cols=2):
    imgs = [Image.open(p).convert("RGB") for p in files]
    w, h = imgs[0].size
    assert all(im.size == (w, h) for im in imgs)
    rows = (len(imgs) + cols - 1) // cols
    b = Image.new("RGB", (w * cols, (h + 30) * rows), "#132823")
    d = ImageDraw.Draw(b)
    for i, (im, label) in enumerate(zip(imgs, labels)):
        x = (i % cols) * w
        y = (i // cols) * (h + 30)
        b.paste(im, (x, y))
        d.text((x + 11, y + h + 4), label, font=font(15), fill="#e6edb9")
    return b


if args.task == "negatifs":
    for e, s in [("08", W / "calage08"), ("09", L / "studio")]:
        jpgs(s, "studio/" + e, 48)
        qa(s / "bat.json", "studio-" + e + ".json")
    for e, s in [("08", W / "route08"), ("09", L / "route")]:
        jpgs(s, "piste/" + e, 13)
        qa(s / "positions.json", "positions-" + e + ".json")
    for e, s in [("08", prior / "atelier/08"), ("09", L / "atelier")]:
        jpgs(s, "atelier/" + e, 7)
    qa(L / "atelier/plans.json", "atelier.json")
    jpgs(L / "paddock", "paddock", 4)
    jpgs(L / "choix", "depart", 6)
    jpgs(W / "etalonG", "lumiere", 8)
    qa(W / "etalonG/lumiere.json", "lumiere-G.json")
    for k in [
        "regime",
        "impulsion",
        "super",
        "obturation-0",
        "obturation-0.55",
        "obturation-1.45",
        "grille",
    ]:
        put(L / "tirage" / (k + ".jpg"), "mouvement/" + k + ".jpg")
    for k in ["plan-propre", "outil-plan", "outil-perspective", "pilote"]:
        put(L / "regie" / (k + ".jpg"), "regie/" + k + ".jpg")
    # A single, fixed crop for each family in both editions; all original 720×520 views also delivered.
    names = ["ALU", "POMPE", "CONSIGNE", "VRAC", "POT", "XXL"]
    rows = [
        [
            (f"{e} / {i+1:02} {n}", D / "studio" / e / f"{i+1}-1-0.jpg")
            for i, n in enumerate(names)
        ]
        for e in ["08", "09"]
    ]
    sheet(dest("planches/emballages.jpg"), rows, 210, 240, (160, 0, 560, 520))
    rows = [
        [(f"{e} · {i+1:02}", D / "studio" / e / f"detail-{i+1}.jpg") for i in range(6)]
        for e in ["08", "09"]
    ]
    sheet(dest("planches/fermetures.jpg"), rows, 230, 188)
    sheet(
        dest("planches/destination.jpg"),
        [
            [
                (e + " / " + k, D / "piste" / e / (k + ".jpg"))
                for k in ["09", "approche", "ligne"]
            ]
            for e in ["08", "09"]
        ],
        360,
        202,
    )
    sheet(
        dest("planches/fabrication.jpg"),
        [
            [
                (e + " / " + k, D / "atelier" / e / (k + ".jpg"))
                for k in ["sertir", "robot", "convoyeur", "carton"]
            ]
            for e in ["08", "09"]
        ],
        294,
        175,
    )
    sheet(
        dest("planches/etude.jpg"),
        [
            [
                (n + " / " + k, D / "lumiere" / f"{n}-{k}.jpg")
                for k in ["diffuse", "rasante", "jour"]
            ]
            for n in ["traverse", "tri"]
        ],
        360,
        208,
    )
    # Shutter print: mean absolute difference, never an inferred GPU timing.
    import numpy as np

    pix = lambda p: np.asarray(
        Image.open(D / "mouvement" / (p + ".jpg")), dtype="float32"
    )
    base = pix("obturation-0")
    values = {}
    for g, k in [
        ("0.55", "obturation-0.55"),
        ("1.15", "super"),
        ("1.45", "obturation-1.45"),
    ]:
        diff = np.abs(base - pix(k)).mean(axis=2)
        values[g] = {
            "centre": float(diff[170:330, 340:560].mean()),
            "flancG": float(diff[170:330, :120].mean()),
            "flancD": float(diff[280:460, -120:].mean()),
        }
    save(
        "qa/obturation.json",
        dict(
            method="Mean absolute RGB difference in 8-bit levels (0–255), JPEG 92. Centre x340:560 y170:330; left x0:120 y170:330; right x776:896 y280:460.",
            gains=values,
        ),
    )
if args.task == "supplements":
    # Do not retitle the G proof. A second set uses the signed player at the
    # same viewpoints and exposure, and is identified independently.
    jpgs(W / "lumiere-livree", "lumiere/lot", 8)
    qa(W / "lumiere-livree/lumiere.json", "lumiere-09.json")
    qa(W / "franchissement/photo-finish.json", "franchissement.json")
    for k in ["approche-live", "ligne-live"]:
        put(W / "franchissement" / (k + ".jpg"), "mouvement/" + k + ".jpg")
    sheet(
        dest("planches/etude-09.jpg"),
        [
            [
                (n + " / " + k, D / "lumiere/lot" / f"{n}-{k}.jpg")
                for k in ["diffuse", "rasante", "jour"]
            ]
            for n in ["traverse", "tri"]
        ],
        360,
        208,
    )
if args.task == "controle":
    for k in [
        "paires",
        "traversees",
        "orbit",
        "pilotes",
        "trials",
        "contact",
        "recovery",
        "lines",
    ]:
        qa(B / (k + ".json"), k + ".json")
    qa(B / "course-09.jsonl", "course-09.jsonl")
    qa(W / "cotesFinal.json", "cotes.json")
    qa(W / "maitresFinal.json", "maitres.json")
    qa(W / "contenuFinal.json", "contenu.json")
    qa(W / "contre-epreuve/reconstruction.json", "reconstruction.json")
    qa(W / "pixelsFinal.json", "pixels.json")
    qa(W / "silhouettes.json", "silhouettes.json")
    for file, name in [
        ("choix/controle", "choix"),
        ("paddock/paddock", "paddock"),
        ("montages/montage", "montages"),
        ("regie/navigation", "navigation"),
        ("interface/browser-qa", "interface"),
        ("interface/site-survey", "site"),
        ("gabarits/gabarits", "gabarits"),
        ("organes/organes", "organes"),
        ("solo/solo", "solo"),
        ("tirage/conduite", "conduite"),
        ("rafale/rafale", "rafale"),
        ("son/son", "son"),
        ("cout/obturateur", "cout"),
        ("cpu", "cpu"),
        ("postes", "postes"),
        ("natif", "natif"),
        ("roue-libre", "roue-libre"),
        ("recu/recu", "recu-lecteur"),
    ]:
        # Supplementary receipts live OUTSIDE the first run. Never overwrite the
        # original status, nor count a diagnostic that merely created a JSON.
        redo = W / "reprises" / (file + ".json")
        qa(redo if redo.is_file() else L / (file + ".json"), name + ".json")
    qa(L / "statuts.tsv", "bancs.tsv")
    if (W / "reprises/statuts.tsv").is_file():
        qa(W / "reprises/statuts.tsv", "reprises.tsv")
    put(L / "son/timbres.m4a", "cinema/timbres.m4a")
    put(L / "recu/lancement.jpg", "paddock/roulage.jpg")
if args.task in ("integrale", "cinema"):
    # 08 and 09: same input, simulation clock and start-to-results trajectory. Lens is allowed to differ.
    q = read(F / "projection.json")
    old = read(prior / "qa/projection.json")
    assert all(
        q[k] == old[k] for k in ["rows", "changes", "events", "pictures", "intervals"]
    )
    assert not q["errors"]
    put(F / "course.mp4", "cinema/course.mp4")
    qa(F / "projection.json", "projection.json")
    # Contact print from the encoded film itself, never from the studio, a
    # different run, or the high-frequency ancillary negatives.
    archived = q["rows"][::2]
    assert len(archived) == q["pictures"]
    picks = (
        [0]
        + [
            next(i for i, r in enumerate(archived) if r[2] <= -s)
            for s in [292, 600, 1050, 1335]
        ]
        + [next(i for i, r in enumerate(archived) if r[0] == "RESULTS")]
    )
    labels = ["DÉCOMPTE", "TRI", "TRANSFERT", "DESCENTE", "LIGNE", "RÉSULTATS"]
    with tempfile.TemporaryDirectory(dir=W) as tmp:
        files = Path(tmp)
        filt = "select='" + "+".join(f"eq(n,{i})" for i in picks) + "'"
        subprocess.run(
            [
                ff,
                "-v",
                "error",
                "-xerror",
                "-i",
                str(F / "course.mp4"),
                "-vf",
                filt,
                "-fps_mode",
                "vfr",
                str(files / "%02d.png"),
            ],
            check=True,
        )
        stills = sorted(files.glob("*.png"))
        assert len(stills) == len(picks)
        strip = [
            (f"{k}  /  FILM {i/5:05.1f} S", p)
            for k, i, p in zip(labels, picks, stills, strict=True)
        ]
        sheet(dest("planches/course.jpg"), [strip[:3], strip[3:]], 336, 189)
if args.task in ("extraits", "cinema"):
    # Exact frame indices. The complete take has its own independent acceptance
    # and must never be inferred from the existence of these short intervals.
    old = read(prior / "qa/projection.json")
    assert args.negatifs08 and args.negatifs08.is_dir()
    for k, (lo, hi) in old["intervals"].items():
        frames = [
            pair(
                [(s / f"{i:04}.jpg") for s in [args.negatifs08, F / "cadres"]],
                ["08   /   TÉMOIN", "09   /   MANUFACTURE"],
            )
            for i in range(lo, hi + 1)
        ]
        encode(k, frames, 10)
    seq = ["attenuee", "retenue", "course", "spectacle"]
    labels = [
        "OPTION MOUVEMENT RÉDUIT",
        "ESSAI   /   0,55",
        "LIVRÉ   /   1,15",
        "ESSAI   /   1,45",
    ]
    frames = [
        pair([L / "rafale" / f"{k}-{i}.jpg" for k in seq], labels)
        for i in range(72, 88)
    ]
    encode("rafale", frames, 10)
    frames[6].thumbnail((1056, 690))
    frames[6].save(dest("planches/rafale.jpg"), quality=91)
