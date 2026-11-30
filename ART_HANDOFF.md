# Production 12 · Lire avant de décider

[Prises de jeu 10 / 11 / 12](review/production12/index.html) · [compromis et priorités de lecture](review/production12/politique.md) · [retour demandé au directeur artistique](review/production12/mac.md). **Maîtres, imprimés, architecture, géométrie de course et cinématiques physiques inchangés** ; source du lecteur `7681c9bf`. Conserver la 10 pour la direction artistique et la 11 pour la référence de coût. Ne pas déclarer les profils équivalents à partir d’une miniature ou du seul F8.

# Transmission atelier · Production 10

[Maître de film et outillage](blender/production10/README.md) · [Banc des expositions](review/production10/laboratoire.html) · [inventaire interface](review/production10/interface.md). Toutes les prises « après » sont faites dans le lecteur WebGL, pas dans Blender. Les portraits alpha à l’intérieur du menu sont au contraire des tirages des GLB, pas une photographie de l’écran.

# Production 09 — La Manufacture

**Lecteur :** `7359edc`, source affichée `33273953`. [Jouer](README.md) · [épreuves et films](review/production09/README.md) · [maîtres et recettes](blender/production09/README.md) · [bancs et provenance](scripts/production09/README.md). Reprendre 08 via `production-08-matiere-et-propulsion`, sans écraser son dossier.

- **Pièces et impressions** : intervenir dans `matrices.py`, `outils.py`, `fixations.py` ou les maîtres éditables. `estampes.py` travaille à l’échelle développée avant passage aux UV. Régénérer les index **depuis les GLB correspondants**. Les accessoires se montent au même endroit au paddock et en course ; vérifier la prise réelle et le centrage de la caméra après modification, pas seulement les boîtes englobantes.
- **Fabrication et lumière** : `PressShop`, `WorkingCells`, `SortingHead`, `Stock` et `Campus` habillent les bâtis à leurs coordonnées de travail. `Fabrication.millFinish` décode la carte RGBA d’atelier. Préserver le dessin de la voie et les silhouettes en Fluide, ne pas ajouter un maillage visuel au solveur.
- **Gare** : `ArrivalHall` appartient au dernier secteur. La cellule photo est à −1 335 m, les retours chargés sont hors piste. `ack()` est commandé par le véritable événement FINISH. Préserver la fenêtre entre la pancarte ARRIVÉE, le message de tri et l’enseigne EXPÉDITION.
- **Propulsion** : `SlipstreamLens`, `ArcadeCamera`, `PressureWake`, `RacerEntity`. La déformation de projection et la traîne sont visuelles ; ne pas allonger les impulsions pour imiter le film. Vérifier régime, Maj, tri, retombée et l’option Mouvement réduit au clavier. Le retour de la régie ne doit laisser ni zoom de plan ni sillage sur le titre.

**Repères à conserver pour la prochaine passe.** Les planches 02–04 du [dossier de références](references/README.md) servent à juger la reconnaissance des six silhouettes et la hiérarchie numéro/faction. Pour les ateliers, comparer 05/07 et les vues Seedance aux *photos au volant*, pas seulement aux gros plans ; distinguer un outil lisible d’un détail qui devient du bruit sur le convoyeur. `boost.png` oppose un pilote net à des bords en mouvement : la preuve de jeu est le [passage au tri](review/production09/cinema/tri.mp4). L’identité de 01/06 et la grille de 09 ne sont pas des textures à coller sur les machines.

# Production 08 — Matière et propulsion

**Reprise :** `production-07-lignes-jumelles` (`7c6ac195`). **Source du jeu :** `d0083996`. **Lecteur :** `4efa968b`. [Lancer sur Mac](README.md) · [salle des tirages](review/production08/README.md) · [sources Blender et recettes](blender/production08/README.md). Ne pas revenir à l’arène initiale pour modifier un asset : les volumes et les timings 07 restent la référence physique.

