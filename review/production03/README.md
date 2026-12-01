# PACK ATTACK — Production 03 · Jonctions en course

**Archive de la version reçue sur Mac : `PRODUCTION 03 · 1739a2ea` au titre.** Pour rejouer cette édition, ouvrir une copie distincte du tag [`production-03-mac-verifie`](../production04/checkpoint.md), pas la tête actuelle de la branche. La [livraison courante](../../README.md) est la 04. Depuis le dossier du témoin 03, après arrêt de l’ancien serveur :

```sh
python3 scripts/serve.py 8097
```

Recharger **http://127.0.0.1:8097/**. Ni npm, ni Blender, ni purge du cache. **[Course intégrale (MP4)](course-integrale.mp4)** · **[Profils de piste](profils.svg)** · **[Comptages IA](qa/trafic.json)**. Carnet interactif après lancement : **http://127.0.0.1:8097/review/production03/**. Sur GitHub, les photos ci-dessous s’ouvrent directement.

| Chaîne centrale · E7 | Messagerie sous le quai · Q9 |
|:---:|:---:|
| [![Montée sur la chaîne](routes/palonnier-bis-873.jpg)](routes/palonnier-bis-873.jpg) | [![Poursuite dans le convoyeur inférieur](routes/ciseaux-bis-1149.jpg)](routes/ciseaux-bis-1149.jpg) |

**Film :** 1 min 25,6 s, 856 images décodées, **une course sans coupe du compte à rebours aux résultats**. Repères depuis le début du fichier : **0:44** compacteur, **0:55** ascenseur, **1:08** accès au quai, **1:24** résultats. Le pilote termine 3e. Chromium, preset Fluide, 896 × 504, graine 2026, sans son ni caméra extérieure. Six pas physiques à 60 Hz entre images : **10 images par seconde de jeu**, pas une annonce de FPS matériels. [Journal image par image](qa/film.json) · [Empreinte et décodage complet](qa/media.json) · [Contrôle du carnet et lecture au chapitre du quai](qa/carnet.json).

## Trois choix à essayer

| Appareil | Ce que fait le pilote | Ce que font les bots, réellement |
|---|---|---|
| **M6 · Reprise** | Se placer sur le ruban à gauche **avant** la presse. Il traverse le registre puis descend au tambour, à **8,96 m** ; le lit large reste à environ **10,35 m**. [Prélèvement](routes/compacteur-bis-682.jpg) · [lit bas](routes/compacteur-bis-701.jpg) · [principal](routes/compacteur-principal-701.jpg) | **21/66** ont roulé sur le tambour et rejoint le tablier, contre **0** sur les six grilles témoins 02. Les 45 autres ont pris le principal. Les cinq profils apparaissent sur les deux lits. |
| **E7 · Palonnier** | Après le premier palier, une **nouvelle** chaîne monte au milieu des deux escaliers jusqu’à **27,60 m**, environ 6 m au-dessus des flancs. Sauter le joint ouvert de **3,40 m**. Les deux voies latérales évitent ce saut. [Montée](routes/palonnier-bis-873.jpg) · [lèvre](routes/palonnier-bis-890.jpg) · [vol](routes/palonnier-bis-896.jpg) · [depuis le bas](routes/palonnier-principal-875.jpg) | **49/66** : contact en haut avant le vide, événement de saut, réception, contact sur la seconde chaîne, retour en piste. **17** sont passés en bas (16 à gauche, 1 à droite). Ce n’est pas l’ancien petit saut au pied de l’ascension. |
| **Q9 · Ciseaux de messagerie** | Entrer **à gauche** avant le quai. Les rouleaux descendent à **−4,75 m**, passent en diagonale sous le tablier et ressortent **à droite**. La voie principale de 10,80 m passe au-dessus. [Entrée](routes/ciseaux-bis-1127.jpg) · [sous le tablier](routes/ciseaux-bis-1149.jpg) · [sortie](routes/ciseaux-bis-1167.jpg) · [en surface](routes/ciseaux-principal-1146.jpg) | **33/66** ont franchi les trois bandes basses et rejoint le quai ; **32** ont franchi les trois bandes hautes. **1 non classé** : vu en haut aux deux premières bandes, sans contact mesuré à la troisième ; il rejoint néanmoins l’arrivée. **7 observations de paire sur cinq grilles** : à chaque fois un bot sur chaque étage au même instant, à 3 m au plus en station et 2,1 m en travers. |

