# Refaire la réception 04

**Pour jouer, aucun outil de développement n’est nécessaire.** [Instructions Mac et identifiant attendu](../../README.md). Ce dossier sert à refaire les mesures, pas au démarrage. Les essais ne chargent ni données d’un service en ligne ni modèles de substitution dans le jeu.

## Séparer les copies

- `PLAYER` : clone GitHub **propre** de la branche livrée. Ni npm, ni caches, ni fichiers de résultats dans ce clone.
- `MAC03` : copie séparée du tag `production-03-mac-verifie` (commit `ba8da29a`). Son programme n’est pas reconstruit pour les photos.
- `BUILD` : autre clone de la branche 04, pour Node 22, les sources, `npm ci` et les outils. `LAB03` est une copie de travail du tag, **différente de `MAC03`**. `OUT` est un chemin absolu extérieur à ces quatre copies. Régler ces variables sur les véritables répertoires avant de copier les commandes. Aucune de ces opérations ne demande de fusionner une branche.

```sh
# Depuis PLAYER, même serveur que pour le lancement Mac :
python3 scripts/serve.py --verify-only
python3 -B scripts/production04/validate.py
python3 scripts/serve.py 8097
# Dans un autre terminal depuis MAC03 : python3 scripts/serve.py 8098
```

## Recompiler et refaire les parcours physiques

```sh
cd "$BUILD"
npm ci && npm run compile
node scripts/build_field_lods.mjs
python3 blender/production04/enamels.py    # Pillow et les polices déjà dans assets/fonts/
git diff --exit-code -- index.html runtime assets
python3 scripts/serve.py --verify-only
mkdir -p "$OUT/qa"
node scripts/test_race.mjs > "$OUT/qa/course-04.jsonl"

# Le témoin reçoit seulement l’instrument de mesure 04, pas son moteur.
mkdir -p "$LAB03/scripts/production04"
cp scripts/test_race.mjs "$LAB03/scripts/"
cp scripts/production04/fieldBook.ts "$LAB03/scripts/production04/"
(cd "$LAB03" && npm ci && node scripts/test_race.mjs) > "$OUT/mesure-03.log"
# npm peut écrire sa bannière sur stdout ; ne conserver que les lignes JSON.
grep '^{' "$OUT/mesure-03.log" > "$OUT/qa/temoin-03.jsonl"
python3 scripts/production04/ledger.py "$OUT/qa/temoin-03.jsonl" "$OUT/qa/course-04.jsonl" "$OUT/qa/peloton.json"

for pair in contact:banc lines:trajectoires recovery:retablissement pilotes:ia-palans; do
  script=${pair%:*}; report=${pair#*:}
  node_modules/.bin/esbuild "scripts/production04/$script.ts" --bundle --platform=node --outfile="$OUT/$script.cjs"
  node "$OUT/$script.cjs" > "$OUT/qa/$report.json"
done
node_modules/.bin/esbuild scripts/production03/orbit.ts --bundle --platform=node --outfile="$OUT/orbit.cjs"
node "$OUT/orbit.cjs" > "$OUT/qa/orbites.json"
```

Le fichier `test_race` donne neuf lignes JSON : croisement isolé, six courses, réceptions express, règles/obstructions. Les 11 non-joueurs sont déterminés d’après `isPlayer`, pas en excluant le premier emplacement de la grille. Le test utilise la physique et les cerveaux du code source jusqu’à la douzième arrivée. Les courses du navigateur, elles, observent `RaceManager` et son écran de résultats ; les deux protocoles ne produisent pas nécessairement les mêmes temps et rangs. Les ticks d’appui sur table exigent `grounded`, la station, une cote à ±8 cm et la largeur réelle. Ne pas confondre une position latérale centrale avec une réception sur la navette.

`contact` sonde des phases et des sections occupées ; `lines` simule un trajet par commandes ordinaires depuis une entrée de section ; `pilotes` place un vrai cerveau sur une entrée, puis ne le dirige plus ; `recovery` provoque trois coups et mesure la reprise. Aucun de ces essais placés n’entre dans les statistiques des six grilles libres.

## Observer le navigateur, filmer, comparer

