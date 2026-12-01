"""Collect real runtime takes. No generated illustration, compositing into the
canvas, beauty retouching or scoring. Only resizing/cropping for print sheets,
codec conversion and strictly frame-indexed adjacent playback for comparison."""

from pathlib import Path
import argparse, os, json, hashlib, shutil, subprocess
from PIL import Image, ImageDraw, ImageFont

root = Path(__file__).resolve().parents[2]
dest = root / "review/production08"
seed = root / "review/production07"
p = argparse.ArgumentParser()
p.add_argument("raw", type=Path)
p.add_argument(
    "task",
    choices=[
        "regie",
        "roulage",
        "atelier",
        "peaux",
        "projection",
        "extraits",
        "tournette",
        "qa",
    ],
)
args = p.parse_args()
w = args.raw.resolve()
t = args.task
ff = os.environ.get("FFMPEG", "ffmpeg")
yellow = "#e5fa3b"
paper = "#edf0e9"
bg = "#14221f"


def cp(a, b):
    b.parent.mkdir(exist_ok=True, parents=True)
    shutil.copyfile(a, b)


def put(a, b):
    cp(w / a, dest / b)


def obj(a):
    return json.loads((w / a).read_text())


def save(k, v):
    (dest / "qa" / k).write_text(json.dumps(v, indent=2, ensure_ascii=False) + "\n")


def enc(*cmd):
    subprocess.run([ff, "-loglevel", "error", "-y", *map(str, cmd)], check=True)


font = lambda sz: ImageFont.truetype(str(root / "assets/fonts/SpaceMono-Bold.ttf"), sz)
if t == "regie":
    for f in [
        "campus",
        "plan",
        "secteur",
        "outil-plan",
        "outil-perspective",
        "orbite",
        "plan-propre",
        "pilote",
    ]:
        put("navigationA/" + f + ".jpg", "regie/" + f + ".jpg")
    put("navigationA/navigation.mp4", "regie/navigation.mp4")
    put("navigationA/navigation.json", "qa/film-A.json")
if t == "roulage":
    a = obj("roulage07/conduite.json")
    b = obj("tirage-final/conduite.json")
    assert all(a[k] == b[k] for k in ["changes", "events", "timeline"])
    assert len(a["changes"]) == 498
    assert b["timeline"][-1]["phase"] == "RESULTS"
    for e, d in [("07", "roulage07"), ("08", "tirage-final")]:
        for f in ["grille", "regime", "impulsion", "super"] + [
            "secteur-" + str(i) for i in range(1, 10)
        ]:
            put(f"{d}/{f}.jpg", f"route/{e}/{f}.jpg")
    for g in ["0", "0.55", "1.45"]:
        put("tirage-final/obturation-" + g + ".jpg", "route/obturation-" + g + ".jpg")
    import numpy as np

    def px(f):
        return np.asarray(Image.open(f), dtype=np.float32)

    ref = px(w / "tirage-final/obturation-0.jpg")
    regions = {}
    for g, file in [
        ("0.55", "obturation-0.55"),
        ("1.15", "super"),
        ("1.45", "obturation-1.45"),
    ]:
        delta = np.abs(ref - px(w / "tirage-final" / (file + ".jpg"))).mean(axis=2)
        regions[g] = {
            "centre": float(delta[170:330, 340:560].mean()),
            "flancG": float(delta[170:330, :120].mean()),
            "flancD": float(delta[280:460, -120:].mean()),
        }
    assert all(r["centre"] < 0.1 for r in regions.values())
    assert all(
        regions["0.55"][k] < regions["1.15"][k] < regions["1.45"][k]
        for k in ("flancG", "flancD")
    )
    save(
        "obturation.json",
        {
            "method": "Même navigateur, même instant de tri, aucune simulation entre les photos. Écart absolu RGB / 255 de valeur maximale, JPEG qualité 92. Centre [340:560,170:330], bord gauche [0:120,170:330], bord droit [776:896,280:460].",
            "gains": regions,
        },
    )
    # Equal-pixel windows, not a paint-over. One row per gain; exact same
    # crop geometry across rows (left wing, protected centre, lower right).
    crops = [(0, 170, 120, 330), (340, 170, 560, 330), (776, 280, 896, 460)]
    gains = [
        ("0", "obturation-0"),
        (".55", "obturation-0.55"),
        ("1.15", "super"),
        ("1.45", "obturation-1.45"),
    ]
    sheet = Image.new("RGB", (666, 40 + 4 * 194), bg)
    painter = ImageDraw.Draw(sheet)
    for x, tag in [
        (12, "GAIN"),
        (104, "BORD G."),
        (246, "CENTRE PROTÉGÉ"),
        (502, "BORD D."),
    ]:
        painter.text((x, 10), tag, font=font(15), fill=yellow)
    for row, (value, name) in enumerate(gains):
        y = 39 + row * 194
        im = Image.open(w / "tirage-final" / (name + ".jpg"))
        painter.text((12, y + 62), value, font=font(23), fill=paper)
        for x, box in zip((104, 246, 502), crops):
            sheet.paste(im.crop(box), (x, y))
    (dest / "planches").mkdir(parents=True, exist_ok=True)
    sheet.save(dest / "planches/obturation.png")
    if (w / "roulageB/conduite.json").exists():
        middle = obj("roulageB/conduite.json")
        assert (
            all(a[k] == middle[k] for k in ["events", "timeline", "changes"])
            and not middle["errors"]
        )
        for name in ["regime", "impulsion", "super"]:
            put("roulageB/" + name + ".jpg", "prototype-B/" + name + ".jpg")
        save(
            "prototype-B.json",
            {
                "build": middle["build"],
                "comparison": "Contre le tour de roulage07, mêmes changements de touches, événements complets et échantillons.",
                "changes": len(middle["changes"]),
                "events": len(middle["events"]),
                "samples": len(middle["timeline"]),
                "result": middle["timeline"][-1],
            },
        )
    put("tirage-final/conduite.json", "qa/conduite.json")
    put("roulage07/conduite.json", "qa/temoin-07.json")
