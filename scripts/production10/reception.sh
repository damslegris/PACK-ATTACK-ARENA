#!/bin/sh
# Run against the installed, fingerprinted release. Keep errors and continue
# collecting independent evidence; never turn a failed take into a receipt.
set -eu
: "${U:?player URL}" "${V:?09 URL}" "${OUT:?fresh external output directory}"
B=${B:-node}; mkdir -p "$OUT/logs";test ! -e "$OUT/status.tsv" || exit 1
failed=0
bench(){ k=$1;shift;echo "→ $k";if "$B" "$@" >"$OUT/logs/$k.log" 2>&1;then rc=0;else rc=$?;failed=1;fi;printf '%s\t%s\n' "$k" "$rc" >>"$OUT/status.tsv";tail -12 "$OUT/logs/$k.log";}
bench regards scripts/production10/regards.cjs "$U" "$OUT/regards"
bench regie scripts/production10/rappel.cjs "$U" "$OUT/regie"
bench plaques scripts/production10/plaques.cjs "$U" "$OUT/plaques"
bench etude09 scripts/production10/lab.cjs "$V" "$OUT/etude09" etude
bench etude10 scripts/production10/lab.cjs "$U" "$OUT/etude10" etude
PACK_BRACKET=1;export PACK_BRACKET;bench grille scripts/production09/route.cjs "$U" "$OUT/route"
bench corps scripts/production09/bat.cjs "$U" "$OUT/corps" catalogue
bench tournette scripts/production10/film-flexible.cjs "$U" "$OUT/tournette"
bench optiques scripts/production09/rafale.cjs "$U" "$OUT/optiques"
bench choix scripts/production08/controle.cjs "$U" "$OUT/choix"
bench regieSolo scripts/production08/navigation.cjs "$U" "$OUT/regieSolo"
bench galerieMobile scripts/production09/paddock.cjs "$U" "$OUT/paddock"
bench organes scripts/production04/installed.cjs "$U" "$OUT/organes" audit
exit "$failed"
