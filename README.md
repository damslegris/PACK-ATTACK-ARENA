# PACK ATTACK® — ARÈNE 01 : TRI OR DIE (CITEO)

**PACK ATTACK®** est un jeu vidéo d’arcade compétitif 3D à la troisième personne (`16:9`, jouable immédiatement dans le navigateur) conçu pour **CITEO** afin de promouvoir les **3R** (*Réduire, Réemployer, Recycler*) auprès des 18–35 ans à travers l’action, l’humour visuel et le défi sportif — jamais de manière moralisatrice.

Dans l’arène monumentale en plein air **TRI OR DIE**, **12 emballages iconiques** répartis en **6 factions officielles** s’affrontent à travers chicanes, tapis roulants, plateformes mobiles, usine de tri robotisée CITEO, ascension mécanique et descente écrasante jusqu’à la ligne d’arrivée.

## Jouer sans installation — Mac et Windows

**[Télécharger le playtest autonome (ZIP, 31,63 Mo)](https://github.com/damslegris/PACK-ATTACK-ARENA/releases/download/production-12-standalone-playtest/PACK-ATTACK-P12-STANDALONE.zip)** · [Release privée](https://github.com/damslegris/PACK-ATTACK-ARENA/releases/tag/production-12-standalone-playtest). Une session GitHub autorisée est nécessaire pour télécharger, pas pour jouer. Choisissez l’asset `PACK-ATTACK-P12-STANDALONE.zip`, **pas** « Source code ».

1. **Windows :** clic droit sur le ZIP → **Extraire tout**. **Mac :** double-cliquez sur le ZIP dans le Finder.
2. Dans le dossier extrait, double-cliquez sur **`index.html`**. Gardez `Jeu/` à côté. Au besoin, **Ouvrir avec → Chrome ou Edge** déjà installé. Aucun serveur, terminal, paramètre de sécurité à changer ni accès Internet pendant le jeu.
3. **Jouer → En piste**. Le playtest part en **Auto / 60** à chaque ouverture ; gardez l’onglet ouvert pour une deuxième course avec l’apprentissage de la première. À l’arrivée, cliquez sur **↓ Bilan cadence** avant de rejouer et renvoyez le fichier JSON manuellement. **F8** affiche les mesures sans être nécessaire à l’enregistrement.

Le jeu exécuté est celui de la 12, sans modification des actifs ni des réglages de rendu. Le ZIP inclut une [notice en français](scripts/standalone12/LISEZ-MOI.txt). [Navigateurs testés, empreinte et réserves](review/standalone12/README.md). Les instructions GitHub Desktop ci-dessous concernent seulement la copie de **développement**.

## Édition actuelle — Production 12 · Visual Clarity & Adaptive Performance

**Une cadence pour lire la piste.** Auto vise 60 soumissions 3D/s et privilégie la définition, les silhouettes et les ombres utiles avant le décor. Il démarre en Équilibré lors d’une première visite et peut atteindre Showcase après une marge mesurée en course ; ce n’est pas une promesse de 60 FPS sur tout appareil. **Options → Rendu 3D / Cadence 3D** : Auto ou profil manuel persistant, 60 / écran libre / 30. **F8** distingue les callbacks du navigateur des soumissions du jeu ; ni l’un ni l’autre ne compte les présentations de la dalle. Le **bilan local**, si activé avant le départ, se télécharge à l’arrivée.

**[Comparer 10 / 11 / 12 en conduite](review/production12/index.html)** · [rapport court et limites](review/production12/README.md) · [protocole Mac](review/production12/mac.md). Garder les deux références indépendantes : tags `production-10-showcase` (`f61147a3`) et `production-11-performance` (`14b5a95f`). Ne pas effacer leurs dossiers pour installer la 12.

**Jouer** engage un emballage et onze concurrents. Choisissez par exemple **01 / Officiel 330** : en course, comparez l’allure normale, **Maj** et la sortie d’un tri optimal. Observez la pose, le jet à la base, les bords de l’image et le retour du champ, pas seulement le compteur. **Options → Effets de caméra et de vitesse → MOUVEMENT RÉDUIT** atténue la poursuite et supprime l’obturation périphérique. Aucune commande supplémentaire pour courir.

**Options → MODE DEBUG / INSPECTION** : solo sans boost manuel ni palmarès. **G/V** libère la perspective ; **O** cadre le site, **T** commute vers un vrai plan orthographique. **Molette/pavé = zoom**, **J/K = vitesse**. Glisser pour viser ou déplacer le plan, glisser au bouton droit pour orbiter en perspective, Espace/C pour monter/descendre, H pour masquer, P pour figer les machines, R pour reprendre le pilote, Échap pour sortir. **Maj n’a pas de fonction en inspection.** [Contrôles actuels](review/production12/README.md).

**Jouer depuis GitHub Desktop (Mac).** Si le dépôt n’est pas encore sur le Mac, utiliser **File → Clone Repository → URL** avec `https://github.com/damslegris/PACK-ATTACK-ARENA.git`. Dans le dépôt cloné, sélectionner `arena/8ffc9ed8-pack-attack-arena` dans **Current Branch**, puis **Fetch origin** et **Pull origin** si proposé. Dans **Repository → Open in Terminal**, depuis le dossier qui contient `index.html` :

```sh
python3 scripts/serve.py 8097
```

Ouvrir **http://127.0.0.1:8097/** dans un navigateur WebGL 2 avec accélération matérielle. Laisser le terminal ouvert ; `Ctrl-C` arrête le serveur. Si ce port est occupé, changer le port dans la commande **et** dans l’adresse. Le bundle est déjà compilé : **ni npm ni Blender ne sont nécessaires pour jouer**. Ne pas double-cliquer sur le `index.html` du dépôt.

**Vérifier ce qui tourne.** En bas à gauche du titre, le jeu doit afficher **`PRODUCTION 12 · 7681c9bf`**. C’est la révision *source du programme exécuté*, pas le dernier commit de documentation. Le terminal doit annoncer la même révision et `bundle 23285f52862427e6`. Une galerie à jour, seule, ne garantit pas que le bon jeu tourne. Après un Pull, arrêter l’ancien serveur (`Ctrl-C`), relancer la commande puis **recharger la page du jeu** (un onglet déjà ouvert continue son ancien programme). Aucun effacement manuel du cache n’est nécessaire avec le serveur corrigé.

- **[Production 11 : atelier performance et 15 paires](review/production11/README.md)** · source `b31b08b5`, point de reprise `production-11-performance`.
- **[Production 10 : banc optique, corps, annotations et course](review/production10/README.md)** · salle locale : **http://127.0.0.1:8097/review/production10/** · retour 09 : tag `production-09-la-manufacture`. Source `71b0f82a`, lecteur et actifs `a29c1321`. [Réception du jeu et de la salle `5dc491e8`](review/production10/publication.md) : 92 paires, sept films. [Coût mesuré et réserves pour le Mac](review/production10/cout.md).
- **[Production 09 : la manufacture, la gare et la course](review/production09/README.md)** · salle locale : **http://127.0.0.1:8097/review/production09/** · [comparaison au tri](review/production09/cinema/tri.mp4) · [nouveaux maîtres Blender](blender/production09/README.md).
- [Procès-verbal du clone 09 publié](review/production09/publication.md) : empreinte du jeu exécuté, lecture des 68 paires et des six médias.
- **Point de retour 08 :** `production-08-matiere-et-propulsion` → `6c980dbb`, jeu et dossier de réception complets.
- **[Réception 08 : course, propulsion, atelier et régie](review/production08/README.md)** · salle interactive locale : **http://127.0.0.1:8097/review/production08/** · [tri 07/08 en mouvement](review/production08/cinema/tri.mp4) · [film de navigation continue](review/production08/regie/navigation.mp4).
- **Point de retour 07 :** `production-07-lignes-jumelles` → `7c6ac195`, lecteur et dossier complets.
- **[Revue 07 : trois paires et God Camera](review/production07/README.md)** · **http://127.0.0.1:8097/review/production07/** · [film de survol](review/production07/camera-dieu.mp4) · [validation et limites](review/production07/validation.md).
- **Point de retour 06 :** tag `production-06-regie-de-piste` → `f1f1e5d5` (lecteur et dossier complets).
- **[Dossier 06 : huit corrections, preuves et réserves](review/production06/README.md)** · **http://127.0.0.1:8097/review/production06/** · [extraits au volant](review/production06/passages.mp4) · [démonstration de la caméra libre](review/production06/inspection.mp4).
- **Point de retour 05 :** tag `production-05-cadences-croisees` → `db681391`, avec le lecteur et le dossier reçus avant la 06.
- **[Carnet 05 : bilan de conduite, chiffres et films](review/production05/README.md)** · **http://127.0.0.1:8097/review/production05/**. [Course au clavier sans coupe](review/production05/course-integrale.mp4) · [reprises du peloton](review/production05/peloton.mp4) · [12 combinaisons et issues](review/production05/parcours.md) · [six grilles comparées](review/production05/chronometrage.md).
- **Point de retour 04 :** tag `production-04-postes-en-mouvement`, commit `9690e53`. Le tag préserve la version ; il ne certifie pas une réception Mac.
- **[Registre 04 : quatorze avant/après, bibliothèque de machines, courses et mesures](review/production04/README.md)**. Lecteur interactif local : **http://127.0.0.1:8097/review/production04/**. [Course intégrale](review/production04/course-integrale.mp4) · [quatre contacts rejoués](review/production04/reprises.mp4) · [carte des neuf secteurs](review/production04/plan-de-course.md).
- [Production 03 acceptée sur Mac : point de retour `ba8da29a`](review/production04/checkpoint.md).
- **[Archives 03 : avant/après des huit seuils, six essais de voie, trafic et course intégrale](review/production03/README.md)** — après lancement local : **http://127.0.0.1:8097/review/production03/**. [Film MP4](review/production03/course-integrale.mp4).
- [Production 02 approuvée sur Mac : point de reprise](review/production03/checkpoint.md) · [Incident 02 : cache reproduit, captures du jeu lancé et comparaison avec la galerie](review/production02/livraison/README.md)
- [Archives 02 : avant/après par secteur, détails et film](review/production02/README.md)
- [Handoff artistique, vérifications et limites](ART_HANDOFF.md)
- [Historique de la passe 11](docs/ART_PASS_11.md) — `d52ba78` est le témoin, pas la version courante. Le ZIP autonome actuel est l’asset séparé de la Release Production 12 ci-dessus.

---

La [passe de finition 04](docs/PRODUCTION_PASS_04.md), la [passe 03](docs/PRODUCTION_PASS_03.md) et le [dossier V2](docs/PRODUCTION_V2.md) documentent les versions antérieures.

## Démarrage Rapide (Local & Autonome)

Le projet est **100 % autonome** : tous les modèles 3D `.glb`, textures `.png`, polices SIL OFL `.ttf`, musiques/effets sonores `.mp3` et le moteur compilé `runtime/pack-attack.bundle.js` sont inclus localement sans aucune dépendance réseau externe ni CDN.

### Option A — Lancer la copie du dépôt (Python déjà installé)

Depuis la racine du dépôt :

```bash
# Lancer le serveur HTTP/1.1 multi-thread dédié (port 8097, MIME .glb/.ttf/.mp3/.js configurés)
python3 scripts/serve.py 8097
```

Puis ouvrez `http://127.0.0.1:8097/` dans un navigateur prenant en charge WebGL 2. Le navigateur vérifié pour la V2 est Chrome. Si 8097 est déjà utilisé, exécutez `python3 scripts/serve.py 8096` et ouvrez `http://127.0.0.1:8096`.

### Option B — Recompiler le code TypeScript ou régénérer les assets sources

```bash
# Rétablir les dépendances verrouillées, puis vérifier et compiler TypeScript
npm ci
npm run compile

# Facultatif : dans une copie de fabrication avec les outils du dossier 10.
# Pour les recettes de porteurs, de film, de portraits et de cuisson,
# voir blender/production10/README.md et scripts/production10/README.md.

# Régénérer les 20 pistes et effets audio .mp3 (Python + NumPy/SciPy + FFmpeg)
python3 blender/generate_audio.py

# Consulter la répartition indicative de l’empreinte disque
python3 scripts/audit_size.py
```

---

[Outillage 10](blender/production10/README.md) · [reconstruire le joueur 10, rejouer les contrôles](scripts/production10/README.md).

Archives : [maîtres éditables, versions et consignes de réexport 09](blender/production09/README.md) · [reproduction des essais et contre-épreuve de construction](scripts/production09/README.md). Les générateurs des éditions précédentes restent archivés.

## Les 6 Factions Officielles & Règle d’Or Artistique

> **RÈGLE D’OR :** *L’emballage lui-même EST le personnage.* Aucun œil, aucune bouche, aucun visage, aucun bras ni aucune jambe n’est modélisé ou peint. Toute la personnalité provient de la silhouette industrielle authentique, des matériaux physiques (aluminium froissé, verre translucide, plastique moulé, film souple gonflé) et de l’animation physique dynamique.

| # | Faction | Emballage Héros | Gabarit Visuel | Geste Responsable CITEO | Portique Optimal |
|---|---|---|---|---|---|
| `01` | **THE RECYCLERS** | Canette Aluminium 330 mL (`#F4FF00`) | `100 % H / 100 % L` | Déposer les emballages en métal, en plastique et en carton et les papiers dans le bac de tri | **BAC JAUNE** |
| `02` | **THE RELOADERS** | Flacon Pompe Rechargeable (`#1062FF`) | `118 % H / 95 % L` | Recharger dans le même flacon pour limiter le plastique | **RÉEMPLOI** |
| `03` | **THE COMEBACKS** | Bouteille Verre Consignée (`#00B878`) | `145 % H / 95 % L` | Rapporter le verre consigné au réemploi (*verre jamais au bac jaune*) | **RÉEMPLOI** |
| `04` | **THE BULKERS** | Bocal Verre pour le Vrac (`#FF7E0C`) | `124 % H / 130 % L` | Réutiliser son propre bocal pour le vrac zéro déchet | **RÉEMPLOI** |
| `05` | **THE NAKED PACKS** | Pot Individuel Sans Suremballage (`#FA58A8`) | `66 % H / 105 % L` | Éviter le carton inutile ; pot et opercule séparés au bac jaune | **BAC JAUNE** |
| `06` | **THE BIG ONES** | Sachet Souple Grand Format XXL (`#8838FF`) | `165 % H / 166 % L` | Grands formats adaptés ; sachets et films souples au bac jaune | **BAC JAUNE** |

Chaque faction dispose de **4 skins distincts** (**24 skins au total**) et de **8 options d’accessoires modulaires non-humanoïdes** (cornes électriques, casquette 3R, casque audio pro, couronne or, haut-de-forme, bandeau sport, ailes aéro).

---

## Contrôles Clavier & Souris — championnat

Pour le solo, le vol et les raccourcis de la régie, voir [le tableau des trois modes](review/production07/commandes.md).

| Action | Touches Principales | Alternatives |
|---|---|---|
| **Avancer / Reculer / Diriger** | `Flèches directionnelles` | `ZQSD` (AZERTY) ou `WASD` (QWERTY) |
| **Sauter** | `Espace` | — |
| **Dash / Turbo 3R** | `Maj (Shift)` | `E` |
| **Orienter la caméra** | `Souris` (glisser) | Recentrage souple automatique |
| **Recommencer immédiatement** | `R` | Menu Pause &rarr; Recommencer |
| **Pause / Options** | `Échap` ou `P` | — |

---

## Documentation et archives de la version initiale

- [`docs/PASS2_VISUAL_UPGRADE_REVIEW.md`](docs/PASS2_VISUAL_UPGRADE_REVIEW.md) — Rapport complet de la **Seconde Passe de Production Artistique** (diagnostic racine, refonte architecturale multi-niveaux, matériaux PBR, ciel FBM, itérations *Gauntlet* et auto-évaluation honnête).
- [`docs/CREATIVE_DIRECTION.md`](docs/CREATIVE_DIRECTION.md) — Direction artistique *Electric Emerald*, fidélité à la bible graphique et portail qualité (*Artistic Benchmark Gate*).
- [`docs/GAME_DESIGN.md`](docs/GAME_DESIGN.md) — Conception des 9 sections de **TRI OR DIE**, équilibrage compétitif des 12 coureurs, IA à 5 profils et pédagogie CITEO par le gameplay.
- [`docs/CONTROLS_AND_GAMEPLAY.md`](docs/CONTROLS_AND_GAMEPLAY.md) — Guide joueur complet, physique d’arcade, caméra et barème de score.
- [`docs/TECHNICAL_ARCHITECTURE.md`](docs/TECHNICAL_ARCHITECTURE.md) — Architecture TypeScript / Three.js, physique déterministe 120 Hz, pipeline Blender `.glb` et synthèse Web Audio.
- [`docs/ASSET_MANIFEST_AND_LICENSES.md`](docs/ASSET_MANIFEST_AND_LICENSES.md) — Inventaire exhaustif des assets 3D, textures, polices SIL OFL et pistes audio avec licences vérifiées.
- [`docs/PERFORMANCE_AND_QA_REPORT.md`](docs/PERFORMANCE_AND_QA_REPORT.md) — Rapport des boucles d’itération *Gauntlet*, télémétrie WebGL et validation sur 5 courses complètes à 12 participants.
- [`docs/SIZE_BUDGET_AUDIT.md`](docs/SIZE_BUDGET_AUDIT.md) — Inventaire indicatif de l’empreinte disque.