if t == "atelier":
    a = obj("usine07/plans.json")
    b = obj("usine08/plans.json")
    c = obj("usine07b/plans.json")
    lookup = {p[0]: p for p in a["plans"]}
    lookup.update({p[0]: p for p in c["plans"] if p[0] in ["robot", "carton"]})
    assert not b["errors"]
    for k, eye, target in b["plans"]:
        assert lookup[k] == [k, eye, target]
        put(
            ("usine07b" if k in ["robot", "carton"] else "usine07") + "/" + k + ".jpg",
            "atelier/07/" + k + ".jpg",
        )
        put("usine08/" + k + ".jpg", "atelier/08/" + k + ".jpg")
    save(
        "poses-atelier.json",
        {
            "editions": [a["build"], b["build"]],
            "lens": "1000 × 596 · 48° · MOYEN · temps machines arrêté",
            "poses": b["plans"],
        },
    )
if t == "peaux":
    b = obj("studio08-cale/peaux.json")
    a = obj("studio07/peaux.json")
    l = obj("lumiere07/peaux.json")["light"]
    assert l == b["light"]
    from PIL import ImageChops

    for k in range(4):
        first = f"1-1-{k}.jpg"
        assert not ImageChops.difference(
            Image.open(w / "studio07" / first), Image.open(w / "lumiere07" / first)
        ).getbbox()
    assert not a["errors"] and not b["errors"]
    assert len(a["ledger"]) == len(b["ledger"]) == 24
    assert all(x[:3] == y[:3] for x, y in zip(a["ledger"], b["ledger"]))
    for e, folder in [("07", "studio07"), ("08", "studio08-cale")]:
        for i in range(1, 7):
            sheet = Image.new("RGB", (4 * 287, 64 + 4 * 286), bg)
            d = ImageDraw.Draw(sheet)
            d.text(
                (14, 11),
                f"PACK ATTACK  /  {e}       ÉQUIPE 0{i}",
                font=font(20),
                fill=yellow,
            )
            for k, title in enumerate(
                ["FACE   /   0°", "3/4   /   37°", "PROFIL   /   90°", "DOS   /   180°"]
            ):
                d.text((k * 287 + 10, 40), title, font=font(12), fill=paper)
            for j in range(1, 5):
                for k in range(4):
                    name = f"{i}-{j}-{k}.jpg"
                    put(folder + "/" + name, "studio/" + e + "/" + name)
                    im = Image.open(w / folder / name)
                    tile = im.crop((92, 0, 548, 430)).resize(
                        (286, 270), Image.Resampling.LANCZOS
                    )
                    x = k * 287
                    y = 64 + (j - 1) * 286
                    sheet.paste(tile, (x, y))
                    d.text(
                        (x + 7, y + 270), f"0{i}   /   L{j}", font=font(11), fill=yellow
                    )
            dst = dest / "planches" / e / f"equipe-0{i}.jpg"
            dst.parent.mkdir(parents=True, exist_ok=True)
            sheet.save(dst, quality=91, optimize=True)
    save(
        "tournages-studio.json",
        {
            "light": l,
            "angleRadians": [0, 0.65, 1.571, 3.142],
            "editions": [a["build"], b["build"]],
            "selections": [x[:3] for x in b["ledger"]],
            "imageCount": 192,
            "errors": a["errors"] + b["errors"],
        },
    )
