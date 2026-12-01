# Production 04 · Postes en mouvement

**À essayer en premier :** à la sortie des galeries, la sertisseuse descend sur la ligne du pad. On peut garder cette ligne et passer sous la matrice ouverte, ou prendre la rive droite. Un peu plus loin, il faut changer de geste : **sauter le bout du peigne bas, passer sous le retour de la pince haute**. Les rivaux rencontrent les mêmes outils, pas une animation réservée au joueur.

**Jouer sur Mac.** Dans GitHub Desktop, choisir `arena/8ffc9ed8-pack-attack-arena`, puis **Fetch origin → Pull origin**. Arrêter l’ancien serveur. Depuis le clone qui vient d’être mis à jour :

```sh
python3 scripts/serve.py 8097
```

Recharger **http://127.0.0.1:8097/**. Vérifier **`PRODUCTION 04 · 4743b677` sur le titre du jeu** et `bundle 98f2fa3c05305073` dans le terminal. Pas de compilation, de ZIP ou de purge manuelle du cache. [Premier clonage et commandes de jeu](../../README.md) · [point de retour Mac 03](checkpoint.md).

| Voir le jeu publié | Comparer les éditions | Contrôler les résultats |
|---|---|---|
| [Course intégrale, caméra joueur](course-integrale.mp4) · [quatre chocs, caméra sur le concurrent](reprises.mp4) | **Galerie locale :** http://127.0.0.1:8097/review/production04/ · [planche 1](lecture-1.jpg) · [planche 2](lecture-2.jpg) | [Chronos du peloton](qa/peloton.json) · [coût des postes](mesures.md) · [reproduire les tests](../../scripts/production04/README.md) |

[![Quatre vrais contacts : approche, première image après le choc, reprise](contacts.jpg)](reprises.mp4)

Le film intégral dure **1 min 26,2 s** : du compte à rebours aux résultats (P5), sans coupe ni déplacement d’emballage. Repères depuis le début de la vidéo : **0:23,5** galeries · **0:30,6** robots · **0:40,5** compacteur · **0:57,4** palier 07 · **1:13,7** quai · **1:21,5** sprint. Douze partants, graine 2026, pilote automatique d’essai, caméra et HUD du lecteur, preset Fluide. Une image tous les six ticks à 60 Hz : **10 images/s de simulation, sans son**. Les chapitres du carnet sont calculés sur les [stations réellement traversées dans le film](qa/film.json). Sur le clone livré, le chapitre sprint a effectivement repris la lecture au-delà de 81,5 s et la seconde vidéo au-delà de 6 s ; contrôles du curseur au clavier, des 14 paires et du format portrait : [reçu de la galerie](qa/carnet.json). [Décodage de toutes les images](qa/media.json). Ce n’est pas une mesure de FPS, ni une course jouée par une personne sur Mac.

Les [reprises](reprises.mp4) suivent quatre événements de **cette même grille navigateur** au lieu de poser des victimes. Le battant touche `ZERO_CARTON` à 21,67 s de course ; la canette passe sous la sertisseuse à 25,60 s ; la pince arrête `GRAIN_FORCE` à 31,83 s (P9 → P10) ; le palan déporte `RETOUR_PRO` à 37,70 s. Caméra de poursuite recalée sur le pilote nommé, bandeau ajouté à l’image, quatre extraits de 40 images à 12 i/s. Le journal vérifie le contact, le pilote et son instant ; le mot « contact » reste affiché après le choc. [Événements observés](qa/organes.json) · [positions par image](qa/reprises.json) · [160 images décodées](qa/media-reprises.json).

## Les postes et leurs lignes de fuite

