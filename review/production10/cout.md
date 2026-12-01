# Coût du nouveau jour

**Une paire rendue, pas une promesse de FPS.** Chromium 131.0.6778.0, WebGL 2 / ANGLE SwiftShader, DPR 1, fenêtre 896 × 504. Le témoin 09 a été redémarré et exposé avec le même banc que le clone 10, avant la prise de course. Ces passages sont successifs, non entrelacés. Un dessin de chauffe, puis trois dessins avec lecture bloquante du même pixel ; on somme toutes les passes et on donne la médiane en millisecondes. Pas de concurrence avec la prise cinéma pendant cette paire.

| Épreuve | Qualité | Tampon | Appels 09 → 10 | Triangles 09 → 10 | Médiane bloquée 09 → 10 (ms) |
|---|---|---:|---:|---:|---:|
| A | Fluide | 754 × 424 | 357 → 370 | 283,962 → 379,105 | 545.5 → 1,489.4 |
| A | Moyen | 896 × 504 | 542 → 555 | 1,339,648 → 1,422,470 | 2,951.2 → 3,196.3 |
| A | Élevé | 896 × 504 | 545 → 558 | 1,339,651 → 1,422,473 | 6,283.6 → 6,813.8 |
| B | Fluide | 754 × 424 | 348 → 352 | 312,129 → 406,731 | 458.1 → 1,288.9 |
| B | Moyen | 896 × 504 | 459 → 468 | 495,869 → 602,050 | 2,053.7 → 2,269.8 |
| B | Élevé | 896 × 504 | 461 → 470 | 495,871 → 602,052 | 4,019.2 → 4,354.6 |
| C | Fluide | 754 × 424 | 303 → 307 | 349,977 → 451,237 | 598.7 → 1,404.0 |
| D | Fluide | 754 × 424 | 342 → 346 | 372,904 → 474,164 | 637.8 → 1,583.9 |

**Lecture.** Sur ce rasteriseur CPU, le coût en Fluide monte nettement : la lumière spatiale et les reflets GGX filtrés ne sont pas gratuits. À la grille, 545,5 → 1 489,4 ms (+173 %) et 13 appels de plus. En Moyen, 2 951,2 → 3 196,3 ms (+8 %). Ce n’est **pas** une amélioration de cadence démontrée. Élevé conserve la chaîne contact/reflet ; aucun mode Ultra ajouté. Ces trois échantillons ne permettent pas de séparer le coût du changement de BRDF de celui du champ, des ombres et de la géométrie.

[Relevé 09](qa/cout-09.json) · [Relevé 10](qa/cout-10.json) · [contrôle des sélecteurs de détail et du mouvement](validation.md). En première ouverture + court roulage : 52 958 640 → 53 773 688 octets effectivement reçus (deux reçus dans les clones propres, graines ordinaires non identiques). Les vidéos, maîtres et planches ne font pas partie du chargement du jeu.

## Départ sans substitution de l’horloge

Deux navigateurs neufs, successifs, après fermeture des bancs de prise. Menu normal → En piste → flèche haut → Maj ; rAF laissé intact. Les graines ordinaires ne sont pas imposées. Même fenêtre 800 × 460, même tampon **746 × 428**, même pilote logiciel. Les intervalles comprennent la boucle, la présentation et le navigateur, pas seulement le dessin.

| Joueur | Intervalles en course | P50 mural | P95 mural | Dernier z |
|---|---:|---:|---:|---:|
| 09 | 58 | 750,0 ms | 4 516,6 ms | -23,45 m |
| 10 | 58 | 1 600,0 ms | 13 116,1 ms | -23,03 m |

[Temps bruts 09](qa/roue-libre-09.json) · [Temps bruts 10](qa/roue-libre.json). Ce court passage vérifie aussi que le clavier et la progression fonctionnent avec le vrai temporisateur. Une seule session par édition ne fournit pas un intervalle statistique de performance.

## Contrôle sur Mac à faire

Activer l’accélération matérielle, fermer les autres onglets 3D, noter modèle de Mac/GPU, version du navigateur, dimensions et preset. Comparer surtout la fluidité entre la grille, le double lecteur et l’atelier ; vérifier l’entrée clavier et l’absence de saut au changement de qualité. Ne pas déduire le framerate du Mac de la cadence d’archive (5/10 i/s) ni de la lecture bloquante ci-dessus.