### Comment reprendre un département

- **Emballages / imprimerie.** Les sept `.blend` sont dans `blender/production08/masters/`. Les six corps et les sept accessoires sont les pièces *effectivement instanciées* par `AssetLoader`/`Racer`, pas des doublures de présentation. `emballages.py`, `equipements.py`, `tampographie.py` et `finition.py` sont éditables. Face/dos et flancs distincts, 24 numéros et décors conservant les sélections d’origine. Le premier tirage de studio a conduit à rectifier le périmètre UV du flacon/pot, condenser les chiffres sur la bande du bocal, varier les formes de grains et approfondir les soufflets.
- **Matières.** L’encre modifie localement la rugosité ; la laque, le PEHD, le papier, le verre épais et les soudures ne partagent pas le même fini. Verre clair à incidence rasante dans le bocal ; coque verte teintée à la bouteille, sans recalcul de toute la scène par réfraction. Les sources de films sont des formes imprimées, pas des lumières ou photographies peintes dans la couleur. `FieldDetail` garde les profils et partage les attributs entre deux flux d’indices. Le mode Fluide simplifie davantage les surfaces de l’usine.
- **Usine / éclairage.** `Toolmaker.ts` assemble guides, lèvres, manomètres, fourches et flasques, en local sur les axes de `WorkingCells.ts`. `SortingHead.ts` traite le joint, l’amenée et la pince ; `LineBeds.ts`, les paliers ; `Stock.ts`, les arêtes et plis ; `ProductionLine.ts`, les portillons, boîtes d’entretien et ventilations hors voie. Les ajouts restent dans les lots des mécanismes ou sur l’horloge de l’usine. Lavis métallique directionnel, gomme, kraft et thermolaquage dans l’atlas normal de `millFinish`. L’accroche au sol et la lumière chaude/ciel froid sont réglées dans `Engine`/`ContactLighting`, pas par un filtre sur les captures. Les grands halls et la topologie ne sont pas remplacés.
- **Mouvement.** `PressureWake` retient 24 positions du trajet : cinq rubans de largeur différente, une tuyère chaude et une enveloppe. Les étincelles/ronds de contact restent distincts du déplacement. `SlipstreamLens` prélève le tampon couleur résolu sur le GPU (4 ou 8 prélèvements de traînée), protège le centre et ne touche pas au DOM. À zéro ou en mouvement réduit, pas de copie/dessin de cette passe. Dans `Racer`, pas d’écriture aux vitesses physiques : angle par emballage, enroulement, ressort de réception, torsion/compression selon la matière. Dans `ArcadeCamera`, avance latérale, lecture de pente, impulsion, relâchement, dégagement des outils et garde angulaire de la silhouette. Mesurer aussi les orbites à fond ; une vue sans intersection peut néanmoins perdre le joueur par le bas du champ.
- **Régie.** `InspectionDesk` prête la pose de la perspective à la régie et possède une vraie seconde lentille orthographique. La hauteur de l’œil n’est pas la taille du plan. `O` seul demande le cadrage du site. Une vue verticale ne doit pas emprunter la reconstruction de profondeur perspective du post-traitement Haute. `H` ne cache pas l’installation et `R` restitue le pilote garé.
- **Son.** `AudioManager.propulsion` et `toolStroke` utilisent le bus effets existant ; chirps d’avertissement et décharge mécanique ont des rôles différents. Pas de piste musicale supplémentaire ni de changement du mixeur de l’utilisateur. La prise de timbres est séparée des films cadencés muets.

**Références utilisées :** 02/03/04 pour les personnages et les impressions, 05/07 et six Seedance pour l’usine et ses matériaux, 09 pour la grille, `boost.png` pour la lecture du sillage et du mouvement, 01/06 pour l’identité. Il n’existe pas de planche `08.png` dans le dépôt. Aucune référence transformée en texture de jeu, aucun achat ni transfert d’art à un service externe. Méthode de production locale : inspection des planches, modélisation paramétrique, vrais tirages en jeu, retour sur les défauts et essais de régression. **Ni prestataire indépendant, ni avis humain sur Mac revendiqués.**