![Coupes des deux lits et plan du croisement](profils.svg)

**Échantillon et arbitrage.** Six grilles (2026–2031), onze bots par grille ; le douzième emplacement est conduit par le pilote d’essai, **exclu des comptages**. L’observateur teste après la physique : appui, largeur, cote du lit (±0,16 m), puis appui sur la sortie commune. Une décision de trajectoire n’est pas une preuve. Les profils arbitrent le temps de convoyage, le déplacement latéral possible, le risque de saut, le rotor d’approche et les concurrents devant eux. Ils ne reçoivent que les entrées ordinaires de direction, saut et dash.

| Fenêtre chronométrée | Ligne alternative : distance / temps médians | Ligne large : distance / temps médians |
|---|---:|---:|
| M6 · stations 689–712 | 24,16 m / **1,18 s** | 23,81 m / **1,55 s** |
| E7 · 855–917 | 65,13 m / **3,48 s** | escalier gauche : 64,17 m / **3,75 s** ; droit : 65,70 m / 4,02 s (un seul passage) |
| Q9 · 1115–1183 | 71,58 m / **3,95 s** | 68,17 m / **4,04 s** |

Distances intégrées avec la courbure, la pente et les mouvements du pilote. Ce sont des passages en peloton, **pas** une prime garantie ni des chronos de contre-la-montre. Sur ces 21 reprises M6, aucun gain de rang net au débouché malgré le passage plus court en temps. Au quai, le convoyeur compense en partie le détour, mais limite le choix de ligne. Cinq passages bas Q9 et cinq sur la chaîne E7 se terminent mieux classés qu’à l’entrée. [Mesures par pilote, graine, rang et bande](qa/race.jsonl).

**Les adversaires sont-ils lisibles depuis la poursuite ?** Sur la [chaîne E7](routes/palonnier-rival.jpg), le sachet violet `ULTRA_SACHET` est en bas à gauche (20,59 m), le pilote sur la chaîne à 24,56 m, et le flacon bleu arrive sur la même ligne haute. À la [remontée Q9](routes/ciseaux-rival.jpg), le pilote sort du lit de rouleaux à droite ; le flacon bleu `ZERO_CARTON` passe sur le quai à gauche, 2,34 m plus haut. Le plancher **masque normalement l’autre étage au milieu du pont** : la vue entre voies s’ouvre aux bouches, pas par transparence à travers le béton. Photos des grilles 2029 et 2032, observées puis reproduites depuis le départ sans déplacer de coureur. Six rayons dégagés sur la silhouette adverse avant prise de vue. La graine 2032 n’est pas ajoutée au tableau des six grilles. [Positions, rangs et essais de visibilité](routes/rivaux.json).

| Voies latérales et chaîne | Retour au quai |
|:---:|:---:|
| [![Sachet à gauche de la chaîne](routes/palonnier-rival.jpg)](routes/palonnier-rival.jpg) | [![Adversaire sur l’étage supérieur au débouché](routes/ciseaux-rival.jpg)](routes/ciseaux-rival.jpg) |

Les trois sorties vues depuis le lit alternatif : [compacteur](routes/compacteur-retour.jpg) · [palier de l’ascenseur](routes/palonnier-retour.jpg) · [expéditions](routes/ciseaux-retour.jpg). [Traces des six conduites, appuis, checkpoints, rangs et champs proches](routes/conduite.json).

## Huit seuils vus du jeu

Avant : [clone 02 approuvé sur Mac](checkpoint.md). Après : lecteur 03 publié. Planches appariées en **1440 × 810, Haute** : même course témoin 2026, même état des 12 coureurs, même horloge, position, rotation et focale de la caméra de poursuite. Les plaques 03 **restaurent l’instant 02 pour comparer les ouvrages** : ce ne sont pas des images de deux trajectoires IA supposées identiques. Pour la traversée libre, voir les bandes à **−16 / 0 / +17 m** de chaque seuil ([02](before/traversee.jpg) · [03](after/traversee.jpg)), les six conduites et le film. Les planches ne sont pas chargées par le jeu.

