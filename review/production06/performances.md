# Coût du réglage · témoin 05 et lecteur 06

Mesuré sur les deux lecteurs GitHub dans Chromium 131, **Vulkan SwiftShader logiciel**, Linux, deux vCPU. Les deux films étaient terminés. Même graine, mêmes poses reconstruites (composantes de caméra, pose du pilote et phase d’atelier), même tampon dans chaque paire. Une chauffe, puis trois dessins avec lecture de pixel ; médiane ci-dessous. Le peloton hors champ n’est pas remplacé par une scène vide.

| Prise | Tampon, qualité | Appels 05 → 06 | Triangles 05 → 06 | Dessin + lecture synchrone (ms), 05 → 06 |
|---|---|---:|---:|---:|
| 13 · bord de presse | 743 × 430, Fluide | 246 → 270 | 264 984 → 270 132 | 455 → 538 |
| 18 · montée | 743 × 430, Fluide | 198 → 210 | 225 834 → 230 954 | 452 → 525 |
| 19 · quai | 743 × 430, Fluide | 273 → 280 | 246 762 → 250 618 | 464 → 498 |
| 17 · galerie | **1 920 × 1 080, Haute** | **491 → 507** | **554 002 → 554 742** | **11 445 → 12 329** |

Les têtes mobiles coûtent quelque chose. La voie ne charge ni nouvelle texture ni nouveau GLB. Les membrures et plaques sont regroupées par bâti ; les cartons clonés partagent les géométries et les matériaux d’origine. La physique et la lecture des bots utilisent des groupes par station, puis les tranches physiques à hauteur du pilote. Le test de la perche caméra utilise aussi l’index des cellules proches. En vol, le détail, la lumière et l’atelier suivent la caméra dans le monde courbe, avec une fenêtre de visibilité des organes dans **les deux** directions. Ce n’est pas une seconde usine dupliquée pour le debug.

| Pas de jeu, dessin coupé · 90 ticks par fenêtre | p50 05 → 06 (ms) | p95 05 → 06 (ms) |
|---|---:|---:|
| 280 m | 2,3 → 2,2 | 10,2 → 8,9 |
| 440 m | 2,4 → 2,1 | 6,0 → 6,3 |
| 592 m | 1,6 → 2,0 | 5,6 → 6,7 |
| 1 150 m | 1,3 → 1,5 | 4,2 → 5,1 |

[Groupes et coût par poste en 05](qa/cout-05.json) · [06](qa/cout-06.json) · [CPU 05](qa/cpu-05.json) · [CPU 06](qa/cpu-06.json). **Ne pas transformer ces millisecondes en FPS Mac.** Le rendu synchrone force la fin du dessin logiciel ; le temps CPU exclut le dessin. Ni l’un ni l’autre ne vérifie l’objectif d’environ 60 FPS à 1080p sur une machine cible. Prochain essai : mesurer une course et un survol de la galerie sur GPU matériel, dans la version WebGL effectivement utilisée sur le Mac.