## Archive — Production 07 — Lignes jumelles

**Portée :** prises Mac 20–23, avec 20/22 sur la même sertisseuse. [Manifeste par prise](review/production07/manifest.json) · [dossier visuel et notes de dégagement](review/production07/README.md). Dupliquer l’assemblage et sa course, jamais étirer le plateau. Aucun nouvel art tiers. Conserver les trois paires, leurs cycles indépendants, les appuis dégagés des halles, du rail logistique et des portiques. Commandes de vol et de plan **en inspection uniquement** ; le plan est le monde réel vu au nadir, avec sa machinerie. Archives ci-dessous.

## Production 06 — Dernier réglage de piste

La référence de localisation est le PNG numéroté du **playtest Mac**. Ce ne sont pas huit nouvelles planches de direction artistique. [Correspondance 12–19](review/production06/manifest.json) et [lecture du tour](review/production06/conduite.md). Garder matériaux, réflexions, architectures et personnages 05 ; changer l’action sur la piste.

- `finalStations.ts` installe les postes à la hauteur du lit ; `sequenceBook.ts` porte le déplacement du verrou et la recoupe de la dépileuse basse. Le calibre possède deux touches graduées et un passage réellement évidé. Vérifier leur tranche et la traverse, pas seulement l’origine du modèle.
- La navette gauche, le verrou droit et le pad central de la **17** sont trois objets distincts. La tangente libre au sommet et la diagonale du courrier sont des lignes à essayer gaz ouverts. Ne pas les « densifier » en rebloquant les relances.
- **Options → MODE DEBUG / INSPECTION** : arrêter la ligne, en faire le tour sous le tablier et cacher la fiche pour les prises. Les vues Mac et les JPEG de contrôle ne sont jamais chargés comme textures du jeu.

# Archive — Production 05 — Cadences croisées

**Le geste d’abord.** Une même galerie doit changer de lecture entre son entrée et sa sortie. Ne pas remplacer les charges par des caisses de couleur ou repeindre les sols : les cartonnages et leurs flancs, fentes, rabats et mandrins sont du stock physique ; les fûts, flasques, durites et tiges gardent leur langage d’atelier. L’ajout graphique est un atlas local de seize plaques d’équipement. [Feuille des douze combinaisons](review/production05/parcours.md) · [caméra, films et réserves](review/production05/README.md).

- `src/config/sequenceBook.ts` installe le poste à la cote du véritable lit. `workPose` entraîne les pièces, la prévision des conducteurs et les contacts ; `crossRoll` donne la vitesse **et** le déplacement du rouleau transversal. Ne pas dissocier leurs horloges.
- Une machine de transfert a un plateau, une charge et un entraînement **sous** le lit ; une presse ou un pendule se lit en profil. Les passages dans les lisses doivent correspondre à la hauteur du stock. Les galeries en ciseaux ont deux niveaux occupés : la dépêche du dessous ne frappe pas le quai du dessus.
- Les joues latérales de la pointe finale ont une cote de pied dans les données du tablier. Garder leur face et leur réponse physique ensemble. Tester l’entrée **de côté, plus bas que le tapis**, pas seulement le saut par-dessus.
- Les extensions de la recette 03 et le réceptacle du balancier 06 sont des trajets de récupération réels. Ne pas y réinstaller un pilier. Les plaques et films du dossier `review` ne sont jamais des dépendances du joueur.

---

# Archive — Production 04 · Postes en mouvement

**Titre du jeu : `PRODUCTION 04 · 4743b677`.** [Lancer](README.md) · [registre d’art et de jeu](review/production04/README.md) · [feuille de marche](review/production04/plan-de-course.md) · [témoin 03 reçu sur Mac](review/production04/checkpoint.md).