| Seuil | Faiblesse observée dans la 02 → décision constructive | Planches appariées |
|---|---|---|
| 01→02 · Réception | La plateforme d’atterrissage débouchait sur un changement de largeur abrupt. Les joues de réception, le carter en volute et la gaine prennent le relais hors piste ; la première balayeuse reste visible. | [02](before/01-02.jpg) · [03](after/01-02.jpg) |
| 02→03 · Répartition | Vide latéral derrière les cassettes. Deux trémies à bouches coniques reçoivent une même gaine ; l’intervalle cadre la passerelle express. | [02](before/02-03.jpg) · [03](after/02-03.jpg) |
| 03→04 · Levage | Bon portail, mais peu de liaison entre l’amont et les treuils. Un magasin d’élingues et son tambour de retour ferment les bords. Les suspentes des ponts restent le point de fuite. | [02](before/03-04.jpg) · [03](after/03-04.jpg) |
| 04→05 · Contrôle | L’entrée de tri fonctionne déjà. Le sas vitré prolonge son toit par trois traverses espacées, plutôt que par une seconde halle opaque. | [02](before/04-05.jpg) · [03](after/04-05.jpg) |
| **05→06 · Filtration** | À la sortie du tri, la grande dalle et le sol nu dominaient. Le local filtrant, ses gaines à brides et trois cyclones encadrent la première matrice ; les intervalles restituent le jour. | [02](before/05-06.jpg) · **[03](after/05-06.jpg)** |
| **06→07 · Tension** | Avant la levée, le fond pâle mangeait le bord du tablier. Les tambours reliés par câble et la galerie fermée à droite cadrent la montée entre les silos. | [02](before/06-07.jpg) · **[03](after/06-07.jpg)** |
| 07→08 · Évents | Conserver la respiration du sommet. Des socles étagés masquent le bas du champ ; une batterie de récupération dessine la distance. Pas de nouvelle poutre devant la plongée. | [02](before/07-08.jpg) · [03](after/07-08.jpg) |
| **08→09 · Expédition** | On passait d’une tôle de glisse à un quai plat. Le tablier franchit maintenant une fosse de messagerie ; depuis le bas, les baies donnent sur des conduites et non sur le sol brut sous le circuit. | [02](before/08-09.jpg) · **[03](after/08-09.jpg)** |

Sur la vue appariée 05→06, le toit du filtre entre dans le haut du cadre mais ne coupe pas la vue sur la première matrice ; au 06→07, la galerie bleu-vert ferme le bord droit sans masquer le rotor. La lecture est plus discrète au 03→04 : depuis le centre, le portail 04 domine toujours le tambour latéral. Au sommet, le ciel et une ouverture sur le parc restent voulus. Il ne s’agit pas de transformer toutes les jonctions en tunnels.

## Décisions après inspection

- **Références.** Les planches [05](../../references/05.png) et [07](../../references/07.png) servent à juger les masses proches et les fonctions de ligne ; [09](../../references/09.png) reste le témoin de grille, non un prétexte à la refaire. Les six images `seedance-01` à `seedance-06` ont guidé l’anticipation des lèvres, les garde-corps et les vues alternées sur le parc. L’image Mac `xxxx.png` a servi à conserver le contraste *rouleaux bas / grand lit adjacent* du compacteur. Ni les références ni la capture Mac ne sont plaquées dans le jeu.
- **Ce qui n’a pas marché du premier coup.** Une entrée simplement élargie laissait encore les 66 bots sur le lit principal M6. Le ruban prélève maintenant en amont. Depuis le fond du premier prototype de Q9, on voyait une forêt de poteaux : les joues suivent maintenant le biais de la voie et découvrent un vrai local de canalisations. Un rayon touchait aussi le mur au débouché du quai : la joue extérieure a été reculée.
- **Contre-épreuve caméra.** Une trajectoire centrale sans intersection ne suffisait pas. Aux bords et en regard latéral, la caméra pouvait traverser la joue du nouveau canal. Le bras de poursuite se règle désormais sur **l’étage du pilote** uniquement dans ce croisement, et glisse à l’intérieur du corridor. Les entrées du joueur, son corps et la focale de course ne sont pas déplacés par cet ajustement.
- **Périmètre artistique.** Les coques, tambours, paliers, gaines et baies sont des maillages 3D originaux, groupés par appareil. Un seul nouvel atlas WebP de **195 752 octets** pour les émaux et diagrammes. Carcasses visibles de plus loin que les garnitures, détail de lit proche/lointain, témoins d’entraînement instanciés, mêmes matériaux d’atelier. Aucune retouche globale de brouillard, lumière, caméra, personnages, garage ou menus. Le seul ajustement du HUD concerne le texte de l’indicateur de voie existant : il ne demande plus de sauter sous le quai.

