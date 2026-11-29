# Refaire la réception · Cadences croisées

**Jouer ne demande que Python 3 et un navigateur WebGL 2.** [Lancement Mac et badge attendu](../../README.md). Ce dossier de laboratoire n’est pas chargé par le jeu. Il faut Node 22 pour compiler, Pillow pour les tirages, ffmpeg avec H.264 pour les films, et Chromium avec `playwright-core` pour les essais navigateur. La réception publiée utilise Chromium 131 et Playwright 1.49.1.

## Garder le lecteur propre

`PLAYER` : clone GitHub de la branche livrée ; `OLDPLAYER` : clone séparé du tag **`production-04-postes-en-mouvement`** (`9690e53`). Aucun `npm ci`, fichier d’images, symlink ou cache dans ces deux copies. `BUILD` : autre clone pour les outils. `LAB04` : sources du tag dans un répertoire de travail distinct (elles peuvent être extraites avec `git archive`). `OUT` : répertoire de résultats extérieur à ces copies. Définir les cinq chemins **absolus** avant d’exécuter les exemples.

```sh
# Terminal 1, depuis PLAYER
python3 scripts/serve.py --verify-only
python3 -B scripts/production05/validate.py
python3 scripts/serve.py 8097
# Terminal 2, depuis OLDPLAYER
python3 scripts/serve.py 8098
```

Le validateur recalcule les SHA, le bilan des courses et les tables de mesures ; il contrôle les reçus de décodage et de lecture HTTP **déjà présents**. Il ne fabrique pas de nouveaux résultats. Les étapes suivantes sont pour refaire les expériences.

## Moteur et grilles appariées

```sh
cd "$BUILD"
mkdir -p "$OUT/qa" "$LAB04/scripts/production05"
npm ci && npm run compile
node scripts/build_field_lods.mjs
python3 blender/production05/plates.py
git diff --exit-code -- index.html runtime assets
python3 scripts/serve.py --verify-only

# La 04 garde ses lits, ses cerveaux et sa physique. Seul le lecteur de mesures 05 est ajouté.
cp scripts/test_race.mjs "$LAB04/scripts/"
cp scripts/production05/raceWatch.ts "$LAB04/scripts/production05/"
(cd "$LAB04" && npm ci && node scripts/test_race.mjs > "$OUT/qa/temoin-04.jsonl")
PACK_THROATS=1 node scripts/test_race.mjs > "$OUT/qa/course-05.jsonl"
# La mesure optionnelle des enveloppes de machines n’est pas un retour vers les commandes.
# Pour le vérifier : refaire sans PACK_THROATS et retirer uniquement la clé « throats » dans la comparaison.
for script in contact lines recovery pilotes; do
  node_modules/.bin/esbuild "scripts/production04/$script.ts" --bundle --platform=node --outfile="$OUT/$script.cjs"
  node "$OUT/$script.cjs" > "$OUT/qa/$script.json"
done
for pair in production03/orbit production05/trials; do
  name=${pair#*/}
  node_modules/.bin/esbuild "scripts/$pair.ts" --bundle --platform=node --outfile="$OUT/$name.cjs"
  node "$OUT/$name.cjs" > "$OUT/qa/$name.json"
done
```

Chaque JSONL a **neuf** lignes : croisement isolé, six départs, réceptions, règles. Même ordre de grille et changement de faction par graine, 12 arrivées, 12 rangs distincts, CP1 à CP7 dans l’ordre. `raceWatch.ts` lit les états **après** le pas de physique et ne les modifie pas. `throats.ts`, uniquement en 05, consigne le premier franchissement de chaque poste par chaque non-joueur. Il mesure une enveloppe latérale et une cote, pas l’intention d’esquiver. `trials.ts` place initialement un ou deux corps à l’entrée d’un secteur ; ensuite, seules les entrées ordinaires sont fournies. Les essais de choc isolés ne se mélangent jamais aux statistiques de grille.

Dans `BUILD`, comparer les deux journaux reproduits à `review/production05/qa/{temoin-04,course-05}.jsonl` avec `cmp`. `python3 -B scripts/production05/compare.py` redérive `chronometrage.md` et `qa/comparaison.json` à partir des journaux de **ce clone d’outils**. Le témoin et le candidat passent le même instrument, et le calcul historique des reprises reste dans `production04/ledger.py` ; son ancienne liste de « nouveaux outils » n’est pas utilisée pour la 05.