### Construire autour du geste

- **Poussoir** : carter et bloc moteur immobiles sur massif ; deux tiges rentrent côté extérieur. La semelle mord une ligne, jamais tout le tablier. La lisse supérieure reste continue au-dessus du passage des tiges.
- **Presse** : les deux joues ouvertes en C laissent voir la route. Fonte crème, traverse émaillée, tiges chromées, semelle sombre, accumulateur et flexibles. La courte descente de préparation précède le coup ; maintenir une rive de dépassement. **Balancier** : deux flasques sur palier, sangles et tambour à jantes, masse identifiable au bout de l’arc. Ce ne sont pas deux variantes d’une caisse rayée.
- **Tri robotisé** : peignes et pinces ne racontent pas le même geste. On saute le bout du premier, pas son montant ; on passe *sous* le retour du second. Les bielles joignent les véritables paliers dans le virage. Le colis de transfert fait partie du volume de contact.
- **Galeries et expédition** : ne pas déduire la vitesse d’un motif qui défile. `drumDrive` donne à la fois la vitesse du sol et sa primitive pour les UV. La vanne affleurante ne fait pas trébucher. Préserver le tiroir de réception et les deux galeries : ils évitent que la pénalité ordinaire soit un retour de 100 m.
- **Soufflage** : le diffuseur V7 est boulonné sur un plénum descendant jusqu’au massif. Les quatre autres anciens ventilateurs à sphères ont aussi été remplacés ; les deux turbines de descente conservent leur rotor dans une volute avec fondation. Le vent traversier V7 et le rotor de piste ne sont pas des ornements et restent en service.
- **Matière** : modification des lits de course, pas de l’exposition générale. Les plaques de pesée, tôles de quai, grilles et joints d’emboutissage ont des valeurs différentes. Le poli n’est pas uniforme ; les bords usés, joints creux et semelles caoutchouc ne réfléchissent pas comme les fûts en alu. Ne pas ré-éclairer les emballages ou changer le paddock pour embellir une photo de piste.

### Où intervenir sans casser le jeu

`src/config/shiftWorks.ts` — postes, horloge, sections occupées et cabestans. `sorterCycle.ts` — portée, cinématique des deux familles de bras et enveloppes d’outil. `world/mill/WorkingCells.ts` et `SortingHead.ts` — fonderie, intégration, entraînements et pièces mobiles ; `blender/production04/enamels.py` — plaques imprimées. `ArenaPhysics.ts` et `TrackNavigation.ts` partagent ces données ; ne jamais régler une collision à l’œil sur une autre sinusoïde. `camera/ToolClearance.ts` ne raccourcit que la perche caméra, jamais la trajectoire du pilote. Son échantillonnage ne remplace pas la physique.

La revue distingue **planche appariée**, **vue de maintenance**, **banc volontairement initialisé** et **course partie de la grille**. Les résultats de six grilles et d’un Chromium logiciel ne sont ni une réception artistique indépendante ni un test 1080p/60 sur le Mac du directeur. Rejouer notamment le G4, le battant, le quai supérieur et les départs du sprint au clavier sur le matériel cible. [Limites et mesures détaillées](review/production04/README.md).

---

# Archive — Production 03 · Raccords de ligne

**Source affichée : `1739a2ea`. [Carnet 03 et mesures](review/production03/README.md) · [coupes des trois appareils](review/production03/profils.svg) · [lancer le lecteur publié](README.md).** La base Mac `258e1ab` est conservée. Les presses, les ateliers réussis, les emballages et le paddock ne sont pas à refaire.

