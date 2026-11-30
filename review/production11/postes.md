# Comparaison par poste

Chromium 131.0.6778.0, ANGLE Vulkan SwiftShader, 704 × 396 pixels CSS **et** internes, DPR 1. Poses, corps, rangs, temps, optique, tampon et enveloppe de vitesse vérifiés dans `bilan.py`. Seed 2026. Conduite clavier pour C et D ; pas de plan de caméra de substitution. B est le poste industriel du laboratoire 10. Le bocal est bien la faction 04, pas le pot 05 du premier repérage.

## Temps d’image bloqué (ms), pas des FPS

Un dessin de chauffe puis cinq dessins terminés par lecture d’un pixel **dans le banc uniquement**. P95 et P99 désignent ici le maximum des cinq (pas une estimation fiable du centile de toute une course). Un gain positif est un temps plus court. Ne pas additionner les gains, ni confondre les qualités.

| Poste | Profil | 10 : P50 / P95 / P99 | 11 : P50 / P95 / P99 | Gain P50 | Appels 10 → 11 | Triangles 10 → 11 | Cibles¹ 10 → 11 |
|---|---|---:|---:|---:|---:|---:|---:|
| Grille et bras | Showcase | 5 696 / 5 859 / 5 859 | 2 224 / 2 528 / 2 528 | +61.0 % | 558 → 547 | 1 422 473 → 1 150 851 | 6 → 6 |
| Grille et bras | Équilibré | 2 384 / 2 838 / 2 838 | 1 576 / 1 711 / 1 711 | +33.9 % | 555 → 544 | 1 422 470 → 1 150 848 | 2 → 2 |
| Grille et bras | Fluide | 1 436 / 1 762 / 1 762 | 988 / 1 359 / 1 359 | +31.2 % | 370 → 371 | 379 105 → 676 508 | 1 → 1 |
| Atelier de sertissage | Showcase | 3 579 / 6 183 / 6 183 | 1 641 / 1 645 / 1 645 | +54.1 % | 470 → 467 | 602 052 → 505 047 | 6 → 5 |
| Atelier de sertissage | Équilibré | 1 714 / 1 723 / 1 723 | 1 163 / 1 167 / 1 167 | +32.1 % | 468 → 465 | 602 050 → 505 045 | 2 → 2 |
| Atelier de sertissage | Fluide | 1 118 / 1 271 / 1 271 | 666 / 727 / 727 | +40.4 % | 352 → 349 | 406 731 → 341 384 | 1 → 1 |
| Sortie du tri / Super Boost | Showcase | 4 470 / 4 754 / 4 754 | 2 045 / 2 082 / 2 082 | +54.2 % | 641 → 640 | 908 003 → 778 646 | 6 → 5 |
| Sortie du tri / Super Boost | Équilibré | 2 129 / 3 063 / 3 063 | 1 488 / 1 580 / 1 580 | +30.1 % | 639 → 638 | 908 001 → 778 644 | 2 → 2 |
| Sortie du tri / Super Boost | Fluide | 1 325 / 1 506 / 1 506 | 787 / 985 / 985 | +40.6 % | 440 → 441 | 530 546 → 475 185 | 1 → 1 |
| Quai d’arrivée | Showcase | 2 952 / 3 036 / 3 036 | 1 425 / 1 440 / 1 440 | +51.7 % | 400 → 408 | 574 664 → 486 845 | 6 → 5 |
| Quai d’arrivée | Équilibré | 1 469 / 1 501 / 1 501 | 968 / 992 / 992 | +34.1 % | 398 → 406 | 574 662 → 486 843 | 2 → 2 |
| Quai d’arrivée | Fluide | 1 063 / 1 432 / 1 432 | 572 / 913 / 913 | +46.2 % | 232 → 242 | 321 945 → 270 904 | 1 → 1 |
| Garage / bocal 04 | Showcase | 1 162 / 1 485 / 1 485 | 532 / 544 / 544 | +54.2 % | 44 → 44 | 97 477 → 97 477 | 6 → 6 |
| Garage / bocal 04 | Équilibré | 750 / 798 / 798 | 408 / 429 / 429 | +45.6 % | 41 → 41 | 97 474 → 97 474 | 2 → 2 |
| Garage / bocal 04 | Fluide | 753 / 814 / 814 | 344 / 353 / 353 | +54.3 % | 23 → 23 | 51 898 → 51 898 | 1 → 1 |
| Allure normale | Fluide | 1 395 / 1 532 / 1 532 | 780 / 1 000 / 1 000 | +44.1 % | 256 → 263 | 339 854 → 354 216 | 1 → 1 |
| Boost manuel | Fluide | 1 120 / 2 150 / 2 150 | 747 / 803 / 803 | +33.3 % | 275 → 283 | 364 391 → 380 497 | 1 → 1 |
| Descente | Fluide | 1 114 / 1 363 / 1 363 | 591 / 789 / 789 | +46.9 % | 125 → 126 | 223 636 → 159 067 | 1 → 1 |
| Garage / canette 01 | Fluide | 278 / 304 / 304 | 219 / 221 / 221 | +21.3 % | 17 → 17 | 20 250 → 20 250 | 1 → 1 |
| Garage / flacon 02 | Fluide | 245 / 257 / 257 | 200 / 201 / 201 | +18.4 % | 18 → 18 | 14 250 → 14 250 | 1 → 1 |
| Garage / PET 03 | Fluide | 236 / 250 / 250 | 186 / 195 / 195 | +21.2 % | 19 → 19 | 29 154 → 29 154 | 1 → 1 |
| Garage / pot 05 | Fluide | 298 / 304 / 304 | 235 / 255 / 255 | +21.1 % | 17 → 17 | 10 818 → 10 818 | 1 → 1 |
| Garage / XXL 06 | Fluide | 238 / 273 / 273 | 192 / 197 / 197 | +19.3 % | 16 → 16 | 16 870 → 16 870 | 1 → 1 |

