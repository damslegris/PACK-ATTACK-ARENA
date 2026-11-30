#!/bin/sh
# Un navigateur à la fois. Garde le journal du premier échec même si un autre
# contrôle réussit ; ne jamais confondre la dernière sortie avec le bilan.
set -eu
: "${U:?URL du clone}" "${OUT:?dossier neuf}" "${PLAYER:?clone intact}" "${B:=node}";mkdir -p "$OUT";test ! -e "$OUT/statuts.tsv";failed=0
run(){ k=$1;shift;if "$@" >"$OUT/$k.log" 2>&1;then code=0;else code=$?;failed=1;fi;printf '%s\t%s\n' "$k" "$code" >>"$OUT/statuts.tsv";tail -6 "$OUT/$k.log";}
run affiche "$B" scripts/production11/affiche.cjs "$U" "$OUT/affiche"
run jeu "$B" scripts/production03/receipt.cjs "$PLAYER" "$U" "$OUT/jeu" 11
run films sh scripts/production11/projections.sh "$U" "$OUT/films"
run contrats "$B" scripts/production11/contrats.cjs "$U" "$OUT/contrats"
run navigation "$B" scripts/production08/navigation.cjs "$U" "$OUT/regie"
run equipement "$B" scripts/production08/controle.cjs "$U" "$OUT/equipement"
run panne "$B" scripts/production11/panne.cjs "$U" "$OUT/panne.json"
run pilote node scripts/production11/pilote.mjs
run graines node scripts/test_race.mjs
exit "$failed"