- Les seuils ont des fonctions différentes. `src/world/mill/JunctionWorks.ts` fabrique notamment la trémie bifide, le magasin de palans, le sas et la filtration. Grandes carcasses d’abord ; garnitures et décalcomanies groupées séparément. Ne pas remplacer les fenêtres sur le travail des machines par une brume ou une paroi continue.
- La géométrie de voie, les garde-corps, la recherche du sol et la navigation lisent la même abscisse transversale `deckCenterAt`. Conserver la cote de la voie de messagerie : le checkpoint 7 admet les deux niveaux, tandis que le respawn commun reste sur le tablier.
- `JunctionReading.ts` compare l’approche, le temps de passage, la file, l’exposition et le saut. Il infléchit une recherche de **trajets réalisables**, pas les vitesses des personnages. Régresser sur les bandes de contact de `scripts/production03/traffic.ts`, sans confondre planification et arrivée sur le bon lit.
- La nouvelle course de caméra est locale au quai. Vérifier aussi ses **bords** et un regard latéral, pas seulement le milieu du couloir. Aucun changement global au post-traitement. L’atlas de stations est reproductible via `blender/production03/wayfinding.py` ; les coques et pièces formées sont des maillages procéduraux originaux. Rien à télécharger à l’exécution.

---

# Archive — Production 02 · La piste dans l’usine

**Lecteur publié corrigé : `c90de11`, source affichée au titre `db413ce1`. [Incident de livraison et vérification visuelle du lecteur](review/production02/livraison/README.md).** Les mesures de production ci-dessous sont historiques : **version des planches : `b02014963cb24db968c621f6636b32072fb72da0`. Témoin : `d52ba7805d3f4f6b14b1a10a55488d9c242fc281` (passe 11).** Le dépôt contient le jeu, ses sources, ses générateurs d’assets et les preuves de cette passe. Le commit de recette qui suit ce checkpoint n’altère pas le bundle. Livraison sur la branche `arena/8ffc9ed8-pack-attack-arena`, PR n°1, sans fusion dans `main` et sans nouveau ZIP.

[Jouer depuis GitHub Desktop](README.md) · [Visite par secteur, détail des prises et film](review/production02/README.md) · [Plan et coupe](review/production02/plan.svg)

## Décision de production

Dans le témoin, la presse PC‑02 et le cyclone CY‑03 se lisaient bien, mais les mêmes tabliers opaques et traverses revenaient sous les roues du départ jusqu’aux quais. Le bas des machines influençait peu la silhouette du parcours. La correction a porté sur **ce que le coureur traverse et ce qui le porte**, pas sur une nouvelle image de menu ou une caméra plus flatteuse.

| Secteur | Construction et conséquence en jeu | Repère de direction |
|---|---|---|
| 01 · Grille | Arche, paire de bras, groupe des emballages, rampe et cadrage conservés. Le changement de site est visible à travers l’ouverture, pas à la place de l’arche. | Planche officielle 09 |
| 02 · Chicane | Le tablier devient le plateau inférieur de presses à tirants et accumulateurs. Semelles et amortisseurs usinés remplacent les boîtes pleines ; les côtés restent ouverts pour lire le prochain obstacle. | 05 / 07, Seedance 02 et boost |
| 03 · Répartition | Rouleaux transversaux, bande centrale, convoyage inférieur et reprise montante se croisent. La marchandise sur la ligne de course est jumpable ; celle qui circule à l’extérieur ne bloque pas le joueur. | Seedance 01 / 04 / 05 |
| 04 · Levage | Poutres cintrées, suspentes, chemins de roulement et treuils. Le caillebotis laisse voir la reprise sous le tablier ; les vraies traversées font appel à la navette ou au vérin. | 05, Seedance 03 / 06 |
| 05 · Lecture | Quatre manipulateurs en piste, cellules latérales sur bancs, plaques de pesée, voie à rouleaux et coffrets optiques. On voit l’outil tourner avant le franchissement des trois ouvertures de tri. | 07, Seedance 03 / 05 / 06 |
| 06 · Compacteur | Quatre matrices portées et coulisses latérales. Une bifurcation dans le lit lui-même offre le passage continu à droite ou la reprise motorisée décaissée à gauche. | Seedance 04 / 06 |
| 07 · Ascension | Les éléments de la chaîne d’entraînement remontent entre les silos, leurs cônes de vidange et le pesage aérien. Le saut du palier existant reste possible. | 05, Seedance 01 / 02 |
| 08 · Plongée | Goulotte en tôle à bords relevés, déflecteurs élastiques, charpentes et toits immédiatement en contrebas ; bassins, stock, grues et reliefs éloignés bougent en parallaxe. | 05 / 07, boost |
| 09 · Quai | Bord de quai à rouleaux, auvents, palettes, trois chariots élévateurs animés et voies de réception. Le damier est limité à la ligne de chronométrage. La tribune ferme la perspective au-delà de l’arche. | 07 / 09, Seedance 04 |

