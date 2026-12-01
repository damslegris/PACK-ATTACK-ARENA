# Relecture de conduite · le tour et ses raccords

**Décision de production : proposer cette 06 à l’essai humain avant le polish.** Les huit lieux ont une intervention sur la conduite. Ce n’est pas une approbation artistique automatique. Le plus net gain est le seuil des convoyeurs : la charge basse que l’on peut sauter n’appelle pas la même réponse que le peson que l’on lit derrière. Le point le plus discutable reste la galerie de levage : les côtés sont praticables, mais le centre attire désormais la majorité des rivaux.

[Tirage d’un tour au clavier](neuf-secteurs.jpg) · [les huit interventions une par une](manifest.json) · [prises au volant](passages.mp4) · [pas de course et commandes réellement envoyées](qa/course.json). Les tirages fixes sont des localisations, **pas** les mesures de conduite ci-dessous.

| Secteur | Lecture à vitesse de course ; ce que l’on garde ou change | km/h¹ | Passes² |
|---|---|---:|---:|
| 01 · Grille | Conserver le dégagement des douze corps au départ. La butée basse de droite au débouché de la rampe sépare les épaules avant le rotor ; pas d’obstacle posé sur la grille. | 45,4 | 93 |
| 02 · Compression | Frein gauche, estampe médiane, chasse droite, rotor puis balle du pied de presse. Profiter du pad gauche ou travailler la poche droite et rentrer avant sa butée. À la fin, le lot bas et la bielle préparent la sélection de tapis. | 45,4 | 334 |
| 03 · Convoyeurs | Conserver le contresens, l’express haut à deux coupures et la recette du dessous. Après le premier transfert large, le nouveau carton gauche rend la préparation du bac jaune active **avant** la porte, sans condamner l’autre filière. | 45,4 | 189 |
| 04 · Levage | Calibre gauche, presse droite, plateaux mobiles entre les deux. En aval, carton à gauche, pad dégagé au centre et verrou au bord extérieur du tapis droit qui change de sens. Le retour commun redonne de la place avant SERTIR. | 45,4 | 117 |
| 05 · Tri | Un casier arrive par la droite à 443,7 m entre la réception et le premier robot. Garder les trois bouches du tri lisibles ; elles ne sont pas un prétexte pour une chicane de plus. Après la station, saut à gauche ou pesée en bas, puis palan. | 45,4 | 107 |
| 06 · Compacteur | Conserver le dosage 05 : deux matrices à courses inégales, choix du nez de convoyeur ou du retour creux, puis contrepoids et recette latérale. Le banc d’éjection retrouve le quai sans reset après **31 ticks d’appui bas**. Ajouter encore une presse à cet endroit réduirait la possibilité de reprendre la main. | 45,4 | 159 |
| 07 · Ascension | Le raccourci élevé n’est plus un couloir gratuit après le saut : un cran travaille son épaule. Au dernier palier, nez du vérin à gauche puis masse suspendue à droite. Une tangente traverse rampe et pad sans lâcher l’accélérateur. | 45,4 | 53 |
| 08 · Plongée | Le sommet est un départ lancé, pas une barrière. L’amorce travaille désormais la rive droite ; au-dessous restent les banques de pente différente, les pads déportés, les rouleaux et le choix de l’étage postal. | **65,7** | 39 |
| 09 · Expédition | Le ruban supérieur exige de suivre sa diagonale. Le courrier inférieur a sa dépileuse et sa propre relance. Au sprint : ailes continues ou saut de la pointe, pad gauche anticipé à **1 322,9 m** contre relance droite tardive à **1 329,42 m**. Garder les derniers mètres ouverts pour concrétiser le dépassement. | 45,4 | 45 |

¹ Médiane de la composante avant du joueur sur **un tour continu au clavier**, état échantillonné toutes les 0,3 s ; pas une vitesse imposée ni la vitesse ajoutée par un tapis. ² Passes longitudinales confirmées **entre rivaux** sur six grilles ; pas le nombre de décisions du joueur. [Calcul et données](qa/bilan.json).

