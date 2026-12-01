# Coût des postes · deux sessions isolées

**Chromium 131.0.6778.0, WebGL 2 / ANGLE / Vulkan SwiftShader, Linux, deux vCPU.** Le navigateur du témoin 03 et celui du lecteur 04 ont été ouverts successivement, sans film, autre rendu ni banc de course concurrent. Presets du jeu, échelle de périphérique 1. Ce poste rend en logiciel. Les millisecondes ci-dessous ne sont **pas extrapolables au GPU du Mac**.

## Combien coûte le dessin de la même scène ?

Fenêtre 848 × 480 ; en Fluide le tampon logiciel est de 751 × 425, en Haute il est de 848 × 480. La dernière ligne change la fenêtre **et** le tampon à 1920 × 1080 en Haute. Même pose, douze corps, lentille et temps de jeu sur chaque couple de stations. Un dessin complet suivi de `readPixels` impose d’attendre son résultat. Médiane de trois mesures chaudes (un échauffement à la grille, deux aux postes). Les appels et triangles sont les compteurs du moteur au rendu, pas des timings GPU isolés.

| Position / preset | Appels 03 → 04 | Triangles 03 → 04 | Durée synchrone médiane 03 → 04 | Écart |
|---|---:|---:|---:|---:|
| Grille · Fluide | 333 → 323 | 262 906 → 259 498 | 810 → 651 ms | -20 % |
| Grille · Haute | 492 → 482 | 1 033 417 → 1 030 009 | 6 565 → 6 724 ms | +2 % |
| Jonction tri → compacteur · Fluide | 132 → 128 | 109 975 → 113 169 | 621 → 449 ms | -28 % |
| Entrée du quai · Fluide | 224 → 239 | 202 862 → 209 586 | 518 → 656 ms | +27 % |
| Indexeur de la galerie G · Fluide | 342 → 347 | 338 088 → 349 082 | 758 → 536 ms | -29 % |
| Entrée des bras de tri · Fluide | 279 → 293 | 234 324 → 252 590 | 704 → 688 ms | -2 % |
| Emboutisseuse · Fluide | 123 → 119 | 106 363 → 109 557 | 385 → 387 ms | +1 % |
| Vanne de l’express · Fluide | 231 → 246 | 210 848 → 219 960 | 496 → 633 ms | +28 % |
| Départ courrier · Fluide | 194 → 211 | 190 753 → 206 831 | 459 → 521 ms | +13 % |
| Emboutisseuse **1920 × 1080** · Haute | 217 → 223 | 241 705 → 252 305 | 9 266 → 10 426 ms | +13 % |

## Et quand le navigateur cadence lui-même le jeu ?

À la sortie de la grille en Fluide, `requestAnimationFrame` natif appelle la vraie mise à jour et le vrai dessin. Six intervalles de chauffe puis vingt conservés, sans synchronisation `readPixels`. Le joueur de contrôle conduit ; ce n’est pas une pose figée. Les intervalles reflètent ce poste et son ordonnanceur, pas le taux de présentation du moniteur.

| Édition | p50 | p95 | Maximum | Fréquence moyenne des callbacks |
|---|---:|---:|---:|---:|
| 03 | 983 ms | 1 133 ms | 1 150 ms | 1,07 Hz |
| 04 | 1 050 ms | 1 133 ms | 1 433 ms | 1,06 Hz |

## Mise à jour sans dessiner

Même graine, même nombre de pilotes et même fenêtre de **90 ticks** à partir de chaque station. Horloge à pas fixe ; `engine.render` désactivé. Millisecondes murales pour `updateFrame` (p50/p95) et temps moyens par tick dans le planificateur et la physique. Les méthodes sont instrumentées : ce n’est ni la somme exacte des sous-systèmes, ni un benchmark GPU. Le `world` brut inclut `driveBeds` ; ne pas les additionner.

| Station | p50 03 → 04 | p95 03 → 04 | Calcul des commandes IA 03 → 04 | Physique 03 → 04 |
|---|---:|---:|---:|---:|
| 280 m | 1,2 → 2,3 ms | 10,5 → 10,3 ms | 1,65 → 3,00 ms | 0,31 → 0,29 ms |
| 440 m | 1,4 → 2,6 ms | 3,3 → 7,6 ms | 1,18 → 2,37 ms | 0,07 → 0,10 ms |
| 592 m | 1,2 → 1,2 ms | 3,5 → 3,5 ms | 1,10 → 1,18 ms | 0,10 → 0,07 ms |
| 1150 m | 1,0 → 1,1 ms | 2,9 → 2,9 ms | 0,82 → 0,90 ms | 0,09 → 0,09 ms |

## Interprétation et vérification sur Mac

Le dossier rapporte aussi les mesures moins favorables : un poste mécanique peut rajouter des appels ou des triangles même si une courte série de temps est plus rapide. Trois images chaudes ne déterminent pas un écart de performance à quelques pourcents. Les 10/12 i/s des films sont **un choix d’échantillonnage** et n’entrent dans aucun de ces calculs. La cible 16,7 ms/image n’est pas atteinte par ce rendu logiciel. Aucune promesse de 60 FPS sur le Mac.

Les corps statiques sont groupés, les détails lointains ont un dessin simplifié et les cellules éloignées ne sont pas toutes animées. La recherche de voie réutilise la géométrie locale sans mettre en cache l’heure du passage. Il n’y a pas de nouveau passage plein écran. Pour juger la fluidité : même Mac, même navigateur accéléré, mode d’alimentation, fenêtre et preset ; essayer notamment tri en peloton, matrice et départ courrier, sur la 03 puis sur la 04.

[Échantillons de rendu 03](qa/temps-03.json) · [04](qa/temps-04.json) · [mise à jour 03](qa/cpu-03.json) · [04](qa/cpu-04.json) · [poses Haute 03](avant/observations.json) / [04](apres/observations.json) · [reproduire les fenêtres](../../scripts/production04/README.md).
