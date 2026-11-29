# Production 02 — le lecteur lancé face à la galerie

**Repère sur le Mac : `PRODUCTION 02 · db413ce1`, en bas à gauche du titre.** Cette inscription vient du JavaScript qui tourne, pas du HTML du carnet. [Voir le titre](titre.jpg) · [Lancer le jeu](../../../README.md) · [Feuille de visite](../README.md).

## Ce qui était en cause

Nous avons reproduit **« galerie 02, jeu de la passe 11 »** sans changer de branche par erreur ni omettre un seul modèle. À `f7b6c85`, l’entrée HTML était identique à celle de la passe 11 ; les deux éditions chargeaient `/runtime/pack-attack.bundle.js`, sans version ni contrôle d’intégrité. `no-cache` demandait au navigateur de **revalider**, pas d’oublier le fichier. Le serveur Python répondait à `If-Modified-Since` à partir de la date du fichier, arrondie à la seconde, pas de son contenu.

**Expérience avec cache conservé.** Nous avons servi successivement trois arbres issus de Git sur la même adresse, redémarré Python et revisité `/` dans le même navigateur. Dans ces *copies de test seulement*, nous avons donné la même date à l’entrée et aux bundles différents. Nous avons lu le texte du programme analysé par V8 dans l’onglet : un second téléchargement effectué par un outil HTTP n’aurait pas prouvé ce qui s’exécutait.

| Arbre servi | Réponse du script | SHA-256 du script sur disque → exécuté (préfixes) | Presses hydrauliques 02 dans la scène |
|---|---:|---|---:|
| Passe 11 `d52ba78` | 200 | `1353e5ba` → `1353e5ba` | 0 |
| Production 02 `f7b6c85` | **304** | `01066637` → **`1353e5ba`** | **0**, alors que le JPEG 02 servi est exact |
| Lecteur corrigé `c90de11` | **200** | `458e3c5f` → **`458e3c5f`** | **3**, sans vider le cache |

[Requêtes conditionnelles, réponses sur le fil et SHA complets](cache.json) · [revalidation de l’entrée, du script, d’un GLB et du style avec une date future](revalidation.json). Une requête portant *l’ancien validateur* sur l’entrée corrigée reçoit bien 200 ; l’entrée demande ensuite un script à une adresse nouvelle. Fournir volontairement les anciens octets à cette nouvelle adresse déclenche le refus d’intégrité, pas un départ dans le mauvais jeu. Aucun service worker n’est intervenu.

**Ce que cela établit, et sa limite :** la cause du décalage **reproduit** est un faux « non modifié » pour du code réellement différent. Un redémarrage du serveur ne purge pas le cache HTTP du navigateur. Le clone `f7b6c85` à cache vierge, lui, rend déjà les nouveaux ouvrages ([photo du levage avant correction du serveur](levage-f7b6c85.jpg)). Nous n’avons ni la trace réseau, ni les dates des fichiers, ni une capture de l’ancienne session du Mac : nous ne pouvons pas lui attribuer rétrospectivement ce mécanisme avec certitude.

## Ce que le jeu dessine

![Levage et double lit, dans l’ordre : passe 11, planche de la galerie, nouveau rendu du lecteur publié](comparaison.jpg)

Au **levage**, les arcs et suspentes encadrent la piste et le caillebotis remplace le tablier devant la canette. Au **compacteur**, les deux lits et les colonnes de matrice occupent l’espace qui était dégagé dans le témoin. La grille de départ a au contraire été conservée : ce n’est pas un bon poste pour identifier l’édition.

| Pleine définition | Passe 11 | Galerie 02 | Jeu lancé depuis le clone GitHub |
|---|---|---|---|
| Levage | [avant](../before/04-hoist.jpg) | [planche](../after/04-hoist.jpg) | [nouvelle prise](course/04-hoist.jpg) |
| Compacteur | [avant](../before/06-buffer.jpg) | [planche](../after/06-buffer.jpg) | [nouvelle prise](course/06-buffer.jpg) |

**Conduite ordinaire** : [photo au clavier](conduite.jpg), [état de course](conduite.json). Depuis le titre du clone : Jouer → garage → départ → ↑. L’horloge du navigateur, le tirage de la graine, les entrées, les images `requestAnimationFrame` et la caméra restent ceux du jeu. Sur notre Chromium à rendu logiciel, le jeu choisit **Fluide**. Les presses sont présentes ; la résolution des détails et les ombres diffèrent de la galerie **Haute**. Pour voir cet effet indépendamment de la pose : [double lit Fluide](fluide.jpg) / [même double lit Haute](course/06-buffer.jpg). L’image Fluide obtient 0,786 de SSIM face à la planche Haute 02, contre 0,482 face à la passe 11 ; le rendu Haute du lecteur atteint 0,99994 face à la planche 02. Ce n’est pas un changement de carte. Aucune qualité ni direction artistique n’a été modifiée par ce correctif.

