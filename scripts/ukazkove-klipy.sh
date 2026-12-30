#!/usr/bin/env bash
# Dočasné klipy z fotiek, kým nie sú skutočné zábery. Výstup: public/zabery/uvod.mp4, tim.mp4 (+ jpg)
set -euo pipefail
cd "$(dirname "$0")/.."
F=public/foto; O=public/zabery; S=3.4; T=1.2
# klip <nazov> <foto:zvisly_vyrez 0-1> ...
klip() {
  local n=$1; shift; local a=("$@") k=$# in=() fc="" i N; N=$(awk "BEGIN{print int(($S+$T)*30)}")
  a+=("$1")
  for ((i=0;i<=k;i++)); do
    local f=${a[$i]%%:*} y=${a[$i]##*:} e="(on+$((i==k?0:0)))/$N" z
    in+=(-i "$F/$f")
    z="1.03+0.07*$e"; [ $((i%2)) = 1 ] && z="1.10-0.07*$e"
    fc+="[$i:v]scale=5760:3240:force_original_aspect_ratio=increase:flags=lanczos,crop=5760:3240:(iw-ow)/2:(ih-oh)*$y,zoompan=z='$z':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':d=$N:s=1920x1080:fps=30,eq=contrast=1.06:brightness=-0.035:saturation=0.9,colorbalance=bs=0.03:rs=-0.02,setsar=1,format=yuv420p[v$i];"
  done
  local p=v0
  for ((i=1;i<=k;i++)); do fc+="[$p][v$i]xfade=transition=fade:duration=$T:offset=$(awk "BEGIN{print $S*$i}")[x$i];"; p=x$i; done
  fc+="[$p]trim=$T:$(awk "BEGIN{print $S*$k+$T}"),setpts=PTS-STARTPTS[o]"
  ffmpeg -v error -y "${in[@]}" -filter_complex "$fc" -map "[o]" -an -c:v libx264 -pix_fmt yuv420p -preset medium -crf 24 -movflags +faststart "$O/$n.mp4"
  ffmpeg -v error -y -i "$O/$n.mp4" -frames:v 1 -q:v 3 "$O/$n.jpg"
}
klip uvod palisady-obyvacka/04.jpg:.5 ruzinov-kuchyna-obyvacka/05.jpg:.5 ruzinov-kuchyna-obyvacka/03.jpg:.5 kupelne/01.jpg:.5 samorin-osvetlenie/01.jpg:.4 &
klip tim palisady-kuchyna/04.jpg:.22 klimatizacia-ruzinov/02.jpg:.45 kupelne/06.jpg:.3 &
wait
