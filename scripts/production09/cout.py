"""Typeset measured costs; the 08 column is explicitly an archived reference."""

from pathlib import Path
import json, statistics

D = Path(__file__).resolve().parents[2] / "review/production09"
q = lambda n, ed=D: json.loads((ed / "qa" / f"{n}.json").read_text())
prior = D.parent / "production08"
a = q("cout-08", prior)
b = q("cout")
assert (a["device"], a["browser"]) == (b["device"], b["browser"])
A, B = a["rows"], b["rows"]
assert [v["r"] for v in A] == [v["r"] for v in B]
fmt = lambda v: f"{v:,.1f}".replace(",", " ").replace(".", ",").removesuffix(",0")
med = lambda s: statistics.median(s["ms"])
text = [
    "# Coût observé · lecture 08 / 09",
    "",
    f"Chromium {b['browser']}, WebGL 2 / **ANGLE SwiftShader**, DPR 1. **08 est la mesure archivée** du même navigateur, GPU logiciel, méthode et affinité sur un vCPU. Ce n’est pas un nouveau passage 08/09 entrelacé ; charge système et échauffement ne sont pas identiques. Une chauffe, puis trois dessins suivis de la lecture bloquante d’un pixel. Les temps ci-dessous sont des médianes en millisecondes, **pas des FPS**.",
    "",
    "## Aux commandes",
    "",
    "| Situation | Tampon | Appels 08 → 09 | Triangles 08 → 09 | Lecture 08 → 09 (ms) |",
    "|---|---:|---:|---:|---:|",
]
for i, k in [
    (0, "fluid"),
    (1, "fluid"),
    (2, "fluid"),
    (2, "withoutShutter"),
    (2, "medium"),
    (2, "high"),
]:
    u, v = A[i][k], B[i][k]
    assert u["buffer"] == v["buffer"]
    text.append(
        f"| {B[i]['where']} · {k} | {' × '.join(map(str,v['buffer']))} | {u['calls']} → {v['calls']} | {fmt(u['triangles'])} → {fmt(v['triangles'])} | {fmt(med(u))} → {fmt(med(v))} |"
    )
f = B[-1]["fluid"]
m = B[-1]["medium"]
text += [
    "",
    f"Au tri, Fluide : **{f['actors']['field']}** primitives de pilotes sur l’index terrain. Moyen : **{m['actors']['field']} terrain / {m['actors']['high']} proches**. Ce sont des liaisons observées après dessin, pas un comptage théorique de tous les triangles du catalogue. Essai `withoutShutter` : pose et temps figés ; un triangle et une soumission écran de moins. Trois échantillons ne permettent pas d’attribuer l’écart de temps au shader seul.",
    "",
    f"En Fluide au tri, la médiane **augmente** de {fmt(med(A[-1]['fluid']))} à {fmt(med(f))} ms malgré {A[-1]['fluid']['calls']-f['calls']} appels en moins. À cette même marque le passage Moyen soumet {fmt(A[-1]['medium']['triangles']-m['triangles'])} triangles de moins. Les allègements de géométrie ne sont pas un gain uniforme de temps.",
    "",
    f"Au même instant en Fluide : {f['geometries']} géométries, {f['textures']} textures et {f['programs']} programmes initialisés ; heap JS signalé {fmt(f['heap'])} octets. Ce n’est pas la mémoire vidéo. En chargement + court roulage du clone : **{fmt(q('recu',prior)['bytes'])} → {fmt(q('recu-lecteur')['bytes'])} octets**. Les maîtres, les films et les épreuves ne sont pas téléchargés pour courir.",
    "",
    "[08 · conduite](../production08/qa/cout-08.json) · [09 · conduite](qa/cout.json). Les poses et vitesses **physiques** concordent ; le champ de la poursuite n’est volontairement plus le même.",
    "",
    "## À pose et lentille imposées",
    "",
    "| Poste | Qualité · tampon | Appels 08 → 09 | Triangles 08 → 09 | Lecture (ms) 08 → 09 |",
    "|---|---|---:|---:|---:|",
]
for u, v in zip(q("postes-08", prior)["samples"], q("postes")["samples"], strict=True):
    assert (u["ref"], u["buffer"]) == (v["ref"], v["buffer"])
    text.append(
        f"| {v['ref']} | {v['preset']} · {' × '.join(map(str,v['buffer']))} | {u['calls']} → {v['calls']} | {fmt(u['triangles'])} → {fmt(v['triangles'])} | {fmt(med(u))} → {fmt(med(v))} |"
    )
text += [
    "",
    "Même jeu de poses 20–23, aucune impulsion active. [08](../production08/qa/postes-08.json) · [09](qa/postes.json).",
    "",
    "## Calcul sans image et départ natif",
    "",
    "| Station (m) | P50 tick CPU 08 → 09 (ms) | P95 08 → 09 (ms) |",
    "|---:|---:|---:|",
]
for u, v in zip(q("cpu-08", prior)["windows"], q("cpu")["windows"], strict=True):
    text.append(
        f"| {v['station']} | {fmt(u['p50'])} → {fmt(v['p50'])} | {fmt(u['p95'])} → {fmt(v['p95'])} |"
    )
r = q("roue-libre")
ref = q("roue-libre", prior)
text += [
    "",
    "90 ticks par fenêtre, automatisme actif, dessin désactivé : [08](../production08/qa/cpu-08.json) · [09](qa/cpu.json).",
    "",
    f"Le [départ natif 08 archivé](../production08/qa/roue-libre.json) avait {ref['raceIntervals']} intervalles en course, P50 {fmt(ref['p50'])} ms, P95 {fmt(ref['p95'])} ms. Ces courts départs ordinaires n’imposent pas la même graine aléatoire. Le [premier départ 09](essais/depart-natif-delai.txt) a dépassé le délai de 240 s avant le premier seuil de position. La reprise garde le même seuil, la même commande, le même tampon et la même horloge native ; seul le délai d’attente du banc est porté à {r['waitBudgetMs']//1000} s.",
    "",
    f"**Ordinaire, sans substitution de rAF** : départ clavier, {r['raceIntervals']} intervalles mesurés en course, P50 **{fmt(r['p50'])} ms**, P95 **{fmt(r['p95'])} ms**, fenêtre 800 × 460. [Trace native](qa/roue-libre.json). Le GPU logiciel est lent. Rien ici ne certifie un débit de présentation à 60 Hz, la stabilité thermique, le confort au pavé ou la conformité Metal/Safari sur le Mac cible.",
]
(D / "cout.md").write_text("\n".join(text) + "\n")
