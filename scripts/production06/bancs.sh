#!/bin/sh
set -eu
out=${1:?Répertoire de résultats hors du lecteur}; mkdir -p "$out"
for pair in production04/contact production04/lines production04/recovery production04/pilotes production03/orbit production05/trials; do
  name=${pair#*/}
  node_modules/.bin/esbuild "scripts/$pair.ts" --bundle --platform=node --outfile="$out/$name.cjs"
  node "$out/$name.cjs" > "$out/$name.json"
done
