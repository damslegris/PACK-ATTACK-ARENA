# Production 07 · Lignes jumelles

**À ouvrir après le Pull dans GitHub Desktop :** `python3 scripts/serve.py 8097`, puis [jouer](http://127.0.0.1:8097/) ou [ouvrir la revue interactive](http://127.0.0.1:8097/review/production07/). Le jeu doit signer **PRODUCTION 07 · d924d034**. Le lecteur compilé `b6cd001` et les médias sont sur la même branche que la [PR #1](https://github.com/damslegris/PACK-ATTACK-ARENA/pull/1). La version 06 complète reste au tag [`production-06-regie-de-piste`](https://github.com/damslegris/PACK-ATTACK-ARENA/tree/production-06-regie-de-piste), commit `f1f1e5d5`. Aucun outil de fabrication à installer pour le playtest.

## Quatre prises, trois paires

Les cotes sont des **stations dans le sens de la course**, pas les Z du monde ; gauche/droite sont celles du pilote. Les images Mac sont les fenêtres de jeu recadrées des PNG du directeur ([dimensions de recadrage et SHA-256](reperes/origine.json)). Le témoin 06 et le candidat 07 reprennent le même sujet, la même focale, le même œil, la même orientation et le même instant de machine. Ce calage reconstitue une vue, pas une télémétrie exacte de la partie Mac.

| Prise | Localisation et correction | Trois lectures |
|---|---|---|
| **20 · 399 m** | Gauche du quai grillagé, avant **04 Déchargement**. `sertisseuse_04` passe de (414 ; −2) à (411,4 ; −6,50) ; `D7_sertir` lui répond à +6,50. Presses identiques de 5,40 × 1,18 × 2,24 m. | [Mac](reperes/20.jpg) · [06](avant/20.jpg) · [07](apres/20.jpg) |
| **21 · 141 m** | Montée vers **03 Convoyeurs**. Le balancier gauche `V6_bielle` conserve ses dimensions, bras, badge, cycle et course. Sa base quitte la semelle du portique : 152,90 → 156,05 m ; x −3,30 → −3,70. `D7_bielle` est à 157,85 m, x +3,85, angle miroir. | [Mac](reperes/21.jpg) · [06](avant/21.jpg) · [07](apres/21.jpg) |
| **22 · 394 m** | Vue plus centrale du **même poste** que 20, avec la charge au premier plan. La paire s’ouvre sur **04 Déchargement** et laisse la prise du pad à 423,3 m. Il n’existe pas de deuxième paire cachée sur ce quai. | [Mac](reperes/22.jpg) · [06](avant/22.jpg) · [07](apres/22.jpg) |
| **23 · 1 250 m** | Après le raccourci, sous l’enseigne **Sprint final**, face à **Bac jaune / Réemploi**. `F9_affranchir` et `D7_affranchir` à 1 262 m, x ±6,85. Le couple précède les **portes de faction**, à 1 282 m ; l’enseigne de secteur à 1 256 m n’est pas une porte de tri. | [Mac](reperes/23.jpg) · [06](avant/23.jpg) · [07](apres/23.jpg) |

**Calage.** Au déchargement, course verticale 4,65 m, période 3,65 s, déphasage 0,52 tour ; à l’affranchissement, 3,66 m, 3,14 s, déphasage 0,47 tour. À la trémie, volants de diamètre 1,51 m, bras de 3,74 m et période 3,83 s ; phases 0,61 / 0,95, angles de signes opposés. Les têtes d’outil sont modélisées par la même fabrique que les originaux. C’est la pose mécanique qui alimente les corps de contact et la lecture des rivaux ; les teintes d’avertissement ne déclenchent pas les chocs.

**Réservations locales, pas de refonte.** Le premier essai mettait des semelles à travers une galerie et un rail sous le quai final. Le contrôle des maillages a motivé quatre dégagements localisés : recul de la trémie tribord de 3,30 m avec son arrivée ; halle de déchargement glissée vers l’amont et six travées du sas resserrées ; quai logistique n°3 reculé de 6 m ; voie de retour sous l’affranchissement décalée parallèlement d’environ 5 m. Ni tabliers, ni portes, ni pads, ni ordre des secteurs ne sont déplacés. [Manifeste par image](manifest.json) · [contrôle des dégagements](qa/gabarits.json).

## Images, films et contrôles

- **Depuis la course :** [impacteurs](impacteurs.mp4) · [presses du quai et du dernier tri](presses.mp4). Les trois passages en peloton proviennent d’un même tour au clavier avec onze rivaux. Le film des impacteurs ajoute le contact du tour solo, avec reprise après le choc. Pas de replacement du joueur pendant ces tours.
- **Depuis l’inspection :** [film God Camera](camera-dieu.mp4) · [campus en perspective](camera/campus-aerien.jpg) · [nadir complet](camera/campus-vertical.jpg) · [quai en plongée](camera/quai-eleve.jpg) · [gros plan sur l’outillage](camera/presse-detail.jpg) · [sous le tablier](camera/sous-structure.jpg) · [console](camera/pupitre.jpg). Ce sont des rendus du monde WebGL commandés au clavier et à la souris, sans carte plaquée ni caméra de production extérieure.
- [Commandes et visite guidée](commandes.md) · [résultats, mesures et limites](validation.md) · [refaire les épreuves](../../scripts/production07/README.md). Les vidéos silencieuses sont échantillonnées à 10 images/s pour la revue ; leur cadence ne mesure pas celle du jeu.

[Aperçu du comparateur publié](comparateur.jpg) · [titre du jeu servi sur le port 8097](titre.jpg) · [vérification du jeu **et** des trois films](validation.md#livraison).

La mise au point du ressenti de vitesse, des effets de boost et de la caméra de poursuite **n’a pas commencé**.
