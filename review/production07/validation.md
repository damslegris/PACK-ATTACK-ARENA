# Ce qui a été vérifié

**Programme testé :** `d924d034`. Lecteur compilé sur GitHub : `b6cd001`. Distinguer les quatre prises placées pour la comparaison, les traversées physiques placées, les courses libres de simulation et les commandes réellement envoyées au navigateur. On ne compte pas une prise posée comme un évitement en course.

## Implantation et contact

- [53 cellules et quatre manipulateurs](qa/organes.json) : comparaison des poses du dessin et du solveur à 120 instants par organe. Écart maximal inférieur à **8,1 × 10⁻¹⁴ m**. En course navigateur : **1 573** visées pilote/caméra contrôlées, **0** obstacle interposé sur l’échantillon.
- [54 gabarits pour les six outils](qa/gabarits.json) : volumes de course, volants/suspentes, montants, massifs jusqu’au niveau de service, consoles, centrale et émail confrontés aux triangles externes construits. Aucun recoupement détecté dans ces gabarits. Le plancher portant l’outil et les traits de peinture ne sont pas des obstacles. Le [contrôle transversal de 229 installations](qa/site.json) donne **0 intersection sur 8 120 rayons** au-dessus des tabliers. Les deux contrôles complètent la lecture des vues de conduite et de la plongée ; ils ne prouvent pas que tout point du décor est exempt de contacts décoratifs.
- [Banc commun humain/IA](qa/contact.json) : même état, même entrée, même réponse au contact, en dehors de l’outil et en phase ouverte. Pour la paire de volants, les [approches dynamiques](qa/paires.json) donnent jusqu’à **10,7 m/s de vitesse latérale** et **5,65 m/s vers le haut** après un choc : le pilote perd de la vitesse dans l’axe et peut être expulsé de sa ligne. Pas d’éjection artificielle garantie vers l’abîme. La reprise utilise le même solveur que pour l’humain.

| Paire | Approches placées | Ligne médiane au sol | Touches latérales G / D sur 32 phases chacune | Impacts rivaux G / D en grilles libres |
|---|---:|---:|---:|---:|
| Convoyeurs (21) | 160 | 32/32 sans impact | 13 / 11 | 1 / 2 |
| Déchargement (20 et 22) | 96 | 32/32 sans impact | 10 / 10 | 2 / 2 |
| Dernier tri (23) | 96 | 32/32 sans impact | 11 / 11 | 1 / 6 |

Les deux matrices d’une paire ne sont jamais toutes deux à hauteur de capsule sur **720 positions de cycle**. En retranchant le rayon du pilote, le couloir médian garanti entre matrices est large de **6,68 m** au déchargement et de **6,93 m** au dernier tri. Les **96** traversées du quai rejoignent son pad, et les **96** du dernier tri rejoignent la bonne porte après le poste (48 de chaque côté). Les essais incluent des relances au dash. Les 20 m entre axe des matrices et axe des portes représentent **1,59 s à 12,6 m/s**, environ **0,86 s à 23,2 m/s** : la décision se lit déjà avant le plateau. Pas d’attente scriptée. [Détail des passages de chaque rivale et rival](qa/course-07.jsonl).

## Course et régressions

