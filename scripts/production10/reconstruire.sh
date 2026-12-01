#!/bin/sh
set -eu
: "${CIBLE:?nouveau dossier extérieur vide}";R=$(pwd);mkdir "$CIBLE";case "$CIBLE" in /*) ;; *) echo 'chemin absolu requis' >&2;exit 1;;esac
# Inputs only. A copied manifest provides the source identity on archive builds.
for d in assets styles src scripts blender/production10 blender/production09;do mkdir -p "$CIBLE/$(dirname "$d")";cp -R "$d" "$CIBLE/$d";done
mkdir "$CIBLE/runtime";cp runtime/build.json "$CIBLE/runtime";cp package*.json index.html tsconfig.json "$CIBLE/";cd "$CIBLE";ln -s "$R/node_modules" node_modules
node scripts/build_field_lods.mjs
npm run compile
cmp runtime/build.json "$R/runtime/build.json"; cmp runtime/pack-attack.bundle.js "$R/runtime/pack-attack.bundle.js";cmp index.html "$R/index.html";python3 -B scripts/serve.py --verify-only
