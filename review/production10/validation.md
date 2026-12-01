# Contrôle de production · 10

Programme `71b0f82a`. Les prises finales de ce dossier ont été faites sur le lecteur reçu de GitHub `a29c1321`. Les fichiers suffixés **F** enregistrent le contrôle intermédiaire `8056ca01`, pas une deuxième certification de G. Navigateur Chromium 131.0.6778.0, WebGL logiciel. **Pas de réception Mac physique ou de visa de direction artistique humaine.**

## Conduite sans coupe

Une graine 2026, des événements clavier à 10 Hz et six ticks de 1/60 par entrée. Aucune substitution d’IA au joueur, aucun saut de caméra ni déplacement du pilote pendant la prise intégrale. **573 vues**, 114,6 s de film, fin physique à 108,083 s, résultats en position 12/12 à 109,85 s de course. 7 passages, 3 tris optimaux, 8 relances, 54 impulsions, 22 sauts, 16 contacts et 1 reprise(s). [Film complet](films/course.mp4) · [journal d’entrées, sorties et événements](qa/projection.json).

Les quatre films côte à côte prennent les mêmes ticks de deux exécutions indépendantes, 640 × 360 par œil. Pas de ralenti pour masquer un manque de fluidité ; 5 i/s dans la prise, 10 i/s dans les extraits ne mesurent pas le temps mural. [Découpage](qa/decoupage.json). Les neuf épreuves de qualité ont été photographiées trois fois **sans tick entre les qualités** ; approche, ligne, quai et résultats s’ajoutent en Fluide. Le [journal des poses](qa/positions.json) conserve aussi les entrées.

### Six grilles et contrats physiques

| Graine | Arrivées / rangs | CP | Dernière arrivée 09 → 10 (s) |
|---:|---:|---:|---:|
| 2026 | 12 / 12 | 84 | 87,13 → 87,43 |
| 2027 | 12 / 12 | 84 | 100,94 → 84,13 |
| 2028 | 12 / 12 | 84 | 83,31 → 83,71 |
| 2029 | 12 / 12 | 84 | 88,63 → 84,05 |
| 2030 | 12 / 12 | 84 | 86,79 → 91,03 |
| 2031 | 12 / 12 | 84 | 89,08 → 88,75 |

Les sept portes gardent les 42 issues faction/filière ; 72 arrivées / 504 CP. Les temps de ces six simulations ne sont pas censés être bit-à-bit identiques à 09 après déplacement des objets et des navettes. Les deux lignes haut/bas du compacteur sont testées en plus du roulage du peloton. Les 40 approches de collecte et les 128 phases de la gorge sont décrites dans le [carnet de poste](annotations.md). [Empreintes après reconstruction](qa/reconstruction.json).

## Présentation qui répond au jeu

- Grille 12 : trois bips, un signal GO au passage RACING, puis extinction. Les deux joints de bras ont changé d’angle alors que le **temps de course est resté à zéro** ; leur socle n’a pas tourné. En inspection détachée/figée, joints, toile, six chariots de M6 et pilote restent immobiles ; l’horloge repart au dégel. [Mesures de transformations](qa/horloge.json).
- Affiche : onze découpes, arrêt au dialogue et en mouvement réduit. Deux réponses positives sur six cas : tri optimal humain et tri optique humain. Ni erreur de filière, ni tapis, ni rival, ni Maj ne créent de bon ; durée 1,08 s, sans modifier les points. [Six passages et les quatre sons](qa/regie-affiche.json).
- Même conduite, paire optique [09](qa/suivi-09.json) / [10](qa/suivi-10.json) : à 5,0 s, distance lentille/origine du corps 5,373 → 4,893 m. Après le premier tri, pointe de champ observée 75,6° ; à 26,3 s, plus de boost, champ 56,8°, obturation 0,020. Le [test mouvement réduit](qa/rafale.json) garde les mêmes états physiques et sépare les deux réponses de caméra.
- 7776 visées à la jonction postale, aucune intersection ; distance minimale 1,041 m. En roulant, 1619 contrôles de ligne de vue des machines, 0 interception(s) ; 57 outils / 120 poses vérifiés contre leurs cibles. [Orbites](qa/orbite.json) · [organes installés](qa/organes.json).
- Cassettes : 26 faces, 390 rayons normaux à 1,6 m, 1 interception(s). C’est un contrôle de montage, pas la promesse d’une lecture depuis n’importe quel angle ou à travers un concurrent. [Impacts avec positions](qa/plaques.json).
- Régie : plan orthographique, cible et échelle, orbite perspective, plan propre, retour au pilote ; aucune touche Maj en inspection. Le solo F traverse le circuit avec un seul acteur, sans cerveau de rival, classement ni sauvegarde de course. [Régie finale](qa/navigation.json) · [solo intermédiaire](qa/solo-F.json).

## Contrôle des modèles, tirages et index

- 6 corps × 4 impressions sur les acteurs des grilles, et 42 montages de pièces testés par sondes sur F. Le bocal n’est pas un simple volume teinté ; la semoule et les fixations de 09 sont conservées. Maître du 06 rouvert, quatre images à chemins relatifs ; 11 644 triangles proches, 1 865 au champ, morph livré. [Sélections](qa/choix.json) · [sondes de montage F](qa/montage-F.json) · [maître](qa/maitre.json).
- Les 24 portraits sont différents, transparents et en 256 × 284. Au paddock la fiche reste dans le panneau (16 combinaisons, de 390 à 1440 px). [Paddock](qa/paddock.json). Le [premier cadre de la couronne](essais/tournette-couronne.jpg) coupait sa pointe. Le tirage final utilise **une même lentille** ajustée à l’ensemble des équipements : 128 angles/livrées, extrémité projetée maximale 0,853 dans un cadre normalisé ±1. [Tournette](films/soufflets.mp4).
- Les liaisons d’index ont été lues après dessin : 64 primitives d’acteurs en champ sur la grille Fluide ; sur la deuxième lecture Moyen ordinaire, 4 proches / 60 champ. Une compression volumique n’est pas une identité d’image : l’IoU minimal des masques géométriques du film 06 sur cinq angles est 0.9929. [Masques géométriques](qa/silhouettes.json).

[Conditions et coût](cout.md) · [vérifier la publication](publication.md).
