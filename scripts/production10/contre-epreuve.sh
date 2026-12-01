#!/bin/sh
# Additional, independent visual regressions after the main inspection roll.
set -eu
: "${U:?URL du lecteur}" "${V:?témoin 09}" "${OUT:?dossier neuf}";mkdir -p "$OUT";B=${B:-node};failed=0
run(){ k=$1;shift;echo "→ $k";if "$B" "$@" >"$OUT/$k.log" 2>&1;then rc=0;else rc=$?;failed=1;fi;printf '%s\t%s\n' "$k" "$rc" >>"$OUT/status.tsv";tail -8 "$OUT/$k.log";};test ! -e "$OUT/status.tsv"
run plaques scripts/production10/plaques.cjs "$U" "$OUT/plaques"
run horloge scripts/production10/horloge.cjs "$U" "$OUT/horloge"
run suivi09 scripts/production10/suivi.cjs "$V" "$OUT/suivi09"
run suivi10 scripts/production10/suivi.cjs "$U" "$OUT/suivi10"
run temoinFilm scripts/production10/course.cjs "$V" "$OUT/temoinFilm" extraits
run ecrin scripts/production10/film-flexible.cjs "$U" "$OUT/ecrin"
exit "$failed"
