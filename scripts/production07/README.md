# Refaire la réception 07

**Pour jouer, ne pas compiler.** [GitHub Desktop, Python 3 et le port 8097](../../README.md). Ce répertoire est un laboratoire distinct du lecteur. Les résultats et médias sont dans [review/production07](../../review/production07/README.md).

## Environnement de contrôle

`PLAYER` : clone **GitHub** propre de la branche livrée, sans `node_modules`. `OLD` : copie indépendante du tag `production-06-regie-de-piste`. `BUILD` : troisième copie des sources pour `npm ci` et les outils. `OUT` : dossier de résultats extérieur aux trois. Utiliser des chemins absolus. Node 22, Python 3.10+, un Chromium WebGL utilisable par Playwright, `playwright-core` (réception : 1.49.1), ffmpeg (encodeur H.264). Configurer `NODE_PATH` si Playwright est installé à part, `PACK_CHROME_BIN`, éventuellement `PACK_CHROME_ARGS` (tableau JSON) et `FFMPEG`. Aucun de ces outils supplémentaires n’est requis par le directeur pour jouer.

```sh
# Un terminal par serveur, sans --preview (la revue reste en loopback) :
(cd "$PLAYER" && python3 -B scripts/production07/validate.py --publication && python3 scripts/serve.py 8097)
(cd "$OLD" && python3 scripts/serve.py 8098)
# Dans BUILD :
cd "$BUILD"; mkdir -p "$OUT/qa"
U=http://127.0.0.1:8097/; V=http://127.0.0.1:8098/
npm ci && npm run compile && python3 scripts/serve.py --verify-only
git diff --exit-code -- index.html runtime assets styles
```

## Physique, lectures de trajectoire et bancs hérités

```sh
PACK_THROATS=1 node scripts/test_race.mjs > "$OUT/qa/course-07.jsonl"
sh scripts/production06/bancs.sh "$OUT/qa"
for s in production06/traversees production07/paires; do
  n=${s##*/}; node_modules/.bin/esbuild scripts/$s.ts --bundle --platform=node --outfile="$OUT/$n.cjs"
  node "$OUT/$n.cjs" > "$OUT/qa/$n.json"
done
node scripts/production06/intervalles.mjs "$OLD" "$PLAYER" "$OUT/qa/intervalles.json"
cmp "$OUT/qa/course-07.jsonl" review/production07/qa/course-07.jsonl
```

`paires.ts` essaie 32 phases par ligne, sans replacement pendant la traversée ; `contact.ts` confronte les réponses d’un humain et d’une IA à état identique. Les impacts dans les **six vraies grilles de simulation** sont comptés séparément (observateur `throats.ts`, jamais lu par les contrôleurs). `calage.cjs` confronte neuf gabarits par machine aux triangles du monde étranger à la paire, y compris les instances. Le balayage de toute la piste dans `review_paddock.cjs` est complémentaire. Il ne s’agit pas d’une certification de toutes les trajectoires possibles.

## Navigateur, images et films

```sh
node scripts/production04/installed.cjs "$U" "$OUT/organes" audit
node scripts/review_paddock.cjs "$U" "$OUT/interface" --interaction-only
node scripts/production07/calage.cjs "$U" "$OUT/degage"
PACK_REPERES=scripts/production07/poses.json node scripts/production06/prises.cjs "$V" "$OUT/avant"
PACK_REPERES=scripts/production07/poses.json node scripts/production06/prises.cjs "$U" "$OUT/apres" "$OUT/avant/prises.json"
node scripts/production06/regie.cjs "$U" "$OUT/regie"
node scripts/production06/natif.cjs "$U" "$OUT/solo-natif.json"
node scripts/production02/provenance/native-drive.cjs "$U" "$OUT/natif"
node scripts/production06/volant.cjs "$U" "$OUT/pilote" solo
node scripts/production06/volant.cjs "$U" "$OUT/solo-filme" solo --film
node scripts/production06/volant.cjs "$U" "$OUT/pilote" course --film
node scripts/production07/survol.cjs "$U" "$OUT/camera-high" preuves
node scripts/production07/survol.cjs "$U" "$OUT/camera-film" film
```

Les comparatifs placent le sujet d’après les quatre images Mac ; à l’inverse, les tours au clavier et le vol **n’écrivent ni la pose du joueur ni la pose de la lentille**. `atelier.cjs` pilote le temps de test ; les commandes passent par le navigateur, y compris le cadrage O et la projection verticale T. Les bancs `natif` gardent le `requestAnimationFrame` ordinaire. En alternative au tournage complet, `survol.cjs ... cadre` ne tire que les deux ensembles. Ne pas lancer plusieurs épreuves de coût en parallèle.

```sh
node scripts/production06/cout.cjs "$V" "$OUT/cout-06.json" --plans07
node scripts/production06/cout.cjs "$U" "$OUT/cout-07.json" --plans07
node scripts/production04/cpu.cjs "$U" "$OUT/cpu-07.json"
node scripts/production03/receipt.cjs "$PLAYER" "$U" "$OUT/recu" 07
node scripts/production07/galerie.cjs "$PLAYER" "$U" "$OUT/galerie.json"
```

Pour refaire les données dérivées dans **BUILD seulement** : y copier `montage.json` (course), `montage-solo.json` (montage du solo filmé), les deux traces de conduite, la trace caméra du film sous `qa/film-dieu.json`, le film de caméra et les autres résultats dans `review/production07` suivant le dossier publié. `python3 scripts/production07/media.py "$OUT/pilote/passages.mp4" "$OUT/solo-filme/passages.mp4"` coupe le tour par numéro d’image puis redécode les trois films. Sans argument il contrôle les MP4 déjà livrés. `python3 -B scripts/production07/bilan.py` recalcule les distributions. `validate.py --publication` contrôle la cohérence du dossier avec le bundle ; le reçu du lecteur et celui de lecture vidéo citent l’arbre déjà publié qu’ils ont testé, non le commit ultérieur qui ajoute ces reçus.
