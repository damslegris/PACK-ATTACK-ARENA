# Cadences croisées · Production 05

**Essai conseillé :** après les trois portiques du tri, prenez la file gauche. Sautez du bout de la table et visez le tapis des mandrins. Au tour suivant, prenez la bascule de droite sans quitter le sol : le colis transversal vous oblige à ressortir autrement. Ce sont deux trajectoires physiques entre les mêmes checkpoints, pas deux habillages du même couloir.

## Prendre le départ

Dans GitHub Desktop, sélectionner **`arena/8ffc9ed8-pack-attack-arena`**, **Fetch origin**, puis **Pull origin** si proposé. Arrêter l’éventuel ancien serveur. Depuis le dossier contenant `index.html` :

```sh
python3 scripts/serve.py 8097
```

**Jeu : http://127.0.0.1:8097/** · **Carnet interactif : http://127.0.0.1:8097/review/production05/**. Recharger le jeu et vérifier **`PRODUCTION 05 · 3a473da9`** sur le titre. Le terminal doit annoncer `bundle 80578d8aba165519`. Ni npm, ni ZIP, ni purge du cache. [Premier clonage et commandes](../../README.md). Le tag `production-04-postes-en-mouvement` conserve la [04 complète](../production04/README.md) à `9690e53`. Ce tag n’est pas un visa Mac pour la 04 ou la 05.

| Jouer et regarder | Examiner la piste | Vérifier les essais |
|---|---|---|
| [Course au clavier sans coupe](course-integrale.mp4) · [quatre reprises de contact](peloton.mp4) | [Carte et 12 combinaisons](parcours.md) · [planches 1](lecture-1.jpg), [2](lecture-2.jpg), [3](lecture-3.jpg) | [Chronométrage 04 → 05](chronometrage.md) · [coût du rendu](mesures.md) · [refaire la réception](../../scripts/production05/README.md) |

[![Huit instants de la course au clavier, du magasin jusqu’à la ligne](au-clavier.jpg)](course-integrale.mp4)

## Ce qui change sous les roues

| Portion | Choix ou conséquence visible | Avant → après |
|---|---|---|
| **Convoyeurs et galeries** | Du stock traverse les bandes de sens opposés. Un saut court peut maintenant retomber dans la recette sous le pont. Plus loin : presse et battant sur la galerie droite, poussoir et cloche à gauche, peigne et tiroir au centre. | [Sortie du magasin 04](avant/03-distribution.jpg) / [05](apres/03-distribution.jpg) · [entrée des galeries](apres/04-galerie.jpg) |
| **Sortie du tri** | À gauche, appel montant, auge et table réceptrice à mandrins ; centre et droite rejoignent une pesée qui tire de travers. Le choix engage avant le palan. | [Pesée 04](avant/07-etiqueteuse.jpg) / [05](apres/07-etiqueteuse.jpg) |
| **Compacteur** | Quatre matrices alternent longueurs de course, largeurs et périodes. Sur le retour, trois pendules de portées différentes ; le premier peut faire quitter la table haute, mais sa recette permet de retrouver la course. | [Reprise 04](avant/09-tandem.jpg) / [05](apres/09-tandem.jpg) · [échappement](apres/10-echappement.jpg) |
| **Descente et expédition** | Cliquet à sauter, presse sur le quai haut, charge transversale sur la dépêche basse. Après les ciseaux, trois lignes sous trafic, timbre avant le portique, pointe à sauter entre deux bandes de courrier. Le dernier cliquet est à **10 m de la ligne**. | [Entrée](apres/12-delta.jpg) · [dernier tri](apres/14-bascule.jpg) · [photo 04](avant/15-photo-finish.jpg) / [05](apres/15-photo-finish.jpg) |

**24 organes actifs, organisés en 12 combinaisons**, en plus des postes de la 04. Les presses sont annoncées avant d’entrer dans le gabarit, les charges ont une largeur et une course, les relances réservées à la réception exigent un appui. La même pose de machine commande le maillage, l’évaluation de passage et le choc. Pas de nouveau bouton ; ni les 12 partants, ni les 6 factions, ni les récompenses de tri ne changent.

## Ce que font les onze rivaux

Même ordre initial, mêmes factions, mêmes profils, graines 2026–2031 ; pilote joueur de contrôle **exclu** de ces chiffres. Chaque édition donne **72 arrivées sur 72**, sans égalité de rang, et 504 checkpoints dans l’ordre. Ces grilles de solveur vont jusqu’à la dernière arrivée ; le résultat affiché dans le navigateur est celui du joueur et peut encore porter la mention « en course » pour un rival.

