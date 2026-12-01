# Distribution autonome de la Production 12

**[Release privée · Playtest Mac / Windows](https://github.com/damslegris/PACK-ATTACK-ARENA/releases/tag/production-12-standalone-playtest)** — extraire `PACK-ATTACK-P12-STANDALONE.zip` et double-cliquer sur `index.html`. Le moteur et les actifs restent ceux de la production ci-dessous. Auto/60 et bilan matériel local activés à l’ouverture. [Réception de l’archive, essais sur OS de bureau et limites](review/standalone12/README.md).

# Production 12 · Visual Clarity & Adaptive Performance

**`PRODUCTION 12 · 7681c9bf`**, bundle `23285f52862427e6`, 239 fichiers vérifiés. [Lancer le jeu](README.md) · [rapport court](review/production12/README.md) · [sept stations comparables et mouvement](review/production12/index.html) · [comment tester sur Mac](review/production12/mac.md). Le rendu est plafonnable indépendamment des entrées/physique ; les présélections protègent le parcours proche. Dans le test des horloges à 120 callbacks/s, les trois cibles donnent les mêmes douze états et le même temps de jeu. En cas de blocage réel de 120 ms, le plafond historique ne rattrape que 50 ms. **Pas de certification Mac.** Reprises figées : `production-11-performance` et `production-10-showcase`. PR #1, pas de fusion.

# Production 11 · Performance Breakthrough

**Édition client : `PRODUCTION 11 · b31b08b5`.** [Lancer les deux copies](review/production11/README.md) · [salle des comparaisons](review/production11/index.html) · [mesures à conditions égales](review/production11/postes.md) · [cadence native et limites](review/production11/cadence.md). Programme `0079739948ff8840`, 239 fichiers signés. [Clone GitHub `4ba3c3fa` : jeu, quinze paires, quatre médias et reconstruction](review/production11/publication.md). [Points de reprise A–F](review/production11/README.md#points-de-reprise). [PR #1](https://github.com/damslegris/PACK-ATTACK-ARENA/pull/1) ouverte, `main` non modifiée. Le tag `production-10-showcase` protège `f61147a3`, pas une copie appauvrie du rendu.

Sur le banc logiciel Chromium, la grille Équilibré à définition identique passe de 2 384 à 1 576 ms. Sur la courte conduite native en Fluide, P50 1 300 → 817 ms, P95 9 150 → 3 833 ms ; les intervalles >50 ms ne disparaissent pas. Ces résultats ne sont pas des FPS Mac. Auto est mesuré, manuel disponible. Le décompte et l’affiche sont les deux seules corrections de motion design. [Film de l’affiche](review/production11/films/affiche.mp4) · [contrôles et réserves](review/production11/validation.md).

## Archive — Production 10 · Lumière de halle

**Jeu et salle reçus depuis GitHub, prêts pour le playtest sur Mac.** [Jouer](README.md) · [salle La Verrière](review/production10/README.md) · [annotations 31–43](review/production10/annotations.md) · [procès-verbal](review/production10/publication.md). La [PR #1](https://github.com/damslegris/PACK-ATTACK-ARENA/pull/1) reste ouverte, sans fusion. Retour 09 : `production-09-la-manufacture` (`28bf5b98`).

Source affichée au titre **`71b0f82a`**, programme et actifs `a29c1321`, bundle `5b8db3c49296b411`, 236 fichiers vérifiés. Sur le checkout complet **`5dc491e8`**, sans npm : [départ réel dans le jeu reçu](review/production10/qa/recu.json) ; [92 paires, 321 ressources et sept films dans la salle](review/production10/qa/salle.json). Prise continue au clavier de 114,6 s ; 72 arrivées et 504 checkpoints sur six grilles simulées. [Validation et contre-épreuves](review/production10/validation.md).

**Réserve de coût :** au départ, sur le rasteriseur logiciel, la médiane par image bloquée en Fluide passe de 545,5 à 1 489,4 ms ; pas de gain de cadence démontré. [Conditions et roulages sans substitution du rAF](review/production10/cout.md). Pas de réception sur Mac physique ni de validation artistique humaine.

## Archive — Production 09 · La Manufacture

**Programme : `33273953` · lecteur et lot d’assets : `7359edc` · bundle : `73bfdd3a88f44968` · 206 fichiers vérifiés.** [Lancer sur Mac](README.md) · [tirages, films et comparaisons](review/production09/README.md) · [réception et réserves](review/production09/validation.md) · [coût](review/production09/cout.md). Livraison sur `arena/8ffc9ed8-pack-attack-arena`, [PR #1](https://github.com/damslegris/PACK-ATTACK-ARENA/pull/1) ouverte, sans fusion. Le tag `production-08-matiere-et-propulsion` préserve `6c980dbb`.

Six corps refabriqués et 24 impressions sur les acteurs jouables ; fiches dans le panneau d’équipement, outillage et finissages de la manufacture, gare au-delà de la ligne, propulsion visuelle et sonore. Pas de changement de règles de course. La séquence au clavier et les six grilles conservent la télémétrie 08. Le lot a été reçu dans un clone GitHub sans npm : [reçu du programme et des assets](review/production09/qa/recu-lecteur.json). Contrôles Chromium/SwiftShader, pas de signature d’un spécialiste humain ni de certification GPU Mac.

Le dossier complet `921f78a3` a été cloné depuis GitHub et relancé sans dépendances de fabrication : [procès-verbal](review/production09/publication.md), [jeu](review/production09/qa/recu.json), [salle](review/production09/qa/galerie.json). 68 paires contrôlées, 254 ressources comparées et six médias lus, dont la prise continue de 114,6 s. Les reçus postérieurs ne remplacent pas le numéro du programme affiché au titre.

## Archive — Production 08 · Matière et propulsion

**Lecteur publié : `4efa968b`, source affichée `d0083996`, bundle `4759d526262051bb`, 168 fichiers vérifiés.** [Jouer sur Mac](README.md) · [salle des tirages](review/production08/README.md) · [réception, réserves et contrôles](review/production08/validation.md). Branche `arena/8ffc9ed8-pack-attack-arena`, [PR #1](https://github.com/damslegris/PACK-ATTACK-ARENA/pull/1) ouverte, sans fusion dans `main`. Retour 07 : `production-07-lignes-jumelles` (`7c6ac195`).

La régie A conserve cible et échelle en passant du plan orthographique à la perspective. En course, Maj et tri optimal changent la pose, la poursuite, le sillage et le son sans modifier les trajectoires. Les modèles et tirages du garage sont ceux des douze concurrents. L’usinage vise des organes existants, sans nouveau secteur. Les six grilles ont la même télémétrie qu’en 07 ; le contrôle de cadrage G rejoue 7 776 visées. [Empreinte du programme effectivement exécuté](review/production08/qa/recu-lecteur.json). Mesures WebGL logicielles, pas de validation humaine ni de certification de cadence sur GPU Mac.

Le jeu et la salle ont été relancés dans le nouveau clone GitHub `6be97532`, sans npm. [Reçu du jeu exécuté](review/production08/qa/recu.json) · [lecture de 265 ressources et des sept médias](review/production08/qa/galerie.json) · [mesures de coût et roulage natif](review/production08/cout.md).

## Archive — Production 07 · Lignes jumelles

**Checkpoint 07.** Source `d924d034`, lecteur `b6cd001`, bundle `b5cccfc73042b1e0`. Livraison sur `arena/8ffc9ed8-pack-attack-arena`, [PR #1](https://github.com/damslegris/PACK-ATTACK-ARENA/pull/1), sans fusion. [Lancer le jeu](README.md) · [comparaisons 20–23 et films](review/production07/README.md) · [contrôles et limites](review/production07/validation.md) · [contrôle du lecteur GitHub](review/production07/qa/recu.json).

Trois installations ciblées (20 et 22 font face au même quai), pas de nouveau secteur. Inspection indépendante du pilote, perspective et plan 3D du campus. Pas de phase de polish ni de certification de cadence sur Mac. Le checkpoint 06 est le tag `production-06-regie-de-piste` sur `f1f1e5d5`.

Le dossier et le jeu ont été relancés ensemble depuis le clone GitHub `0fdddef5`, sans dépendances installées : [reçu des transferts et du programme exécuté](review/production07/qa/recu.json) · [lecture des 12 images, 6 tirages et 3 films](review/production07/qa/galerie.json). Les deux traces concernent le même arbre publié.

## Archive — Production 06 · Régie de piste

Source `0e4b053d`, lecteur `1aefad6b`, bundle `5bb4ff58c69858b4`. Livraison sur `arena/8ffc9ed8-pack-attack-arena`, [PR #1](https://github.com/damslegris/PACK-ATTACK-ARENA/pull/1) sans fusion. [Lancer](README.md) · [dossier de contrôle](review/production06/README.md) · [mesures de conduite](review/production06/conduite.md) · [reçu du dossier GitHub publié](review/production06/qa/recu.json) · [lecture des médias](review/production06/qa/galerie.json).

Le témoin `db681391` reste récupérable par le tag `production-05-cadences-croisees`. La production 06 est **candidate au playtest humain**, pas validée sur GPU Mac. La régie ne monte ni grille ni palmarès. Les archives ci-dessous décrivent leurs propres versions, pas la révision à chercher au titre.

# Archive — Production 05 · Cadences croisées

Branche `arena/8ffc9ed8-pack-attack-arena`, PR #1 ouverte, sans fusion. **Source `3a473da9`, lecteur `894ce43`, bundle `80578d8aba165519`.** [Lancer le jeu](README.md) · [carnet de réception 05](review/production05/README.md) · [résultats des six grilles](review/production05/chronometrage.md) · [reçu d’exécution du clone GitHub](review/production05/qa/recu.json).

Le dossier `053f515` a été cloné depuis GitHub et relancé sans npm. Le [carnet reçu](review/production05/qa/carnet.json) a comparé 30 originaux et lu les deux vidéos par plage HTTP ; le [reçu du jeu](review/production05/qa/recu.json) concerne le JavaScript exécuté, pas celui de la galerie.

Le tag `production-04-postes-en-mouvement` conserve `9690e53` et le dossier 04 complet. Aucun changement au roster, aux contrôles ou aux règles du tri. Jugement humain et validation GPU/Mac restent distincts de la réception automatisée.

## Archive — Production 04 · Postes en mouvement

PR #1, branche `arena/8ffc9ed8-pack-attack-arena` ; aucune fusion dans `main`. Programme `4743b677`, lecteur compilé `2e37b2d`, bundle `98f2fa3c05305073`. Les commits de preuves qui suivent ne changent pas l’identifiant exécutable. [Jouer](README.md) · [dossier de réception 04](review/production04/README.md) · [données de course](review/production04/qa/peloton.json).

Le dossier `dbe0f32` a été relancé depuis un clone GitHub sans dépendances de développement : [reçu du jeu exécuté](review/production04/qa/recu.json), [comparateur et lecture des deux vidéos](review/production04/qa/carnet.json).

La 03 est le **témoin humain sur Mac** (`production-03-mac-verifie` → `ba8da29a`). La 04 est une proposition jouable contrôlée par automation, en attente du jugement du pilote sur le matériel cible. Le tag 02 est toujours disponible.

## Archive — Production 03 · Jonctions en course

Source `1739a2ea`, programme publié `7497069`, dossier final `ba8da29a` : [carnet de réception 03](review/production03/README.md).

## Archive — Production 02 · Parc des matières

Delivery at the 02 checkpoint: `258e1ab`, on PR #1. The executable title stamp is `PRODUCTION 02 · db413ce1`; see the [clean-player pictures and cache incident report](review/production02/livraison/README.md). [Art and engineering handoff](ART_HANDOFF.md) · [player-camera evidence and film](review/production02/README.md). Play the tracked bundle over local HTTP. No project-size ceiling or additional standalone ZIP.

## Archive — Pass 11

Human-played checkpoint `d52ba78`, forward history retained. [Pass 11 production and QA](docs/ART_PASS_11.md) describes that release, not this candidate. The pass 10 notes below refer to a **previous repository and machine**.

## Archive — Pass 10

Base `fea9242` on `creative/starting-grid-trial`. Stable main is `2cd6c69`. Pass 09 human verdict prioritizes a fundamentally different course and genuinely threatening opponents.

- Inspected official plates 01–07 and 09 and all six supplied Seedance stills. Adopt playable narrow roller runs, perpendicular cargo, physical gate approaches, raised branches and close industrial framing.
- Integrated: folded station-based course with inside/outside travel distances, eight new race situations after the protected grid, lateral transport, elevated routes, physical checkpoint openings, geometry-driven bots and obstacle recovery shared by all racers.
- Physics regression: six seeds with 12 finishers and 84 checkpoint crossings each; verified 42 faction/gate outcomes, obstacle jump/collision, drafting, checkpoint recovery and bypass rejection.
- Competition comparison: 18 complete 12-racer fields per version, same three automated player policies; candidate expert median rank 5 instead of 1, 36.3 s in rival range instead of 7.2 s. See `presentation/pass10/AI_COMPARISON.md`.
- Playable code checkpoint `f162588`. Independent Chrome review reached race results. Advance floor markings and moved feedback toasts address the takeoff visibility findings.
- Final Chrome QA: 24 skins, 8 accessory choices, input, audio, results and replay. Full rendered run finished in 78.88 s. Continued 60 Hz browser callbacks in the sampled industrial sections and 59.99 Hz compositor feedback over the first three racing seconds. Added an offline WebM recording.
- Delivered and integrity-tested `~/Desktop/PACK-ATTACK-PASS-10.zip`. The review opens via `index.html` after extraction. Game launch from the repo: `python3 -m http.server 8096 --bind 127.0.0.1`.
- Next human playtest: compare a continuous side gallery with the shuttle/lift route, check readability of the central sprint jump, and calibrate the AI default. The strongest automated benchmark was winless and the human race-duration target remains unverified.
- Do not merge to main.
