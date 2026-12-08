#!/bin/sh
# Cuts the committed review cut from the full film: delivery/vox-film-part1.mp4 (0–156.468 s) and part2 (156.468 s–end), each under 95 MB.
cd "$(dirname "$0")" || exit 1
IN=${1:-why-math-fell-first-vox-1080p.mp4}; mkdir -p delivery
ffmpeg -v error -y -i "$IN" -t 156.468 -c:v libx264 -preset slow -crf 20 -maxrate 4200k -bufsize 8400k -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -movflags +faststart delivery/vox-film-part1.mp4 || exit 1
ffmpeg -v error -y -ss 156.468 -i "$IN" -c:v libx264 -preset slow -crf 20 -maxrate 3200k -bufsize 6400k -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -movflags +faststart delivery/vox-film-part2.mp4 || exit 1
ls -la delivery/
