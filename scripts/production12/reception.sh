#!/bin/sh
set -eu
: "${U:?URL du lecteur}" "${OUT:?dossier neuf}" "${B:=node}";mkdir -p "$OUT";test ! -e "$OUT/statuts.tsv";failed=0
run(){ k=$1;shift;if "$@" >"$OUT/$k.log" 2>&1;then code=0;else code=$?;failed=1;fi;printf '%s\t%s\n' "$k" "$code" >>"$OUT/statuts.tsv";tail -4 "$OUT/$k.log";}
run contrats "$B" scripts/production11/contrats.cjs "$U" "$OUT/contrats"
run horloges "$B" scripts/production12/horloges.cjs "$U" "$OUT/horloges"
run equipement "$B" scripts/production08/controle.cjs "$U" "$OUT/equipement"
run navigation "$B" scripts/production08/navigation.cjs "$U" "$OUT/navigation"
run masquage "$B" scripts/production11/regie-native.cjs "$U" "$OUT/masquage.json"
run affiche "$B" scripts/production11/affiche.cjs "$U" "$OUT/affiche"
run panne "$B" scripts/production11/panne.cjs "$U" "$OUT/panne.json"
run pilote node scripts/production12/pilote.mjs
exit "$failed"