### Les huit coutures

Première entrée à moins de 9 m du repère, première sortie 9 m au-delà, même tour de championnat, précision d’échantillonnage 0,3 s. La durée comprend l’action : ce n’est pas une mesure du temps « vide ».

| Raccord | Temps | Geste ou conséquence observables |
|---|---:|---|
| 01→02 · 36 m | 1,2 s | Sortir du rotor et lire le frein avant la pente. |
| 02→03 · 158 m | 0,9 s | Sortir du journal côté alimentation et prendre le tapis gauche. |
| 03→04 · 296 m | 0,9 s | Super-boost du tri, reprendre une galerie sans entrer de face dans l’aiguille. |
| 04→05 · 434 m | 1,2 s | Réunir le quai après le pad déporté, choisir l’écart au casier. |
| 05→06 · 604 m | 1,5 s | Sortir des tables, se préparer au premier coup de matrice. |
| 06→07 · 796 m | 0,9 s | Choisir la chaîne ou un escalier avant le premier rouleau. |
| 07→08 · 964 m | 2,1 s | Sortir du pad à 93,6 km/h ; dans cette prise un contact sur l’amorce coûte de la vitesse. Le banc de tangente conserve la relance sur les six phases. |
| 08→09 · 1 156 m | 1,5 s | Contact de la dépileuse sur le courrier. Le pilote scripté coupe ensuite à gauche **avant** la réunion des étages ; il tombe et reprend à CP7. Ce défaut de trajectoire n’est pas effacé du film. |

### Où reste-t-il de l’air ?

Pour repérer ce que le seul comptage des chocs manquerait, on a mesuré les distances entre **stations physiques distinctes** de 0 m à la ligne : outil actif, obstacle, entrée d’appui mobile, portique de tri ou pad. Ni un panneau, ni un jeton, ni un checkpoint ne coupent un intervalle. Toutes les voies sont projetées sur le même axe : une station sur la voie voisine n’équivaut pas à un geste obligatoire. [Règle et relevé complet 05/06](qa/intervalles.json).

- Les intervalles de **plus de 25 m** passent de **9 à 4** ; le 90e centile passe de **25 à 21,2 m**. Le trou de **51 m** entre 120 et 171 m inclut désormais le lot à 138,35 et la bielle à 152,9 m.
- **680–722 m (42 m, 3,3 s au clavier)** reste le plus grand écart entre postes. Il contient le nez diagonal, le retour creux de 694–710,8 m et la remise en ligne sur le tapis transversal. C’est un choix de niveau suivi d’une relance, pas 42 m de dalle nue.
- **777–814 m (37 m)** : sortie du balancier, court quai commun pour reprendre la main, puis engagement sur l’une des trois chaînes à 796 m. **854–880 m (26 m)** : vent de côté, choix entre ailes et chaîne montante à 859 m. **1 175,2–1 203 m (27,8 m)** : tenir l’étage jusqu’à la réunion à 1 181 m, puis viser l’aile ou sauter sur le pont. Le reset sur la prise basse montre que ce dernier raccord mérite un regard humain, pas un obstacle de plus.

### Opposition, alternatives et réserves

| Six départs identiques par édition, graines 2026–2031 | 05 | 06 |
|---|---:|---:|
| Arrivées / checkpoints ordonnés | 72 / 504 | 72 / 504 |
| Temps des 66 rivaux : médiane / p90 / max (s) | 79,671 / 85,242 / 90,283 | 79,921 / 85,492 / 93,025 |
| Contacts d’outillage/obstacle des rivaux | 262 | 300 |
| Reprise d’appui sans étourdissement à ≥80 % de course : médiane / p90 (s) | 0,483 / 1,116 | 0,433 / 1,034 |
| Retours au checkpoint des rivaux | 1 | 3 |
| Dépassements confirmés, tout le peloton / entre les 11 rivaux | 1 523 / 1 285 | 1 392 / 1 136 |
| Passes entre rivaux après 1 287 m / après 1 320 m | 11 / 1 | 16 / 2 |
| Paires de rivaux dont l’ordre s’inverse **et tient à la ligne**, depuis 1 287 / 1 320 m³ | 11 / 0 | 12 / 4 |

