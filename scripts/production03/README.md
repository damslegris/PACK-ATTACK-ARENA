# Refaire la réception 03

Pour **jouer**, ne rien installer : [lancement Mac](../../README.md). Les outils ci-dessous sont réservés au contrôle d’une édition. Un clone `PLAYER` est servi sans compilateur, cache, dépendances ou photos de travail. Un deuxième clone `BUILD` sert à la compilation et à l’instrumentation. `OUT` est un dossier hors des deux clones. Le programme à recevoir est identifié par son propre titre et le SHA de `runtime/build.json`, pas par l’existence de cette galerie.

```sh
# Depuis PLAYER :
python3 scripts/serve.py --verify-only
python3 -B scripts/production03/validate.py     # dossier de preuve publié
python3 scripts/serve.py 8097                  # sans --preview pour la réception locale
```

Dans un autre terminal, depuis `BUILD` (Node 22) :

```sh
npm ci
npm run compile
node scripts/build_field_lods.mjs
git diff --exit-code -- index.html runtime assets/art/plant/field-indices.bin
mkdir -p "$OUT/qa"
node scripts/test_race.mjs > "$OUT/qa/race.jsonl"
python3 scripts/production03/stats.py "$OUT/qa/race.jsonl" "$OUT/qa/trafic.json"
node_modules/.bin/esbuild scripts/production03/orbit.ts --bundle --platform=node --outfile="$OUT/orbit.cjs"
node "$OUT/orbit.cjs" > "$OUT/qa/orbites.json"
# Avec Pillow, pour contrôler l’atlas imprimé :
python3 blender/production03/wayfinding.py
git diff --exit-code -- assets/art/plant/aiguillages-03.webp
```

Les témoins du navigateur nécessitent Chromium, `playwright-core@1.49.1` et `sharp@0.33.5` (pour la bande de 24 expositions). Les installer **hors de PLAYER** ; `NODE_PATH` peut viser ce `node_modules`. Renseigner `PACK_CHROME_BIN` avec le véritable exécutable et, si nécessaire, `PACK_CHROME_ARGS` avec un tableau JSON d’arguments adaptés au poste. `FFMPEG` désigne un ffmpeg avec encodeur H.264. Ne pas lancer le banc de performances en même temps qu’un autre rendu. Garder le profil de contrôle distinct du profil personnel.

```sh
URL=http://127.0.0.1:8097
D=scripts/production03
node "$D/receipt.cjs" "$PLAYER" "$URL/" "$OUT/qa"
node "$D/survey.cjs" "$URL" "$OUT/qa"
node "$D/transitions.cjs" "$URL" "$OUT/after" review/production03/before/observations.json
node "$D/approaches.cjs" "$URL" "$OUT/after"
node "$D/drive.cjs" "$URL" "$OUT/routes"
node "$D/sighting.cjs" "$URL" "$OUT/routes"
node "$D/film.cjs" "$URL" "$OUT/film"
python3 "$D/check_media.py" "$OUT/film/course-integrale.mp4" "$OUT/film/film.json" "$OUT/qa/media.json"
node scripts/review_paddock.cjs "$URL" "$OUT/browser" --production03 --interaction-only
# En l’absence de tout autre rendu, même protocole pour chaque édition :
node scripts/review_paddock.cjs "$URL" "$OUT/timing" --timing-only
```

- Les poses initiales ont été relevées sur le [témoin 02 immuable](../../review/production03/checkpoint.md). Pour les reprendre : servir ce clone séparément, passer **son** URL à `transitions.cjs` **sans** le quatrième argument et à `approaches.cjs`, avec une destination distincte. L’un restaure ensuite les huit instants pour la comparaison d’architecture ; l’autre n’en restaure aucun.
- `drive.cjs` conserve la poursuite de jeu. Après un départ normal, des commandes de direction pilotent l’essai ; pas de téléportation sur une variante. L’option `--merges` ne reprend que les trois sorties et exige de retrouver la même pose, le même temps, le même rang et les mêmes rivaux qu’un relevé existant.
- `sighting.cjs` cherche en course de vrais rivaux sur deux voies différentes. `traffic.ts` compte des passages physiques, indépendamment de la direction de la caméra ; `overlap.ts` est un essai isolé volontairement superposé. Les trois ne démontrent pas la même chose.
- `carnet.cjs` vérifie les huit couples de photos, le curseur au clavier, les seize vues de voie, le format portrait et la lecture au chapitre Q9. Le serveur local répond **206** aux demandes de plage des MP4 de `review/` ; ce traitement ne s’applique pas au jeu ni au serveur public `--preview`.
- `film.cjs` enregistre à pas fixe **une image tous les six ticks**, sans coupe ; ce n’est pas le débit du poste. Les mesures de callbacks natifs et de temps d’affichage synchrone sont distinctes, dans `browser-qa.json`. Le carnet nécessite un lecteur MP4/H.264 ; il propose aussi le téléchargement et les vues fixes.