## Navigateur, caméra et films

Installer `playwright-core@1.49.1` en dehors des lecteurs. Régler `NODE_PATH`, `PACK_CHROME_BIN` (exécutable) et, si nécessaires, `PACK_CHROME_ARGS` (tableau JSON). Utiliser un profil temporaire neuf ; pas de compte, de service distant ni de modification des fichiers servis. `FFMPEG` peut désigner le chemin d’un binaire ffmpeg à la place du PATH.

```sh
URL=http://127.0.0.1:8097/
OLD=http://127.0.0.1:8098/
D=scripts/production04
node scripts/production03/receipt.cjs "$PLAYER" "$URL" "$OUT/recu" 05
node "$D/installed.cjs" "$URL" "$OUT/organes" audit
node scripts/production05/sousQuai.cjs "$URL" "$OUT/quai-bas"
node scripts/review_paddock.cjs "$URL" "$OUT/ui" --interaction-only
node scripts/production02/provenance/native-drive.cjs "$URL" "$OUT/natif"

# Garder la pose véritable du témoin ; pas de placement du joueur sur ces 15 vues.
PACK_STATIONS=scripts/production05/stations.json node "$D/plates.cjs" "$OLD" "$OUT/avant"
PACK_STATIONS=scripts/production05/stations.json node "$D/plates.cjs" "$URL" "$OUT/apres" "$OUT/avant/observations.json"

node scripts/production03/film.cjs "$URL" "$OUT/film" --clavier
python3 scripts/production03/check_media.py "$OUT/film/course-integrale.mp4" "$OUT/film/film.json" "$OUT/qa/media.json"
node "$D/reprises.cjs" "$URL" "$OUT/organes/organes.json" "$OUT/peloton"
python3 "$D/check_reel.py" "$OUT/peloton/reprises.mp4" "$OUT/peloton/reprises.json" "$OUT/qa/media-peloton.json"
```

Le film envoie `keydown`/`keyup` par le clavier du navigateur : la feuille de route choisit les touches, **pas** la position, la vitesse, le classement ou l’orientation de la caméra. La physique et le HUD tournent à chaque tick ; une image composée est retenue par six ticks à 60 Hz. Le mode `--conduite-seule` sert au réglage des entrées et **ne produit pas de film**. Le montage peloton est identifié séparément : quatre extraits d’une grille au pilote de contrôle, caméra de poursuite sur le rival réellement touché, 5 ticks/image, 12 i/s. Les médias sont silencieux ; les décodeurs et la musique du jeu sont testés dans le navigateur. Les scripts ffmpeg décodent chaque image, pas seulement la première seconde.

## Performances et distribution

```sh
# Exécuter dans l’ordre avec l’enregistrement et les autres charges ARRÊTÉS.
for ed in 04 05; do
  site="$OLD"; if [ "$ed" = 05 ]; then site="$URL"; fi
  node "$D/cpu.cjs" "$site" "$OUT/qa/cpu-$ed.json"
  node scripts/review_paddock.cjs "$site" "$OUT/temps-$ed" --timing-only --cadences --1080
  cp "$OUT/temps-$ed/timing.json" "$OUT/qa/temps-$ed.json"
done
node scripts/production05/carnet.cjs "$URL" "$OUT/qa/carnet.json" "$PLAYER"
```

`temps.py` lit les quatre relevés sous `review/production05/qa` de `BUILD`. `partition.mjs` dessine les stations du programme, `planches.py` réduit les 30 originaux sans retoucher la scène, `projection.py` extrait les chapitres et les images **du MP4 livré**. Après un nouveau tirage, ces scripts écrivent dans le dossier `review/production05` du clone de travail, jamais dans `PLAYER`.

Le contrôle de distribution lance le serveur Python ordinaire depuis un clone propre **après publication** : source JavaScript réellement analysée par V8, octets reçus, 30 originaux au clavier, portraits, chapitres, décodage/lecture H.264, HTTP `206`/`416`. Le reçu GitHub référence nécessairement un commit antérieur au commit qui ajoute ce même reçu. Le badge n’affiche que la source du jeu et ne change pas pour un transfert de preuves.
