#!/bin/sh
# Independent DCC pass. No checkout mutation or network during modelling.
# Use an empty work directory; do NOT audit a tree already repaired with GLBs.
set -eu
root=$(git rev-parse --show-toplevel); cd "$root"
dest=${1:?usage: sh scripts/production09/reconstruction.sh EMPTY_DIRECTORY}
mkdir -p "$dest"; dest=$(cd "$dest" && pwd)
[ -z "$(ls -A "$dest")" ] || { echo 'Répertoire non vide' >&2; exit 1; }
new="$dest/replique"; mkdir "$new"
git archive HEAD assets src styles runtime index.html package.json package-lock.json tsconfig.json scripts/build.mjs scripts/build_field_lods.mjs blender/production09 blender/generate_textures.py blender/production08/emballages.py blender/production08/masters/equipements.blend | tar -xf - -C "$new"
(cd "$new"; npm ci --prefer-offline --no-audit --no-fund; for workshop in estampes matrices fixations laminage quai semelle; do python3 -B "blender/production09/$workshop.py"; done; node scripts/build_field_lods.mjs; npm run compile)
python3 -B scripts/production09/replique.py "$new" "$dest/reconstruction.json"
# Deliberately separate phase, only AFTER storing the independent comparison.
cp assets/models/manufacture09/*.glb "$new/assets/models/manufacture09/"
(cd "$new"; node scripts/build_field_lods.mjs; npm run compile)
python3 -B scripts/production09/replique.py "$new" "$dest/reconstruction.json" --depuis-glb
