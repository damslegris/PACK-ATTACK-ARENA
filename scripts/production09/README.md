# Refaire la réception 09

Pour **jouer**, suivre le [README du dépôt](../../README.md) : Python sert le lecteur déjà compilé. Les outils suivants sont réservés à la reproduction. **Séparer** `PLAYER` (clone GitHub normal, propre), `OLD` (lecteur 08 au tag `production-08-matiere-et-propulsion`), `BUILD` (outils et npm), `W` (prises brutes **extérieures aux lecteurs**). Les recettes de contrôle ne modifient pas la simulation pour la faire réussir.

## Préparer les deux lecteurs

En boucle locale, deux terminaux : `(cd "$PLAYER" && python3 -B scripts/serve.py 8097)` et `(cd "$OLD" && python3 -B scripts/serve.py 8098)`. Sans `--preview` pour lire aussi le dossier. Depuis `BUILD`, `npm ci`; `U=http://127.0.0.1:8097/`, `V=http://127.0.0.1:8098/`. Outil navigateur : `playwright-core` 1.49.1, Chromium 131 / WebGL 2 (définir `PACK_CHROME_BIN`, `PACK_CHROME_ARGS` tableau JSON et `NODE_PATH` si installation isolée). Pour les films : `FFMPEG` avec H.264/AAC. Ne pas mettre ces installations dans `PLAYER`.

```sh
cd "$BUILD"; export U V W PLAYER; mkdir -p "$W"
node scripts/production09/bat.cjs "$V" "$W/calage08" catalogue
node scripts/production09/route.cjs "$V" "$W/route08"
export OUT="$W/lot" ROUTE08="$W/route08/positions.json"
sh scripts/production09/reception.sh     # un contexte WebGL à la fois, statut explicite de CHAQUE banc
node scripts/production09/photo-finish.cjs "$U" "$W/franchissement"
node scripts/production09/developpement.cjs "$U" "$W/lumiere-livree"
node scripts/production08/cabine.cjs "$U" "$W/projection-livree"
```

`reception.sh` accepte `B=chemin/vers/wrapper-node` pour régler un navigateur externe. Sur le banc de publication, réception et projection étaient épinglées sur des vCPU distincts du même hôte ; mémoire et système partagés. Après les mesures et les deux prises supplémentaires, la projection seule a eu accès aux deux vCPU, sans relancer le navigateur ni changer son pas, sa qualité ou son encodage. Sur un petit poste, faire tourner la projection **après** la réception. Ne pas avancer le git du serveur pendant une prise. La galerie ne remplace jamais `receipt.cjs`, qui lit aussi le programme réellement analysé par V8.

- `bat` : quatre angles et une macro sur le premier tirage de chaque corps, vue trois-quarts des trois autres livrées. Pas une lecture du GLB dans un viewer externe.
- `paddock` + `pixels.py` : cliquer sur les choix, relever la fiche, les projections et **les pixels** dans le pilote après chaque redimensionnement. `emboitements` : grille de 33 × 33 rayons verticaux limitée au diamètre du patin, aux mêmes X/Z dans les deux partenaires de chacune des 42 fixations ; morphing en course, et chargements de la gare à l’arrêt/en marche en inspection.
- `route` : neuf stations et quatre vues d’arrivée en course clavier. L’option témoin ne remplace la visée qu’**après** le pas de jeu pour la photo, puis la restaure. `tirage` et `cabine` n’écrivent aucune pose du pilote ni de la caméra. `rafale` confronte trois réglages sans avancer le temps entre les obturations et une seconde course avec l’option de réduction réellement engagée.
- `developpement.cjs URL DOSSIER` : exposition diffuse/rasante/jour aux postes ; deux vues de la gare. Le **jalon G** et la reprise sur **7359edc** sont déposés séparément. `photo-finish` suit une autre course au clavier sans pose substituée : projection des pixels du mot ARRIVÉE, événement de cloche réel et état des vingt cellules. `atelier-machines` garde les coordonnées de station et le temps gelé. `son` prélève le vrai bus master ; ce n’est pas une musique sous le film.
- `banc-image`, `cout`, `cpu` et `roue-libre` répondent à quatre questions différentes. [Conditions de mesure](../../review/production09/cout.md).