if t == "projection":
    q = obj("projection08/projection.json")
    a = obj("roulage07/conduite.json")
    assert q["rows"][-1][0] == "RESULTS" and not q["errors"]
    assert len(q["changes"]) == 498 and len(q["events"]) == 146
    assert q["changes"] == a["changes"]
    assert [x["kind"] for x in q["events"]] == [x["kind"] for x in a["events"]]
    put("projection08/course.mp4", "cinema/course.mp4")
    put("projection08/projection.json", "qa/projection.json")
    assert q["intervals"] == json.loads(
        Path(__file__).with_name("coupes.json").read_text()
    )
if t in ["projection", "extraits"]:
    (dest / "cinema").mkdir(exist_ok=True)
    for k, (start, end) in json.loads(
        Path(__file__).with_name("coupes.json").read_text()
    ).items():
        # Input 0 is the signed 07 film, input 1 the numbered 08 compositor pictures.
        # One-to-one timebase with no interpolated frames or change to the chronology.
        base = w / "tour07/course-integrale.mp4"
        enc(
            "-ss",
            start / 10,
            "-i",
            base,
            "-framerate",
            "10",
            "-start_number",
            start,
            "-i",
            w / "projection08/cadres/%04d.jpg",
            "-filter_complex",
            "[0:v][1:v]hstack=inputs=2,format=yuv420p[v]",
            "-map",
            "[v]",
            "-frames:v",
            end - start + 1,
            "-an",
            "-c:v",
            "libx264",
            "-threads",
            "2",
            "-preset",
            "fast",
            "-crf",
            "22",
            "-movflags",
            "+faststart",
            dest / "cinema" / (k + ".mp4"),
        )
        enc(
            "-ss",
            (0.9 if k == "tri" else 0.6),
            "-i",
            dest / "cinema" / (k + ".mp4"),
            "-frames:v",
            "1",
            "-q:v",
            "3",
            dest / "cinema" / (k + ".jpg"),
        )
if t == "tournette":
    a = obj("tour-studio07/tournette.json")
    b = obj("tour-studio08/tournette.json")
    assert a["light"] == b["light"] and b["frames"] == a["frames"] == 192
    enc(
        "-i",
        w / "tour-studio07/tournette.mp4",
        "-i",
        w / "tour-studio08/tournette.mp4",
        "-filter_complex",
        "[0:v][1:v]hstack=inputs=2,format=yuv420p[v]",
        "-map",
        "[v]",
        "-c:v",
        "libx264",
        "-crf",
        "22",
        "-threads",
        "2",
        "-movflags",
        "+faststart",
        dest / "cinema/tournette.mp4",
    )
    save("tournette.json", {"before": a, "after": b})
if t == "qa":
    for file in [
        "contact",
        "lines",
        "recovery",
        "pilotes",
        "trials",
        "traversees",
        "paires",
        "orbite-bord",
    ]:
        put("bancs08/" + file + ".json", "qa/" + file + ".json")
    put("bancs08/course-08.jsonl", "qa/course-08.jsonl")
    assert (dest / "qa/course-08.jsonl").read_bytes() == (
        seed / "qa/course-07.jsonl"
    ).read_bytes()
    for a, b in [
        ("organes08/organes.json", "organes"),
        ("calage08/gabarits.json", "gabarits"),
        ("choix08/controle.json", "selections-course"),
        ("reconstruction.json", "reconstruction"),
        ("recu08/recu.json", "recu-lecteur"),
        ("navigation08/navigation.json", "navigation"),
        ("solo08/solo.json", "solo"),
        ("natif08.json", "natif"),
        ("interface08/browser-qa.json", "interface"),
        ("son08/timbres.json", "son"),
        ("interface08/site-survey.json", "site"),
        ("masters.json", "masters"),
    ]:
        put(a, "qa/" + b + ".json")
    put("son08/timbres.m4a", "cinema/timbres.m4a")
    put("recu08/titre.jpg", "regie/version.jpg")
    for n in range(1, 7):
        put(f"choix08/depart-{n}.jpg", f"route/poses/depart-{n}.jpg")
