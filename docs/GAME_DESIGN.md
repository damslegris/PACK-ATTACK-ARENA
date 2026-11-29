# Game Design & Pédagogie CITEO — ARÈNE TRI OR DIE

## 1. Philosophie de Conception : *Apprendre par le Réflexe Sportif*

Dans **PACK ATTACK®**, le message environnemental **CITEO** n’interrompt jamais l’action par des écrans de texte passifs : **bien trier fait gagner de la vitesse**. Le joueur découvre et mémorise les consignes françaises de tri et les **3R** (*Réduire, Réemployer, Recycler*) parce que chaque décision de trajectoire dans l’arène déclenche une récompense physique immédiate.

### Vérité Métier CITEO Intégrée au Gameplay (Consignes Françaises)
1. **Portique BAC JAUNE (`#F4FF00`)** — *Tous les emballages métal, plastique, carton, pots et sachets souples se trient en vrac dans le bac jaune* :
   - **Optimal (`+25 PTS TRI` + Super Boost `21.2 m/s` + recharge jauges)** pour :
     - `01 THE RECYCLERS` (Canette aluminium 330 mL)
     - `05 THE NAKED PACKS` (Pot de yaourt individuel et opercule séparés)
     - `06 THE BIG ONES` (Sachet souple grand format XXL)
2. **Portique RÉEMPLOI & CONSIGNE (`#00B878`)** — *Priorité au réemploi, à la recharge et au vrac ; et rappel essentiel CITEO : **le verre ne va jamais dans le bac jaune*** :
   - **Optimal (`+25 PTS TRI` + Super Boost `21.2 m/s` + recharge jauges)** pour :
     - `02 THE RELOADERS` (Flacon pompe rechargeable)
     - `03 THE COMEBACKS` (Bouteille en verre consignée)
     - `04 THE BULKERS` (Bocal en verre réemployé pour le vrac)
3. **Portique TRI OPTIQUE (`#1070FF`)** :
   - Voie centrale universelle au cœur de l’usine robotisée : accorde **`+15 PTS TRI`** et un boost modéré (`17.2 m/s`) à tous les emballages, mais reste exposée aux balayeurs mécaniques centraux.
4. **Erreur d’aiguillage pédagogique (sans frustration punitive)** :
   - Emprunter le mauvais portique (ex. envoyer une bouteille en verre `03` dans le *Bac Jaune*) ne bloque jamais le joueur : il applique une brève décélération d’alerte (`0.82×`) accompagnée d’un rappel clair en français (*« Le verre consigné va au RÉEMPLOI, jamais au bac jaune ! »*).

---

## 2. Architecture du Parcours **TRI OR DIE** (`1 347 m` · Cible `90–120 s`)

Le tracé s’étend de `Z = +12 m` à `Z = -1335 m` à travers **9 sections distinctes** et **8 checkpoints ordonnés** :

| Sec. | Nom Français | Zone (`Z`) | Élévation | Mécaniques, Choix de Routes & Obstacles |
|---|---|---|---|---|
| **01** | **Grille de Départ** | `+18` &rarr; `-36 m` | `0 m` | Plaza monumentale `3R`, 12 coureurs alignés (2 par faction), arche `>> TRI OR DIE >>` à `Z = -16 m`, tremplins de lancement. |
| **02** | **Les Chicanes** | `-36` &rarr; `-166 m` | `0 m` | Murs zébrés alternés et **2 balayeurs rotatifs à 4 bras** forçant le timing de saut et la prise d’intérieur. |
| **03** | **Les Tapis Roulants** | `-166` &rarr; `-306 m` | `0` &rarr; `+7 m` | Rampe vers **3 voies parallèles** : *Gauche* (tapis rapide + pistons pousseurs), *Centre* (tapis inversé mais jetons Éco-3R), *Droite* (voie large sécurisée), conclues par un **double portique CITEO (`Z = -286 m`)**. |
| **04** | **Traversée des Plateformes** | `-306` &rarr; `-436 m` | `+7 m` | **4 sauts obligatoires de `4,8 m`** au-dessus du bassin industriel via des plateformes oscillantes synchronisées en opposition de phase. |
| **05** | **Usine de Tri Robotisée** | `-436` &rarr; `-572 m` | `+7 m` | Cœur iconique de l’arène sous portiques d’acier : **4 bras robotiques articulés** synchronisés avec la physique et **triple portique CITEO (`BAC JAUNE` / `TRI OPTIQUE` / `RÉEMPLOI` à `Z = -550 m`)**. |
| **06** | **Boucles de Compactage** | `-572` &rarr; `-745 m` | `+7 m` | **Chicanes latérales Est (`+9 m`) et Ouest (`-9 m`)** imposant de véritables virages à 90°, pistons latéraux, balayeur central et tapis d’accélération. |
| **07** | **L’Ascension Mécanique** | `-745` &rarr; `-958 m` | `+7` &rarr; `+32 m` | Montée monumentale sur **3 paliers** avec **rouleaux presseurs rotatifs** (franchissables par saut), escalators centraux express et **2 ventilateurs géants à 3 pales** générant un flux d’air latéral. |
| **08** | **La Descente Écrasante** | `-958` &rarr; `-1196 m` | `+32` &rarr; `+4 m` | **Grande plongée à haute vitesse (~`16°`, jusqu’à `25,8 m/s`)** sous arches lumineuses chevrons, avec évasement progressif en 3 paliers garantissant une réception fluide sans rebond parasite. |
| **09** | **Sprint Final & Arrivée** | `-1196` &rarr; `-1350 m` | `+4 m` | Passerelle centrale étroite à double boost vs deux voies latérales sécurisées, **double portique CITEO final (`Z = -1282 m`)** et arche à damier **FINISH (`Z = -1335 m`)**. |

---

## 3. Équité Compétitive & IA des 11 Adversaires

- **Séparation Gabarit Visuel / Collision Physique** : bien que le sachet `06` mesure `1,65 m` de haut et le pot `05` `0,66 m`, tous les coureurs partagent exactement la même capsule physique (`rayon = 0,52 m`, vitesse de base `12,6 m/s`, impulsion de saut `9,30 m/s`). Aucun emballage n’est avantagé ou pénalisé par son format.
- **Composition Officielle de la Grille (12 Participants)** : **1 joueur humain + 11 bots IA**, avec exactement **2 représentants par faction** arborant des skins distincts.
- **5 Profils Comportementaux d’IA (`BotBrain`)** : *Agressif* (voie courte + dash fréquent), *Prudent* (trajectoires larges sécurisées), *Équilibré*, *Preneur de Risques* (passerelle centrale et tapis rapides) et *Imprévisible*. Un léger équilibrage d’allure maintient le peloton vivant sans triche de téléportation.
- **Classement Séparé Course vs Score Éco-Tri** : l’écran officiel de résultats affiche distinctement le **rang d’arrivée chronométré (`#1` à `#12`)** et le **Score Éco-Tri CITEO**, récompensant à la fois la maîtrise sportive et l’exemplarité des gestes de tri.