## Réception du jeu publié

**Ce que contient le lecteur.** Un clone GitHub neuf à `74970691e3ea1a085c483f85d8289b6071b3006a`, servi par **la commande Mac ci-dessus**, sans npm, fichier de travail, cache dans le dépôt ni `--preview`. Le [titre photographié](qa/titre.jpg) annonce `1739a2ea`. Les **104 ressources HTTP distinctes reçues** (49 482 108 octets, dont 17 GLB et le nouvel atlas) correspondent aux fichiers de Git. Les images `blob:` décodées depuis les GLB ne sont pas des téléchargements supplémentaires. Le JS **effectivement analysé par V8** est le bundle de 878 843 octets, SHA-256 `fcc99b50c9b32830070dc1517fca05936f7686f899853c0808fad3210bef1fbd`. Cinq requêtes de revalidation datées de 2031 : **200 avec les bons octets**, pas un ancien 304. [Reçu par ressource](qa/recu.json). Par rapport au [reçu du lecteur 02](../production02/livraison/lecteur.json), cela fait **une requête locale et 214 019 octets de plus** : 195 752 pour l’atlas et 18 267 pour le programme. Le film et les planches n’entrent pas dans le chargement du jeu.

Sur ce clone, clics Jouer → départ → flèche haut, **sans autopilote**, en Fluide par défaut sur ce GPU logiciel : départ à +10,6 m puis [entrée des presses](qa/lancement.jpg) à −62,09 m, 12 coureurs et 33 lots de géométrie de raccord en scène. Pour ce reçu HTTP, l’horloge du jeu est pilotée à pas fixe. Une seconde copie avec un cache npm neuf reconstruit **à l’octet** l’index, le bundle, le manifeste des 131 fichiers, les indices LOD et la nouvelle planche d’émaux ; elle reproduit aussi les fichiers d’essais de course et d’orbite. [Reconstruction indépendante](qa/reconstruction.json) · [Commandes détaillées](../../scripts/production03/README.md).

**Conduite sans horloge de test.** Autre profil Chromium neuf, 960 × 540, pas de remplacement de `requestAnimationFrame` ni de sélection manuelle du preset. Titre → garage → départ et flèche haut : la canette avance de +10,60 à −63,50 m, 4e au relevé (6,55 s **de jeu**). [Photo depuis la course normale](qa/natif/conduite.jpg) · [états avant/après](qa/natif/native.json). Ce parcours au clavier va jusqu’aux presses ; le film complet emploie l’autopilote et une horloge fixe.

**Paddock et résultats.** Les 24 textures d’emballage et 8 choix d’accessoire, options, flèches/W/Z, saut, dash, pause/reprise, redémarrage, records et audio (20 sons décodés) ont été éprouvés dans le navigateur. Trois courses : rangs joueur **3, 4 et 2**, sept checkpoints chacune, douze lignes de résultats et bouton *Rejouer* retournant sur la grille. L’écran de résultats s’ouvre après l’arrivée du joueur : le test qui attend les douze arrivées est celui de simulation ci-dessous. [Écran de résultat](qa/resultats.jpg) · [recette interactive](qa/browser-qa.json).

