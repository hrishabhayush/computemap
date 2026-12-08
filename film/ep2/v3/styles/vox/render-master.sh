#!/bin/sh
# Re-renders every chunk from code at full quality, then joins them with the soundtrack.
#   sh render-master.sh            (run from this folder; needs ffmpeg, node, uv, and Playwright's Chromium)
# On the cloud box the Playwright pin was 1.63.0 (pre-installed browser); on a Mac, set PW= to use the newest: PW=playwright sh render-master.sh
cd "$(dirname "$0")" || exit 1
PW=${PW:-playwright==1.63.0}
[ -d engine/films/_kit/frames/clip1 ] || sh engine/films/_kit/extract-frames.sh || exit 1
for c in hook problem checker realworld next; do
  mkdir -p "$c"
  (cd engine && uv run --with "$PW" python render.py --film "films/$c" --fps 30 --out "../$c/$c.mp4") || exit 1
done
node assemble.mjs
