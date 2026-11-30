#!/bin/sh
# Additional, independent visual regressions after the main inspection roll.
set -eu
: "${U:?URL du lecteur}" "${V:?témoin 09}" "${OUT:?dossier neuf}";mkdir -p "$OUT";B=${B:-node};failed=0
run(){ k=$1;shift;echo "→ $k";if "$B" "$@" >"$OUT/$k.log" 2>&1;then rc=0;else rc=$?;failed=1;fi;printf '%s\t%s\n' "$k" "$rc" >>"$OUT/status.tsv";tail -8 "$OUT/$k.log";};test ! -e "$OUT/status.tsv"
run plaques scripts/production10/plaques.cjs "$U" "$OUT/plaques"
run horloge scripts/production10/horloge.cjs "$U" "$OUT/horloge"
run temoinFilm scripts/production10/course.cjs "$V" "$OUT/temoinFilm" extraits
exit "$failed"