Les numéros renvoient aux planches fournies ; aucune planche 08 officielle n’a été inventée. Les références restent des entrées de travail, pas des images projetées pour simuler un bâtiment.

## Sources à reprendre

- [Outillage Blender](blender/production02/build_toolroom.py) → `toolroom_02.glb` : 18 pièces en repères locaux, 40 636 triangles dans la bibliothèque complète, 2 600 988 octets. Deux cinématiques de bras (mors parallèles / ventouses), fûts tournés, bielles, flexibles, articulations, vérin télescopique, amortisseur H2, butée basse CV, déflecteur D8, répartiteur à quatre pales et réducteur. Les bras de la **grille** utilisent toujours les modèles dédiés. [Assemblage/IK](src/world/RobotArmRig.ts) : les quatre poignets de piste sont résolus depuis la cible de collision de la simulation, avec la courbure du circuit, et non animés par un clip indépendant.
- [Imprimerie](blender/production02/print_shop.py) → atlas local 2048 × 1024 et table de finition linéaire 64 × 32. Le [gabarit de fabrication](src/world/mill/Fabrication.ts) combine couleur de pièce, faces imprimées, UV de grain et réponse rugosité/métal. Les [colis](src/world/mill/Stock.ts) ont des parois, chants, rabats, liner et variantes fermée, cerclée ou ouverte à mandrins. Pas de decal sourcé sur Internet. Le PC‑02, le CY‑03 et les matériaux de personnages de la passe 11 sont réutilisés.
- [Lits de piste](src/world/mill/LineBeds.ts), [entraînements](src/world/mill/DriveChains.ts), [ligne principale](src/world/mill/ProductionLine.ts), [étage inférieur](src/world/mill/Subworks.ts), [campus](src/world/mill/Campus.ts) et [parcelles/canaux](src/world/mill/Estate.ts). Surfaces de roulage calculées dans le repère des sections ; halles, cours et bassins en coordonnées monde. Les pièces répétées partagent leur géométrie ; les marques de rotation et barrettes des lits sont instanciées. Le flux décoratif hors piste est cyclique : ce n’est pas une simulation de manutention avec prise et dépose de chaque colis.
- [Contrat de parcours](src/config/courseData.ts) : la bifurcation S6 remplace une portion du tablier, sans seconde représentation physique privée. Aire d’entrée à −689 m ; voie principale 12,90 m, dérivation 3,40 m centrée à x = −6,80 m, palier à y = 8,96 m ; raccord à −710,80 m. Le planificateur des bots et la physique lisent les **mêmes** surfaces. Les vides millimétriques entre caillebotis/rouleaux ne sont pas des trous dans lesquels doit tomber la capsule du joueur.
- Les six silhouettes, 24 skins, huit sélections d’accessoires, contrôles, IA, tri, reprise, score et caméra de poursuite ont été conservés. Pas de téléporteur ou de correction des résultats pour faire réussir les tests.

**Régénérer** depuis la racine, dans un checkout de travail (pas nécessaire pour jouer) :

