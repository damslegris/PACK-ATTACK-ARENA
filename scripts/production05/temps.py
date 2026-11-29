"""Create the performance note from the paired measurements, not the videos."""

from pathlib import Path
import json
from statistics import median

D = Path(__file__).resolve().parents[2] / "review/production05"
Q = D / "qa"


def load(name):
    return json.loads((Q / name).read_text())


def f(x, n=0):
    return f"{x:,.{n}f}".replace(",", " ").replace(".", ",")


def pair(a, b, n=0):
    return f(a, n) + " → " + f(b, n)


def report():
    a, b = (load("temps-" + ed + ".json") for ed in ("04", "05"))
    assert (
        a["build"]["production"] == "04"
        and b["build"]["production"] == "05"
        and a["browser"] == b["browser"]
        and a["device"]["renderer"] == b["device"]["renderer"]
    )
    lines = [
        "# Coût de la 05 sur le poste disponible",
        "",
        f"Chromium **{b['browser']}**, Linux, deux vCPU. Le navigateur déclare `{b['device']['renderer']}`. Les deux programmes GitHub ont été mesurés l’un **après** l’autre, sur les mêmes poses, après arrêt des films et des autres bancs. **Ce poste n’a pas de GPU matériel.** Ces mesures ne déterminent ni les FPS sur Mac ni l’écart sur son GPU.",
        "",
        "| Vue / preset | Appels 04 → 05 | Triangles 04 → 05 | Médiane synchrone 04 → 05 |",
        "|---|---:|---:|---:|",
    ]
    labels = {
        "05-06": "Sortie du hall de tri",
        "08-09": "Entrée des ciseaux",
        "02-double-effet": "Convoyeurs",
        "07-etiqueteuse": "Tables après les trois portiques",
        "09-tandem": "Matrices de reprise",
        "10-echappement": "Échappement",
        "15-photo-finish": "Dernière bande",
        "09-tandem / 1080 Haute": "Matrices · **1920 × 1080**",
    }
    for prior, r in zip(
        a["costSamples"] + a["matchedJunctions"],
        b["costSamples"] + b["matchedJunctions"],
        strict=True,
    ):
        assert (
            prior.get("id") == r.get("id")
            and prior["buffer"] == r["buffer"]
            and prior["quality"] == r["quality"]
        )
        mode = "Haute" if r["quality"] == "HIGH" else "Fluide"
        name = labels[r["id"]] if "id" in r else "Grille"
        lines.append(
            f"| {name} · {mode} | {pair(prior['calls'],r['calls'])} | {pair(prior['triangles'],r['triangles'])} | {pair(median(prior['synchronousFrameMs']),median(r['synchronousFrameMs']))} ms |"
        )
    lines += [
        "",
        "Fenêtre 848 × 480, échelle de périphérique 1. Le jeu utilise son propre tampon en mode Fluide ; les dimensions exactes sont dans les relevés. Pour la dernière ligne, fenêtre **et tampon** passent à 1920 × 1080. Une image suivie d’une lecture de pixel force le navigateur à finir le travail. Trois images chaudes après un échauffement à la grille, deux aux postes. Il ne s’agit pas de temps GPU isolés. Trois répétitions ne justifient pas un classement à quelques pourcents près.",
        "",
        "## Cadence native et coût de simulation",
        "",
        "La vraie boucle `requestAnimationFrame` appelle le jeu à la sortie de grille ; 6 intervalles de chauffe puis 20 retenus. Aucun `readPixels`. Les callbacks ne sont pas une mesure de présentation à l’écran.",
        "",
        "| Version | p50 | p95 | Fréquence moyenne des callbacks |",
        "|---|---:|---:|---:|",
    ]
    for r in (a, b):
        v = r["callbackSample"]
        assert v["n"] == 20
        lines.append(
            f"| {r['build']['production']} | {f(v['p50ms'])} ms | {f(v['p95ms'])} ms | {f(v['callbackHz'],2)} Hz |"
        )
    lines += [
        "",
        "Même grille, horloge fixe et **aucun dessin** : 90 appels à `updateFrame` à partir de chaque repère de progression. p50 et p95 du temps mural par tick. Les deux dernières colonnes sont des moyennes des sous-systèmes instrumentés, pas les composantes additives d’un temps GPU.",
        "",
        "| Repère | p50 04 → 05 | p95 04 → 05 | Décisions IA 04 → 05 | Physique 04 → 05 |",
        "|---|---:|---:|---:|---:|",
    ]
    for u, v in zip(
        load("cpu-04.json")["windows"], load("cpu-05.json")["windows"], strict=True
    ):
        assert u["frames"] == v["frames"] == 90 and u["station"] == v["station"]

        def mean(k):
            return pair(u["totalMs"][k] / 90, v["totalMs"][k] / 90, 2)

        lines.append(
            f"| {v['station']} m | {pair(u['p50'],v['p50'],1)} ms | {pair(u['p95'],v['p95'],1)} ms | {mean('planner')} ms | {mean('step')} ms |"
        )
    lines += [
        "",
        "Les nouveaux ensembles sont des postes localisés. Les lits se dessinent par tronçons et les cellules éloignées ne cadencent pas toutes leurs pièces ; aucun nouvel effet plein écran. Le trajet de comparaison conserve le peloton, les ombres et les décors, plutôt que de les couper pour embellir le chiffre.",
        "",
        "La cible 1080p/60 (16,7 ms) **n’est pas atteinte sur ce rendu logiciel**. Pour la juger : même Mac, même navigateur accéléré, même mode d’alimentation, preset et dimensions ; refaire en particulier la sortie des portiques, les presses en peloton et le sprint. Ne pas utiliser la cadence d’encodage de la vidéo comme mesure de fluidité.",
        "",
        "[Rendu 04](qa/temps-04.json) · [05](qa/temps-05.json) · [simulation 04](qa/cpu-04.json) · [05](qa/cpu-05.json) · [protocole](../../scripts/production05/README.md).",
    ]
    return "\n".join(lines) + "\n"


if __name__ == "__main__":
    (D / "mesures.md").write_text(report())