**Comparaison à cadrage égal** : dans un autre profil neuf, départ depuis le même titre. Graine du carnet (2026), 1440 × 810, Haute, HUD actif. Pour mesurer les pixels, on avance le jeu à pas fixes et on déclenche le rendu aux mêmes stations, avec l’autopilote de référence ; on n’injecte pas de géométrie, de fond ni de caméra de service. Le jeu ne fait aucune requête vers `review/`. On compare les pixels décodés des JPEG et on vérifie également pose, orientation, rang, temps et champ de vision.

**Résultat : les 12 vues affichées par le comparateur sont retrouvées.** SSIM du jeu face à la galerie : **0,996166 à 1** ; écart RGB moyen maximal : **0,183/255**. Au levage, la même image du lecteur ne vaut que **0,616** face à la passe 11. Sur les **12 passages de la course continue**, y compris les quatre passages libres tardifs, la SSIM est de **0,99037 à 1**, pour un écart RGB moyen maximal de **0,3111/255**. Au transfert, aux portes optiques et au quai en passage libre, les pixels décodés sont identiques.

<details><summary>Ouvrir les 12 comparaisons en pleine définition</summary>

| Poste | Planche publiée | Nouveau rendu | SSIM | Écart RGB / 255 |
|---|---|---|---:|---:|
| 01 · Grille | [galerie](../after/01-grid.jpg) | [lecteur](course/01-grid.jpg) | 0,999996 | 0,0017 |
| 02 · Presse hydraulique | [galerie](../after/02-press.jpg) | [lecteur](course/02-press.jpg) | 0,997939 | 0,0965 |
| 03 · Transfert | [galerie](../after/03-transfer.jpg) | [lecteur](course/03-transfer.jpg) | 1,000000 | 0,0000 |
| 04 · Levage | [galerie](../after/04-hoist.jpg) | [lecteur](course/04-hoist.jpg) | 0,996166 | 0,1830 |
| 05 · Manipulateurs | [galerie](../after/05-robot.jpg) | [lecteur](course/05-robot.jpg) | 0,999395 | 0,0408 |
| 05 · Optique | [galerie](../after/05-optics.jpg) | [lecteur](course/05-optics.jpg) | 1,000000 | 0,0000 |
| 06 · Matrice | [galerie](../after/06-die.jpg) | [lecteur](course/06-die.jpg) | 0,999451 | 0,0528 |
| 06 · Double lit | [galerie](../after/06-buffer.jpg) | [lecteur](course/06-buffer.jpg) | 0,999940 | 0,0120 |
| 07 · Élévateurs | [galerie](../matched/07-elevator.jpg) | [lecteur](reprises/07-elevator.jpg) | 0,999988 | 0,0008 |
| 08 · Plongée | [galerie](../matched/08-cascade.jpg) | [lecteur](reprises/08-cascade.jpg) | 0,999190 | 0,0624 |
| 09 · Quai | [galerie](../matched/09-quay.jpg) | [lecteur](reprises/09-quay.jpg) | 0,998298 | 0,1286 |
| 09 · Arrivée | [galerie](../matched/09-arrival.jpg) | [lecteur](reprises/09-arrival.jpg) | 0,996997 | 0,1326 |

[12 passages continus](course/) · [4 reprises](reprises/) · [scores et SHA des reprises](reprises.json).

</details>

Les huit premières images du curseur du carnet sont issues de la course continue ; les quatre dernières sont des **reprises de conduite de deux secondes** après la bifurcation. Nous les comparons à leurs homologues, pas à un passage libre pris plusieurs mètres plus loin. La SSIM est calculée en luminance sur le champ de jeu (bandes HUD haute et basse exclues ; 1 = identique). L’erreur absolue moyenne RGB porte sur **toute** l’image, HUD compris, échelle 0–255. Ce sont des mesures sur Chromium 131 / SwiftShader, pas une promesse de pixels identiques sur tout GPU.

**Les détails ne sont pas des vues de pilote.** Nous avons aussi refait les neuf prises de service avec leurs caméras déclarées dans le parc du lecteur : huit sont identiques en pixels, une donne 0,999935 de SSIM. Les deux trajectoires guidées depuis la grille reproduisent les positions originales au poste −702 m : [reprise gauche à 8,96 m](details/10-reprise-en-course.jpg) et [lit principal à 10,35 m](details/11-principal-en-course.jpg), sans respawn. Les prises correspondantes donnent 0,987597 et 1 de SSIM. Les poses des neuf caméras, les mesures de rig et les 827 échantillons de visée ont les mêmes valeurs que dans l’inspection originale. [Photos](details/) · [mesures de pixels](details.json) · [inspection du JS exécuté](inspection.json). Le film du carnet reste l’enregistrement historique, pas une nouvelle session native du Mac.

