# Coût observé · lecture 08 / 09

Chromium 131.0.6778.0, WebGL 2 / **ANGLE SwiftShader**, DPR 1. **08 est la mesure archivée** du même navigateur, GPU logiciel, méthode et affinité sur un vCPU. Ce n’est pas un nouveau passage 08/09 entrelacé ; charge système et échauffement ne sont pas identiques. Une chauffe, puis trois dessins suivis de la lecture bloquante d’un pixel. Les temps ci-dessous sont des médianes en millisecondes, **pas des FPS**.

## Aux commandes

| Situation | Tampon | Appels 08 → 09 | Triangles 08 → 09 | Lecture 08 → 09 (ms) |
|---|---:|---:|---:|---:|
| MAJ · fluid | 754 × 424 | 274 → 264 | 251 794 → 254 053 | 2 047,3 → 1 941,8 |
| régime · fluid | 754 × 424 | 263 → 262 | 247 553 → 261 879 | 3 205 → 2 381,4 |
| tri optimal · fluid | 754 × 424 | 450 → 439 | 436 304 → 438 692 | 2 044,1 → 2 709,7 |
| tri optimal · withoutShutter | 754 × 424 | 449 → 438 | 436 303 → 438 691 | 2 448,1 → 2 394,3 |
| tri optimal · medium | 896 × 504 | 650 → 639 | 834 181 → 788 855 | 11 283,3 → 9 845,7 |
| tri optimal · high | 896 × 504 | 652 → 641 | 834 183 → 788 857 | 22 054,2 → 20 325,5 |

Au tri, Fluide : **64** primitives de pilotes sur l’index terrain. Moyen : **56 terrain / 8 proches**. Ce sont des liaisons observées après dessin, pas un comptage théorique de tous les triangles du catalogue. Essai `withoutShutter` : pose et temps figés ; un triangle et une soumission écran de moins. Trois échantillons ne permettent pas d’attribuer l’écart de temps au shader seul.

En Fluide au tri, la médiane **augmente** de 2 044,1 à 2 709,7 ms malgré 11 appels en moins. À cette même marque le passage Moyen soumet 45 326 triangles de moins. Les allègements de géométrie ne sont pas un gain uniforme de temps.

Au même instant en Fluide : 573 géométries, 57 textures et 33 programmes initialisés ; heap JS signalé 199 000 000 octets. Ce n’est pas la mémoire vidéo. En chargement + court roulage du clone : **52 046 765 → 52 958 640 octets**. Les maîtres, les films et les épreuves ne sont pas téléchargés pour courir.

[08 · conduite](../production08/qa/cout-08.json) · [09 · conduite](qa/cout.json). Les poses et vitesses **physiques** concordent ; le champ de la poursuite n’est volontairement plus le même.

## À pose et lentille imposées

| Poste | Qualité · tampon | Appels 08 → 09 | Triangles 08 → 09 | Lecture (ms) 08 → 09 |
|---|---|---:|---:|---:|
| 20 | PERFORMANCE · 743 × 430 | 242 → 232 | 284 587 → 292 430 | 2 364,7 → 2 276,3 |
| 21 | PERFORMANCE · 743 × 430 | 279 → 279 | 322 628 → 339 625 | 2 362,9 → 2 310,5 |
| 22 | PERFORMANCE · 743 × 430 | 257 → 247 | 273 839 → 281 046 | 2 272,6 → 2 462,6 |
| 23 | HIGH · 1920 × 1080 | 422 → 367 | 525 472 → 492 370 | 55 641,9 → 52 467,6 |

Même jeu de poses 20–23, aucune impulsion active. [08](../production08/qa/postes-08.json) · [09](qa/postes.json).

## Calcul sans image et départ natif

| Station (m) | P50 tick CPU 08 → 09 (ms) | P95 08 → 09 (ms) |
|---:|---:|---:|
| 280 | 3,5 → 3,6 | 21,5 → 17,8 |
| 440 | 2,5 → 2,8 | 9,2 → 8,7 |
| 592 | 2,2 → 2,1 | 7,4 → 8,3 |
| 1150 | 1,3 → 1,4 | 5,2 → 6,6 |

90 ticks par fenêtre, automatisme actif, dessin désactivé : [08](../production08/qa/cpu-08.json) · [09](qa/cpu.json).

Le [départ natif 08 archivé](../production08/qa/roue-libre.json) avait 57 intervalles en course, P50 933,2 ms, P95 9 683 ms. Ces courts départs ordinaires n’imposent pas la même graine aléatoire. Le [premier départ 09](essais/depart-natif-delai.txt) a dépassé le délai de 240 s avant le premier seuil de position. La reprise garde le même seuil, la même commande, le même tampon et la même horloge native ; seul le délai d’attente du banc est porté à 900 s.

**Ordinaire, sans substitution de rAF** : départ clavier, 53 intervalles mesurés en course, P50 **1 983,2 ms**, P95 **17 732,7 ms**, fenêtre 800 × 460. [Trace native](qa/roue-libre.json). Le GPU logiciel est lent. Rien ici ne certifie un débit de présentation à 60 Hz, la stabilité thermique, le confort au pavé ou la conformité Metal/Safari sur le Mac cible.
