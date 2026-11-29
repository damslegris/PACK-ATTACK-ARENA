# Carnet de visite — Production 02

**[Jouer](../../README.md) · [Contrôle du lecteur publié : jeu lancé face aux planches](livraison/README.md) · [Rapport de production et limites](../../ART_HANDOFF.md) · [Film MP4](parcours.mp4) · [Plan des travaux](plan.svg)**

![La canette dans la voie de reprise du compacteur, au-dessous du peloton sur le lit principal](details/10-reprise-en-course.jpg)

*Une même course, deux niveaux réels.* Ces deux [trajectoires guidées](details/11-principal-en-course.jpg) commencent sur la grille. À partir de −662 m, seules les commandes de course et de direction changent. Aucun repositionnement du joueur ni de la caméra. La photo ci-dessus montre le palier de la reprise à y = 8,96 m ; au même poste à droite, le peloton reste sur la matrice. Ces deux essais ne sont pas présentés comme le choix spontané des bots.

**Sur la machine qui sert le jeu**, ouvrir `/review/production02/` sur le même serveur HTTP local pour utiliser le [carnet interactif](index.html) : choisir un poste, faire glisser la séparation, puis lire le film. Sur github.com, le tableau ci-dessous donne accès aux originaux sans exécuter de HTML.

## Douze comparaisons à hauteur de pilote

Témoin `d52ba78`, candidat `b020149`. Chromium, Haute, 1440 × 810, HUD actif, graine 2026. **Avant** et **Après comparable** sont les images à superposer. Compteurs Three.js au rendu, passes comprises, pas le nombre de triangles uniques dans le fichier GLB.

| Poste | Avant | Après comparable | Course 02 continue | Appels avant → après | Triangles avant → après |
|---|---|---|---|---:|---:|
| 01 · Grille | [témoin](before/01-grid.jpg) | [candidat](after/01-grid.jpg) | même prise | 579 → 487 | 1 015 030 → 1 028 089 |
| 02 · Presse hydraulique | [témoin](before/02-press.jpg) | [candidat](after/02-press.jpg) | même prise | 593 → 491 | 626 568 → 692 177 |
| 03 · Transfert | [témoin](before/03-transfer.jpg) | [candidat](after/03-transfer.jpg) | même prise | 439 → 395 | 476 768 → 582 810 |
| 04 · Galerie de levage | [témoin](before/04-hoist.jpg) | [candidat](after/04-hoist.jpg) | même prise | 621 → 490 | 424 708 → 505 380 |
| 05 · Manipulateurs | [témoin](before/05-robot.jpg) | [candidat](after/05-robot.jpg) | même prise | 562 → 388 | 272 086 → 454 388 |
| 05 · Portes optiques | [témoin](before/05-optics.jpg) | [candidat](after/05-optics.jpg) | même prise | 471 → 347 | 305 188 → 504 406 |
| 06 · Matrice de compactage | [témoin](before/06-die.jpg) | [candidat](after/06-die.jpg) | même prise | 376 → 324 | 342 720 → 443 892 |
| 06 · Double lit | [témoin](before/06-buffer.jpg) | [candidat](after/06-buffer.jpg) | même prise | 418 → 323 | 377 546 → 475 506 |
| 07 · Élévateurs | [témoin](before/07-elevator.jpg) | [candidat](matched/07-elevator.jpg) | [passage libre](after/07-elevator.jpg) | 407 → 327 | 390 954 → 457 332 |
| 08 · Plongée | [témoin](before/08-cascade.jpg) | [candidat](matched/08-cascade.jpg) | [passage libre](after/08-cascade.jpg) | 449 → 352 | 390 387 → 534 679 |
| 09 · Quai | [témoin](before/09-quay.jpg) | [candidat](matched/09-quay.jpg) | [passage libre](after/09-quay.jpg) | 453 → 410 | 361 027 → 465 167 |
| 09 · Ligne de chronométrage | [témoin](before/09-arrival.jpg) | [candidat](matched/09-arrival.jpg) | [passage libre](after/09-arrival.jpg) | 282 → 280 | 281 476 → 321 576 |

