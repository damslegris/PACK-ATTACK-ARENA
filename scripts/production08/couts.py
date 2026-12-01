"""Collect paired raw receipts; typeset measured costs without inventing FPS."""

from pathlib import Path
import json, shutil, statistics, sys

D = Path(__file__).resolve().parents[2] / "review/production08"
W = Path(sys.argv[1])
dest = D / "qa"
q = lambda name: json.loads((dest / (name + ".json")).read_text())
for e in ["07", "08"]:
    for prefix, raw in [
        ("cout", f"cout{e}/obturateur.json"),
        ("cpu", f"cpu{e}.json"),
        ("postes", f"postes{e}.json"),
    ]:
        shutil.copyfile(W / raw, dest / f"{prefix}-{e}.json")
shutil.copyfile(W / "roue-libre.json", dest / "roue-libre.json")
old = q("cout-07")
new = q("cout-08")
a, b = old["rows"], new["rows"]
assert old["device"] == new["device"] and old["browser"] == new["browser"]
assert [v["r"] for v in a] == [v["r"] for v in b]


def fr(v):
    return (
        f"{v:,.1f}".replace(",", " ").replace(".", ",")
        if isinstance(v, float)
        else f"{v:,}".replace(",", " ")
    )


def pair(x, y):
    return f"{fr(x)} → {fr(y)}"


def buf(r):
    return " × ".join(map(str, r["buffer"]))


median = lambda x: statistics.median(x["ms"])
limite = (
    "Lecteurs 07 puis 08 mesurés en série avec affinité sur un même vCPU Linux. La projection longue utilisait l’autre vCPU ; la mémoire et le système restaient partagés."
    if "--monocoeur" in sys.argv
    else "Lecteurs testés en série. Affinité CPU non spécifiée."
)
lines = [
    "# Coût du lecteur et de l’obturation",
    "",
    "**Comparaison intra-banc, pas estimation de FPS sur Mac.** Chromium "
    + new["browser"]
    + ", WebGL 2 / ANGLE SwiftShader (GPU logiciel), DPR 1. "
    + limite
    + " Les valeurs absolues ne sont pas interchangeables avec les mesures 07 de l’ancien banc à deux cœurs. Un dessin de chauffe, puis trois dessins avec lecture bloquante d’un pixel. Médianes en ms. Compteurs de **toutes** les soumissions, pas seulement du dernier triangle écran.",
    "",
    "## Même conduite · trois instants, puis trois qualités",
    "",
    "| Situation / tampon réel | Appels 07 → 08 | Triangles 07 → 08 | Lecture 07 → 08 (ms) |",
    "|---|---:|---:|---:|",
]
for i, mode in [(0, "fluid"), (1, "fluid"), (2, "fluid"), (2, "medium"), (2, "high")]:
    x, y = a[i][mode], b[i][mode]
    assert x["buffer"] == y["buffer"]
    lines.append(
        f'| {b[i]["where"]} à {fr(b[i]["r"]["t"])} s / {y["quality"]}, {buf(y)} | {pair(x["calls"],y["calls"])} | {pair(x["triangles"],y["triangles"])} | {pair(median(x),median(y))} |'
    )