³ Comparaison stricte des temps de premier franchissement aux deux lignes ; exclut les égalités. À distinguer d’une passe confirmée par une avance de 0,8 m puis 0,8 m dans l’autre sens, qui peut être reprise. Ne pas additionner les deux. Les trois resets libres de 06 sont au départ ou au CV3 ; temps pour regagner la station perdue : **2,566–3,350 s**. Sur les 300 épisodes de choc, 273 atteignent le seuil de reprise, 27 sont interrompus par un autre contact.

- **Les bots ne sont ni transparents ni assistés par téléportation.** 38 contacts de rivaux sur 12 des 16 nouveaux postes. C’est le lot de la montée vers CV3 qui en reçoit le plus (15). Le carton gauche de la 15 en reçoit un, le calibre gauche deux. Quatre nouveaux outils ne touchent aucun rival dans cet échantillon : ils ne sont pas crédités d’un choc imaginaire. Le [banc de contact](qa/contact.json) sépare le passage libre du contact réel et compare la réponse joueur/bot ; le [lecteur de grilles](qa/course-06.jsonl) laisse courir les cerveaux et mesure après le pas.
- **Viabilité de la droite sur la 13 :** sur le même intervalle 78–122 m et six phases, médianes **3,52 s à droite / 3,60 s à gauche**. Ce sont des trajectoires placées à l’entrée, puis des commandes ordinaires, pas des meilleurs temps humains. Le calibre laisse un jour de 1,83 m entre ses touches, même descendu ; son voyant précède le passage à hauteur de capsule de **1,30 s**.
- **La 17 n’est pas un obstacle maquillé sur la rampe.** Six approches centrales déclenchent le pad sans contact. Sur l’intégralité des galeries (294–433 m), trois phases donnent **9,20 s au pont**, **10,20–10,95 s à gauche**, **10,48–11,78 s à droite**. Le centre demande les transferts ; les deux rives restent continues. En course libre à 366 m : 50 rivaux au centre, 6 à gauche, 10 à droite (40/10/16 en 05). **Réserve créative :** le pont est très attractif. Vérifier sur Mac si le gain vaut vraiment le risque pour un pilote humain.
- **La 19 ne se résume pas à deux décors superposés.** À 1 167 m : 41 rivaux en bas et 25 en haut ; 4 coups de la dépileuse du dessous, aucun du nouveau pendule supérieur sur ces six grilles. Sur les passages placés 1 139,45–1 182 m, médianes **2,90 s au ruban / 2,68 s au courrier**. Dans les quatre duels placés à la pointe finale : trois victoires de l’aile gauche, une du pont. Ne pas confondre ces duels avec les passes libres.
- **Deux défauts écartés pendant l’intégration.** Sans la poche/fin de course à 106,8 m, la seule touche avant le long de la lisse emmenait le témoin jusqu’au compacteur. La finale oblige à rentrer ou sauter : le même témoin reste vers 105,7 m. Une première amorce centrale à 975,4 m invitait à sauter trop tôt et à retomber dans le joint de 983 m ; déplacée sur l’autre épaule à 971,3 m. Les douze retours observés juste après le sommet sur cette itération intermédiaire ne se retrouvent pas dans les six grilles livrées.

**Jugement :** davantage de confrontations et de décisions sur les passages signalés, reprises courtes, silhouettes et annonces toujours lisibles depuis la poursuite. Il y a **moins** de dépassements sur le tour entier, mais davantage d’inversions conservées dans le sprint. La liberté de la galerie latérale et la lecture de la sortie basse sont les deux points à faire juger en priorité. Ni un tour fini, ni une image fixe ne mesurent le plaisir. Relecture intégrée par l’agent de production ; pas d’avis humain indépendant ni de mesure GPU Mac dans ce dossier.