| Où | Geste de course | Vue 03 → 04 |
|---|---|---|
| **03 → 04** | Après le tri, anticiper l’aiguille à droite. À gauche dans les galeries, l’indexeur est assez bas pour être sauté ; à droite, un battant croise la bande réversible. Les deux galeries restent continues. | [Avant](avant/02-poussoir.jpg) · [après](apres/02-poussoir.jpg) · [battant](atelier/battant.jpg) |
| **04, voie centrale** | Navette transversale, vérin, puis tiroir de réception sous le joint. Le saut long fonctionne toujours. Un saut court peut retrouver un appui avant le bec, pas nécessairement recommencer la section. | [Réception 03](avant/03b-reception.jpg) · [réception 04](apres/03b-reception.jpg) · [tiroir sous les grilles](atelier/tiroir.jpg) |
| **04 → 05** | Lire les deux pistons avant d’attaquer le pad. Dans l’atelier de tri, les quatre bras opèrent avec deux cinématiques, quatre portées/tempos et des chargements distincts. La tige n’est pas franchissable comme le bout du peigne. Les portes restent des choix en mouvement. | [Sertissage](apres/04-sertissage.jpg) · [peigne](atelier/peigne-rotatif.jpg) · [préhension](atelier/pince.jpg) |
| **05 → 06** | Reprendre son axe après les portiques. Le palan traverse à charge basse et revient levé. À la presse suivante, conserver la gauche ou passer sous le plateau remonté. Après les deux voies de M6, couper derrière la masse du balancier, puis relancer avant la montée. | [Avant](avant/08-matrice.jpg) · [après](apres/08-matrice.jpg) · [balancier sur palier](atelier/balancier.jpg) |
| **07, palier de la capture 11** | Le ventilateur sur pied à rotule disparaît, **pas le rotor noir et jaune que l’on saute sur la piste**. À sa place : plénum sur massif, bouche à lames inclinées et conduit. Le vent traversier demeure. Les autres postes du même type utilisent aussi le nouveau caisson ; les turbines de descente restent en volute. | [Repère Mac fourni](reference-11.jpg) · [avant](avant/10-soufflerie.jpg) · [après](apres/10-soufflerie.jpg) · [vue d’atelier](atelier/plenum.jpg) |
| **08 → 09 et sprint** | Passer au-dessus ou au-dessous au CP7. Le taquet et son pad sont sur le tablier, pas dans le tunnel. Plus loin : vanne affleurante sur l’express étroit, tri, deux bandes de vitesses opposées, colis suspendu, trois possibilités de départ. Les **15 derniers mètres** sont libres pour le dash et l’aspiration. | [Taquet](apres/11-quai.jpg) · [vanne](apres/11b-peigne.jpg) · [avant sprint](avant/12-dernier-tri.jpg) · [après](apres/12-dernier-tri.jpg) |

[![Partition des neuf secteurs](partition.svg)](plan-de-course.md)

[Feuille de marche : cycles, position, alternative et relances](plan-de-course.md). La grille, le paddock, les six emballages, les lignes à étages et les règles des sept portiques ne sont pas remplacés. Les passages peu chargés servent au placement ; la section 08 n’a pas reçu une nouvelle presse au pied de la descente.

## Ce que montrent les images

**Quatorze paires 1280 × 720, qualité Haute.** À gauche, programme du [tag Mac 03](checkpoint.md) rendu sous Chromium ; à droite, programme 04. Même temps de course, douze états de coureur, rang, HUD, focale, orientation et position de caméra. Pour les neuf prises dont `lane` n’est pas nul, le joueur du témoin a été placé sur la ligne à examiner, puis la véritable poursuite a été stabilisée. Leurs chronos ne prouvent rien sur la conduite. Les cinq autres poses proviennent du passage du pilote de contrôle sans placement pour la photo. [Poses 03](avant/observations.json) · [relevé 04](apres/observations.json) · [légendes et originaux](prises.json).

<details><summary>Ouvrir les deux planches 03 / 04 sur GitHub</summary>

![Aiguille, galeries, réception, sertissage et tri : témoin à gauche, candidat à droite](lecture-1.jpg)
![Transbordeur, presse, palier, quai et sprint : témoin à gauche, candidat à droite](lecture-2.jpg)

</details>