```sh
npm ci
blender --background --python blender/production02/build_toolroom.py  # Blender 4.3
python3 blender/production02/print_shop.py                           # Pillow + NumPy
node scripts/build_field_lods.mjs
npm run compile
npm run test:race
```

La réduction d’indices conserve positions/UV/normales du GLB ; l’outillage seul passe de 40 636 à 5 477 triangles au loin. L’index partagé **pour les dix modèles** mesure 348 108 octets. Les lits procéduraux et les silhouettes du campus ont leurs propres simplifications. Les ateliers hors champ ne font pas tous avancer leurs instances à chaque image ; leurs poses dépendent du temps de course, pas du nombre d’images écoulées en visibilité.

## Recette sur le jeu livré

- Clone indépendant récupéré sur GitHub, propre à `b020149`, servi en HTTP sans installation de `node_modules` dans ce clone. Aucune erreur JS, console ou ressource HTTP en échec dans la recette navigateur. Le [test du carnet et du lancement local](review/production02/qa/carnet.json) ne relève aucune requête HTTP hors de l’origine du serveur. Une reconstruction séparée depuis l’arbre Git avec `npm ci` puis `npm run compile` a reproduit **octet pour octet** le bundle de 860 374 octets, SHA‑256 `0106663781e18fce679185d836400e744ecf60ef4aef0505520256f941894e5b`. Le sidecar d’indices est également reproductible (`81f6fc9f…b9d0b`).
- [Simulation complète](review/production02/qa/race.jsonl) : graines 2026–2031, une faction joueuse différente par graine ; **12 arrivées, 12 rangs uniques, 84 franchissements de checkpoint dans chacune**. Médianes des bots de 81,48 à 87,34 s. Les 42 couples portique/faction, saut et contact du carton, aspiration, reprise au checkpoint et refus d’arrivée contournée passent. Les dix connexions express testées ont un décollage et un atterrissage réels. Les deux branches S6 passent sans respawn (test local en entrée, 1,80 s / 2,00 s). **Aucun pilote automatique des six graines n’a touché le palier inférieur** ; il ne faut pas en déduire que l’IA exploite spontanément ce raccourci.
- [Navigateur](review/production02/qa/browser-qa.json) : interactions DOM/souris/clavier, six factions, contrôle effectif des 24 wraps sur le mesh et huit choix d’accessoires, 12 coureurs, relecture, pause, reprise, options, touches AZERTY/QWERTY, saut, dash, menu et garage portrait. Contexte audio actif, **20 buffers décodés**, musique de course en lecture. Trois courses jusqu’aux résultats de la joueuse : faction 01, 80,88 s / 7e ; 03, 79,52 s / 5e ; 06, 78,45 s / 2e. Les résultats navigateur peuvent s’afficher avant l’arrivée du dernier bot ; les 12 arrivées complètes sont contrôlées dans la suite de simulation.
- [Dégagement](review/production02/qa/site-survey.json) : 196 groupes inspectés (y compris LOD et réalisations antérieures), **1 669 sections, 6 676 rayons, zéro intersection** avec le décor contrôlé. Inclut les poses centrale et extrêmes des plates-formes. Une première version touchait le coffret optique 4 à trois stations et quatre hauteurs ; il a été écarté puis le relevé a été refait. Échantillonnage fini, pas une preuve continue pour tous les angles de caméra.
- [Inspection géométrique, trajectoires et ressources](review/production02/qa/inspection.json) · [observations avant](review/production02/before/observations.json) / [après en course](review/production02/after/observations.json) / [reprises comparées](review/production02/matched/observations.json). La visée coureur → caméra ordinaire passe **827** contrôles à 10 Hz sans rencontrer les nouveaux ouvrages testés. Quatre bras × 72 poses : l’écart entre le point de travail du poignet et la cible physique reste inférieur à 0,001 m. Sur 36 instantanés, aucun écart de position aux centres des 11 transferts et des deux tables ni de phase des dix rotors. Ce test ne suppose pas qu’un collider décrit chaque vis d’une machine. Deux approches depuis la grille, commandées à partir de −662 m, donnent à la station −702 m une canette au sol à **8,96 m à gauche contre 10,35 m à droite**, sans respawn. Les vues d’atelier ne remplacent pas ces prises de course.

