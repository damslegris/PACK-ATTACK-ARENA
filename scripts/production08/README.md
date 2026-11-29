# Refaire la réception 08

**Pour jouer sur Mac : [lancement du lecteur déjà construit](../../README.md).** Aucune dépendance de ces bancs n’est nécessaire au jeu. La comparaison utilise trois répertoires : `PLAYER` (clone GitHub 08 propre sans `node_modules`), `OLD` (copie indépendante du tag `production-07-lignes-jumelles`), `BUILD` (copie pour les outils), plus un dossier `OUT` vide, **extérieur** aux lecteurs. Ne pas compiler dans un lecteur en cours de contrôle.

## Atelier et lecteurs

Node 22, `npm ci` dans `BUILD`, Python 3.11. Pour la fabrication seulement : [outillage Blender, Pillow et NumPy](../../blender/production08/README.md). Pour le navigateur : Chromium WebGL 2, `playwright-core` 1.49.1 dans le chemin du banc (`NODE_PATH` au besoin), `PACK_CHROME_BIN`, `PACK_CHROME_ARGS` facultatif (tableau JSON) et `FFMPEG` (exécutable avec libx264 et AAC). La réception publiée utilise Chromium 131 / ANGLE SwiftShader. Une carte physique peut donner des pixels et des coûts différents.

```sh
# Deux terminaux ; sans --preview pour que le serveur de boucle locale serve aussi le dossier de revue.
(cd "$PLAYER" && python3 scripts/serve.py 8097)
(cd "$OLD" && python3 scripts/serve.py 8098)
# Terminal d’atelier :
cd "$BUILD"; mkdir -p "$OUT"; U=http://127.0.0.1:8097/; V=http://127.0.0.1:8098/
npm ci && npm run compile && python3 scripts/serve.py --verify-only
git diff --exit-code -- index.html runtime assets styles
```

`npm run compile` contrôle TypeScript et scelle le SHA des fichiers. Pour contrôler les recettes DCC, les exécuter **dans une autre copie**, puis `node scripts/build_field_lods.mjs` et `npm run compile`. Comparer d’abord l’inventaire HTTP et les empreintes. Si Blender réordonne les indices, comparer les primitives avec `reconstruire.py` *avant* de remettre les GLB de référence. `python3 scripts/production08/reconstruire.py "$OUT"` compare `OUT/lecteur` et `OUT/reconstruction` puis écrit `OUT/reconstruction.json`. Dans la reconstruction seulement, rétablir les GLB livrés, recalculer les LOD et recompiler, puis ajouter `--depuis-glb-livres` à la commande pour vérifier l’identité binaire du lecteur sans effacer la première comparaison. `python3 -B scripts/production08/masters.py "$OUT/masters.json"` ouvre les sept maîtres avec `bpy` et vérifie géométries, UV et liens relatifs. Les .blend éditables ne sont pas téléchargés en jeu.

## Physique, contrôles et tournages

Depuis `BUILD`, un banc WebGL à la fois en cas de mémoire limitée. Les scripts `.cjs` ci-dessous sont des clients du lecteur servi ; ils ne reconstruisent pas une version du jeu dans la page.

```sh
mkdir -p "$OUT/bancs08"; PACK_THROATS=1 node scripts/test_race.mjs > "$OUT/bancs08/course-08.jsonl"
cmp "$OUT/bancs08/course-08.jsonl" review/production07/qa/course-07.jsonl
sh scripts/production06/bancs.sh "$OUT/bancs08" && cp "$OUT/bancs08/orbit.json" "$OUT/bancs08/orbite-bord.json"
for s in production06/traversees production07/paires; do
  n=${s##*/}; node_modules/.bin/esbuild scripts/$s.ts --bundle --platform=node --outfile="$OUT/bancs08/$n.cjs"
  node "$OUT/bancs08/$n.cjs" > "$OUT/bancs08/$n.json"
done
node scripts/production04/installed.cjs "$U" "$OUT/organes08" audit
node scripts/production07/calage.cjs "$U" "$OUT/calage08"
node scripts/review_paddock.cjs "$U" "$OUT/interface08" --interaction-only
node scripts/production08/controle.cjs "$U" "$OUT/choix08"
node scripts/production08/navigation.cjs "$U" "$OUT/navigation08"
node scripts/production06/volant.cjs "$U" "$OUT/solo08" solo
node scripts/production06/natif.cjs "$U" "$OUT/natif08.json"
node scripts/production08/roue-libre.cjs "$U" "$OUT/roue-libre.json"
```

