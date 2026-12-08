# Why Math Fell First: Vox-style version, style bible

The whole film (0–367.108 s), re-pictured as a Vox evidence-desk explainer. Same narration, same timing: everything here is locked to `bed.wav` and `film.json`. All paths below are relative to this folder (`film/ep2/v3/styles/vox/`).

## What the user asked for (their words)

- "one of the best imaginable Vox-style explainers for this topic … a great opening hook … every other frame should make me wow."
- Then: "be very ambitious when you're making designs for each frame. I want my eyes to be stuck to the video when I watch it."

## Ambition: the bar for every shot

**Vox's kind of wow** is not flashy motion. It comes from:
- dense, real evidence;
- the camera landing exactly on the line being spoken;
- highlighter and red pen moving in sync with each word;
- red string tying documents across the desk.

**Be ambitious inside that grammar.** For every shot, ask "what is the one image someone would screenshot?" and design toward it.

- **A visual idea per beat, not a document on a desk.** Make the argument physical:
  - The 36 days become a real calendar strip with a red string running from Tao's "2050" to the proof.
  - The prime staircase is red ink on graph paper laid over Riemann's actual 1859 page.
  - Each zero's correction is a sheet of tracing paper laid on top, until the stack of overlays matches the staircase.
  - "Twelve trillion zeros" is a printed table of zeros running off the desk.
  - "Seventeen million lines" is continuous-feed printer paper unspooling across the desk and out of frame, with green ticks marching down it.
  - "Every try costs something" puts price tags and receipts pinned to the real photos.
- **Depth and layering.** Pieces sit at different heights and move in parallax when the camera travels. Use:
  - overlaps, tape, paper clips, a magnifier over a key word;
  - tracing-paper overlays;
  - prints half-hidden under other prints.

  The frame should feel like a real, crowded, lived-in investigation desk, never a clean slide.
- **Shot variety.**
  - Mix shot sizes: extreme close-ups on a single word or digit, medium shots of one document, and wide desk reveals that show how everything connects.
  - Never repeat the same reveal sequence more than 3 times in a row.
- **Something happens every few seconds.** A cut, a string pulled tight, a stamp, a circle, a new print, a counter rolling. Dead air on screen is the enemy, but the camera still holds still while a line is being read.
- **Craft details sell it.**
  - Real paper texture.
  - Tape with light catching its edge.
  - Ink that bleeds slightly.
  - Halftone that reads as print.
  - Hand-cut numerals for the big numbers: "36 DAYS", "17,374,215", "67%".
  - Crisp, well-kerned type.
- **Look at every key frame at full size before moving on.** Ask honestly: would this stop someone scrolling? If not, redesign it.

## Inputs

- `film.json`: every line with absolute word times, `chapters`, `cards` (title + chapter cards), `clips` and `freeze`.
- `bed.wav`: narration, plus the clips' own sound, plus the music. It is the soundtrack; picture must hit its words.
- `assets/`: real material, plus `math.json`.
  - `math.json` is the prime-counting data: `pi`, `li`, `R`, the explicit-formula `curves` for N zeros, `waves`, and the first 100 zeros.
  - `assets/clips/clip1..4-*.mp4` are the exact clip spans the film plays, already at the film's speed. Film time = clip `start` + t.
  - `assets/sfx/` holds the sound-effect library.
- `ref/`:
  - `script.json`, the lines;
  - `layout.json`, the source timing;
  - `sources.md`, the film's credits;
  - `collage-NOTES.md` and `collage-sheet.jpg`, an earlier paper-collage test of 10–50 s, useful for lessons but not for its grammar.
- New material goes in `assets/found/`, with its credit added to `SOURCES-ADDED.md` (URL + licence).

## Grammar: Vox evidence desk (skill card y2_vox, followed literally)

Before writing scene code, read these from `_skill/`, the huashu-art-motion skill:
- `references/动画语法/y2_vox.md`, all of it;
- `references/09-视频动画语法.md` §2;
- `references/镜头语言.md` §1–4;
- the "six ways to fail" list in `SKILL.md`.

The demo `engine/demos/y2_vox/` (`eras.js`, `vox.js`) and the libs `engine/lib/collage.js`, `media.js`, `camera.js`, `motion.js` and `diagram.js` show the craft. The docs are in Chinese; read them properly.

- **Real material is the main picture.** Screenshots, papers, photos and clips fill or nearly fill the frame. The camera pushes to the line being read. Never three shots in a row where the material is under 60 % of the frame width.
- **Two frame rates.** The camera moves smoothly at 30 fps. Everything on the desk (highlighter, red pen, string, typing, stamps, cards) steps at 12 fps (`MO.step(t, 12)`).
- **Camera:**
  - Moves are eased, never linear:
    - sineInOut, 0.6–1.5 s, to find the next card;
    - long tail `MO.bezier(.33,0,.2,1)`, about 0.85–1.8 s, to pull out or follow a string.
  - The camera **stops** while a line is read or while something on a card is animating. No constant slow drift.
  - A punch (0.28 s fast push) is only for a reveal, a twist or a key number. Count them: about one per 30 s at most.
  - Push in, then pull out or cut. Never three push-ins in a row.
- **Entrances:**
  - Archive photos and clippings are already there at the cut. They don't bounce or drop.
  - A card slides in, with a 5–15° tilt that flattens, only while tracking along a timeline or string.
