"""Import receipt outputs. This command fails on the wrong source/field;
review rejects stay labelled, never substituted for release photography.
Usage: dossier.py lotG lotG2 projection-G natif-09.json natif-10.json"""

from pathlib import Path
import hashlib, json, subprocess, sys, shutil, statistics
from collections import Counter

G, H, film, n9, n10 = map(Path, sys.argv[1:])
R = Path(__file__).resolve().parents[2]
D = R / "review/production10"
Q = D / "qa"
get = lambda p: json.loads(p.read_text())
q = lambda n: get(Q / (n + ".json"))
src = get(R / "runtime/build.json")["sourceRevision"]
old = "33273953edc73e0a86256ba2f062690a3a9a57e3"
fr = lambda v, n=1: f"{v:,.{n}f}".replace(",", " ").replace(".", ",")
copy = shutil.copyfile
for roll in [G, H]:
    for l in (roll / "status.tsv").read_text().splitlines():
        job, rc = l.split("\t")
        assert (
            rc == "0"
            or (
                roll == H
                and job == "horloge"
                and (H / "reprise-horloge/horloge.json").is_file()
            )
            or (
                roll == G and job == "plaques" and (H / "plaques/plaques.json").exists()
            )
        ), l
for wh, name in [
    (G / "route/positions.json", "positions"),
    (G / "optiques/rafale.json", "rafale"),
    (G / "choix/controle.json", "choix"),
    (G / "regieSolo/navigation.json", "navigation"),
    (G / "corps/bat.json", "corps"),
    (G / "paddock/paddock.json", "paddock"),
    (G / "organes/organes.json", "organes"),
    (
        (H / "reprise-horloge/horloge.json")
        if (H / "reprise-horloge/horloge.json").exists()
        else (H / "horloge/horloge.json"),
        "horloge",
    ),
    (H / "plaques/plaques.json", "plaques"),
    (H / "ecrin/rotation.json", "rotation"),
    (film / "projection.json", "projection"),
    (H / "suivi10/suivi.json", "suivi-10"),
    (H / "suivi09/suivi.json", "suivi-09"),
]:
    data = get(wh)
    assert data["build"]["sourceRevision"] == (
        old if name == "suivi-09" else src
    ) and not data.get("errors"), wh
    copy(wh, Q / (name + ".json"))
for p in (G / "route").glob("*.jpg"):
    copy(p, D / "conduite" / p.name)
for p in (G / "paddock").glob("*.jpg"):
    copy(p, D / "interface" / p.name)
for p in (H / "ecrin").glob("*.jpg"):
    copy(p, D / "studio" / p.name)
for p in (G / "corps").glob("*.jpg"):
    copy(p, D / "studio" / p.name)
copy(G / "regieSolo/plan-propre.jpg", D / "interface/plan-propre.jpg")
copy(H / "ecrin/soufflets.mp4", D / "films/soufflets.mp4")
copy(G / "regie/affiche.mp4", D / "films/affiche.mp4")
for p, k, v in [(n9, "roue-libre-09", old), (n10, "roue-libre", src)]:
    data = get(p)
    assert data["start"]["build"]["sourceRevision"] == v and not data["errors"]
    copy(p, Q / (k + ".json"))
