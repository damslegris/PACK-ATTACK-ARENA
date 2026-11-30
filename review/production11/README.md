# Production 11 · Performance Breakthrough

**[Banc comparatif et quatre films](index.html)** · [23 postes chiffrés](postes.md) · [cadence native et chargement](cadence.md) · [choix de rendu / différences visibles](choix.md) · [contrôles et réserves](validation.md) · [reçu du clone GitHub](publication.md).

La 10 reste l’édition artistique de référence, la 11 l’édition client. Sur SwiftShader, en **Équilibré**, le temps médian par image bloquée diminue de **34 % à la grille**, **32 % à l’atelier**, **30 % à la sortie d’un Super Boost**, **34 % à l’arrivée** et **46 % devant le bocal**. En roulage réellement cadencé par Chromium, Fluide, le P50 passe de **1 300 à 817 ms**. Cela justifie les optimisations, **pas une certification de 30/60 FPS sur Mac**. Le poste de revue ne dispose pas d’un Mac ou d’un GPU de jeu.

## Jouer aux deux sans écraser l’une des éditions

**11 · copie habituelle.** Dans GitHub Desktop, branche `arena/8ffc9ed8-pack-attack-arena`, Fetch puis Pull. Depuis son dossier :

```sh
python3 scripts/serve.py 8097
```

Ouvrir **http://127.0.0.1:8097/**. Badge **`PRODUCTION 11 · b31b08b5`**, journal `bundle 0079739948ff8840`. [La salle](http://127.0.0.1:8097/review/production11/) est facultative ; aucun film n’est chargé par le jeu.

**10 · copie figée.** Dans le dossier **parent**, pas dans le dépôt 11, utiliser le tag [`production-10-showcase`](https://github.com/damslegris/PACK-ATTACK-ARENA/tree/production-10-showcase) :

```sh
git clone --depth 1 --branch production-10-showcase https://github.com/damslegris/PACK-ATTACK-ARENA.git PACK-ATTACK-SHOWCASE
cd PACK-ATTACK-SHOWCASE
python3 scripts/serve.py 8098
```

Ouvrir **http://127.0.0.1:8098/**. Badge **`PRODUCTION 10 · 71b0f82a`**, journal `bundle 5b8db3c49296b411`. Garder cette copie au tag, **sans Pull**. Le tag désigne `f61147a3ec585c096c0f9e47ca0259064356ae8f`, y compris les 236 fichiers signés de la livraison, les sources et scènes éditables, les textures, le lecteur, le laboratoire, les films et les rapports. Aucun dépôt dupliqué à l’intérieur du jeu.

Terminer chaque serveur avec `Ctrl-C`. Après mise à jour : arrêter l’ancien serveur, relancer, recharger la page du **jeu**, comparer le badge. Python 3 et un navigateur WebGL 2 suffisent après récupération. Pas de npm, Blender, compte de jeu ou service distant pour jouer.

## Quel rendu choisir ?

| Mode | Rendu et usage | DPR max. / budget maximum avant facteur de définition |
|---|---|---|
| **Auto** (défaut) | Premier départ prudent en Fluide, sans écran de calibration. Mesure les intervalles réellement observés dans le garage, le décompte et la course. Définition adaptative ; changement de famille de shaders seulement à une frontière de menu/départ. Mémorisé localement. | Hérite du profil actif. Facteur 68–100 %, plancher de lisibilité lorsque la taille du viewport le permet. |
| **Fluide** | Appareil modeste. Un lobe GGX pour l’industrie, métal/diélectrique et sky conservés, contact orienté plutôt que PCF ; lentille courte. | 1× / 921 600 px |
| **Équilibré** | Premier essai conseillé en présentation client. Matériaux détaillés, PCF 1024, lumière du hall, éclat du ciel et réfraction du bocal au garage, sans la chaîne de post-traitement Showcase. | 1,25× / 1 638 400 px |
| **Showcase** | Le plus proche du rendu artistique : CubeUV complet, PCF 2048, HDR, contact et reflets sur les tabliers prévus, profondeur de champ. Pas du MSAA 4× de la 10 ; les arêtes fines diffèrent. | 1,5× / 2 949 120 px |

**Options → Rendu 3D**, également pendant la pause. Les modes fixes offrent 100 / 90 / 75 % ; le HUD est indépendant du tampon 3D. En Auto : huit intervalles de stabilisation par phase ; P75 sur des fenêtres de 18 images. Deux fenêtres >25 ms abaissent la définition d’un palier de 8 points ; six fenêtres <18,4 ms la remontent de 4 points. Aux limites, Auto peut préparer un changement de profil, pas en plein virage. Le titre et les onglets cachés ne qualifient pas une machine. Le choix n’est pas déduit du nom du GPU. **F8** (Fn–F8 sur certains claviers) montre/masque cadence instantanée/moyenne, temps mural, P95, temps JS + soumission, GPU si disponible, profil actif, définition, appels et triangles. « — » n’est pas zéro.

**Commandes inchangées.** Direction flèches/ZQSD/WASD, saut Espace, boost manuel Maj, tri optimal pour Super Boost. Options → **Mode Debug / Inspection** : un seul pilote, G/V perspective libre, O cadrer le site, T plan orthographique, molette/trackpad zoom, J/K vitesse, 1–9 secteurs, P gel, H masque *tout*, R retour au pilote, Échap sortie. **Maj n’est pas liée dans ce mode** ; conserver les raccourcis système macOS. Mouvement réduit arrête les chutes de l’affiche et la lentille de vitesse.

## Points de reprise

| Palier | Source | Lecteur précompilé sur la branche |
|---|---|---|
| A · Protection, inventaire et instrument F8 | `0ae6d877` | `0eda7cb` |
| B · Cellules, articulations, travail masqué et transport | `0e85558e` | `2820c33` |
| C · Lumière, matériaux et composition | `00f4754a` | `1ac2b37` |
| D · Auto, quatre profils, LOD, chargement | `963d8aa9` | `1c6ad0a` |
| E · Éclats et centre optique | `59202211` | `9832aea` (essai rejeté lors de l’alternance des profils) |
| F · Uniformes stables, mesures appariées | `b31b08b53d6840fa4fddb3d1dcae35b754c78542` | `c078122f` ; garde CSS du poster de chargement `ff199ac4` |

SHA-256 du programme livré : `0079739948ff8840ffd512f5704d4a4b6858b379c0804679ce6886236d0f81c6`. 239 fichiers signés, vérifiables par `python3 scripts/serve.py --verify-only`. Les commits de preuves ne changent pas le badge du programme. La branche et [la PR #1](https://github.com/damslegris/PACK-ATTACK-ARENA/pull/1) restent distinctes de `main`. [Reproduire les mesures](../../scripts/production11/README.md).