**Quatorze vues d’atelier**, cadrées hors HUD sur les vrais maillages installés, pas des rendus de concept. Les pistons rentrent dans des joues, les tiges passent par des logements dans les lisses, les tables bougent dans leur berceau. Les tôles de pesée, grilles, joints et bandes de gomme ont des valeurs différentes. Travail local de matériau et de relief : aucune baisse globale d’exposition pour assombrir un sol. Une fenêtre fixe sur la peseuse passe de **130 à 67** en luminance sRGB médiane sur 255 ; une autre, au palier de la soufflerie, reste à **124**. Ce sont des pixels de JPEG (avec ombres et motifs), pas des mesures de réflectance. [Échantillons et rectangles](qa/matieres.json) · [planche d’outillage](outillage.jpg) · [poses](atelier/poses.json) · [sources d’art](../../ART_HANDOFF.md).

## Ce que font réellement les adversaires

Six grilles appariées, graines 2026–2031, une faction joueur différente par grille. Les deux éditions passent le **même observateur après la physique**. Le pilote d’essai est exclu des statistiques ci-dessous : **66 arrivées non-joueur par édition**. Dans chaque grille, douze arrivées et douze rangs distincts ; 84 validations de checkpoint. [Brut 03](qa/temoin-03.jsonl) · [brut 04](qa/course-04.jsonl) · [synthèse par profil, poste, ligne et graine](qa/peloton.json).

| Sur ces adversaires | 03 Mac (programme témoin) | 04 |
|---|---:|---:|
| Arrivée médiane / p90 / dernière | 82,76 / 95,18 / 102,49 s | **82,15 / 89,30 / 91,46 s** |
| Chocs contre obstacle / retours au checkpoint | 128 / 33 | **176 / 9** |
| Dont retours au CP2 (galeries) | 16 | **0** |
| Maximum de retours du même adversaire au même CP sur une grille | 3 | **1** |
| Épisodes revenus en appui à 80 % de la course / interrompus par un autre choc | 116 / 12 | **158 / 18** |
| Temps jusqu’à cette reprise : médiane / p90 / pire | 0,70 / 2,47 / 3,97 s | **0,57 / 1,58 / 5,18 s** |
| Déports d’au moins 1,5 m / élévations d’au moins 0,5 m durant l’épisode | 91 / 39 | **100 / 51** |
| Rang moins bon à la reprise | 63 | **84** |
| Paires de bots dont l’ordre s’inverse entre 1 249 m et l’arrivée | 16 | **19** |
| Même calcul depuis 1 287 m / depuis 1 320 m | 5 / 3 | **12 / 5** |

**Lire un choc.** « Reprise » = premier tick en appui, sans stun, à ≥10,08 m/s vers l’arrivée. Ce n’est pas simplement la fin du flash. En 04, les nouveaux postes et les quatre trieurs produisent **45 contacts** dans ces grilles ; 20 dépassent 1,5 m de déport, tous retrouvent le seuil (médiane 0,43 s, max 0,97 s). **Aucune sortie de support** mesurée *pendant* les épisodes 04 ; les neuf chutes n’en sont donc pas neuf éjections de machines. Les rotors hérités restent redoutables : `sw_s6_E/W`, 40 et 26 coups ; en descente `sw_s8_2`, 21. Le plus mauvais épisode est en **2028** : `MAXI_PACK` recule jusqu’à 16,72 m/s, monte de 3,45 m, dérive de 13,71 m et passe de P7 à P10 avant d’avoir repris sa course. La pire reprise s’allonge, même si la médiane et le p90 baissent.

**Pourquoi les chutes baissent.** En réglage, deux adversaires quittaient leur dernier appui vers 375,15 m et tombaient avant de rejoindre la voie, sans coup préalable. Le tiroir à 375,25–378,67 m et le bec abaissé à 378,70 m leur donnent un appui de réception. L’IA ne saute une rupture que si elle trouve une réception atteignable ; elle lit les outils à l’heure prévue de passage. Pas de téléportation au-dessus des galeries, pas de plancher invisible sur tout le vide. Les chutes qui restent en 04 se répartissent aux CP0/1/5/7 : **1/3/4/1**.

