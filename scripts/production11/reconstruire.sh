#!/bin/sh
# Atelier only. Keep the player checkout free of dependencies or changes.
set -eu
: "${PLAYER:?clone GitHub propre}" "${REBUILD:?dossier de travail neuf}";test ! -e "$REBUILD";mkdir -p "$REBUILD";tools=$(pwd)/node_modules
test -z "$(git -C "$PLAYER" status --porcelain --ignored)";git -C "$PLAYER" archive --format=tar --output="$REBUILD/inputs.tar" HEAD src scripts/build.mjs package.json package-lock.json tsconfig.json index.html styles assets runtime/build.json;tar xf "$REBUILD/inputs.tar" -C "$REBUILD";rm "$REBUILD/inputs.tar";ln -s "$tools" "$REBUILD/node_modules"
(cd "$REBUILD" && node scripts/build.mjs);cmp "$REBUILD/index.html" "$PLAYER/index.html";cmp "$REBUILD/runtime/build.json" "$PLAYER/runtime/build.json";cmp "$REBUILD/runtime/pack-attack.bundle.js" "$PLAYER/runtime/pack-attack.bundle.js"
python3 - "$PLAYER" "$REBUILD" <<'PY'
from pathlib import Path
from hashlib import sha256
import json,sys,subprocess
a,b=map(Path,sys.argv[1:]);m=json.loads((a/'runtime/build.json').read_text());h=lambda p:sha256(p.read_bytes()).hexdigest()
for k,v in m['files'].items():assert h(a/k)==v==h(b/k),k
j={'checkout':subprocess.check_output(['git','-C',a,'rev-parse','HEAD'],text=True).strip(),'source':m['sourceRevision'],'sourceDigest':m['sourceDigest'],'bundle':h(b/m['bundlePath']),'manifest':h(b/'runtime/build.json'),'files':len(m['files']),'method':'Git archive du lecteur distant ; recompilation TypeScript/esbuild avec les dépendances verrouillées, comparaison du manifeste, de l’entrée et de chaque fichier signé. Pas un rebake Blender.'};(b/'reconstruction.json').write_text(json.dumps(j,indent=2)+'\n');print(j)
PY
