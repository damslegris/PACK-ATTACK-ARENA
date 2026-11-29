# PACK ATTACK · Passe de finition 04

## Version jouable

Depuis le dossier `pack-attack`, lancer `python3 scripts/serve.py 8096` puis ouvrir [TRI OR DIE](http://127.0.0.1:8096/) dans Chrome. La passe 03 reste récupérable au commit `62e8c49`.

## Transformation intégrée

- **Machines de descente.** Le tambour de réception et le manchon de service du granulateur sont deux GLB construits dans Blender. Ils ont des assemblages complets, des accès visibles, des colliers, des joints, des supports et des finitions distinctes. L’occlusion est précalculée sur les sommets. Les turbines ont des pales à profil plein, des carters segmentés, un moyeu usiné et un socle ancré. Leur implantation dégage une partie du tambour depuis la piste.
- **Connexions dans le site.** Deux niveaux de terrasses et un passage technique sous la piste rendent la différence d’altitude lisible. Les conduites et les appuis relient le court de maintenance à la réception. Le convoyeur arqué et les grandes masses de la passe 03 restent en place.
- **Fabrication et matières.** La bibliothèque de surfaces réunit 11 textures locales pour le béton préfabriqué, le revêtement poudré, le métal brossé et le caoutchouc. Les vitrages ont des reflets diélectriques. Les obstacles ont une face signalétique cadrée par un châssis et des protections. L’atelier dispose d’un vérin télescopique dont l’animation suit le bras de tri. La cinématique de la pince reste pilotée par les paramètres de collision existants.
- **Rendu.** En qualité haute, l’occlusion de contact est calculée sur une image de profondeur à demi-résolution puis filtrée selon la profondeur. Le départ et la descente reçoivent des reflets satinés en espace écran. Le parcours utilise des masques de rugosité et des joints de chaussée. Un éclairage chaud local est associé aux luminaires et le ciel est rebaké. La qualité moyenne conserve le chemin de rendu direct.

Les silhouettes générales, la géométrie jouable, la caméra, les règles, les personnages et l’interface sont celles de la passe 03. [Source Blender des deux assemblages](../blender/build_descent_receiving.py) · [Générateur des surfaces](../blender/generate_industrial_materials.py) · [Générateur du ciel](../blender/generate_daylight.py)

## Captures en jeu

Les PNG sont des captures WebGL à 1920 × 1080. Les coordonnées du joueur et de la caméra, sa vitesse et les temps de capture correspondent exactement à la référence du commit `62e8c49`. Les planches JPG réunissent les captures réduites, sans retouche. [Positions de capture](../presentation/pass04/positions-cameras.json)

| Vue | Avant / après | Capture du build |
|---|---|---|
| Départ | [Comparatif](../presentation/pass04/comparatifs/grid-chase.jpg) | [Grille](../presentation/pass04/apres/grid.png) |
| Usine de tri | [Comparatif](../presentation/pass04/comparatifs/sorting.jpg) | [Approche](../presentation/pass04/apres/factory-arrival.png) · [Trois filières](../presentation/pass04/apres/sorting-gates.png) |
| Descente | [Comparatif](../presentation/pass04/comparatifs/descent.jpg) | [Vue complète](../presentation/pass04/apres/descent.png) |
| Sous le convoyeur | [Comparatif](../presentation/pass04/comparatifs/descent-sprint.jpg) | [Échange inférieur](../presentation/pass04/apres/descent-exchange.png) |

## Revue indépendante

Un nouveau reviewer a travaillé à partir des planches 05, 06 et 07 et des captures de jeu. Il a évalué le rendu indépendamment des notes des productions antérieures. Il donne **6,7/10** à la version livrée sur ce référentiel. Il relève la construction de la turbine, la différenciation des matériaux, les reflets adoucis et la lecture de l’assemblage hydraulique.

Le bassin comporte encore des surfaces vides et des silos secondaires répétitifs. Une limite entre revêtement mat et réfléchissant se lit dans l’échange inférieur. Le tri garde plusieurs bandeaux visuels en concurrence avec la machine et le convoyeur. Le reviewer a relevé des marques verticales sur le bandeau de béton à gauche du départ, alignées avec les garde-corps. Les images fixes ne permettent pas d’en diagnostiquer la cause. Le résultat reste en dessous du niveau de finition demandé dans les planches.

## Vérification

- `npm run compile` et `git diff --check` ont réussi. Six courses de simulation sur les six factions ont produit 72 arrivées, 12 rangs uniques et 84 passages de checkpoint par course. Les scénarios ciblés de réapparition et de mauvais tri réussissent.
- Dans Chrome, trois courses automatisées ont atteint les résultats. Les tests passent pour la sélection, les commandes, la pause et la reprise, la relance, le décodage audio et les classements. Les captures finales et le test navigateur ne signalent aucune erreur de l’application. [Relevé navigateur](../presentation/pass04/validation-navigateur.json) · [Résultats en jeu](../presentation/pass04/apres/resultats.png)
- Aucun changement dans les fichiers de physique, de course, d’interface, de personnages ou de configuration de parcours par rapport à la passe 03.

## Mesures à 1920 × 1080

Chrome 158 headless, ANGLE Metal sur Apple M4 Pro, 12 concurrents. Le relevé synchronisé initial de la passe 04 a donné 30 FPS et 33,4 ms au P95 sur les trois fenêtres en qualité haute. Le débit a ensuite été mesuré avec la synchronisation et la limitation explicite de Chrome désactivées. Ces valeurs mesurent les rappels d’animation et la soumission du rendu. Elles ne donnent ni la fréquence de présentation à l’écran ni le temps GPU isolé.

| Secteur, qualité haute | P95 sans plafond, passe 03 | P95 sans plafond, passe 04 |
|---|---:|---:|
| Départ | 7,5 ms | 9,6 ms |
| Usine de tri | 3,8 ms | 5,4 ms |
| Descente | 3,2 ms | 4,7 ms |

Les nouvelles passes ont un coût mesurable. Le débit non plafonné reste supérieur à l’équivalent de 60 rappels par seconde dans ces fenêtres. [Référence sans plafond](../presentation/pass04/debit-reference.json) · [Passe 04 sans plafond](../presentation/pass04/debit-passe04.json)

La comparaison appariée avec synchronisation active a ensuite donné **30,0 FPS et 33,4 ms au P95 sur les deux versions**, sur trois fenêtres de 72 intervalles. Le plafond observé est commun aux deux builds dans cette session. Une session d’affichage permettant de vérifier 60 FPS synchronisés reste nécessaire. [Cadence de référence](../presentation/pass04/cadence-reference.json) · [Cadence passe 04](../presentation/pass04/cadence-passe04.json)
