# PACK ATTACK · Passe environnement 03

## Jouer

Depuis le dossier `pack-attack`, lancer `python3 scripts/serve.py 8096` puis ouvrir [le jeu local](http://127.0.0.1:8096/) dans Chrome avec WebGL 2. Le jeu compilé et ses ressources se chargent localement. La V2 d’origine reste récupérable au commit `3b2b7a026ea568cd89ffa7cb9933107bf2071b9a`.

## Direction architecturale

- **Départ.** Deux rives composent l’arène autour du portique TRI OR DIE. La galerie à porte-à-faux incurvée et ses appuis ouverts dégagent la vue à gauche. Le poste de course à droite repose sur des appuis inclinés. Le convoyeur en treillis et ses tours d’alimentation construisent le plan suivant derrière le portique.
- **Usine de tri.** Des travées asymétriques à sheds relient la réception, le poste vitré et le transfert suspendu. Les bras de tri se lisent dans la continuité des conduites, du convoyeur et des trois voies. Les marques d’approche reprennent leur signalétique.
- **Descente écrasante.** Le pont-convoyeur cintré donne l’échelle du dénivelé entre le tambour de réception, les tours de granulation et les ateliers d’expédition. La piste surélevée laisse voir les voies de service et les aires de chargement en contrebas. Sheds, silos et cheminées forment les plans plus éloignés.
- **Surfaces et lumière.** Les fondations de la palette sont le béton, l’acier et le blanc industriel. L’émeraude identifie les structures de transfert. Le jaune reste concentré sur les dangers, protections et repères utiles. Le béton de course, le dallage des ateliers et le revêtement de descente ont des finitions propres. Une nouvelle texture de ciel procédurale, un soleil latéral et une brume de distance définissent les volumes.

Les sept planches originales ont guidé la passe. Les références additionnelles ont servi à examiner le contraste architectural et le guidage visuel, le rapport entre piste et équipement sportif, et les liaisons entre machines et bâtiments. [DICE, architecture de la ville de Glass](https://www.ea.com/amp/news/mirrors-edge-catalyst-dev-diary-city-and-narrative) · [Ubisoft, Trackmania](https://www.ubisoft.com/en-us/games/trackmania) · [Coffee Stain, Satisfactory](https://www.satisfactorygame.com/)

La géométrie de course, les obstacles interactifs, les personnages, les skins, les menus et le HUD utilisent les fichiers V2. Les environnements ont été assemblés dans le moteur avec les ressources locales et regroupés par matériau. Le script [generate_daylight.py](../blender/generate_daylight.py) génère la nouvelle texture du ciel.

## Captures comparables

Les PNG sont issus du moteur jouable à 1920 × 1080. La V2 a été lancée depuis une extraction Git du commit de référence. Les positions du joueur et de la caméra, la vitesse et les temps de capture correspondent exactement pour les deux builds, à graine identique. [Positions et chronologie](../presentation/pass03/positions-cameras.json)

| Moment | Avant / après | Vue du jeu |
|---|---|---|
| Départ | [Grille](../presentation/pass03/comparatifs/grid.jpg) | [Caméra de course](../presentation/pass03/apres/grid-chase.png) |
| Tri robotisé | [Usine](../presentation/pass03/comparatifs/sorting.jpg) | [Approche](../presentation/pass03/apres/transfer-platforms.png) · [Trois voies](../presentation/pass03/apres/sorting-gates.png) |
| Descente | [Descente écrasante](../presentation/pass03/comparatifs/descent.jpg) | [Sous le convoyeur](../presentation/pass03/apres/descent-sprint.png) · [Échange inférieur](../presentation/pass03/apres/descent-exchange.png) |
| Autres sections |  | [Chicanes](../presentation/pass03/apres/chicanes.png) · [Viaduc](../presentation/pass03/apres/conveyor-viaduct.png) · [Sommet](../presentation/pass03/apres/summit.png) · [Arrivée](../presentation/pass03/apres/finish.png) |

## Revue visuelle indépendante

**8,0/10 pour l’environnement, contre 6,7/10 pour la V2 réévaluée avec la même grille.** Départ 7,8, usine 7,9, descente 8,2. Le reviewer a évalué la composition, l’échelle, la crédibilité industrielle, la variété, les matières, la lumière, l’arrière-plan, la fidélité et la lisibilité à partir des sept planches et des captures appariées. Il relève la profondeur créée par la deuxième structure derrière le départ, la continuité entre les ateliers du tri et l’identité distincte de la descente. La trajectoire et les obstacles restent lisibles.

La chaleur de l’éclairage, les reflets de surface, la définition des nuages et la richesse des transitions restent en deçà des planches. Les bacs masquent une partie du marquage 3R au départ. Le panneau d’entrée du tri passe brièvement derrière le HUD à courte distance. La vue d’approche montre le panneau entier. La cible de 9/10 reste ouverte.

## Tests de régression

- Six courses simulées à 120 Hz, avec un personnage joueur de chaque faction, ont produit 72 arrivées. Chaque course a donné 12 rangs uniques et 7 checkpoints par pilote. Le dernier pilote a franchi l’arrivée entre 119,58 s et 163,92 s.
- Les vérifications ciblées ont confirmé le retour au checkpoint et la pénalité de mauvaise filière. La commande d’avancée seule s’est arrêtée au premier secteur de convoyeurs.
- Le test navigateur utilise des entrées clavier et souris pour la sélection, le départ, le déplacement, le saut, le dash, la pause, le redémarrage et la relance. Il vérifie le décodage des 20 pistes audio et le démarrage de la musique. Les courses accélérées couvrent le classement, les points de tri et les résultats.
- Le build TypeScript, le test de course et les contrôles Git sont reproductibles avec `npm run compile`, `npm run test:race` et `git diff --check`. Le protocole de captures utilise [capture_environments.mjs](../scripts/capture_environments.mjs), [browser_driver.mjs](../scripts/browser_driver.mjs) et une instance Chrome dédiée à l’inspection locale.

Les trois courses accélérées dans Chrome ont atteint les résultats avec 12 rangs uniques. Le joueur automatisé a terminé en 128,81 s, 103,18 s et 99,28 s. Chrome n’a signalé aucune erreur applicative. [Résultats navigateur](../presentation/pass03/validation-navigateur.json) · [Écran de résultats](../presentation/pass03/apres/resultats.png) · [Journal des simulations](../presentation/pass03/regression-physique.jsonl)

## Performance à 1920 × 1080

Mesures dans Chrome headless avec ANGLE Metal sur Apple M4 Pro et 12 pilotes. Chaque série utilise 120 intervalles d’image après échauffement. Les valeurs portent sur les fenêtres mesurées.

| Secteur | Qualité | FPS moyens | P95 intervalle | Appels de rendu moyens |
|---|---|---:|---:|---:|
| Départ | Haute | 60,0 | 16,8 ms | 1 710 |
| Usine de tri | Haute | 60,0 | 16,8 ms | 536 |
| Descente | Haute | 60,0 | 16,7 ms | 244 |
| Usine de tri | Moyenne | 60,0 | 16,7 ms | 537 |

Aucun intervalle n’a dépassé 33,34 ms dans ces fenêtres. La tentative de mesure sur une course continue a été interrompue quand les images du navigateur se sont suspendues à 119 s de course, jusqu’au délai d’expiration du test. Les échantillons ci-dessus et les courses accélérées ont été validés dans une deuxième session. Le temps GPU isolé, les performances sur d’autres machines et le ressenti humain restent à évaluer.