- Graines **2026–2031** : six grilles de douze, **72 arrivées**, douze rangs distincts par course, **504 checkpoints** franchis dans l’ordre. Dans ces six simulations, le pilote témoin utilise l’IA. Les deux tours au clavier ci-dessous utilisent au contraire des touches envoyées par le banc de test, sans activer l’IA du joueur. Les sept portes × six factions donnent **42 issues conformes**. Y compris tri optique, récompense correcte, feedback et malus de vitesse de **32 %** pour une mauvaise destination. Aspiration, pad, saut, relance, reprise au checkpoint, impossibilité de finir sous la piste et échec du témoin « seulement avancer » sont testés.
- **66 rivaux suivis** : médiane d’arrivée **79,829 s**, P90 **87,133 s**, maximum **100,942 s** (06 : 79,921 / 85,492 / 93,025 s). **308** impacts et **4** reprises hors-piste contre 300 / 3 en 06. Aucune des quatre pertes n’est à un des trois postes corrigés. La queue du peloton est plus dispersée sur cet échantillon ; la vitesse de base et l’IA n’ont pas été modifiées pour la resserrer.
- En galerie : **15 / 39 / 12** rivaux à gauche / au centre / à droite à 366 m. Expédition : **30** passages bas, **36** hauts à 1 167 m. **18** dépassements entre rivaux observés après 1 287 m, dont **4** après 1 320 m. Les choix ne se réduisent pas à la voie centrale. [Bilan comparé 06/07](qa/bilan.json) · [lignes](qa/lines.json) · [reprises](qa/recovery.json) · [pilotes](qa/pilotes.json) · [essais et duels](qa/trials.json) · [72 traversées 06 rejouées](qa/traversees.json) · [7 776 visées d’orbite](qa/orbit.json).
- **Chromium, touches du navigateur, un départ jusqu’à l’arrivée.** [Championnat](qa/course.json) : 108,083 s, P12, 7 checkpoints, 3 tris optimaux, 8 pads, 22 sauts, 16 chocs, 54 dashs, 1 reprise à l’entrée de l’expédition. [Solo](qa/solo.json) : 108,417 s, 7 checkpoints, 3 tris optimaux, 11 pads, 23 sauts, 11 chocs, 1 reprise après le raccourci central à l’approche du sprint ; aucun dash, adversaire, résultat officiel ni enregistrement. Le solo peut recommencer par secteur après la ligne. À 14,533 s puis à 15 s, le balancier gauche frappe le pilote solo ; [le film](impacteurs.mp4) montre la perte de vitesse, le saut et la reprise, à partir de 2,5 s. **Ce ne sont pas des chronos de test humain sur Mac.**
- [Interface et trois courses navigateur](qa/navigateur.json) : six factions, 24 habillages vérifiés sur les meshes, huit choix d’accessoire, menu/garage, options, aide, pause, reprise, classement, replay, audio (20 buffers décodés). [Exemple de résultats](resultats.jpg). [Conduite native](qa/course-native.json) : horloge et clavier du navigateur sans substitution de joueur.

## Caméra : épreuve séparée de la course

Les deux plans généraux sont calculés sur l’enveloppe des **installations réelles** (environ **735 × 632 m**), pas sur le pilote, un fond photographique ou une miniature de la piste. La vallée et le disque d’horizon ne diluent pas le cadrage. La limite de visibilité liée à la station est levée pour les outils, chaînes, lignes de fabrication et raccords. Les halles complètes, et non leurs silhouettes lointaines, sont présentes en vol. Le découpage géométrique par le champ de la lentille reste actif. La course normale conserve ses seuils et sa brume habituels.

- [Épreuve de vol en qualité haute](qa/survol.json) : **53 cellules visibles sur 53** en perspective et en plan. Les huit coins de l’enveloppe entrent dans le champ sur les deux axes. Vue générale oblique à Y **265,3 m**, verticale exacte à Y **709,5 m**. Vecteur de vue au nadir `(0, −1, ≈0)`. Translation au clavier et à la souris, variation d’altitude sans rotation, retour au regard précédent.
- Montée jusqu’à Y **2 821,5 m**, entrée au centre d’un plateau, passage à Y **−19 m**, puis observation du dessous du quai depuis **−2,6 m**. À 0,2 m/s, déplacement mesuré **5 cm** en 0,25 s. Les plans de coupe s’adaptent (proche **4 cm** au voisinage de l’outillage) ; la profondeur et la brume de course sont rétablies après R. Le pilote ne se déplace ni ne tourne en vol, y compris lors d’un rappel de secteur.
- [Banc des commandes](qa/regie.json) : décrochage pendant un saut, survol du parcours replié, neuf rappels de secteurs, vol et conduite, masque intégral, gel/reprise, retour au pilote, absence d’interception des raccourcis testés puis retour aux douze pilotes avec boost et pause. [Entrées natives](qa/solo-natif.json) : G/T/O, déplacement du nadir sans changer d’altitude, secteur 9 indépendant, R, secteur 8 en conduite, P et Échap sur l’horloge ordinaire. Le test Chromium n’essaie pas de fabriquer une capture d’écran macOS.

