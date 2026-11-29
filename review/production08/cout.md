# Coût du lecteur et de l’obturation

**Comparaison intra-banc, pas estimation de FPS sur Mac.** Chromium 131.0.6778.0, WebGL 2 / ANGLE SwiftShader (GPU logiciel), DPR 1. Lecteurs 07 puis 08 mesurés en série avec affinité sur un même vCPU Linux. La projection longue utilisait l’autre vCPU ; la mémoire et le système restaient partagés. Les valeurs absolues ne sont pas interchangeables avec les mesures 07 de l’ancien banc à deux cœurs. Un dessin de chauffe, puis trois dessins avec lecture bloquante d’un pixel. Médianes en ms. Compteurs de **toutes** les soumissions, pas seulement du dernier triangle écran.

## Même conduite · trois instants, puis trois qualités

| Situation / tampon réel | Appels 07 → 08 | Triangles 07 → 08 | Lecture 07 → 08 (ms) |
|---|---:|---:|---:|
| MAJ à 4,3 s / PERFORMANCE, 754 × 424 | 267 → 274 | 235 321 → 251 794 | 2 080,1 → 2 047,3 |
| régime à 5 s / PERFORMANCE, 754 × 424 | 263 → 263 | 236 922 → 247 553 | 3 121 → 3 205 |
| tri optimal à 24,8 s / PERFORMANCE, 754 × 424 | 433 → 450 | 401 986 → 436 304 | 2 359,3 → 2 044,1 |
| tri optimal à 24,8 s / MEDIUM, 896 × 504 | 614 → 650 | 754 793 → 834 181 | 10 118,6 → 11 283,3 |
| tri optimal à 24,8 s / HIGH, 896 × 504 | 616 → 652 | 754 795 → 834 183 | 18 665 → 22 054,2 |

**Contre-épreuve au même instant de simulation, sans changer la pose** : au tri en Fluide, désactiver la passe par Mouvement réduit donne 449 appels / 436 303 triangles, 2 448,1 ms, contre 450 / 436 304 et 2 044,1 ms avec la passe. Une copie couleur et un triangle plein écran sont évités ; les rubans, le jet et l’emballage restent dans la scène. Trois lectures ne constituent pas une distribution de temps GPU dédiée à ce shader. Le banc fige ici la pose pour isoler le coût de l’image, pas pour simuler la caméra atténuée.

**LOD effectivement liés**, pas seulement compilés : au premier tri, 90 emplacements de primitives des pilotes sur index terrain, 0 sur index proche en Fluide. En Moyen : 62 terrain / 28 proches. Ne pas confondre ces emplacements avec le nombre de concurrents (12).

**Ressources observées à cet instant** : 49 → 53 textures, 564 → 584 géométries et 30 → 33 programmes initialisés. Heap JS signalé : 167 000 000 → 188 000 000 octets. `performance.memory` est grossier dans ce navigateur ; ce n’est ni un compteur de VRAM ni un test d’absence de fuite. Dans le reçu de chargement + conduite, 49 572 594 → 52 046 765 octets transférés (+4,99 %). Les .blend, films et planches du dossier ne participent pas à ce transfert.

[Instantanés 07](qa/cout-07.json) · [08](qa/cout-08.json). Le pilote a la même position physique aux deux versions, mais la poursuite est volontairement différente. Le banc suivant bloque aussi la lentille.

## Quatre postes, même lentille et mêmes corps placés

| Poste / tampon réel | Appels 07 → 08 | Triangles 07 → 08 | Lecture 07 → 08 (ms) |
|---|---:|---:|---:|
| 20 / PERFORMANCE, 743 × 430 | 241 → 242 | 264 075 → 284 587 | 2 394,6 → 2 364,7 |
| 21 / PERFORMANCE, 743 × 430 | 278 → 279 | 303 916 → 322 628 | 2 262,7 → 2 362,9 |
| 22 / PERFORMANCE, 743 × 430 | 256 → 257 | 255 549 → 273 839 | 2 156,4 → 2 272,6 |
| 23 / HIGH, 1920 × 1080 | 407 → 422 | 471 230 → 525 472 | 49 126,7 → 55 641,9 |

[Postes 07](qa/postes-07.json) · [08](qa/postes-08.json). Inclut la Haute Définition à 1 920 × 1 080. Pas de boost engagé sur les poses fixes.

## Simuler sans dessiner, puis conduire sans substitution

| Station | P50 du tick CPU 07 → 08 (ms) | P95 07 → 08 (ms) |
|---|---:|---:|
| 280 m | 2,7 → 3,5 | 18,1 → 21,5 |
| 440 m | 2,7 → 2,5 | 8,6 → 9,2 |
| 592 m | 1,9 → 2,2 | 7,9 → 7,4 |
| 1150 m | 1,2 → 1,3 | 5,2 → 5,2 |

[CPU 07](qa/cpu-07.json) · [08](qa/cpu-08.json). Quatre fenêtres de 90 ticks fixes, IA activée pour la reproductibilité, dessin désactivé : pas des temps de présentation.

**[Départ natif 08](qa/roue-libre.json)** : contrôles du menu et du clavier, graine 61659, pilote sans IA, horloge normale, préréglage par défaut. De z = 10,60 à -23,0 m, dont un Maj réellement déclenché. Sur 57 intervalles `requestAnimationFrame` en course : médiane **933,2 ms**, P95 **9 683 ms**, fenêtre 800 × 460 / tampon 746 × 428. Ce départ sur GPU logiciel est lent ; il vérifie une chaîne d’entrée et d’affichage réelle, pas un objectif de cadence. **Pas de mesure Metal, de VRAM, de thermie prolongée, de confort humain au pavé ou de certification 1080p/60 sur Mac.**