| Six départs, 66 non-joueurs par édition | 04 | 05 |
|---|---:|---:|
| Temps d’arrivée médian / p90 | 82,15 / 89,30 s | **79,67 / 85,24 s** |
| Contacts outils et obstacles / retours au checkpoint | 176 / 9 | **262 / 1** |
| Médiane / p90 de reprise au sol à ≥10,08 m/s après contact | 0,566 / 1,583 s | **0,483 / 1,116 s** |
| Reprises interrompues par un nouveau coup | 18 | **31** |
| Dépassements confirmés entre rivaux sur la course | 1 280 | **1 285** |
| Dont dans les galeries / à la sortie du tri | 105 / 22 | **135 / 53** |
| Paires de rivaux dans l’ordre inverse sur la ligne depuis 1 287 m / 1 320 m | 12 / 5 | **11 / 0** |

**Les deux lectures de la finale ne disent pas la même chose.** Graine 2028 : à 1 320 m, `ZERO_CARTON` passe 0,100 s avant le joueur de contrôle. Celui-ci reste sur la bande droite, confirme le dépassement à **1 326,28 m** et termine P5 en **77,742 s** contre P6 en **77,942 s**. Graine 2030 : le cliquet touche `MINI_POT` à 1 324,16 m ; `ALU_TURBO` confirme son retour devant à **1 324,61 m**, finit P3, `MINI_POT` P4. Mais à la station 1 320 ils étaient déjà dans cet ordre de franchissement de justesse. Ce passage confirmé entre rivaux **n’est pas** une inversion stricte de plus. La 05 permet de reprendre une place tard ; elle n’a **pas augmenté** la fréquence des inversions tardives dans ces six départs. Les 48 derniers mètres prennent de 1,55 à 4,05 s en 05 (médiane 2,149 s, contre 2,016 s en 04).

**Les choix ne sont pas uniformes.** Sur les 66 rivaux, 28 prennent au moins six ticks d’appui sur la table haute après le tri, 59 sur la bascule transversale (comptes non exclusifs). À 583 m : 27 appuyés sur la réception haute, 30 sur l’aval de pesée, 9 sans appui mesuré. À la finale, 10 se tiennent au moins six ticks sur l’appel central, mais **un seul** sur le tapis étroit de réception : certains le sautent entièrement. Les ailes représentent l’essentiel des appuis libres. À 1 167 m : 33 rivaux à la cote du tablier, 33 à celle du dessous. Cela ne signifie pas que les 33 ont tous touché le chargeur.

**Vu du dessous, pas depuis le quai haut du film :** `VERRE_VITESSE` s’engage librement sur la dépêche. À [1 148 m](quai-bas/entree.jpg) le carton se présente sur la rive droite ; à [1 154 m](quai-bas/charge.jpg) le bocal a gardé l’intérieur ; [il remonte à 1 163 m](quai-bas/remontee.jpg). Caméra de poursuite sur ce rival, sans déplacer le corps. Sur les six grilles, le chargeur bas `F8_depiler` ne touche **aucun** rival ; son contact existe au banc mais ce n’est pas le poste qui départage le peloton. [Cotes et horloge de ce passage](quai-bas/observations.json).

**Les adversaires paient leurs erreurs.** 101 contacts libres sur **17 des 24** nouveaux outils : 54 transferts, 21 matrices, 14 pendules, 11 cliquets, 1 indexeur. 85 retrouvent l’allure avant un autre événement, 16 sont interrompus par un nouveau choc ; 38 épisodes dépassent 1,5 m de déport, 22 finissent avec une perte de rang à la reprise. Les sept autres outils ne se voient pas attribuer de « choc » pour une simple proximité. L’unique retour de rival en 05 est en 2031, **avant CP1** : appui et allure retrouvés en 0,217 s, station de dernier appui retrouvée en 3,350 s. Le joueur de contrôle de cette même grille tombe aussi au CP4 ; il ne figure pas dans le compte des onze. [Passages, sauts, contacts et reprises par organe et par secteur](chronometrage.md).

## Essais placés : est-ce franchissable par une autre ligne ?

- **44 passages** sur 11 variantes à quatre phases : convoyeurs, deux sorties du tri, contretemps des matrices, balanciers et cinq approches de la photo. Toutes finissent sans reset. S’y ajoutent [27 trajets hérités](qa/lines.json) G/C/D des galeries, deux niveaux du quai et express. Les [40 départs d’IA au centre des galeries](qa/pilotes.json) finissent sans reset. Aucun de ces essais ne gonfle le nombre de dépassements libres.
- **Quatre duels**, pont lancé 1,6 m derrière la bande gauche, physique et entrées ordinaires. Deux victoires du pont, deux de la bande ; sur la deuxième phase la bande repasse à **1 324,75 m**. Dans la phase de choc du balancier, le concurrent est véritablement hors du tablier haut pendant 29 ticks puis appuyé sur la recette pendant 31 ticks ; il rejoint le quai. [Traces de ces essais](qa/trials.json).
- **Correction issue d’un échec de conduite :** à la première passe, le chariot ou la sacoche pouvaient pousser un emballage sous le nez de l’express et provoquer un retour d’environ 170 m. Les trois joues de la pointe descendent maintenant jusqu’aux ailes. Elles dévient sur le côté **sous** la lèvre et ne bloquent pas le saut **au-dessus**. Ni invulnérabilité, ni sol invisible sur tout le vide. [Sources et trajet de vérification](parcours.md).