## Charge de rendu : mesure, pas promesse matérielle

Même machine **SwiftShader** (GPU logiciel), Chromium 131, lecteurs 06 puis 07, un navigateur à la fois, sans encodeur. Lentille de poursuite identique, un rendu de chauffe, puis trois rendus avec lecture synchrone d’un pixel. Médianes en millisecondes : ce banc force la fin des travaux et **ne mesure pas les FPS d’affichage**. Les petits surcoûts sur ces vues de course concernent les machines réellement ajoutées, pas un chargement permanent du campus entier.

| Prise de course / tampon réel | Draw calls 06 → 07 | Triangles 06 → 07 | Lecture médiane 06 → 07 |
|---|---:|---:|---:|
| 20 · Fluide, 743 × 430 | 236 → 241 | 260 701 → 264 075 | 563,4 → 577,6 ms |
| 21 · Fluide, 743 × 430 | 274 → 278 | 301 002 → 303 916 | 584,6 → 588,1 ms |
| 22 · Fluide, 743 × 430 | 251 → 256 | 252 175 → 255 549 | 544,2 → 570,9 ms |
| 23 · Haute, 1 920 × 1 080 | 397 → 407 | 464 482 → 471 230 | 11 602,6 → 12 142,5 ms |

[Mesures 06](qa/cout-06.json) et [07](qa/cout-07.json). En **vol uniquement**, le plan vertical Haute du site compte **1 610 appels / 1 282 857 triangles** dans le compteur de rendu du tirage : ce mode de revue privilégie l’exhaustivité. [CPU sans dessin](qa/cpu-07.json) : quatre fenêtres de 90 ticks de course, médianes de 1,0 à 2,4 ms, P95 de 3,7 à 8,9 ms. Ni l’un ni l’autre protocole ne certifie **60 FPS en 1080p**. Restent à vérifier sur le Mac cible : cadence réelle, lisibilité à vitesse choisie et confort de manipulation au trackpad. Aucun rendu logiciel ni tour automatique ne remplace ce playtest.

## Livraison

1. [Reconstruction indépendante](qa/reconstruction.json) : `npm ci` puis compilation, même index, même manifeste et **mêmes 928 295 octets** de programme. SHA-256 `b5cccfc73042b1e06cb5daa84e8b9a07b698ad2b2c569ccda8f9f94a0c159b61`. [Première lecture HTTP du jeu publié](qa/recu-lecteur.json) sur `b6cd001`.
2. **Jeu et revue reçus ensemble** depuis le commit `0fdddef5`, dans un nouveau clone GitHub sans `node_modules`, avec `python3 scripts/serve.py 8097`. Le serveur vérifie **133 fichiers** avant d’écouter. [Reçu d’exécution](qa/recu.json) : le script effectivement analysé par V8 a l’empreinte du bundle ; 105 transferts locaux (49 572 594 octets, dont 16 GLB) comparés au manifeste. [Écran titre au lancement](titre.jpg). Le championnat prend le clavier avec douze participants.
3. [Comparateur publié](comparateur.jpg) et [reçu du dossier](qa/galerie.json) : accès direct par `#23`, 12 images sélectionnables, six tirages en pleine taille, affichage à 390 px sans débordement. Les [trois films décodés](qa/media.json) sont lisibles et adressables par chapitre en HTTP (206 pour un extrait, 416 hors limites). Pas de requête vers un CDN. Les commits qui ajoutent ces reçus ne changent pas le joueur.
