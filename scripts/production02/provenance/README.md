# Refaire le contrôle de livraison

Pour **jouer**, aucun de ces outils n’est nécessaire : [lancement en une commande](../../../README.md). Pour la recette, ne pas installer de dépendances, écrire les photos, ni lancer de compilation dans le clone servi.

```sh
D=$(mktemp -d)
B=arena/8ffc9ed8-pack-attack-arena
URL=https://github.com/damslegris/PACK-ATTACK-ARENA.git
git clone --single-branch -b "$B" "$URL" "$D/player"
git -C "$D/player" rev-parse HEAD
git -C "$D/player" status --porcelain --ignored  # aucune ligne
(cd "$D/player" && python3 scripts/serve.py 8097)
```

Dans un autre terminal, reprendre le même `D`. Installer les outils **dans un autre dossier**, avec un cache npm neuf :

```sh
mkdir "$D/qa"; cd "$D/qa"
npm init -y
npm --cache "$D/npm-qa" install playwright-core@1.49.1 sharp@0.33.5
export NODE_PATH="$D/qa/node_modules"
# PACK_CHROME_BIN : chemin de l’exécutable Chromium de la machine de recette.
# PACK_CHROME_ARGS : tableau JSON d’arguments si nécessaire. Profil temporaire
# Playwright neuf (ne pas donner le profil utilisateur ni désactiver le cache).
# Exemple sur Mac avec Chrome installé :
export PACK_CHROME_BIN="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
T="$D/player/scripts/production02/provenance"
node "$T/native-drive.cjs" http://127.0.0.1:8097/ "$D/native"
node "$T/render-delivery.cjs" "$D/player" "$D/course" http://127.0.0.1:8097/
```

- `native-drive.cjs` clique sur Jouer/Départ, garde la qualité par défaut, attend le vrai départ puis tient ↑ jusqu’aux presses. Pas d’autopilote, d’horloge modifiée, de saut de simulation ni de caméra de test. La graine et le cadrage de ce passage ne sont pas imposés.
- `render-delivery.cjs` fait un deuxième lancement. Il compare les corps HTTP reçus aux blobs de `HEAD` et le texte que V8 a analysé au JS de Git. Il utilise ensuite la graine 2026 et la conduite de référence, avec prise de vue Haute aux 12 arrêts. Les 2 photos `default-*` montrent les mêmes poses au réglage de démarrage. `pixels.cjs` décode les JPEG, mesure la SSIM du champ de jeu et l’erreur RGB sur le cadre entier. Ces seuils de comparaison étroite ont été établis sur Chromium 131.0.6778.0 / SwiftShader à 1440 × 810, pas entre deux GPU quelconques.

## Mise à jour avec l’ancien cache, à URL identique

Ce contre-test utilise trois **fixtures jetables** issues de Git. Ne pas toucher aux dates d’un véritable clone. Un seul navigateur visite successivement la même URL sur le même port ; le script arrête puis relance Python entre deux éditions. Le dernier contrôle fournit délibérément le mauvais script au bon URL et exige son refus par intégrité.

```sh
cd "$D"
mkdir ancien signale corrige
while read -r sha dir; do
  git -C player archive "$sha" assets runtime styles index.html scripts/serve.py | tar -xf - -C "$dir"
  if [ "$dir" != ancien ]; then
    git -C player archive "$sha" review/production02/after/06-buffer.jpg | tar -xf - -C "$dir"
  fi
  TZ=UTC touch -t 202611010000.00 "$dir/index.html" "$dir/runtime/pack-attack.bundle.js"
done <<'EDITIONS'
d52ba78 ancien
f7b6c85 signale
c90de11 corrige
EDITIONS
node "$T/cache-transition.cjs" "$D/cache.json" 8111 "$D/ancien" "$D/signale" "$D/corrige"
```

Pour les quatre prises appariées, servir `ancien` sur un autre port et rejouer les deux secondes enregistrées :

```sh
(cd "$D/ancien" && python3 scripts/serve.py 8112)  # terminal séparé
node "$D/player/scripts/production02/matches.cjs" http://127.0.0.1:8112/ http://127.0.0.1:8097/ \
  "$D/player/review/production02/before/observations.json" "$D/reprises"
node "$T/pixels.cjs" "$D/reprises/09-quay.jpg" "$D/player/review/production02/matched/09-quay.jpg"
```

## Reconstruction indépendante

```sh
git clone --depth=1 --single-branch -b "$B" "$URL" "$D/build"
(cd "$D/build" && npm --cache "$D/npm-build" ci && npm run compile && \
  node scripts/build_field_lods.mjs && git diff --exit-code && python3 scripts/serve.py --verify-only)
```

Le badge est une constante du bundle. Le build calcule l’empreinte des entrées TypeScript/configuration ; il conserve la révision source du manifeste pour les mêmes entrées (y compris en clone superficiel) et marque `local-…` les sources modifiées non commitées. Le commit qui livre les octets produits, et les commits de preuves suivants, sont distincts de la révision source. `runtime/build.json` inventorie aussi les ressources distribuées, y compris les modèles historiques non chargés par la course.

Pour refaire les deux trajectoires de la bifurcation et les neuf caméras de service, utiliser les dépendances du **clone de build** pour la sonde, mais toujours le **clone de lecture** sur 8097 :

```sh
node "$D/build/scripts/production02/inspect.cjs" http://127.0.0.1:8097/ "$D/inspection" "$D/details"
node "$D/build/scripts/production02/inspect.cjs" http://127.0.0.1:8097/ "$D/inspection" "$D/details" 09-bac
```