`production03/orbit.ts` est le test aux jonctions ; la trace validée est `qa/orbite-bord.json`. Les grilles, rayons d’orbite, essais de trajectoire placés et gabarits de triangles répondent à des questions différentes. La séquence A a également été filmée séparément depuis le jalon `e797c56` : même commande `navigation.cjs` avec `film` en troisième argument. Le test desktop porte sur une fenêtre 1110 × 775, le film sur 896 × 504.

```sh
node scripts/production08/tirage.cjs "$V" "$OUT/roulage07"
node scripts/production08/tirage.cjs "$U" "$OUT/tirage-final"
node scripts/production08/cabine.cjs "$U" "$OUT/projection08"
node scripts/production08/studio.cjs "$V" "$OUT/studio07"
PACK_STUDIO_ONLY=1-1 node scripts/production08/studio.cjs "$V" "$OUT/lumiere07"
node scripts/production08/studio.cjs "$U" "$OUT/studio08-cale"
node scripts/production08/tournette.cjs "$V" "$OUT/tour-studio07"
node scripts/production08/tournette.cjs "$U" "$OUT/tour-studio08"
node scripts/production08/atelier-machines.cjs "$V" "$OUT/usine07"
PACK_PLANS=carton,robot node scripts/production08/atelier-machines.cjs "$V" "$OUT/usine07b"
node scripts/production08/atelier-machines.cjs "$U" "$OUT/usine08"
node scripts/production08/banc-son.cjs "$U" "$OUT/son08"
```

Les films comparés : `production03/film.cjs` sur 07 (mode clavier : `node scripts/production03/film.cjs "$V" "$OUT/tour07" --clavier`), `cabine.cjs` sur 08. Les seules fenêtres 07 requises sont les 30 premières secondes : `coupes.json` contient leurs numéros exacts d’images à 10 Hz. Le lecteur 08 est filmé en entier à 5 Hz avec négatifs à 10 Hz aux intervalles retenus, toujours 60 ticks de jeu par seconde. La prise de timbres réelle et la tournette de studio ne sont pas des pistes de remplacement pour le tour. `tirage.cjs` ne téléporte pas le pilote. Le studio et les photos d’outillage, au contraire, imposent des poses de comparaison.

## Coût et livraison

```sh
node scripts/production08/banc-image.cjs "$V" "$OUT/cout07"
node scripts/production08/banc-image.cjs "$U" "$OUT/cout08"
node scripts/production06/cout.cjs "$V" "$OUT/postes07.json" --plans07
node scripts/production06/cout.cjs "$U" "$OUT/postes08.json" --plans07
node scripts/production04/cpu.cjs "$V" "$OUT/cpu07.json"
node scripts/production04/cpu.cjs "$U" "$OUT/cpu08.json"
node scripts/production03/receipt.cjs "$PLAYER" "$U" "$OUT/recu08" 08
node scripts/production08/galerie.cjs "$PLAYER" "$U" "$OUT/salon"
```

`python3 scripts/production08/couts.py "$OUT"` collecte ces relevés et compose le tableau de coûts (pour l’essai publié, `--monocoeur`, lecteurs successifs sur un même vCPU séparé de l’encodeur). Le coût d’obturation nécessite la **somme** des appels de scène et des passes terminales ; ne pas lire uniquement le compteur remis à zéro par le dernier triangle plein écran. Les quatre lectures par vue (une chauffe puis trois chronométrées), les 90 ticks CPU sans dessin et les intervalles natifs courts ne mesurent pas la même chose. Ne jamais convertir ces lectures synchrones en « FPS Mac ».

Le dossier est assemblé dans `BUILD` par `python3 scripts/production08/dossier.py "$OUT" TACHE` (`regie`, `roulage`, `atelier`, `peaux`, `projection`, `tournette`, `qa`). `regie` prend la prise A, `qa` collecte les reçus nommés dans le script ; ne pas remplacer un résultat manquant par un fichier d’une autre version. `media.py --write` décode intégralement les médias et inscrit leurs empreintes ; `media.py` sans option les revérifie. **Contrôle du dossier publié sans installation :** `python3 -B scripts/production08/validate.py --publication`. Le reçu du clone indique l’arbre déjà publié qui a été testé ; le commit ajoutant ce reçu ne constitue pas une nouvelle édition du lecteur.
