# Coût de la 05 sur le poste disponible

Chromium **131.0.6778.0**, Linux, deux vCPU. Le navigateur déclare `ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)`. Les deux programmes GitHub ont été mesurés l’un **après** l’autre, sur les mêmes poses, après arrêt des films et des autres bancs. **Ce poste n’a pas de GPU matériel.** Ces mesures ne déterminent ni les FPS sur Mac ni l’écart sur son GPU.

| Vue / preset | Appels 04 → 05 | Triangles 04 → 05 | Médiane synchrone 04 → 05 |
|---|---:|---:|---:|
| Grille · Fluide | 323 → 325 | 259 498 → 256 878 | 651 → 616 ms |
| Grille · Haute | 482 → 484 | 1 030 009 → 1 027 389 | 6 218 → 6 839 ms |
| Sortie du hall de tri · Fluide | 128 → 149 | 113 169 → 123 897 | 446 → 686 ms |
| Entrée des ciseaux · Fluide | 239 → 263 | 209 586 → 226 262 | 543 → 692 ms |
| Convoyeurs · Fluide | 236 → 269 | 250 189 → 265 867 | 648 → 916 ms |
| Tables après les trois portiques · Fluide | 162 → 205 | 149 254 → 166 510 | 476 → 622 ms |
| Matrices de reprise · Fluide | 174 → 195 | 163 758 → 176 794 | 452 → 542 ms |
| Échappement · Fluide | 169 → 179 | 181 752 → 189 386 | 452 → 652 ms |
| Dernière bande · Fluide | 213 → 230 | 217 672 → 220 784 | 337 → 474 ms |
| Matrices · **1920 × 1080** · Haute | 283 → 318 | 326 495 → 346 053 | 9 168 → 11 195 ms |

Fenêtre 848 × 480, échelle de périphérique 1. Le jeu utilise son propre tampon en mode Fluide ; les dimensions exactes sont dans les relevés. Pour la dernière ligne, fenêtre **et tampon** passent à 1920 × 1080. Une image suivie d’une lecture de pixel force le navigateur à finir le travail. Trois images chaudes après un échauffement à la grille, deux aux postes. Il ne s’agit pas de temps GPU isolés. Trois répétitions ne justifient pas un classement à quelques pourcents près.

## Cadence native et coût de simulation

La vraie boucle `requestAnimationFrame` appelle le jeu à la sortie de grille ; 6 intervalles de chauffe puis 20 retenus. Aucun `readPixels`. Les callbacks ne sont pas une mesure de présentation à l’écran.

| Version | p50 | p95 | Fréquence moyenne des callbacks |
|---|---:|---:|---:|
| 04 | 883 ms | 933 ms | 1,22 Hz |
| 05 | 1 000 ms | 1 217 ms | 1,03 Hz |

Même grille, horloge fixe et **aucun dessin** : 90 appels à `updateFrame` à partir de chaque repère de progression. p50 et p95 du temps mural par tick. Les deux dernières colonnes sont des moyennes des sous-systèmes instrumentés, pas les composantes additives d’un temps GPU.

| Repère | p50 04 → 05 | p95 04 → 05 | Décisions IA 04 → 05 | Physique 04 → 05 |
|---|---:|---:|---:|---:|
| 280 m | 2,5 → 2,5 ms | 14,4 → 8,0 ms | 3,31 → 2,62 ms | 0,47 → 0,17 ms |
| 440 m | 2,5 → 2,9 ms | 6,0 → 7,7 ms | 2,13 → 2,58 ms | 0,10 → 0,12 ms |
| 592 m | 1,3 → 1,7 ms | 3,9 → 6,0 ms | 1,25 → 1,87 ms | 0,08 → 0,15 ms |
| 1150 m | 1,2 → 1,3 ms | 3,1 → 4,6 ms | 0,99 → 1,24 ms | 0,08 → 0,17 ms |

Les nouveaux ensembles sont des postes localisés. Les lits se dessinent par tronçons et les cellules éloignées ne cadencent pas toutes leurs pièces ; aucun nouvel effet plein écran. Le trajet de comparaison conserve le peloton, les ombres et les décors, plutôt que de les couper pour embellir le chiffre.

La cible 1080p/60 (16,7 ms) **n’est pas atteinte sur ce rendu logiciel**. Pour la juger : même Mac, même navigateur accéléré, même mode d’alimentation, preset et dimensions ; refaire en particulier la sortie des portiques, les presses en peloton et le sprint. Ne pas utiliser la cadence d’encodage de la vidéo comme mesure de fluidité.

[Rendu 04](qa/temps-04.json) · [05](qa/temps-05.json) · [simulation 04](qa/cpu-04.json) · [05](qa/cpu-05.json) · [protocole](../../scripts/production05/README.md).
