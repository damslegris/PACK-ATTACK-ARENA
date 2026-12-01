# Réception de la 11 (atelier uniquement)

Deux serveurs locaux vérifiés : `V` = clone au tag `production-10-showcase` ; `U` = clone de la branche de livraison. Pas de Node/Blender dans la copie joueur. Dans le dépôt d’atelier : dépendances npm verrouillées, Playwright Core 1.49.1, Chromium 131, `PACK_CHROME_BIN`, `PACK_CHROME_ARGS` (tableau JSON), et `FFMPEG`. `B=node` ou chemin d’un lanceur Node fournissant ces variables et les modules d’atelier. Utiliser un répertoire temporaire neuf distinct du lecteur.

```sh
node scripts/production11/bench.cjs "$V" "$TMP/10" plates
node scripts/production11/bench.cjs "$V" "$TMP/isolation10" isolate
node scripts/production11/bench.cjs "$V" "$TMP/ombres10" ombres
node scripts/production11/bench.cjs "$U" "$TMP/11" plates
node scripts/production11/bench.cjs "$U" "$TMP/cpu11" cpu
node scripts/production11/live.cjs "$V" "$TMP/natif-10.json" PERFORMANCE
node scripts/production11/live.cjs "$U" "$TMP/natif-11.json" PERFORMANCE
node scripts/production11/tournette.cjs "$V" "$TMP/tournette-10.json"
node scripts/production11/tournette.cjs "$U" "$TMP/tournette-11.json"
OUT="$TMP/recette" PLAYER=/chemin/vers/le/clone U="$U" B=node sh scripts/production11/reception.sh
```

Un seul navigateur de chronométrage à la fois. `plates`/`isolate` reprennent les poses 10 et la conduite clavier de la course, sans rAF ; une lecture de pixel y force l’achèvement après chaque dessin. C’est **un banc de coût**, pas de la présentation temps réel. `live`/`tournette` observent au contraire le rAF du lecteur sans en changer l’horloge ; `live` effectue de rares requêtes GPU asynchrones, jamais d’attente active, lecture d’image ou capture dans un intervalle mesuré. La capture d’affiche `affiche.cjs` enregistre les images du compositeur avec leurs timestamps, sans aucune écriture sur l’animation. `contrats.cjs` et `pilote.mjs` sont des tests fonctionnels indépendants. `projections.sh` livre trois clips de jeu à temps de simulation connu, pas une preuve de FPS. `scripts/test_race.mjs` simule 6 grilles entières ; ne pas comparer son débit à la cadence d’une machine cliente.

`bilan.py` relit les résultats conservés ; une divergence de pose/physique/résolution empêche le calcul des gains. `validate.py` vérifie les preuves finales sans installer de paquet. `reconstruire.sh` recompilera une archive de la source publiée dans **un autre** dossier via les dépendances d’atelier, sans modifier le clone joueur. `salle.cjs` teste les 15 paires, le mobile et la lecture des quatre films dans le lecteur de revue. Pour les maîtres de lumière : `sonde.cjs URL10 SORTIE` reprend la PMREM de la 10 ; `developper.py` la conditionne en textures et coefficients ; `eclats.py` prélève les trois éléments alpha sur l’affiche source. Ces traitements nécessitent Pillow/NumPy en atelier seulement. Ni entraînement, ni art externe, ni preuve par un agent prétendument indépendant.

`ouverture.cjs URL rapport.json` confirme les visites froide et rechargée dans un nouveau profil. Pour la réception finale du dossier, `node scripts/production03/receipt.cjs CLONE URL SORTIE 11`, `node scripts/production11/salle.cjs CLONE URL SORTIE` et `node scripts/production11/regie-native.cjs URL SORTIE.json` ; conserver les sorties **hors du clone**. `python3 -B scripts/production11/validate.py --publication` relit ensuite les reçus classés.