¹ Changements de cible successifs observés, écran inclus ; **pas** un compteur de toutes les passes internes du pilote. La lentille peut redessiner le même écran ; ses appels sont comptés. État fixe, shaders et résolutions effectifs : [10](qa/postes-10.json), [tournette 10 corrigée](qa/garage-10.json), [11](qa/postes-11.json). Chaque ligne brute conserve les cinq temps et les temps de soumission JS, les huit premiers postes géométriques, matrices de prise de vue, rangs et position des acteurs.

## Mémoire : ne pas confondre trois compteurs

À la grille : estimation en Mio des textures des matériaux visibles (dimensions × octets/texel × mipmaps, sources partagées dédoublonnées ; inclut l’environnement). Ce n’est **pas** la VRAM totale : hors textures ajoutées par uniformes, RT, géométrie et allocations du pilote. La 11 ajoute notamment le champ RGBA8 de 8,44 Mio et la sonde compacte de 0,56 Mio ; le grand CubeUV RGB9_E5 fait 3 Mio. Les PNG intermédiaires sont relâchés. `renderer.info.memory.textures` est un nombre de textures résidentes, pas une taille. Le heap JS est celui fourni par Chromium, arrondi par l’agent utilisateur ; ce n’est pas la mémoire de la carte graphique.

| Profil | Textures visibles 10 → 11 (Mio) | Résidentes 10 → 11 (nombre) | Heap JS 10 → 11 (Mio) |
|---|---:|---:|---:|
| Fluide | 245.0 → 242.0 | 60 → 60 | 202.2 → 227.9 |
| Équilibré | 307.9 → 304.9 | 109 → 106 | 202.2 → 227.9 |
| Showcase | 307.9 → 304.9 | 113 → 111 | 202.2 → 227.9 |
