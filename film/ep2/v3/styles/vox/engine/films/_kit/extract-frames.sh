#!/bin/sh
# Pre-extracts every frame of assets/clips/clipN-*.mp4 to frames/clipN/%04d.jpg (30 fps, 1920x1080) for VX's clip player.
# Run once from anywhere: sh engine/films/_kit/extract-frames.sh
cd "$(dirname "$0")" || exit 1
FF=/Applications/Cardboard.app/Contents/Resources/bin/ffmpeg; [ -x "$FF" ] || FF=ffmpeg
printf '{' > frames.json; sep=
for n in 1 2 3 4; do
  mkdir -p frames/clip$n && "$FF" -v error -y -i assets/clips/clip$n-*.mp4 -q:v 3 -start_number 1 frames/clip$n/%04d.jpg || exit 1
  printf '%s"clip%s":%s' "$sep" $n "$(ls frames/clip$n | wc -l | tr -d ' ')" >> frames.json; sep=,
done
printf '}\n' >> frames.json; cat frames.json; du -sh frames
