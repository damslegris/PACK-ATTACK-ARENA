# Banc et réception 10

**Pour jouer :** seulement le dépôt reçu et `python3 scripts/serve.py 8097`. Les sondes ci-dessous vont dans **une copie de fabrication**, pas dans le clone joueur. Le serveur `--exposition` ne publie que les fichiers du jeu et de la salle courante. `--preview` publie uniquement le jeu ; sans ces options le serveur écoute sur la boucle locale.

Pour reproduire les essais, utiliser le verrou du projet (`npm ci`), Playwright Core 1.49.1 / Chromium 131 avec WebGL 2, pilote graphique disponible, et FFmpeg avec libx264. `PACK_CHROME_BIN` est le chemin du navigateur ; `PACK_CHROME_ARGS` est un tableau JSON d’options de lancement. Pour SwiftShader utiliser ANGLE et autoriser explicitement SwiftShader. `FFMPEG` désigne l’exécutable. Le navigateur charge le jeu par **HTTP**, sans npm dans le clone. Garder une seconde **copie** au tag `production-09-la-manufacture` pour le témoin (pas de changement de branche du lecteur actif). `B` ci-dessous est `node`, ou un lanceur de Node qui fournit ces outils hors du dépôt. Les sorties doivent être des dossiers neufs et extérieurs aux lecteurs.

```sh
export U=http://127.0.0.1:8102/ V=http://127.0.0.1:8099/ OUT=/tmp/pa10-lot B=node
node scripts/test_race.mjs > /tmp/pa10-course.jsonl
node scripts/production10/collecte.mjs > /tmp/pa10-pions.json
$B scripts/production03/receipt.cjs "$PLAYER" "$U" /tmp/pa10-recu 10
# Pas de course/encodage concurrent pendant les mesures chronométrées.
$B scripts/production10/lab.cjs "$V" /tmp/pa10-cout09 cout
$B scripts/production10/lab.cjs "$U" /tmp/pa10-cout10 cout
$B scripts/production10/course.cjs "$U" /tmp/pa10-cinema
sh scripts/production10/reception.sh
OUT=/tmp/pa10-contre sh scripts/production10/contre-epreuve.sh
PACK_NATIVE_WAIT_MS=900000 $B scripts/production08/roue-libre.cjs "$V" /tmp/pa09-rAF.json
PACK_NATIVE_WAIT_MS=900000 $B scripts/production08/roue-libre.cjs "$U" /tmp/pa10-rAF.json
```

`PLAYER` désigne le clone propre servant `U`. Les bancs qui arrêtent la boucle rAF du navigateur **ne servent pas** à annoncer un débit temps réel. `lab` utilise les mêmes `poses.js` dans le témoin et dans le joueur reçu ; `etude` décline les deux rigues de lumière, `cout` ajoute l’Élevé et mesure les soumissions de toutes les passes. `route` au réglage `PACK_BRACKET=1` expose les trois qualités à la même pose, sans avancer les corps entre les vues. `plaques` vérifie les obstacles dans l’axe normal des cassettes, non la visibilité de toute caméra à chaque instant. `horloge` lit les joints, les chariots et les index réellement attachés. Les cas courts de `rappel` sont placés en amont des lecteurs pour isoler le retour d’interface ; la prise `course` n’a **aucun** déplacement d’acteur imposé.

`dossier.py /tmp/pa10-lot /tmp/pa10-contre /tmp/pa10-cinema /tmp/pa09-rAF.json /tmp/pa10-rAF.json` importe les prises, contrôle leurs sources, développe les films et écrit les chiffres observés. `validate.py` est en lecture seule et ne demande que Python standard. Pour une reconstruction complète du dossier, exécuter aussi `maitre.py` avec bpy et `production09/decoupe.py rapport.json --jour10` ; le nom de la recette ancienne ne sélectionne pas l’ancien GLB.

`montage.py /tmp/pa10-contre/temoinFilm /tmp/pa10-cinema` associe les **mêmes ticks d’entrée** ; le film intégral reste inchangé. `media.py` décode en entier les MP4 avant la réception HTTP. `galerie.cjs CLONE URL SORTIE` interagit avec la salle, relit tous les fichiers, vérifie le défilement mobile, les plages HTTP, l’avance des médias et un vrai Super Boost au banc embarqué.

`CIBLE=/tmp/pa10-rejeu sh scripts/production10/reconstruire.sh` refait l’index de champ, le bundle TypeScript, son entrée avec intégrité et le manifeste des 236 fichiers, puis compare les octets ; elle ne prétend pas reproduire une cuisson Cycles bit à bit. Pour l’outillage des pièces, voir le [carnet Blender](../../blender/production10/README.md). Pour les résultats et réserves voir le [dossier](../../review/production10/README.md).

Après publication du jeu **et** des médias, relancer le serveur depuis le clone indépendant. `galerie.cjs "$PLAYER" "$U" /tmp/pa10-salle` et `production03/receipt.cjs` doivent produire deux reçus du même commit. Le tour en solo et les contacts d’équipements se rejouent avec `$B scripts/production06/volant.cjs "$U" /tmp/pa10-solo solo` et `$B scripts/production09/emboitements.cjs "$U" /tmp/pa10-montage`. Une fois les reçus classés dans `review/production10/qa/`, `python3 -B scripts/production10/validate.py --publication` contrôle le dossier complet sans rouvrir le navigateur.
