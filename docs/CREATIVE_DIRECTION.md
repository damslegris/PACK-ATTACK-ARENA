# Direction Artistique & Portail Qualité — PACK ATTACK® (Electric Emerald)

## 1. Vision Créative : *Electric Emerald*

**PACK ATTACK®** traduit l’identité **CITEO** dans une esthétique de compétition sportive et industrielle en plein air, énergique, graphique et immédiatement mémorable :

1. **Palette Officielle Haute Visibilité** :
   - **Jaune Électrique (`#F4FF00`)** : énergie, vitesse, signalétique de danger, *Bac Jaune*, équipe à domicile `01 THE RECYCLERS`.
   - **Vert Émeraude (`#00B878`)** : architecture monumentale *TRI OR DIE*, tapis roulants express, portiques *Réemploi & Consigne*, structure **3R**.
   - **Noir Carbone (`#101010`)** : contraste graphique maximal pour le logotype *PACK ATTACK®*, l’interface inclinée et les châssis d’acier.
   - **Blanc Industriel (`#EBECE6`) & Gris Béton (`#D9D9D6`)** : dalles de béton banché, silos monumentaux, fresques murales `3R` et lisibilité immédiate des coureurs colorés sur la piste.
2. **Atmosphère Solaire de Stade Industriel** :
   - Ciel azur vibrant (`#1373E8` &rarr; `#5EB9FF`) ponctué de cumulus blancs stylisés à base plate, fidèle aux planches `05.png`, `06.png` et `07.png`.
   - Éclairage solaire directionnel franc (`PCFSoftShadowMap` `2048×2048` calé dynamiquement sur le joueur) projetant des ombres architecturales nettes sur le béton clair et l’acier jaune/émeraude.
   - Carte d’environnement PBR procédurale (`PMREMGenerator`) permettant à l’aluminium froissé, au verre consigné et à l’opercule métallisé de capter de véritables reflets solaires.

---

## 2. Fidélité aux 6 Personnages-Emballages (Zéro Anthropomorphisme)

Conformément à la règle absolue de la compétition :
- **Aucun visage, aucun œil, aucune bouche, aucun bras, aucune jambe** n’est présent sur les modèles 3D, les 24 textures ou les 7 accessoires cosmétiques.
- Chaque avatar tire son charisme de sa **vraie géométrie d’emballage** modélisée sous Blender 4.3 :
  - `01 THE RECYCLERS` : canette aluminium 330 mL cabossée/facettée, col rétreint argenté, anneau d’ouverture (*pull-tab*) modélisé en 3D.
  - `02 THE RELOADERS` : flacon rechargeable bleu électrique à épaules carrées adoucies, bague nervurée et tête de pompe doseuse translucide.
  - `03 THE COMEBACKS` : bouteille consignée élancée en verre vert émeraude translucide (`opacity: 0.84`), bouchon mécanique blanc en céramique, joint rouge et étrier métallique articulé.
  - `04 THE BULKERS` : bocal en verre clair transparent (`opacity: 0.44`) laissant voir **95 légumineuses 3D** naturellement réparties à l’intérieur, coiffé d’un couvercle métallique doré et ceint d’un bandeau orange *VRAC*.
  - `05 THE NAKED PACKS` : pot de yaourt individuel tronconique blanc/magenta sans carton superflu, collerette supérieure et opercule en aluminium argenté froissé.
  - `06 THE BIG ONES` : grand sachet souple gonflé violet à soudures crantées en haut et en bas, plis de tension latéraux et marquage `XXL`.

### Expressivité Physique Non-Humanoïde
En course, `RacerEntity` anime chaque emballage selon la physique de son matériau :
- Bondissement rythmique synchronisé à la vitesse, inclinaison vers l’avant à l’accélération et roulis dans les virages.
- **Squash & Stretch** différencié à l’impulsion et à la réception (souple et ample sur le sachet `06`, vif sur le pot `05`, rigide et cristallin sur la bouteille `03` et le bocal `04`).
- Oscillation d’impact amortie lors des contacts avec les balayeurs rotatifs ou entre concurrents.

---

## 3. Système de 24 Skins & 8 Accessoires Modulaires

- **4 variantes graphiques par équipe (`24 skins` `1024×1024`)** : *Officiel*, *Rayures / Éclairs Athlétiques*, *Damier / Trame Sport*, *Split Carbone*. Chaque skin conserve strictement la couleur de faction, le numéro officiel (`01` à `06`) et le pictogramme CITEO sur la face avant **et** la face arrière (garantissant l’identification immédiate vue de dos par la caméra joueur).
- **Accessoires non-humanoïdes (`accessories.glb`)** : *Aucun*, *Cornes Électriques*, *Casquette 3R*, *Casque Audio Pro*, *Couronne Or*, *Haut-de-Forme*, *Bandeau Sport*, *Ailes Aéro*. Chaque point d’ancrage (`accessoryAttachY`, `accessoryScale`) est calibré par gabarit afin d’éviter toute collision géométrique.

---

## 4. Synthèse du Portail Qualité (*Artistic Benchmark Gate*)

Trois passes complètes de revue critique sur rendus WebGL réels `1920×1080` ont été conduites :
- **Passe 1 (Rejet & Diagnostic)** : identification d’un horizon trop pâle dû au tone-mapping ACESFilmic sur le dôme céleste, d’ombres portées trop douces par excès de lumière hémisphérique, d’une rognure droite sur les textures de portiques `portal_*.png`, d’un glyphe Unicode trophée manquant sous Linux headless et d’un nombre élevé d’appels de dessin (`905` draw calls) lié aux poteaux de garde-corps individuels.
- **Passe 2 (Correction Structurelle)** : passage du ciel en `toneMapped: false` sur sphère `1650m`, rééquilibrage soleil/hémisphère (`3.20` vs `0.50`), régénération des textures de portiques avec marges internes larges, remplacement des symboles par des SVG vectoriels inline, et fusion géométrique (`mergeGeometries`) des garde-corps et piliers réduisant les draw calls jusqu’à `146–498` en course.
- **Passe 3 (Polissage Final & Validation `>= 9.2/10`)** : affinage de l’échelle équirectangulaire `2048×1024` des cumulus blancs stylisés et rehaussement des panneaux `PACK ATTACK` sur le stade d’arrivée au-dessus des fresques `3R`. Approbation unanime sur les 3 piliers (*Visuel*, *Gameplay*, *Technique*).
