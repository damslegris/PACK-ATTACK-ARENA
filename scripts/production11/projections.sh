#!/bin/sh
# The same keyboard roll as P10, sampled in simulation time, not claimed FPS.
set -eu
: "${B:=node}" "${FFMPEG:=ffmpeg}";u=$1;out=$2;mkdir -p "$out"
"$B" scripts/production10/course.cjs "$u" "$out" extraits
python3 -B scripts/production11/extraits.py "$out"
"$B" scripts/production11/allure.cjs "$u" "$out"