Depuis `BUILD`, préparer `playwright-core@1.49.1` et un exécutable Chromium compatible **hors de `PLAYER`**, par exemple via un `NODE_PATH` vers un répertoire d’outils. `PACK_CHROME_BIN` désigne l’exécutable et `PACK_CHROME_ARGS`, si nécessaire, un tableau JSON d’arguments valides pour le poste. Garder un profil neuf séparé du profil personnel. `FFMPEG` désigne un ffmpeg avec H.264 et `framemd5`, ou laisser `ffmpeg` dans le PATH. Les JPEG du jeu ne sont pas des images synthétisées par un outil externe.

```sh
URL=http://127.0.0.1:8097/
OLD=http://127.0.0.1:8098/
D=scripts/production04
node scripts/production03/receipt.cjs "$PLAYER" "$URL" "$OUT/recu" 04
node "$D/installed.cjs" "$URL" "$OUT/audit" audit
node "$D/installed.cjs" "$URL" "$OUT/atelier" photos
# Réutiliser de préférence le relevé 03 publié, immuable :
node "$D/plates.cjs" "$URL" "$OUT/apres" review/production04/avant/observations.json
# Pour refaire séparément les poses du témoin :
node "$D/plates.cjs" "$OLD" "$OUT/avant"
node scripts/production02/provenance/native-drive.cjs "$URL" "$OUT/natif"
node scripts/review_paddock.cjs "$URL" "$OUT/navigateur" --interaction-only
node scripts/production03/film.cjs "$URL" "$OUT/film"
python3 scripts/production03/check_media.py "$OUT/film/course-integrale.mp4" "$OUT/film/film.json" "$OUT/qa/media.json"
node "$D/reprises.cjs" "$URL" "$OUT/audit/organes.json" "$OUT/reprises"
python3 "$D/check_reel.py" "$OUT/reprises/reprises.mp4" "$OUT/reprises/reprises.json" "$OUT/qa/media-reprises.json"
```

`plates.cjs` accepte `PACK_SHOT` (un identifiant de `stations.json`) pour une seule exposition ; `PACK_PHOTOS` limite les vues d’atelier à une liste d’identifiants séparés par des virgules. Ces filtres ne servent pas à masquer une étape de course. Le retour `recu.json` vérifie les octets reçus et le JS analysé par V8. La conduite `native-drive` conserve la véritable horloge et le preset automatique. `film` rend une fois tous les six pas ordinaires ; `reprises` observe les événements avec les mêmes entrées, mais cadre le concurrent touché et monte quatre fenêtres d’affilée. Les deux types de preuve sont marqués différemment dans le carnet.

## Chronométrer et recevoir le carnet

```sh
# Un seul rendu à la fois. Arrêter les enregistrements et les autres bancs.
for ed in 03 04; do
  site="$OLD"; if [ "$ed" = 04 ]; then site="$URL"; fi
  node "$D/cpu.cjs" "$site" "$OUT/qa/cpu-$ed.json"
  node scripts/review_paddock.cjs "$site" "$OUT/temps-$ed" --timing-only --postes --1080
  cp "$OUT/temps-$ed/timing.json" "$OUT/qa/temps-$ed.json"
done
# Sur le clone contenant le dossier review complet, via le serveur Mac ordinaire :
node "$D/carnet.cjs" "$URL" "$OUT/qa/carnet.json" "$PLAYER"
```

`mesures.py` relit les quatre relevés publiés pour calculer les tableaux. `plan.mjs` relit les stations du programme et dessine la partition SVG (une échelle par secteur). `planches.py`, avec Pillow et ffmpeg, compose les planches GitHub depuis les originaux du dossier de revue et prélève les trois instants du film de contacts ; aucune de ces commandes ne modifie le lecteur. `validate.py` ne demande que Python : vérification de l’empreinte et des pièces de preuve **déjà produites**, pas un nouveau rendu. Le carnet HTTP teste les 14 couples et leurs 14 détails, le curseur au clavier, le petit écran et les deux pistes H.264 avec accès par plage. Un lecteur sans codec H.264 peut encore ouvrir les originaux et télécharger les MP4.