- **Grille → double lit (8 vues)** : deux courses continues, même autopilote, arrêt sur le même franchissement de station. Temps, rang, position du joueur et FOV identiques ; écart maximal de position de caméra de 0,000015 m au double lit.
- **Après le compacteur (4 vues)** : la modification des surfaces change les interactions du peloton. Dans la course 02 ininterrompue, la caméra s’écarte de 3,37 à 6,41 m du témoin aux quatre prises. Pour la comparaison stricte, on reprend l’état de course **deux secondes en amont**, puis on rejoue 120 pas avec les commandes des douze coureurs enregistrées sur le témoin. Physique, caméra et HUD ordinaires produisent la prise finale : temps, rang, pose et FOV identiques. Ce ne sont pas quatre preuves de comportement autonome ; la colonne *course continue* est fournie à cette fin.
- Journaux d’origine : [témoin](before/observations.json), [course continue](after/observations.json), [reprises](matched/observations.json). Les détails indépendants de la caméra de course n’entrent pas dans ces paires.

## Observer le mouvement et la construction

Le [film](parcours.mp4) suit le même pilote pendant quatre passages de deux secondes (presses, automates, compacteur, plongée). 144 images WebGL originales, HUD et vitesse de simulation conservés, 848 × 480, qualité intermédiaire, H.264 sans piste audio. La caméra n’est pas mise en scène. [Index des images, stations et temps](qa/frame-log.json).

| Outillage | Construction | Site |
|---|---|---|
| [Épaule, vérin et mors](details/01-manipulateur.jpg) | [Sous-face de la galerie](details/04-sous-pont.jpg) | [Chariot chargé](details/06-quai.jpg) |
| [Caisse scellée et bande kraft](details/02-colis.jpg) | [Dérivation et lit porteur](details/05-double-lit.jpg) | [Cours et bassins](details/07-campus.jpg) |
| [Bac et mandrins](details/09-bac.jpg) | [Amortisseur H2](details/03-amortisseur.jpg) | [Panorama de la descente](details/08-panorama.jpg) |

Ces neuf vues d’atelier sont réalisées dans le **même WebGL**, avec une caméra de service déclarée et sans HUD. Aucun rendu Blender ne se substitue à la capture de jeu. Le [plan](plan.svg) est établi à partir des [emprises témoin](qa/site-before.json) et des [emprises actuelles](qa/site-survey.json) ; celles-ci ne sont pas leurs volumes de collision. `python3 scripts/production02/plan.py review/production02/qa/site-before.json review/production02/qa/site-survey.json .cache/plan.svg` reproduit le dessin depuis la racine.

## Vérifier ou refaire une prise

[Journal navigateur et mesures](qa/browser-qa.json) · [six graines et cas ciblés](qa/race.jsonl) · [relevé de dégagement](qa/site-survey.json) · [poignets, navettes, visées, deux trajectoires et ressources](qa/inspection.json).

[Test du carnet et du lancement local](qa/carnet.json) : 12 postes sélectionnés, séparation contrôlée au clavier, neuf images d’atelier chargées, métadonnées vidéo 8 s, largeur portrait et parcours titre → garage → grille → résultats → rejouer ; aucune requête vers un autre hôte. `node scripts/production02/smoke.cjs /chemin/vers/checkout` relance ce test avec les outils de QA et ferme son serveur temporaire à la fin.

`python3 scripts/production02/validate.py` contrôle la cohérence des pièces livrées (empreintes du bundle/LOD, vues, parcours, contacts et séquences). Pour **relancer** plutôt que relire :

1. Servir une copie propre du jeu avec `python3 scripts/serve.py 8097`. Pour le témoin, extraire `git archive d52ba78` dans un autre répertoire et y servir le jeu sur un autre port. Ne pas changer la branche de travail.
2. Dans un checkout de développement, `npm ci`. Les prises utilisent `playwright-core` et un Chromium WebGL 2 installés séparément. Rendre le module accessible à Node (par exemple `NODE_PATH`) ; `PACK_CHROME_BIN` pointe sur l’exécutable, `PACK_CHROME_ARGS` est un tableau JSON facultatif d’arguments. Le joueur distribué n’a pas besoin de ces outils.
3. Depuis la racine, choisir des **répertoires de sortie vides** ; exemples :

```sh
node scripts/production02/cameras.cjs http://127.0.0.1:8097 .cache/visite/apres
node scripts/production02/matches.cjs http://127.0.0.1:8098 http://127.0.0.1:8097 review/production02/before/observations.json .cache/visite/reprises
node scripts/production02/inspect.cjs http://127.0.0.1:8097 .cache/visite/qa .cache/visite/details
node scripts/review_paddock.cjs http://127.0.0.1:8097 .cache/visite/course --production02 --film
ffmpeg -framerate 18 -i .cache/visite/course/frames/%04d.jpg -frames:v 144 -c:v libx264 -pix_fmt yuv420p -crf 18 -movflags +faststart .cache/visite/parcours.mp4
```
