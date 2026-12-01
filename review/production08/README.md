# PACK ATTACK · Production 08 — Matière et propulsion

**À jouer :** [lancement Mac depuis GitHub Desktop](../../README.md). Le titre doit indiquer **`PRODUCTION 08 · d0083996`**. Le lecteur est déjà compilé ; le dossier ci-dessous n’alimente ni le moteur ni l’interface du jeu.

**À regarder :** après lancement de `python3 scripts/serve.py 8097`, ouvrir **http://127.0.0.1:8097/review/production08/**. La salle locale permet de projeter les films, changer de livrée et d’angle, ouvrir les originaux et écouter le bus d’effets. Depuis GitHub, les liens de ce carnet mènent directement aux fichiers. [Aperçu de la salle](salon.jpg).

| Pour décider | Ouvrir | Ce que la prise permet de comparer |
|---|---|---|
| Est-ce que le tri se ressent avant de lire le compteur ? | [Allure normale](cinema/regime.mp4) · [Maj](cinema/manuel.mp4) · **[Tri optimal](cinema/tri.mp4)** | 07 à gauche, 08 à droite. Mêmes entrées et même instant ; silhouette, traînée, glissières en bord d’image, reprise du champ. |
| Est-ce que cela tient sur tout le parcours ? | **[Course 08 intégrale](cinema/course.mp4)** · [trace au clavier](qa/conduite.json) | 1 min 54,6 s de la grille aux résultats à 5 images/s de jeu ; ce n’est pas une mesure de fluidité matérielle. |
| Peut-on viser le même outil dans les deux projections ? | **[Film de régie A](regie/navigation.mp4)** · [plan sans interface](regie/plan-propre.jpg) | Une prise : vue d’ensemble, plan parallèle, zoom sur le vérin, perspective, orbite, retour au pilote. |
| Les six formes et leurs impressions sont-elles lisibles ? | **[Tournette 07/08](cinema/tournette.mp4)** · [retours sur le premier tirage C](planches/retour-atelier.jpg) | Six tours complets sous la même lumière. La salle locale offre aussi les 24 sélections de chaque version, face, trois-quarts, profil, dos. |
| Que reste-t-il visible au volant ? | [Départ 07](route/07/grille.jpg) / [08](route/08/grille.jpg) · [sertissage 07](atelier/07/sertir.jpg) / [08](atelier/08/sertir.jpg) · [robot 07](atelier/07/robot.jpg) / [08](atelier/08/robot.jpg) | Neuf secteurs en conduite et sept postes en plans fixes ; les vues de régie ne remplacent pas la caméra de course. |
| Quels sons changent ? | [Audition, 5,2 s](cinema/timbres.m4a) · [cues et essai muet](qa/son.json) | Maj et tri optimal, relais puis décharge de presse, relais puis frappe ; prise du lecteur, pas de montage sonore sur les films. |

**Planches de fabrication 08 :** [01 aluminium](planches/08/equipe-01.jpg) · [02 flacon](planches/08/equipe-02.jpg) · [03 consigne](planches/08/equipe-03.jpg) · [04 bocal](planches/08/equipe-04.jpg) · [05 pot](planches/08/equipe-05.jpg) · [06 sachet](planches/08/equipe-06.jpg). [Maîtres Blender, UV et recettes](../../blender/production08/README.md) · [passation artistique](../../ART_HANDOFF.md).

## Rejouer sur le Mac

1. Dans **Jouer**, prendre la 01 officielle. Alterner une accélération normale, **Maj**, puis **BAC JAUNE** à une porte de tri. Vérifier la direction de la pose, l’ouverture du champ et le retour au net. **Options → Mouvement réduit** permet de comparer sans l’obturation. Le chrono et les règles ne changent pas.
2. Dans **Options → Mode debug / inspection**, appuyer sur **G, O, T**, puis zoomer à la molette ou au pavé sur une presse. **T** revient à la perspective sans changer de cible ; glisser au bouton droit pour orbiter. **J/K** règlent uniquement la vitesse. **H** masque le pupitre, **R** rend le pilote. **Maj** n’accélère pas en inspection.
3. En cas de mauvaise édition, regarder le badge du **jeu**, pas le titre du dossier : arrêter l’ancien serveur, faire **Pull origin** sur la branche de la PR, relancer le serveur et recharger l’onglet.

## Provenance et limites

| Jalon jouable | Source → lecteur sur la branche | Portée |
|---|---|---|
| A | `9f542c3` → `33cef7e`, reçu `e797c56` | Régie avant toute refonte visuelle. |
| B | `9d4f051` → `e62eae7` | Propulsion, poursuite et timbres avant refabrication des emballages. |
| C | `bdf5dc1` → `2086005` | Premiers maîtres, tirages, attaches et indices. |
| D–F | `6b3b720` → `94e8634` | Corrections sur tirages réels, organes et matières, départ, jet. |
| G | `d008399` → `4efa968` | Garde de cadrage aux jonctions ; lecteur final. |

**Point de retour :** tag `production-07-lignes-jumelles` sur `7c6ac195`. **[Mesures, contrôles négatifs et limites](validation.md)** · [jeu exécuté depuis le clone de livraison](qa/recu.json) · [sélecteurs et médias vérifiés](qa/galerie.json) · [refaire les contrôles](../../scripts/production08/README.md). Les films sont des rendus du jeu à pas fixe ; les essais natifs et les lectures synchrones SwiftShader sont consignés séparément. **La validation du confort au trackpad et de la cadence sur GPU Mac reste à faire.**