assert (
    q("roue-libre")["start"]["device"] == q("roue-libre-09")["start"]["device"]
    and q("roue-libre")["start"]["buffer"] == q("roue-libre-09")["start"]["buffer"]
)
subprocess.run(
    [
        sys.executable,
        str(R / "scripts/production10/montage.py"),
        str(H / "temoinFilm"),
        str(film),
    ],
    check=True,
)
subprocess.run([sys.executable, str(R / "scripts/production10/media.py")], check=True)
subprocess.run([sys.executable, str(R / "scripts/production10/cout.py")], check=True)
j = q("projection")
chapters = []
for title, z in [
    ("Les bras de départ", None),
    ("Les lecteurs de tri", -271),
    ("Les deux rangées M6", -687),
    ("Le lit de centrage", -710),
    ("La crête", -943),
    ("Le timbre d’arrivée", -1318),
]:
    tick = 0 if z is None else next(i for i, r in enumerate(j["rows"]) if r[2] <= z)
    chapters.append(
        {"title": title, "tick": tick, "at": (tick // 2) / 5, "z": j["rows"][tick][2]}
    )
(Q / "chapitres.json").write_text(
    json.dumps(chapters, ensure_ascii=False, indent=2) + "\n"
)
ev = Counter(v["kind"] for v in j["events"])
race = [json.loads(l) for l in (Q / "course.jsonl").read_text().splitlines()]
races = [r for r in race if "seed" in r]
bases = [
    json.loads(l)
    for l in (R / "review/production09/qa/course-09.jsonl").read_text().splitlines()
]
bases = [r for r in bases if "seed" in r]
reg = q("regie-affiche")
hor = q("horloge")
rot = q("rotation")
inst = q("organes")
plaques = q("plaques")["rows"]
control = q("orbite")
a, b = q("suivi-09"), q("suivi-10")
assert a["changes"] == b["changes"] and a["cross"] == b["cross"]
assert all(
    [u[k] for k in ["phase", "x", "z", "t", "boost", "dash", "sorts"]]
    == [v[k] for k in ["phase", "x", "z", "t", "boost", "dash", "sorts"]]
    for u, v in zip(a["rows"], b["rows"], strict=True)
)
assert rot["maxNDC"] < 0.965
lines = [
    "# Contrôle de production · 10",
    "",
    f"Programme `{src[:8]}`. Les prises finales de ce dossier ont été faites sur le lecteur reçu de GitHub `a29c1321`. Les fichiers suffixés **F** enregistrent le contrôle intermédiaire `8056ca01`, pas une deuxième certification de G. Navigateur Chromium {j['browser']}, WebGL logiciel. **Pas de réception Mac physique ou de visa de direction artistique humaine.**",
    "",
    "## Conduite sans coupe",
    "",
    f"Une graine 2026, des événements clavier à 10 Hz et six ticks de 1/60 par entrée. Aucune substitution d’IA au joueur, aucun saut de caméra ni déplacement du pilote pendant la prise intégrale. **{j['pictures']} vues**, {fr(j['pictures']/5)} s de film, fin physique à {fr(next(e['t'] for e in j['events'] if e['kind']=='FINISH'),3)} s, résultats en position {j['rows'][-1][3]}/12 à {fr(j['rows'][-1][1],2)} s de course. {ev['CHECKPOINT']} passages, {ev['OPTIMAL_SORT']} tris optimaux, {ev['BOOST_PAD']} relances, {ev['DASH']} impulsions, {ev['JUMP']} sauts, {ev['OBSTACLE_HIT']} contacts et {ev['RESPAWN']} reprise(s). [Film complet](films/course.mp4) · [journal d’entrées, sorties et événements](qa/projection.json).",
    "",
    "Les quatre films côte à côte prennent les mêmes ticks de deux exécutions indépendantes, 640 × 360 par œil. Pas de ralenti pour masquer un manque de fluidité ; 5 i/s dans la prise, 10 i/s dans les extraits ne mesurent pas le temps mural. [Découpage](qa/decoupage.json). Les neuf épreuves de qualité ont été photographiées trois fois **sans tick entre les qualités** ; approche, ligne, quai et résultats s’ajoutent en Fluide. Le [journal des poses](qa/positions.json) conserve aussi les entrées.",
    "",
    "### Six grilles et contrats physiques",
    "",
    "| Graine | Arrivées / rangs | CP | Dernière arrivée 09 → 10 (s) |",
    "|---:|---:|---:|---:|",
]
for x, y in zip(bases, races, strict=True):
    lines.append(
        f"| {y['seed']} | {y['finishes']} / {y['uniqueRanks']} | {y['events']['CHECKPOINT']} | {fr(x['lastFinishSeconds'],2)} → {fr(y['lastFinishSeconds'],2)} |"
    )
lines += [
    "",
    "Les sept portes gardent les 42 issues faction/filière ; 72 arrivées / 504 CP. Les temps de ces six simulations ne sont pas censés être bit-à-bit identiques à 09 après déplacement des objets et des navettes. Les deux lignes haut/bas du compacteur sont testées en plus du roulage du peloton. Les 40 approches de collecte et les 128 phases de la gorge sont décrites dans le [carnet de poste](annotations.md). [Empreintes après reconstruction](qa/reconstruction.json).",
    "",
    "## Présentation qui répond au jeu",
    "",
    f"- Grille 12 : trois bips, un signal GO au passage RACING, puis extinction. Les deux joints de bras ont changé d’angle alors que le **temps de course est resté à zéro** ; leur socle n’a pas tourné. En inspection détachée/figée, joints, toile, six chariots de M6 et pilote restent immobiles ; l’horloge repart au dégel. [Mesures de transformations](qa/horloge.json).",
    "- Affiche : onze découpes, arrêt au dialogue et en mouvement réduit. Deux réponses positives sur six cas : tri optimal humain et tri optique humain. Ni erreur de filière, ni tapis, ni rival, ni Maj ne créent de bon ; durée 1,08 s, sans modifier les points. [Six passages et les quatre sons](qa/regie-affiche.json).",
    f"- Même conduite, paire optique [09](qa/suivi-09.json) / [10](qa/suivi-10.json) : à {fr(b['rows'][84]['t'])} s, distance lentille/origine du corps {fr(a['rows'][84]['dist'],3)} → {fr(b['rows'][84]['dist'],3)} m. Après le premier tri, pointe de champ observée {fr(b['peak']['fov'])}° ; à {fr(b['unwind']['t'])} s, plus de boost, champ {fr(b['unwind']['fov'])}°, obturation {fr(b['unwind']['strength'],3)}. Le [test mouvement réduit](qa/rafale.json) garde les mêmes états physiques et sépare les deux réponses de caméra.",
    f"- {control['samples']} visées à la jonction postale, aucune intersection ; distance minimale {fr(control['minimumLensDistance'],3)} m. En roulant, {inst['samples']} contrôles de ligne de vue des machines, {len(inst['blocked'])} interception(s) ; {len(inst['align'])} outils / 120 poses vérifiés contre leurs cibles. [Orbites](qa/orbite.json) · [organes installés](qa/organes.json).",
    f"- Cassettes : {len(plaques)} faces, {sum(r['checks'] for r in plaques)} rayons normaux à 1,6 m, {sum(len(r['hit']) for r in plaques)} interception(s). C’est un contrôle de montage, pas la promesse d’une lecture depuis n’importe quel angle ou à travers un concurrent. [Impacts avec positions](qa/plaques.json).",
    "- Régie : plan orthographique, cible et échelle, orbite perspective, plan propre, retour au pilote ; aucune touche Maj en inspection. Le solo F traverse le circuit avec un seul acteur, sans cerveau de rival, classement ni sauvegarde de course. [Régie finale](qa/navigation.json) · [solo intermédiaire](qa/solo-F.json).",
    "",
    "## Contrôle des modèles, tirages et index",
    "",
    f"- 6 corps × 4 impressions sur les acteurs des grilles, et 42 montages de pièces testés par sondes sur F. Le bocal n’est pas un simple volume teinté ; la semoule et les fixations de 09 sont conservées. Maître du 06 rouvert, quatre images à chemins relatifs ; 11 644 triangles proches, 1 865 au champ, morph livré. [Sélections](qa/choix.json) · [sondes de montage F](qa/montage-F.json) · [maître](qa/maitre.json).",
    f"- Les 24 portraits sont différents, transparents et en 256 × 284. Au paddock la fiche reste dans le panneau (16 combinaisons, de 390 à 1440 px). [Paddock](qa/paddock.json). Le [premier cadre de la couronne](essais/tournette-couronne.jpg) coupait sa pointe. Le tirage final utilise **une même lentille** ajustée à l’ensemble des équipements : 128 angles/livrées, extrémité projetée maximale {fr(rot['maxNDC'],3)} dans un cadre normalisé ±1. [Tournette](films/soufflets.mp4).",
    f"- Les liaisons d’index ont été lues après dessin : {hor['b']['stock']['field']} primitives d’acteurs en champ sur la grille Fluide ; sur la deuxième lecture Moyen ordinaire, {hor['away']['stock']['near']} proches / {hor['away']['stock']['field']} champ. Une compression volumique n’est pas une identité d’image : l’IoU minimal des masques géométriques du film 06 sur cinq angles est {min(v['iou'] for v in q('silhouettes')['rows'][-1]['views']):.4f}. [Masques géométriques](qa/silhouettes.json).",
    "",
    "[Conditions et coût](cout.md) · [vérifier la publication](publication.md).",
]
(D / "validation.md").write_text("\n".join(lines) + "\n")
na, nb = q("roue-libre-09"), q("roue-libre")
cost = (D / "cout.md").read_text()
insert = [
    "## Départ sans substitution de l’horloge",
    "",
    "Deux navigateurs neufs, successifs, après fermeture des bancs de prise. Menu normal → En piste → flèche haut → Maj ; rAF laissé intact. Les graines ordinaires ne sont pas imposées. Même fenêtre 800 × 460, même tampon **"
    + " × ".join(map(str, nb["start"]["buffer"]))
    + "**, même pilote logiciel. Les intervalles comprennent la boucle, la présentation et le navigateur, pas seulement le dessin.",
    "",
    "| Joueur | Intervalles en course | P50 mural | P95 mural | Dernier z |",
    "|---|---:|---:|---:|---:|",
]
for ed, x in [("09", na), ("10", nb)]:
    insert.append(
        f"| {ed} | {x['raceIntervals']} | {fr(x['p50'])} ms | {fr(x['p95'])} ms | {fr(x['frames'][-1]['z'],2)} m |"
    )
insert += [
    "",
    "[Temps bruts 09](qa/roue-libre-09.json) · [Temps bruts 10](qa/roue-libre.json). Ce court passage vérifie aussi que le clavier et la progression fonctionnent avec le vrai temporisateur. Une seule session par édition ne fournit pas un intervalle statistique de performance.",
    "",
    "## Contrôle sur Mac à faire",
]
(D / "cout.md").write_text(
    cost.replace("## Contrôle sur Mac à faire", "\n".join(insert))
)
