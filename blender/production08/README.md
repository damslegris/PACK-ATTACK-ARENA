# Outillage des emballages / édition 08

**Pour retoucher une pièce** : ouvrir `masters/tirage_01.blend` à `tirage_06.blend` ou `masters/equipements.blend` dans Blender 4.3+. Ce sont les maillages de travail en mètres, Z vers le haut, avec les séparations de matière, le profil des fermetures et les UV ; ce ne sont pas des images de présentation. Dans `Mat_Body_Wrap…`, quatre nœuds utilisent les films livrés par liens **relatifs**. Rebrancher le film voulu sur *Base Color*. Le GLB livré est sans ses quatre images : le jeu affecte la sélection à l’exécution, sans dupliquer la géométrie. Ne pas déplacer les `.blend` hors du projet sans relier les images.

| Maître | Zones de fabrication | Sens du contrôle |
|---|---|---|
| 01 | Corps régulier, sertis, deux fonds, languette et rivet conservés du maître `start08`, raidisseurs emboutis ajoutés | Éclat au ras du talon et sur le contre-pli, pas de flanc cabossé |
| 02 | Flacon superelliptique, fond rentré, cylindre cannelé, piston, levier en selle, conduit de sortie | La largeur d’UV suit le périmètre réel ; éviter le « 02 » étiré à la face plate |
| 03 | Piqûre et pied épais, épaule continue, col creux, bouchon porcelaine, joint double lèvre, étrier et levier en fil | Bouteille verte lisible par sa forme avant le motif |
| 04 | Verre clair à deux profils, bande papier, capsule twist-off, mélange de pois/haricots/lentilles avec seconde épaisseur visible | Grains colorés, hiles, gorges et orientations distinctes plutôt que sphères identiques en rangées |
| 05 | Pot étiré, pied et rebord roulés, opercule embouti et bec de pelage | La laque et le plastique ne réagissent pas comme la feuille métallique |
| 06 | Sachet pincé aux extrémités, V de tension, soufflets, joint dorsal et mors de soudure | Conserver la profondeur de profil ; ne pas remplacer le souple par une boîte |
| Équipements | `acc_horns`, `acc_cap`, `acc_headphones`, `acc_crown`, `acc_tophat`, `acc_ribbon`, `acc_wings` | Les mêmes attaches et sélections que 07, plus le choix sans accessoire |

## Refabriquer (pas nécessaire pour jouer)

Dans une **copie de travail** du dépôt. Versions utilisées : Python 3.11.2, module `bpy` 4.3.0, NumPy 1.26.4, Pillow 13.0.0. Les polices et la canette source sont celles du projet. Il n’y a pas de texture à chercher sur un serveur. Les dépendances d’atelier sont séparées du lecteur.

```sh
python3 -B blender/production08/tampographie.py    # 24 films + 3 micro-normales
python3 -B blender/production08/finition.py       # 4 microstructures dans une carte
python3 -B blender/production08/emballages.py     # 6 exports GLB optimisés
python3 -B blender/production08/equipements.py    # 7 attaches, un GLB
node scripts/build_field_lods.mjs                # après toute modification des primitives
# Facultatif : réécrire les sources éditables, sans réécrire les GLB
python3 -B blender/production08/emballages.py --masters
python3 -B blender/production08/equipements.py --masters
```

La version moteur utilise les fichiers de `assets/models/atelier08`, `assets/textures/atelier08` et `assets/art/plant/field-indices.bin`. **Ne pas recopier un ancien index d’un maillage différent.** Dans la reconstruction indépendante, les sept GLB ont les mêmes attributs, matériaux, nœuds et triangles orientés. Blender a énuméré autrement des triangles des pièces jointes dans trois fichiers ; ce n’est pas une promesse d’identité binaire de tous les réexports DCC. Avec les GLB livrés, le LOD régénéré, le manifeste, le HTML et le bundle sont identiques octet pour octet. [Reçu détaillé](../../review/production08/qa/reconstruction.json).