**Où roulent-ils ?** À 325 m, gauche/centre/droite : **30/4/32** ; à 351 m : **31/2/33** ; à la réunion à 382 m : **22/31/13** (centre = ±2 m). Les galeries extérieures sont très majoritaires. Quatorze passages de bots ont au moins trois ticks d’appui mesurés sur le tiroir ; aucun n’atteint ce seuil sur la navette ou le petit vérin dans ces six grilles. Dans **40 essais d’approche distincts**, des `BotBrain` ordinaires, placés sur l’entrée centrale puis laissés libres, prennent ≥6 ticks d’appui sur la navette dans 4 essais, le vérin dans 1, le tiroir dans 7 ; aucun respawn. Ce second test démontre une capacité, **pas** une fréquence en peloton. [Essais IA des palans](qa/ia-palans.json).

Les appuis successifs sur **M6** donnent 16 passages sur le retour bas (médiane 1,21 s, sept gains nets de rang) et 50 sur le principal (1,55 s, deux gains). À **E7**, 51 sur la couronne, 13 sur l’escalier gauche, 2 à droite. À **Q9**, 28 haut et 36 bas sur les trois bandes d’appui, 2 incomplets ; à la seule station 1167, on voit bien les 28 en haut et 38 en bas. Les deux lits servent en course. Ni gain de rang ni victoire garantis sur un raccourci.

**Le sprint peut changer le vainqueur.** En 2026, `VERRE_VITESSE` passe les 1 287 m à 75,783 s, `SILO_SPRINT` à 75,983 s. Arrivée : **78,083 s, P1** pour `SILO_SPRINT`, **78,375 s, P3** pour `VERRE_VITESSE`. Les douze inversions du tableau sont des **paires dont l’ordre de franchissement change strictement**, pas douze animations de dépassement ni le compte de toutes les passes (égalités ignorées). Les derniers 48 m prennent 2,02 s en médiane contre 2,17 s ; le p90 passe de 2,52 à 2,60 s. Un mauvais choix peut encore coûter du temps.

## Les contre-épreuves

- **Outil visible, corps physique.** 10 postes et 4 poignets × 120 poses, écart de leur repère mesuré à la cible physique <2 mm. Au [banc de contact](qa/banc.json), chaque poste frappe à phase fermée et laisse passer sur une ligne de fuite ; entrée et réponse égales pour adversaire et joueur. Les sondes ont un rayon : les 1,60 m à G4, 1,44 m à D4 et 1,28 m sur l’express sont des bandes **pour le centre** du coureur, pas la largeur hors tout du tablier. Peigne bas sauté, pince haute passée par-dessous. Le déplacement du marquage des trois convoyeurs réversibles correspond à la vitesse de sol. L’aiguille, l’indexeur gauche et le taquet haut n’ont pas touché de bot dans les six grilles libres ; le banc n’est pas compté comme une septième course.
- **Pas de blocage sous une presse.** Le choc utilise l’expulsion au bord, le squash puis les règles communes de reprise ; plafond de recul 18,5 m/s par composante, stun nominal 0,22 s, protection contre re-frappe 0,46 s. Dans [trois approches commandées](qa/retablissement.json), la direction revient en 0,22–0,23 s et la forme est neutre avec reprise mesurée à 1,00 s (sertisseuse), 1,15 s (balancier), 0,38 s (courrier). Identité joueur/bot à commandes égales. Ce n’est pas la dispersion de tous les chocs du peloton.
- **Trajets reproductibles.** [Neuf lignes × trois heures d’entrée](qa/trajectoires.json), sans réinitialisation après le départ de section, 27 retours sans respawn. À l’heure 0, entre 294 et 433 m : galerie G 10,18 s, D 10,60 s, centre 9,20 s ; en laissant un saut court, 9,18 s avec appui sur les trois tables. Au quai (1114–1186), bas 3,97 s, haut 5,10 s. Plus loin, express 3,98 s et bandes finales G/D 2,42/2,28 s dans leurs propres fenêtres. Ces commandes n’équivalent pas à un record humain sur toute la piste.
- **Caméra.** Un essai en cours de réglage a trouvé trois occultations par le balancier après son passage. La correction raccourcit localement la perche, pas le mouvement du pilote. Sur le lecteur livré : [1 632 rayons corps → objectif en course](qa/organes.json), zéro intersection avec ces postes ; [7 476 lignes du gabarit installé](qa/champ.json), zéro intrusion de décor sondée ; [7 776 orbites stabilisées au croisement à étages](qa/orbites.json), zéro intersection sur les triangles testés, distance minimale à la cible 1,05 m. Ce sont trois tests différents, **pas** une garantie pour toute orientation de souris.