y = b[-1]["fluid"]
off = b[-1]["withoutShutter"]
medium = b[-1]["medium"]
x = a[-1]["fluid"]
assert y["calls"] - off["calls"] == y["triangles"] - off["triangles"] == 1
lines += [
    "",
    f'**Contre-épreuve au même instant de simulation, sans changer la pose** : au tri en Fluide, désactiver la passe par Mouvement réduit donne {off["calls"]} appels / {fr(off["triangles"])} triangles, {fr(median(off))} ms, contre {y["calls"]} / {fr(y["triangles"])} et {fr(median(y))} ms avec la passe. Une copie couleur et un triangle plein écran sont évités ; les rubans, le jet et l’emballage restent dans la scène. Trois lectures ne constituent pas une distribution de temps GPU dédiée à ce shader. Le banc fige ici la pose pour isoler le coût de l’image, pas pour simuler la caméra atténuée.',
    "",
    f'**LOD effectivement liés**, pas seulement compilés : au premier tri, {y["actors"]["field"]} emplacements de primitives des pilotes sur index terrain, {y["actors"]["high"]} sur index proche en Fluide. En Moyen : {medium["actors"]["field"]} terrain / {medium["actors"]["high"]} proches. Ne pas confondre ces emplacements avec le nombre de concurrents (12).',
    "",
    f'**Ressources observées à cet instant** : {pair(x["textures"],y["textures"])} textures, {pair(x["geometries"],y["geometries"])} géométries et {pair(x["programs"],y["programs"])} programmes initialisés. Heap JS signalé : {pair(x["heap"],y["heap"])} octets. `performance.memory` est grossier dans ce navigateur ; ce n’est ni un compteur de VRAM ni un test d’absence de fuite. Dans le reçu de chargement + conduite, 49 572 594 → 52 046 765 octets transférés (+4,99 %). Les .blend, films et planches du dossier ne participent pas à ce transfert.',
    "",
    "[Instantanés 07](qa/cout-07.json) · [08](qa/cout-08.json). Le pilote a la même position physique aux deux versions, mais la poursuite est volontairement différente. Le banc suivant bloque aussi la lentille.",
    "",
    "## Quatre postes, même lentille et mêmes corps placés",
    "",
    "| Poste / tampon réel | Appels 07 → 08 | Triangles 07 → 08 | Lecture 07 → 08 (ms) |",
    "|---|---:|---:|---:|",
]
for x, y in zip(q("postes-07")["samples"], q("postes-08")["samples"], strict=True):
    assert x["ref"] == y["ref"] and x["buffer"] == y["buffer"]
    lines.append(
        f'| {y["ref"]} / {y["preset"]}, {buf(y)} | {pair(x["calls"],y["calls"])} | {pair(x["triangles"],y["triangles"])} | {pair(median(x),median(y))} |'
    )
lines += [
    "",
    "[Postes 07](qa/postes-07.json) · [08](qa/postes-08.json). Inclut la Haute Définition à 1 920 × 1 080. Pas de boost engagé sur les poses fixes.",
    "",
    "## Simuler sans dessiner, puis conduire sans substitution",
    "",
    "| Station | P50 du tick CPU 07 → 08 (ms) | P95 07 → 08 (ms) |",
    "|---|---:|---:|",
]
for x, y in zip(q("cpu-07")["windows"], q("cpu-08")["windows"], strict=True):
    assert x["station"] == y["station"] and x["frames"] == y["frames"] == 90
    lines.append(
        f'| {y["station"]} m | {pair(x["p50"],y["p50"])} | {pair(x["p95"],y["p95"])} |'
    )
r = q("roue-libre")
last = r["frames"][-1]
lines += [
    "",
    "[CPU 07](qa/cpu-07.json) · [08](qa/cpu-08.json). Quatre fenêtres de 90 ticks fixes, IA activée pour la reproductibilité, dessin désactivé : pas des temps de présentation.",
    "",
    f'**[Départ natif 08](qa/roue-libre.json)** : contrôles du menu et du clavier, graine {r["start"]["seed"]}, pilote sans IA, horloge normale, préréglage par défaut. De z = 10,60 à {fr(last["z"])} m, dont un Maj réellement déclenché. Sur {r["raceIntervals"]} intervalles `requestAnimationFrame` en course : médiane **{fr(r["p50"])} ms**, P95 **{fr(r["p95"])} ms**, fenêtre 800 × 460 / tampon {buf(r["start"])}. Ce départ sur GPU logiciel est lent ; il vérifie une chaîne d’entrée et d’affichage réelle, pas un objectif de cadence. **Pas de mesure Metal, de VRAM, de thermie prolongée, de confort humain au pavé ou de certification 1080p/60 sur Mac.**',
    "",
]
(D / "cout.md").write_text("\n".join(lines))
print("Reçus appariés + cout.md")
