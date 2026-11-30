#!/bin/sh
# The same keyboard roll as P10, sampled in simulation time, not claimed FPS.
set -eu
: "${B:=node}" "${FFMPEG:=ffmpeg}";u=$1;out=$2;mkdir -p "$out"
"$B" scripts/production10/course.cjs "$u" "$out" extraits
for cut in 'depart 4 33' 'normal 66 9' 'tri 273 23';do
  set -- $cut
  "$FFMPEG" -loglevel error -y -framerate 10 -start_number "$2" -i "$out/cadres/%04d.jpg" -frames:v "$3" -an -c:v libx264 -threads 2 -preset veryfast -crf 19 -pix_fmt yuv420p -movflags +faststart "$out/$1.mp4"
done

"$B" scripts/production11/allure.cjs "$u" "$out"
