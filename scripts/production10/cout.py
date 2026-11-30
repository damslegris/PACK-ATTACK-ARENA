"""Write a comparable, non-interleaved pair of optical workbench readings."""

from pathlib import Path
from statistics import median
import json

D = Path(__file__).resolve().parents[2] / "review/production10"
read = lambda k: json.loads((D / "qa" / f"{k}.json").read_text())
a, b = (read("cout-" + ed) for ed in ["09", "10"])
assert a["device"] == b["device"] and not (a["errors"] or b["errors"])
lines = [
    "# Coût du nouveau jour",
    "",
    "**Une paire rendue, pas une promesse de FPS.** Chromium "
    + b["browser"]
    + ", WebGL 2 / ANGLE SwiftShader, DPR 1, fenêtre 896 × 504. Le témoin 09 a été redémarré et exposé avec le même banc que le clone 10, avant la prise de course. Ces passages sont successifs, non entrelacés. Un dessin de chauffe, puis trois dessins avec lecture bloquante du même pixel ; on somme toutes les passes et on donne la médiane en millisecondes. Pas de concurrence avec la prise cinéma pendant cette paire.",
    "",
    "| Épreuve | Qualité | Tampon | Appels 09 → 10 | Triangles 09 → 10 | Médiane bloquée 09 → 10 (ms) |",
    "|---|---|---:|---:|---:|---:|",
]
for old, new in zip(a["rows"], b["rows"], strict=True):
    for k in ["quality", "k", "look", "field", "r", "eye", "rotation", "fov", "boost"]:
        assert old[k] == new[k], (k, old[k], new[k])
    x, y = old["stats"], new["stats"]
    assert x["buffer"] == y["buffer"] and len(x["ms"]) == len(y["ms"]) == 3
    lines.append(
        f"| {new['k']} | "
        + {"PERFORMANCE": "Fluide", "MEDIUM": "Moyen", "HIGH": "Élevé"}[new["quality"]]
        + f" | {' × '.join(map(str,y['buffer']))} | {x['calls']} → {y['calls']} | {x['tris']:,} → {y['tris']:,} | {median(x['ms']):,.1f} → {median(y['ms']):,.1f} |"
    )
lines += [
    "",
    "**Lecture.** Sur ce rasteriseur CPU, le coût en Fluide monte nettement : la lumière spatiale et les reflets GGX filtrés ne sont pas gratuits. À la grille, 545,5 → 1 489,4 ms (+173 %) et 13 appels de plus. En Moyen, 2 951,2 → 3 196,3 ms (+8 %). Ce n’est **pas** une amélioration de cadence démontrée. Élevé conserve la chaîne contact/reflet ; aucun mode Ultra ajouté. Ces trois échantillons ne permettent pas de séparer le coût du changement de BRDF de celui du champ, des ombres et de la géométrie.",
    "",
    "[Relevé 09](qa/cout-09.json) · [Relevé 10](qa/cout-10.json) · [contrôle des sélecteurs de détail et du mouvement](validation.md). En première ouverture + court roulage : 52 958 640 → 53 773 688 octets effectivement reçus (deux reçus dans les clones propres, graines ordinaires non identiques). Les vidéos, maîtres et planches ne font pas partie du chargement du jeu.",
    "",
    "## Contrôle sur Mac à faire",
    "",
    "Activer l’accélération matérielle, fermer les autres onglets 3D, noter modèle de Mac/GPU, version du navigateur, dimensions et preset. Comparer surtout la fluidité entre la grille, le double lecteur et l’atelier ; vérifier l’entrée clavier et l’absence de saut au changement de qualité. Ne pas déduire le framerate du Mac de la cadence d’archive (5/10 i/s) ni de la lecture bloquante ci-dessus.",
]
(D / "cout.md").write_text("\n".join(lines) + "\n")
