#!/usr/bin/env bash
# Dočasné klipy z fotiek, kým nie sú skutočné zábery. Výstup: public/zabery/*.mp4 + *.jpg
# Skutočný záber stačí uložiť pod rovnakým názvom (pozri src/data/zabery.ts).
set -euo pipefail
cd "$(dirname "$0")/.."
F=public/foto; O=public/zabery; D=3.4; T=0.6
# klip <nazov> <W> <H> <foto1> <foto2> <foto3>
klip() {
  local n=$1 W=$2 H=$3; shift 3
  local a=("$@" "$1") in=() fc="" i N=$(awk "BEGIN{print int(($D)*30)}")
  for i in 0 1 2 3; do
    in+=(-i "$F/${a[$i]}")
    local z="1.02+0.12*on/$N" y="(ih-ih/zoom)*on/$N"
    [ $((i%2)) = 1 ] && z="1.14-0.12*on/$N" && y="(ih-ih/zoom)*(1-on/$N)"
    [ $i = 3 ] && z="1.02" && y="0"
    fc+="[$i:v]scale=$((W*3)):$((H*3)):force_original_aspect_ratio=increase,crop=$((W*3)):$((H*3)):(iw-ow)/2:(ih-oh)*0.45,zoompan=z='$z':x='(iw-iw/zoom)/2':y='$y':d=$N:s=${W}x${H}:fps=30,setsar=1,format=yuv420p[v$i];"
  done
  local s; s=$(awk "BEGIN{print $D-$T}")
  fc+="[v0][v1]xfade=transition=wipeup:duration=$T:offset=$s[x1];[x1][v2]xfade=transition=wipeup:duration=$T:offset=$(awk "BEGIN{print 2*$s}")[x2];[x2][v3]xfade=transition=wipeup:duration=$T:offset=$(awk "BEGIN{print 3*$s}"),trim=0:$(awk "BEGIN{print 3*$s+$T}")[o]"
  ffmpeg -v error -y "${in[@]}" -filter_complex "$fc" -map "[o]" -an -c:v libx264 -pix_fmt yuv420p -preset medium -crf 27 -movflags +faststart "$O/$n.mp4"
  ffmpeg -v error -y -i "$O/$n.mp4" -frames:v 1 -q:v 4 "$O/$n.jpg"
}
klip prerabky   720 1080 kupelne/06.jpg palisady-obyvacka/02.jpg palisady-obyvacka/01.jpg &
klip elektrikar 720 1080 klimatizacia-ruzinov/02.jpg robotnicka-elektro/03.jpg samorin-osvetlenie/01.jpg &
wait
klip vodar      720 1080 kupelne/04.jpg ruzinov-kupelna/04.jpg kupelne/01.jpg &
klip stolarstvo 720 1080 palisady-kuchyna/04.jpg skrina-na-mieru/03.jpg palisady-kuchyna/03.jpg &
wait
klip tim       1600  900 palisady-kuchyna/04.jpg klimatizacia-ruzinov/02.jpg kupelne/06.jpg