**Piste et règles.** Six simulations de 12 partants avec les six factions du joueur : **72 arrivées, 72 rangs attribués, 504 passages de checkpoint**, sans rang dupliqué au sein d’une grille. Les chutes existent encore (1 à 10 respawns selon la grille) ; l’arrivée la plus tardive est à 102,49 s. Les 42 combinaisons faction × portique gardent leurs scores, boosts et pénalités ; les dix réceptions express antérieures, le carton heurté ou sauté, l’aspiration, la reprise au checkpoint et le refus de contourner l’arrivée sont également testés.

**Au croisement exact.** À la même abscisse et la même station, **6,808 m entre les deux surfaces de roulement** : le test isolé relève deux passages du checkpoint 7 et deux rangs, sans choc ni aspiration à travers le tablier. Le contrôle sur le même étage sépare bien les deux corps ; douze chutes testées après ce checkpoint reprennent sur le tablier supérieur. Cet essai placé ne remplace pas les sept paires de concurrents en course ni les images de poursuite.

**Caméra et gabarit.** [7 168 rayons transversaux sur le décor installé](qa/field.json), à quatre hauteurs : zéro intrusion sur les lignes sondées (hors obstacles voulus). [7 776 poses d’orbite](qa/orbites.json), six silhouettes et les deux étages : zéro intersection du rayon corps–objectif avec les triangles du nouvel ouvrage et des lits ; distance minimale au point visé 1,12 m. En poursuite mobile sur le lecteur servi : **810 prélèvements grille→résultats**, puis **606** sur les six variantes dirigées, sans intersection mesurée. Les six conduites reviennent en appui sans respawn. En bas à Q9, il reste un garde-corps très proche **en périphérie droite** à l’entrée du biais ; le pilote et la voie restent lisibles dans la [bande de traversée](after/traversee.jpg). Ces rayons et images ne garantissent pas l’absence d’occultation pour toute manœuvre imaginable.

**Coût de la scène.** À pose et qualité Haute identiques, les huit couples de [compteurs de rendu 02/03](qa/charge.json) distinguent la charge géométrique des FPS. À la sortie du tri : **200 → 210** appels, 241 529 → 250 027 triangles. Au sommet : **296 → 309** appels. Au quai, le raccord le plus coûteux : **320 → 341** appels, 366 942 → 393 642 triangles (+7,3 %). Pas de nouveau passage de post-traitement ni d’éclairage plein écran.

**Temps mesurés, pas des FPS Mac.** Même machine à deux vCPU, Chromium 131 / ANGLE SwiftShader, profils neufs, tests 02 puis 03 exécutés seuls **après** le film. Viewport 848 × 480 ; tampon Fluide 751 × 425. Les lectures synchrones forcent la fin du dessin : médiane de trois mesures chaudes par point. Le test des callbacks est distinct (6 intervalles de chauffe, 20 retenus, vraie boucle `requestAnimationFrame` dans la première section).

| Mesure | Témoin 02 | Livraison 03 |
|---|---:|---:|
| Grille · Fluide · dessin synchrone | 611 ms | 723 ms |
| Seuil 05→06 · même œil · Fluide | 334 ms | 605 ms |
| Seuil 08→09 · même œil · Fluide | 387 ms | 553 ms |
| Poursuite · Fluide · intervalle des callbacks p50 / p95 | 833 / 900 ms | 967 / 1 100 ms |

**La 03 coûte plus cher sur ce moteur logiciel**, notamment à la sortie du tri ; ces petits échantillons ne démontrent ni la cause exacte ni un débit matériel. Le preset Haute a également été exercé (mesures et dimensions dans les relevés [02](qa/temps-02.json) / [03](qa/temps-03.json)). Ne pas confondre ces temps avec les dix images par seconde de jeu du film, ni avec une réception sur GPU Apple.

## À recevoir sur Mac

Seule la **02** a le feu vert humain. Pour la **03**, vérifier le badge du titre, conserver d’abord le réglage habituel et jouer une course à douze. Points particulièrement utiles : anticipation du ruban gauche avant M6, visibilité de la réception du saut E7 avec un rival, regard latéral sous Q9 et retour à droite sur le quai. Comparer aussi la fluidité à la sortie du tri et pendant la traversée des quais. Le [témoin 02](checkpoint.md) reste accessible ; **aucune fusion dans `main`**.
