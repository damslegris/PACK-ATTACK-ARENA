#!/bin/sh
# Serial WebGL lane. Local working copy contains tools; PLAYER is read-only.
# If one photographic proof fails, keep collecting the other diagnostics and
# report failure at the end. Results are NEVER substituted from another build.
set -eu
: "${U:?player URL}" "${PLAYER:?clean checkout}" "${OUT:?output directory outside checkout}"
B=${B:-node}; mkdir -p "$OUT/logs"; test ! -e "$OUT/statuts.tsv" || { echo 'Choisir un dossier de réception neuf' >&2; exit 1; }
failed=0
bench(){ name=$1;script=$2;shift 2; echo "→ $name"; if "$B" "$script" "$@" >"$OUT/logs/$name.log" 2>&1; then code=0;else code=$?;failed=1;fi; printf '%s\t%d\n' "$name" "$code" >>"$OUT/statuts.tsv"; tail -4 "$OUT/logs/$name.log"; }
bench recu scripts/production03/receipt.cjs "$PLAYER" "$U" "$OUT/recu" 09
bench route scripts/production09/route.cjs "$U" "$OUT/route" "${ROUTE08:?08 positions.json}"
bench studio scripts/production09/bat.cjs "$U" "$OUT/studio" catalogue
bench paddock scripts/production09/paddock.cjs "$U" "$OUT/paddock"
bench montages scripts/production09/emboitements.cjs "$U" "$OUT/montages"
bench choix scripts/production08/controle.cjs "$U" "$OUT/choix"
bench atelier scripts/production08/atelier-machines.cjs "$U" "$OUT/atelier"
bench tirage scripts/production08/tirage.cjs "$U" "$OUT/tirage"
bench regie scripts/production08/navigation.cjs "$U" "$OUT/regie"
bench interface scripts/review_paddock.cjs "$U" "$OUT/interface" --interaction-only
bench gabarits scripts/production07/calage.cjs "$U" "$OUT/gabarits"
bench organes scripts/production04/installed.cjs "$U" "$OUT/organes" audit
bench solo scripts/production06/volant.cjs "$U" "$OUT/solo" solo
bench rafale scripts/production09/rafale.cjs "$U" "$OUT/rafale"
bench son scripts/production09/son.cjs "$U" "$OUT/son"
bench cout scripts/production08/banc-image.cjs "$U" "$OUT/cout"
bench cpu scripts/production04/cpu.cjs "$U" "$OUT/cpu.json"
bench natif scripts/production06/natif.cjs "$U" "$OUT/natif.json"
bench roue-libre scripts/production08/roue-libre.cjs "$U" "$OUT/roue-libre.json"
bench postes scripts/production06/cout.cjs "$U" "$OUT/postes.json" --plans07
exit "$failed"