## Images, exécution et limites

Les 15 prises en qualité Haute proviennent d’une course 04 (aucune pose latérale forcée). La 05 redessine exactement les douze états enregistrés avec le même temps, le même rang et la même lentille. Ce ne sont **pas** 15 preuves de réception au sol. Le jambage en [prise 06](apres/06-ponts-post-tri.jpg) masque encore la gauche de la piste à la sortie du portique ; la vue suivante et le film montrent ce qui se découvre en roulant. [Positions du témoin](avant/observations.json) / [prises 05](apres/observations.json).

Le [film continu](course-integrale.mp4) est une course entière **au clavier du navigateur**, piloté par une feuille de route, caméra et HUD du jeu, sans placement, coupe ni commande d’IA pour le joueur. **1 min 38,6 s, 986 images distinctes décodées.** La ligne est franchie en **92,25 s de course, P11/12**, sept checkpoints, sans respawn du joueur. À 569,80 m le saut part de la table gauche ; à 582,78 m l’appui à +8,44 m déclenche le pad, suivi du dash. Sur la pointe finale, ce passage saute depuis 1 305,05 m et retouche **au-delà du tapis étroit**, à 1 321,30 m ; ce n’est pas une réception sur le pad du milieu. La relance vient ensuite de la bande droite à 1 331,00 m. La fenêtre est de 896 × 504, preset Fluide, 10 images/s de jeu, sans son. [Touches et événements](qa/film.json) · [chapitres mesurés](chapitres.json) · [images décodées et empreinte](qa/media.json). Les [reprises du peloton](peloton.mp4), elles, rejouent quatre contacts libres d’une autre conduite : `ULTRA_SACHET` au transfert (18,37 s), `VERRE_VITESSE` sur le verrou puis les mandrins (24,68 et 35,75 s), `HYDRO_FLOW` sur la dernière levée (78,07 s). Caméra changée pour suivre la victime, 4 × 40 images à 12 i/s. [Journal des prises](qa/peloton-film.json) · [décodage des 160 images](qa/media-peloton.json).

**Contrôles effectués dans le programme chargé :** 38 têtes ou poignets comparés au solveur sur 120 phases, 1 642 lignes de vue coureur/caméra sans intersection avec une pièce des postes proches ; [relevé](qa/organes.json). [8 068 rayons sur le décor implanté](qa/champ.json) et [7 776 visées aux ciseaux](qa/orbit.json), sans obstruction mesurée dans ces protocoles. Cela ne garantit pas une vue panoramique à chaque instant. Trois courses dans le navigateur jusqu’aux résultats (P7/P1/P8), flèches, WASD/ZQSD, saut, dash, pause/reprise, rejouer, six factions, 24 habillages, accessoires, musique et 20 sons décodés : [régression de l’interface](qa/navigateur.json). [Départ natif au clavier et horloge non remplacée](qa/natif/native.json).

**Distribution.** 133 fichiers du jeu vérifiés, bundle reconstruit à l’octet près depuis un autre clone, atlas local régénéré. Au navigateur, 105 réponses comparées au disque dont 16 GLB ; empreinte du script réellement analysé par V8 `80578d8aba165519…`. [Reconstruction](qa/reconstruction.json) · [reçu d’exécution HTTP](qa/recu.json) · [lecture du carnet sur clone propre](qa/carnet.json). Sur le clone `053f515`, le chapitre final a repris à 93,2 s et le second film au-delà de 6 s ; les quinze bascules au clavier, les 30 originaux et le format portrait de 390 px ont passé le contrôle. La branche et la PR livrent les sources, le lecteur déjà compilé et les preuves, sans modifier `main`.

**Reste à juger par une personne sur Mac :** anticipation des matrices en peloton, visibilité de la ligne haute durant la sortie du tri, envie de reprendre la pointe centrale plutôt que la bande, et fluidité à 1080p sur le GPU cible. Aux matrices en Haute à 1920 × 1080, les appels de dessin passent de **283 à 318** et la médiane synchrone de **9 168 à 11 195 ms** sur SwiftShader. La densité ajoutée a un coût sur ce poste ; ces durées et les 10 i/s du film ne constituent pas une validation de 60 FPS sur Mac. [Comparaison de charge dans les mêmes vues](mesures.md).