## Réception et limites

Le jeu a été relancé par la commande Mac ci-dessus depuis un **clone GitHub propre du dossier livré** (`dbe0f32`), sans `node_modules`. Le [titre](qa/titre.jpg) et le [reçu HTTP/V8](qa/recu.json) identifient le code exécuté : **104 ressources**, **49 380 111 octets**, **16 GLB** et un bundle de 901 254 octets, SHA-256 `98f2fa3c05305073a24e73d09e5ee64ab41be5cb95ef7f2bc95aaf06638b1168`. Soit **101 997 octets de moins** qu’en 03 malgré le nouvel émail de 163 648 octets ; le GLB de l’ancien ventilateur n’est plus chargé. Six revalidations demandées avec des dates futures rendent **200 et le bon contenu**. Les films ne sont pas des ressources du jeu. [Inventaire des différences HTTP et compteurs des 14 poses](qa/charge.json) : 101 contenus inchangés, y compris les emballages et leur habillage. Sur les paires Haute, la plus forte hausse relative de triangles est au dernier tri : 401 239 → 426 099 (**+6,2 %**), 349 → 375 appels. Une deuxième copie a recompilé le lecteur, régénéré les indices de détail et l’atlas à l’octet, exécuté les tests physiques et le calcul d’orbite. [Reconstruction indépendante](qa/reconstruction.json).

**Au clavier sans horloge de test :** Jouer → garage → grille, puis flèche haut en preset par défaut. Le pilote, sans autopilote, passe de +10,60 à −63,45 m en 6,50 s de jeu, P9. [Photo](qa/natif/conduite.jpg) · [états](qa/natif/native.json). **Dans le navigateur instrumenté :** 24 skins effectivement appliqués, huit choix d’accessoire, douze partants, flèches/ZQSD/WASD, saut, dash, pause, redémarrage, options, records, aide, musique et 20 sons décodés. Trois courses aux résultats, rangs joueur **5 / 5 / 4**, sept checkpoints chacune, douze lignes et retour sur la grille. L’écran s’ouvre à l’arrivée du joueur ; c’est la simulation ci-dessus qui attend les douze arrivées. [Recette navigateur](qa/navigateur.json) · [résultats](qa/resultats.jpg). Les 42 combinaisons faction × portique, aspiration, dix réceptions express, checkpoint hors voie, refus du contournement de l’arrivée et séparation des étages restent testés.

**[Performances : conditions, chiffres 03/04 et limites](mesures.md).** Sur ce rendu logiciel, la matrice en Haute 1920 × 1080 coûte **9,27 → 10,43 s** par dessin synchrone médian ; la vanne de l’express en Fluide **496 → 633 ms**. Sans dessin, la mise à jour au tri (440 m) passe de **3,3 à 7,6 ms au p95**. Ce sont les endroits à surveiller en priorité ; le poste de contrôle n’est pas le Mac de réception. La validation humaine de la 03 reste acquise, **celle de la 04 reste à faire**. Pour l’essai Mac, conserver le même navigateur, la même taille de fenêtre et le même preset : refaire la galerie droite puis le centre, le retour haut de la pince, la sortie du balancier caméra en rotation, et les deux bandes après le dernier tri. Vérifier qu’un mauvais contact se comprend, coûte réellement une place ou du temps et laisse reprendre le contrôle. Le tag Mac 03 reste disponible pour la comparaison.