## Contre-épreuves indépendantes

```sh
mkdir -p "$W/bancsH"
PACK_THROATS=1 node scripts/test_race.mjs > "$W/bancsH/course-09.jsonl"
cmp "$W/bancsH/course-09.jsonl" review/production08/qa/course-08.jsonl
sh scripts/production06/bancs.sh "$W/bancsH"
for s in production06/traversees production07/paires; do
  n=${s##*/}; node_modules/.bin/esbuild scripts/$s.ts --bundle --platform=node --outfile="$W/bancsH/$n.cjs"
  node "$W/bancsH/$n.cjs" > "$W/bancsH/$n.json"
done
python3 -B scripts/production09/metrologie.py "$W/cotesFinal.json"
python3 -B scripts/production09/contenu.py "$W/contenuFinal.json"
python3 -B scripts/production09/decoupe.py "$W/silhouettes.json"
python3 -B scripts/production09/maitres.py "$W/maitresFinal.json"
python3 -B scripts/production09/pixels.py "$OUT/paddock" "$W/pixelsFinal.json"
sh scripts/production09/reconstruction.sh "$W/contre-epreuve" # répertoire vide ; bpy/Pillow/NumPy requis
```

## Monter et vérifier

Le jeu livré et la salle sont lisibles sans refabrication. Pour refaire les dérivés, la recette [`dossier.py`](dossier.py) attend les emplacements ci-dessus, `W/etalonG` (développement du jalon G) et les négatifs 08 à 10 Hz produits par `production08/cabine.cjs` sur `OLD`. L’outillage témoin 08 est conservé dans `review/production08/atelier/08`. Les extraits comparés prennent leurs numéros **dans la prise continue**, pas dans une seconde conduite reconstituée.

```sh
python3 -B scripts/production09/dossier.py "$W" negatifs
python3 -B scripts/production09/dossier.py "$W" controle
python3 -B scripts/production09/dossier.py "$W" supplements
python3 -B scripts/production09/dossier.py "$W" cinema --negatifs08 "$NEGATIFS08"
python3 -B scripts/production09/cout.py
python3 -B scripts/production09/media.py --write  # décode intégralement les médias
python3 -B scripts/production09/validate.py
# Dernier clone GitHub propre, serveur normal, résultats à l’extérieur :
node scripts/production03/receipt.cjs "$PLAYER" "$U" "$W/livraison-jeu" 09
node scripts/production09/galerie.cjs "$PLAYER" "$U" "$W/livraison-salle"
```

En cas de défaut, conserver `lot/statuts.tsv` et les sorties d’origine ; rejouer les *seuls* bancs en défaut sous `W/reprises/` avec les mêmes noms relatifs, et consigner leurs véritables codes de sortie dans `reprises/statuts.tsv` (`nom`, tabulation, `code`). Pour le court départ natif sur SwiftShader lent, `PACK_NATIVE_WAIT_MS=900000` allonge seulement le délai permis au test ; ne pas changer `requestAnimationFrame` ni le preset.

Le serveur Mac ordinaire reste local. Pour une projection hébergée depuis le clone propre, `python3 -B scripts/serve.py 8097 --exposition` ouvre le jeu et les fichiers du dossier courant sur la même origine ; pas de liste de répertoires ni d’exposition du dépôt Git. `--preview` reste réservé au jeu seul.

Vérification de la livraison déjà reçue : `python3 -B scripts/production09/validate.py --publication`. Pour une nouvelle réception indépendante, ne pas recopier les reçus de l’ancien clone ; comparer les octets réellement transférés et le SHA du programme exécuté.