## Du dépôt au processus du navigateur

- **Dépôt signalé, sans réparation préalable.** Clone GitHub neuf à `f7b6c85`, autre clone pour la reconstruction, dépendances et cache npm neufs. Le bundle reconstruit (860 374 octets, `01066637…`) et le sidecar LOD sont identiques à Git. Sur le premier clone, `python3 scripts/serve.py 8097`, sans `--preview`, sans `node_modules` : 103 corps HTTP locaux, 49 267 526 octets, vérifiés contre Git. L’onglet exécute `01066637…`, charge le parc 02 ; [rapport réseau, scène et 12 scores contre la galerie et le témoin](signale.json).
- **Pas de modèle caché dans l’atelier.** À ce commit, 132 fichiers suivis sous `assets/`, dont 19 GLB. `toolroom_02.glb`, les deux textures `mill-*`, `field-indices.bin` et le bundle sont des blobs Git, pas des pointeurs LFS, sous-modules ou produits à télécharger. Les exclusions `.gitignore` concernent dépendances, caches et ancien export ; aucun des chemins actifs n’est exclu. L’arbre propre n’a rien récupéré d’un export décompressé. [Chargeur](../../../src/core/AssetLoader.ts) : les chargements requis sont attendus ; [résolution d’URL](../../../src/core/LocalAssets.ts) : URL relative ordinaire en HTTP. La table `__PACK_DISK_ASSETS__` de l’ancien lecteur sur disque est absente. Pas de manifeste de scène qui basculerait vers la passe 11, ni d’enregistrement de service worker. Les deux GLB historiques `robot_arm_sorter` et `spinner_sweeper` ne sont pas chargés par cette course.
- **Provenance des planches.** `b020149` est le programme photographié ; `f7b6c85` a ajouté les preuves, pas un jeu différent. Même blob du bundle aux deux commits. L’ancienne recette testait la course et le carnet séparément : ni le succès de compilation, ni le SHA d’un téléchargement séparé du script, ni l’ouverture du carnet ne suffisaient à établir l’identité des pixels d’une session. Les nouveaux essais relient désormais **révision Git → réponses HTTP → source dans V8 → objets installés → images du joueur**.
- **Correctif.** [`db413ce1`](../../../src/core/BuildIdentity.ts) est la révision source gravée dans le JS ; `acb4c0d` publie le binaire (860 576 octets), l’entrée avec `?v=458e3c5fb01aa5a5` et sa signature d’intégrité SHA-256. `c90de11` finalise le serveur et les contrôles navigateur, **mêmes octets de jeu**. Le [manifeste de livraison](../../../runtime/build.json) énumère 130 fichiers avec leurs SHA-256. Le serveur les vérifie avant d’écouter ; tests négatifs : absence, puis corruption de `mill-finish.png` → refus avec le nom du fichier. Le terminal affiche le dossier effectivement servi, la production, la source et l’empreinte du bundle ; un port déjà pris ne passe pas pour un démarrage réussi.
- **Politique HTTP.** Le serveur sert le dossier contenant son script (`scripts/..`), pas une compilation à la volée du TypeScript ni le dossier courant du shell. Entrée et programme : `no-store`. Assets et styles : `no-cache` ; aucune revalidation ne peut renvoyer 304 sur la seule date de copie. Lors d’un essai intermédiaire, `no-store` aussi sur les GLB donnait des transferts signalés `ERR_ABORTED` par Chromium 131 bien que leurs scènes s’installent. Sur deux essais par politique, limiter `no-store` aux entrées et garder les données revalidables permet de relire les 17 corps GLB (17/17, zéro échec). Il ne s’agit pas de la cause historique du faux 304.
- **Publication corrigée.** Nouveau clone distant à `c90de11`, profil vierge, même port et même commande locale ; aucun fichier non suivi/ignoré, dépendance ou build dans le clone servi. [Reçu du lecteur final : SHA de **chaque** réponse et du JS analysé](lecteur.json). **103/103 corps identiques à Git**, 49 268 089 octets ; aucune erreur JavaScript, console ou requête en échec. Le graphe de scène contient notamment trois presses, deux ponts roulants, quatre matrices et six modules de quai 02. Un autre clone distant superficiel avec cache npm neuf reproduit `index.html`, le JS, le manifeste et `field-indices.bin` à l’octet près. Aucun changement dans `assets/`, les machines, la physique, la caméra ou les règles entre `f7b6c85` et le lecteur corrigé. Les six courses de simulation sur la reconstruction du même programme reproduisent la [recette historique](../qa/race.jsonl). Pas de mesure de FPS sur le Mac, ni de validation humaine à sa place.

[Procédure de reproduction et scripts](../../../scripts/production02/provenance/README.md) · [Inventaire et mesures de la production originale](../../../ART_HANDOFF.md).
