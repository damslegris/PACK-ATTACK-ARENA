"""Print the paired comparison from the two raw, isolated browser sessions."""

import json
import statistics
from pathlib import Path

D = Path(__file__).resolve().parents[2] / "review/production04"
Q = D / "qa"


def load(name):
    return json.loads((Q / name).read_text())


def n(value, digits=0):
    return f"{value:,.{digits}f}".replace(",", "\u202f").replace(".", ",")


def pair(a, b, digits=0):
    return f"{n(a,digits)} → {n(b,digits)}"


old, new = (load(f"temps-{ed}.json") for ed in ("03", "04"))
assert (
    old["browser"] == new["browser"]
    and old["device"]["renderer"] == new["device"]["renderer"]
)
lines = [
    "# Coût des postes · deux sessions isolées",
    "",
    f'**Chromium {new["browser"]}, WebGL 2 / ANGLE / Vulkan SwiftShader, Linux, deux vCPU.** Le navigateur du témoin 03 et celui du lecteur 04 ont été ouverts successivement, sans film, autre rendu ni banc de course concurrent. Presets du jeu, échelle de périphérique 1. Ce poste rend en logiciel. Les millisecondes ci-dessous ne sont **pas extrapolables au GPU du Mac**.',
    "",
    "## Combien coûte le dessin de la même scène ?",
    "",
    "Fenêtre 848 × 480 ; en Fluide le tampon logiciel est de 751 × 425, en Haute il est de 848 × 480. La dernière ligne change la fenêtre **et** le tampon à 1920 × 1080 en Haute. Même pose, douze corps, lentille et temps de jeu sur chaque couple de stations. Un dessin complet suivi de `readPixels` impose d’attendre son résultat. Médiane de trois mesures chaudes (un échauffement à la grille, deux aux postes). Les appels et triangles sont les compteurs du moteur au rendu, pas des timings GPU isolés.",
    "",
    "| Position / preset | Appels 03 → 04 | Triangles 03 → 04 | Durée synchrone médiane 03 → 04 | Écart |",
    "|---|---:|---:|---:|---:|",
]
labels = {
    "05-06": "Jonction tri → compacteur",
    "08-09": "Entrée du quai",
    "02-poussoir": "Indexeur de la galerie G",
    "05-balayeuse": "Entrée des bras de tri",
    "08-matrice": "Emboutisseuse",
    "11b-peigne": "Vanne de l’express",
    "12-dernier-tri": "Départ courrier",
    "08-matrice / 1080 Haute": "Emboutisseuse **1920 × 1080**",
}
for a, b in zip(
    old["costSamples"] + old["matchedJunctions"],
    new["costSamples"] + new["matchedJunctions"],
    strict=True,
):
    assert (
        a.get("id") == b.get("id")
        and a["buffer"] == b["buffer"]
        and a["quality"] == b["quality"]
    )
    desc = labels[b["id"]] if "id" in b else "Grille"
    quality = "Haute" if b["quality"] == "HIGH" else "Fluide"
    t0, t1 = [statistics.median(r["synchronousFrameMs"]) for r in (a, b)]
    delta = (t1 / t0 - 1) * 100
    lines.append(
        f'| {desc} · {quality} | {pair(a["calls"],b["calls"])} | {pair(a["triangles"],b["triangles"])} | {pair(t0,t1)} ms | {delta:+.0f} % |'
    )
lines += [
    "",
    "## Et quand le navigateur cadence lui-même le jeu ?",
    "",
    "À la sortie de la grille en Fluide, `requestAnimationFrame` natif appelle la vraie mise à jour et le vrai dessin. Six intervalles de chauffe puis vingt conservés, sans synchronisation `readPixels`. Le joueur de contrôle conduit ; ce n’est pas une pose figée. Les intervalles reflètent ce poste et son ordonnanceur, pas le taux de présentation du moniteur.",
    "",
    "| Édition | p50 | p95 | Maximum | Fréquence moyenne des callbacks |",
    "|---|---:|---:|---:|---:|",
]
for r in (old, new):
    c = r["callbackSample"]
    lines.append(
        f'| {r["build"]["production"]} | {n(c["p50ms"])} ms | {n(c["p95ms"])} ms | {n(c["maxMs"])} ms | {n(c["callbackHz"],2)} Hz |'
    )
lines += [
    "",
    "## Mise à jour sans dessiner",
    "",
    "Même graine, même nombre de pilotes et même fenêtre de **90 ticks** à partir de chaque station. Horloge à pas fixe ; `engine.render` désactivé. Millisecondes murales pour `updateFrame` (p50/p95) et temps moyens par tick dans le planificateur et la physique. Les méthodes sont instrumentées : ce n’est ni la somme exacte des sous-systèmes, ni un benchmark GPU. Le `world` brut inclut `driveBeds` ; ne pas les additionner.",
    "",
    "| Station | p50 03 → 04 | p95 03 → 04 | Calcul des commandes IA 03 → 04 | Physique 03 → 04 |",
    "|---|---:|---:|---:|---:|",
]
for a, b in zip(
    load("cpu-03.json")["windows"], load("cpu-04.json")["windows"], strict=True
):
    assert a["station"] == b["station"] and a["frames"] == b["frames"] == 90

    def total(k):
        return pair(a["totalMs"][k] / 90, b["totalMs"][k] / 90, 2)

    lines.append(
        f'| {a["station"]} m | {pair(a["p50"],b["p50"],1)} ms | {pair(a["p95"],b["p95"],1)} ms | {total("planner")} ms | {total("step")} ms |'
    )
lines += [
    "",
    "## Interprétation et vérification sur Mac",
    "",
    "Le dossier rapporte aussi les mesures moins favorables : un poste mécanique peut rajouter des appels ou des triangles même si une courte série de temps est plus rapide. Trois images chaudes ne déterminent pas un écart de performance à quelques pourcents. Les 10/12 i/s des films sont **un choix d’échantillonnage** et n’entrent dans aucun de ces calculs. La cible 16,7 ms/image n’est pas atteinte par ce rendu logiciel. Aucune promesse de 60 FPS sur le Mac.",
    "",
    "Les corps statiques sont groupés, les détails lointains ont un dessin simplifié et les cellules éloignées ne sont pas toutes animées. La recherche de voie réutilise la géométrie locale sans mettre en cache l’heure du passage. Il n’y a pas de nouveau passage plein écran. Pour juger la fluidité : même Mac, même navigateur accéléré, mode d’alimentation, fenêtre et preset ; essayer notamment tri en peloton, matrice et départ courrier, sur la 03 puis sur la 04.",
    "",
    "[Échantillons de rendu 03](qa/temps-03.json) · [04](qa/temps-04.json) · [mise à jour 03](qa/cpu-03.json) · [04](qa/cpu-04.json) · [poses Haute 03](avant/observations.json) / [04](apres/observations.json) · [reproduire les fenêtres](../../scripts/production04/README.md).",
]
(D / "mesures.md").write_text("\n".join(lines) + "\n")
