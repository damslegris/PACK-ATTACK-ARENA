# Atelier de fabrication 09

**Ouvrir dans Blender :** [`masters/`](masters/) contient les six corps et la bibliothèque d’équipements. Unités : mètres, Z vertical ; axe d’export glTF : Y vertical. Les pièces restent séparées dans les maîtres ; l’export regroupe les pièces rigides par matière. Le jeu utilise ces exports dans le garage **et** dans la course. Il ne télécharge ni `.blend` ni image de référence.

| Matrice | Cote et détail de reprise |
|---|---|
| [01 · canette](masters/corps_01.blend) | Nouveau fût, talon, épaule, gorge et double serti. Le diamètre imprimé passe de **0,683512 à 0,547200 m**. Hauteur hors tout **1,0199447 m dans les deux éditions**, mesurée sur les sommets, languette comprise. Ne pas appliquer une échelle uniforme : régler le relèvement de l’œil libre sur la plage rivetée. |
| [02 · pompe](masters/corps_02.blend) | Corps soufflé à quatre pans, front développé selon le périmètre réel, col, écrou cannelé, guide sombre, tige de dosage exposée, selle recourbée et conduit rentrant. `PACK_PISTON` règle le prototype de course de tige, pas la taille du flacon. |
| [03 · consigne](masters/corps_03.blend) | Piqûre du fond, panse amincie et col allongé ; porcelaine, joint corail, portée, tourillon, œil et levier en fil d’inox. La bande imprimée suit le verre, pas l’inverse. |
| [04 · vrac](masters/corps_04.blend) | Verre à coins arrondis rejoignant une bouche circulaire, joint orange, dôme en verre, charnière et sauterelle. **186 penne** à lèvres biseautées et conduits creux ; placement déterministe, pièces rigides écartées de la paroi et du fond rentré. |
| [05 · pot](masters/corps_05.blend) | Récipient thermoformé conique, lieu de contact sous le pied, portée scellée, feuille imprimée avec dessous et onglet. Les quatre `opercule_*.webp` sont affectés au matériau de la membrane en jeu. |
| [06 · souple](masters/corps_06.blend) | Deux grands panneaux, joues rentrantes, fond en W, joint de dos et barrette striée. Clés **Repos / Pli de rappel** présentes sur le proche et le terrain. Le ressort de `RacerEntity` agit sur le film sans déplacer le collider ni la monture. |
| [Équipements](masters/equipements.blend) | Sept modèles identifiés par les racines `acc_*`. Patin d’élastomère, lames, douilles ou berceau relient le décor à sa prise centrale. Le choix sans accessoire n’instancie rien. |

**Imprimerie.** Les 24 estampes 1536 × 768 ont un recto et un verso, des repères latéraux et une composition cotée avant rastérisation. Quatre liens **relatifs** dans chaque maître `Mat_Body_Wrap…` ; brancher le film souhaité sur *Base Color*. Les quatre feuilles de pot, les émaux de gare, la semelle de boost et l’atlas de huit états de surface sont dans [`assets/textures/manufacture09/`](../../assets/textures/manufacture09/). Micro-normales et caisses-source de 08 sont réemployées, pas retéléchargées. La disposition de ces fichiers a de l’importance pour la reprise.

## Fabrication, hors du lecteur de vérification

Python 3.11.2, `bpy` 4.3.0, Pillow 13.0.0, NumPy 1.26.4. Node et dépendances du verrou npm pour les index et TypeScript. Les versions sont des conditions de **fabrication**, pas de jeu. Depuis la racine d’une copie de travail :

```sh
python3 -B blender/production09/estampes.py
python3 -B blender/production09/matrices.py       # 6 exports ; PACK_BODY=4 pour le seul bocal
python3 -B blender/production09/fixations.py      # importe le maître équipements de 08
python3 -B blender/production09/laminage.py
python3 -B blender/production09/quai.py
python3 -B blender/production09/semelle.py
# Réécriture FACULTATIVE des maîtres seulement
python3 -B blender/production09/matrices.py --masters
python3 -B blender/production09/fixations.py --masters
npm ci && node scripts/build_field_lods.mjs && npm run compile
```

**Ne pas échanger des index entre deux exports.** Le proche et le terrain partagent attributs, UV et cibles de morphing. Le simplificateur prend les indices du GLB concerné. Sur le banc de reconstruction, les matériaux, nœuds et triangles orientés (attributs de chaque coin inclus) sont équivalents pour les sept exports. L’ordre binaire peut varier dans Blender ; l’équivalence du LOD indépendant n’est pas déduite de celle des surfaces proches. Avec les **GLB livrés** comme entrées, les index recalculés et les 206 empreintes du lecteur sont identiques. [Reconstruction en deux temps](../../review/production09/qa/reconstruction.json) · [ouverture des sept maîtres](../../review/production09/qa/maitres.json) · [cotes des GLB](../../review/production09/qa/cotes.json) · [contrôle du contenu sans traversée du verre](../../review/production09/qa/contenu.json).
