# Refaire la réception 06 · Régie de piste

Pour **jouer**, [Python 3, WebGL 2 et le port 8097 suffisent](../../README.md). Ce laboratoire n’entre pas dans le bundle. Pour **reproduire** les observations : Node 22, npm, Python 3.10+, Chromium avec WebGL, `playwright-core` (ici 1.49.1, Chromium 131) et ffmpeg H.264. Installer les outils à part ; définir `NODE_PATH` pour Playwright, `PACK_CHROME_BIN` pour l’exécutable, `PACK_CHROME_ARGS` si nécessaire (tableau JSON) et éventuellement `FFMPEG`.

- `PLAYER` : clone GitHub propre de `arena/8ffc9ed8-pack-attack-arena`, publié avec le dossier 06. Aucune installation npm ni écriture dans ce lecteur.
- `OLD` : **autre copie** propre du tag `production-05-cadences-croisees` (`db681391`).
- `BUILD` : copie de travail séparée sur la branche du candidat, contenant les mêmes sources, pour compiler et exécuter les outils. `OUT` : répertoire des sorties **extérieur** aux lecteurs. Utiliser des chemins absolus.

```sh
# Dans trois terminaux :
(cd "$PLAYER" && python3 -B scripts/production06/validate.py && python3 scripts/serve.py 8097)
(cd "$OLD" && python3 scripts/serve.py 8098)
cd "$BUILD"
URL=http://127.0.0.1:8097/; PREV=http://127.0.0.1:8098/
mkdir -p "$OUT/qa"
npm ci && npm run compile && python3 scripts/serve.py --verify-only
git diff --exit-code -- index.html runtime assets styles
```

## Roues, tri, opposition

```sh
PACK_THROATS=1 node scripts/test_race.mjs > "$OUT/qa/course-06.jsonl"
sh scripts/production06/bancs.sh "$OUT/qa"
node_modules/.bin/esbuild scripts/production06/traversees.ts --bundle --platform=node --outfile="$OUT/traversees.cjs"
node "$OUT/traversees.cjs" > "$OUT/qa/traversees.json"
node scripts/production06/intervalles.mjs "$OLD" "$PLAYER" "$OUT/qa/intervalles.json"
cmp "$OUT/qa/course-06.jsonl" review/production06/qa/course-06.jsonl
python3 -B scripts/production06/bilan.py
```

Les six courses 05 de référence sont [celles du tag](../../review/production05/qa/course-05.jsonl), avec le même observateur `PACK_THROATS`. Pour les reproduire, exécuter `npm ci` puis la même commande `test_race.mjs` dans **une autre copie de travail du tag**, pas dans `OLD`. Chaque JSONL contient le croisement isolé, six grilles, des appuis puis les règles : parmi celles-ci, les 42 contrôles de tri et l’échec du témoin qui ne fait qu’avancer dans la lisse. `bilan.py` relit les dossiers 05/06 du clone d’outils ; les 72 approches placées de `traversees.ts` et les bancs de contacts ne sont jamais ajoutés aux chocs de la grille libre.

## Joueur réellement servi, entrées et images

```sh
P=scripts/production06
node scripts/production04/installed.cjs "$URL" "$OUT/organes" audit
node scripts/review_paddock.cjs "$URL" "$OUT/interface" --interaction-only
node "$P/regie.cjs" "$URL" "$OUT/regie"
node scripts/production02/provenance/native-drive.cjs "$URL" "$OUT/natif"
node "$P/natif.cjs" "$URL" "$OUT/solo-natif.json"
node "$P/volant.cjs" "$URL" "$OUT/solo" solo
node "$P/volant.cjs" "$URL" "$OUT/course" course
node "$P/volant.cjs" "$URL" "$OUT/film" course --film
cmp "$OUT/course/course.json" "$OUT/film/course.json"
node "$P/demonstration.cjs" "$URL" "$OUT/demo"
node "$P/prises.cjs" "$PREV" "$OUT/avant"
node "$P/prises.cjs" "$URL" "$OUT/apres" "$OUT/avant/prises.json"
```

Les deux conduites natives utilisent la cadence du navigateur. Le banc de régie et les tours filmés pilotent le temps de jeu pour la reproductibilité, avec les touches et le mouvement de souris du navigateur. Ils ne réécrivent ni position ni vitesse du joueur. Le **tirage comparatif** au contraire place le sujet : les poses du témoin sont reconstruites à partir des PNG Mac, puis appliquées au candidat sans changer la focale. `PACK_PRISE=17` permet une reprise localisée dans un tirage déjà complet. Les deux films et leurs traces publiés dans `review/production06/` se redécodent via `python3 scripts/production06/media.py` (opérer dans `BUILD`).

## Charges et distribution

```sh
# Un navigateur à la fois, aucun encodeur actif.
for ed in 05 06; do
  site="$PREV"; if [ "$ed" = 06 ]; then site="$URL"; fi
  node "$P/cout.cjs" "$site" "$OUT/qa/cout-$ed.json"
  node scripts/production04/cpu.cjs "$site" "$OUT/qa/cpu-$ed.json"
done
node scripts/production03/receipt.cjs "$PLAYER" "$URL" "$OUT/recu" 06
node "$P/galerie.cjs" "$PLAYER" "$URL" "$OUT/qa/galerie.json"
```

`cout.cjs` force la fin de trois dessins après la chauffe, dont une paire à **1920 × 1080**. `cpu.cjs` mesure des ticks avec le dessin coupé. Aucune extrapolation à un GPU physique. `receipt.cjs` compare le script réellement analysé par V8 et les transferts avec le contenu de Git ; `galerie.cjs` contrôle les 24 images, les deux films, la navigation, les liens et les réponses Range. Utiliser le serveur Python **ordinaire, en loopback** : `--preview` est expressément limité aux fichiers publics **du jeu**, pas au dossier de revue. Les reçus de distribution désignent le commit déjà publié au moment du test et non le commit ultérieur ajoutant le reçu lui-même.