- **Pen work:**
  - Red underline: 0.5–1 s.
  - Red circle: about 0.65–1 s, one stroke, ends crossing, not closed.
  - Highlighter: sweeps word by word, synced to the narration.
  - Typing: 13 characters/s.
  - Counters roll on a cubicOut curve.
- **Joins:**
  - Most are hard cuts on sentence breaks.
  - Pan along a red string.
  - Push into a print, then cut to the HD scan of it.
  - Pull out from one photo to reveal the whole desk.
  - **No paper-tear wipes, no crossfades, no overshoot drops.**
- **What's on screen is what's said.** Text on screen is short (≤ 8 words). Numbers on screen must be the narration's own numbers.
- **Readable text sits on the top layer, drawn last.** Read every new card together with its neighbours, in reading order, so no two collide into a wrong sentence.
- **Keep labels out of the bottom band** (y > 920 at 1080p).
- **Deterministic:** every random value is seeded, and every frame is a pure function of t.

## Palette and materials (locked for the whole film)

| role | value |
|---|---|
| desk / dark card | near-black `#171716`, with a static, faint fibre texture; no per-frame grain |
| paper white | `#E0DCDA` to `#EEEDED`; never pure white |
| old paper / map | `#E4DCCF`; parchment `#CFB195` |
| red (strings, circles, underlines) | line `#B65255`, fill `#93403C`; brightened up to `#b8433f` if it must read at 1080p |
| highlighter | `#DACF08` at about 0.9, multiply; for marking only, never a background |
| Lean's "yes" only | green `#0A9B6E`. Ticks and the checked verdict, nothing else, in every chunk |
| ink | `#1D1A16` |

- **Photos:**
  - Greyscale 45° halftone (`CL.halftone`), with a white border and two translucent tape strips.
  - Colour only for live clips, and only where the kit says so.
- **Clippings and pages:** torn edges where cut from a page (`CL.tornEdge`), slightly yellowed.
- **Labels:** Borders-style black bars with bold white text (`MD.label`).
- **Shadows:** weak, the same everywhere: blur 10, offset (3, 6), α 0.28.
- **Imperfection:**
  - Vox's art director: "You don't want it to look perfect because that might make it look more like an ad than an editorial piece."
  - Slight rotations, tape, uneven trims.
- **Never:**
  - blue-purple gradients;
  - neon;
  - glows;
  - code-drawn cartoon people;
  - faces on objects;
  - dashboard-style UI;
  - icons standing in for things.
- **No people are drawn.** Real people appear only in real photos or clips.

## Facts

- Use the script's facts only. Every number must match `ref/script.json`.
- Show a real document only where it really says what the narration says. When in doubt, check against `ref/sources.md`.
- Never fabricate a "document": no fake tweets, fake papers or fake headlines.
- A chart you draw from real data (`math.json`) is fine and should look like a printed figure or ink on graph paper.
- A paraphrase typed on an index card is fine.

## Shared engine and kit

- One engine copy: `engine/`.
- One shared kit: `engine/films/_kit/` (`vox.js` + `README.md`).
- Each chunk has its own folder, `engine/films/<chunk>/`, holding `eras.js` and its scene files, and renders with `render.py --film films/<chunk>`.
- Chunks import the kit through `SCENE_LIBS`. Don't edit `_kit/` from a chunk:
  - add helpers you need to your own chunk file;
  - put genuinely shared fixes in `films/_kit/REQUESTS.md`.
- **Chunks** (`film.json` `chapters`):

  | chunk | range |
  |---|---|
  | hook | 0–52.758 (includes the title card) |
  | problem | 52.758–156.468 |
  | checker | 156.468–222.368 |
  | realworld | 222.368–300.138 |
  | next | 300.138–367.108 |

  Chunk-local t = film time − chunk start. Each chunk opens on its chapter card (hook: the cold open).
- **Chapter cards and the title** are Vox-native: a black label typed onto the desk, or a typed title over a black card. They are not centred slides.

## Render rules

- Always pass `--fps 30`. The engine defaults to 60.
- Full renders go through `./slot.sh`, which caps them at two at once. Example:
  `./slot.sh uv run --with playwright python engine/render.py --film films/<chunk> --fps 30 --out <chunk>/<chunk>.mp4`
- Stills and QA renders don't need a slot.
- The video has no audio. The frame count must be exact: `round(duration × 30)`. Check it with ffprobe.
- **Checks per chunk:**
  - `_skill/scripts/storyboard_lint.py <chunk>/镜头表.md --script <chunk>/文稿.txt` (the chunk's lines);
  - `_skill/scripts/qa.py`;
  - `_skill/scripts/deliver.py` (film_gate) on the chunk with the chunk's slice of `bed.wav`.
- **Each chunk delivers:**
  - `<chunk>/<chunk>.mp4`;
  - `<chunk>/sheet.jpg` (contact sheet);
  - `<chunk>/NOTES.md`, covering beats, choices, gates and known weak spots;
  - `<chunk>/sfx.json`: optional paper or pen sound cues, as `[{"t": film seconds, "file": "<a file name in assets/sfx/>", "gain": 0..1, "len": s}]`. Keep them sparse and under the narration.
- **The whole film:** `node assemble.mjs` joins the chunks and lays `bed.wav` plus every `sfx.json` under them.

## Don'ts

- Don't touch anything outside `film/ep2/v3/styles/vox/`.
- Never commit secrets.
- Never print or use API keys.