## Coût réellement observé

Linux, 2 vCPU, Chromium 131, ANGLE **SwiftShader** (pas de GPU physique). HTTP local, premier accès `ready` en **7,21 s**, une mesure et non un budget réseau. Pendant le passage de la chicane en Fluide, 20 intervalles RAF après six de chauffe : **p50 850 ms, p95 933 ms**, 1,30 rappel/s, 288 appels et 300 428 triangles en moyenne. Même protocole historique passe 11 : 700 / 767 ms et 1,41 rappel/s. Sur les douze cadrages comparables en Haute, moyenne non pondérée : **471 → 385 appels, 438 705 → 538 784 triangles**. Le nouveau champ soumet moins d’appels, mais plus de géométrie ; ce n’est **pas** un gain de cadence démontré.

| Grille, trois rendus synchronisés par lecture d’un pixel | Appels | Triangles soumis (passes incluses) | Temps min–max |
|---|---:|---:|---:|
| Fluide · buffer 751 × 425 | 329 | 258 876 | 605–627 ms |
| Haute · buffer 848 × 480 | 487 | 1 028 089 | 5 801–5 846 ms |

Ces temps logiciels ne conviennent pas à une course en temps réel et ne mesurent pas les FPS sur Mac. **Aucun chiffre de VRAM du pilote n’a été mesuré.** L’inventaire fourni distingue octets de réponses HTTP, tableaux de géométrie référencés, estimation RGBA8 à mip zéro et compteurs Three.js : ni ceux-ci ni la taille Git ne sont interchangeables avec la mémoire GPU.

Dans un contexte de navigateur neuf sur le clone (cache du système non purgé), **103 ressources HTTP locales, 49 267 526 octets** de corps de réponse (`Content-Length`, en-têtes exclus), y compris les ressources demandées jusqu’à la course et aux prises. Les trois GLB les plus lourds restent les bras de grille (8,22 Mo), les terrasses (7,92 Mo) et l’arche (7,56 Mo). À la grille en Haute : 99 342 902 octets de tableaux géométriques distincts référencés, et 242 311 272 octets théoriques pour 146 sources d’images 2D à 4 octets/pixel avant mipmaps. `renderer.info.memory` rapportait 278 géométries et 97 textures, **des compteurs d’objets**, pas des octets. Ces périmètres diffèrent : ne pas les additionner comme une mesure de VRAM.

## Relecture de direction et décision restante

- **À garder :** les suspentes et les ombres sous les grilles de levage, la différence de niveau au compacteur, la présence des outils latéraux au tri et le cadre plus précis de l’arrivée sont visibles sans arrêter la course. La silhouette du joueur et l’arche de départ restent les repères de lecture.
- **Compromis visibles :** au tri, le bras central peut masquer momentanément une partie de l’enseigne optique. Les barres fines de la galerie peuvent scintiller en mouvement. La plongée gagne plusieurs plans mais conserve des toits simples et un horizon plus diffus que la planche 09. Les cartons et les fourches se lisent mieux près de la caméra que dans le peloton. Le cadrage protégé n’a pas été resserré pour imiter les gros plans Seedance.
- **À valider par un pilote humain :** repérer la reprise à gauche sans connaître le plan ; distinguer tri optimal et optique à vitesse de dash ; juger cadence, latence et confort sur un navigateur accéléré et sur la machine cible. La recette automatisée est passée ; elle ne constitue ni une réception artistique humaine ni une certification de fluidité matérielle.
