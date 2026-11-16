# Project AI Econ (AI Atlas) — context for coding agents

AI Atlas is an interactive 3D map of the physical stack behind an AI prompt: a laptop, Wi‑Fi, fiber, a data center, racks, a GPU server, software, power, cooling and chip fabrication. It has two outputs that share the same 3D world:

1. **Playground**: a Vite + React 19 + React Three Fiber site. Live at https://hrishabhayush.github.io/computemap/, deployed by GitHub Actions on every push to `main`.
2. **Film**: a roughly 4:53 explainer video rendered with Remotion. It reuses the playground's `World` and uses ElevenLabs for narration.

Repo: `git@github.com:hrishabhayush/computemap.git`. Default branch: `main`.

## Commands

```bash
npm run dev            # playground at http://127.0.0.1:5173
npm run build          # tsc + vite build (CI runs this)
npm run check          # validates graph/exploration data (src/graph.check.ts)
npm run film           # Remotion Studio: scenes s01–s12, FullFilm, GPU-Context-Sample (port 3123)
npm run film:render    # full film → film/out/ai-atlas-film-final-1080p.mp4 (~4 min)
npm run film:narration # regenerate missing narration clips + word timings (ElevenLabs)
npx remotion still s07 film/out/x.png --frame=575   # quick check of one frame
node --experimental-strip-types film/full-film.check.mjs   # narration cues, assets, token IDs, camera holds
node --experimental-strip-types film/gpu-sample.check.mjs  # GPU sample cues, photos, label visibility
```

## Layout

- `src/graph.ts`: every component (id, name, summary, sources) plus the old prompt `journey`. Labels show `name`. Short forms use the pattern "Host processor · CPU".
- `src/exploration.ts`: `focus` tree (position, width, parent, parts), station anchors `A`, `at()`, and `spread(id)` for world positions. `SPREAD` pushes stations apart.
- `src/Scene.tsx`: the whole 3D world, written in a dense one-line style (match it). Contains: Rounded boxes share one cached geometry per shape (`roundedBox`); per-box drei `RoundedBox` cost ~5 s per map. `zoomFor` holds the website zoom (GPU view 2.5× onto the lifted package, Power 0.7× to show its energy sources); the film uses its own cameras.
  - `World` (scene without camera), the default `Scene` (Canvas + orbit camera), and `partLabelLayout()` (shared label placement).
  - `FilmClock` / `FilmEmphasis` contexts: when the film sets them, animations become pure functions of the frame, and the talked-about part scales up.
- `src/App.tsx`: the Substack-style site, branded "Project AI Econ". No Cornell logo (needs written approval from Cornell). No separate atlas page: each post section embeds `MapEmbed` scoped to one system (clicks outside it are ignored; chips under the map list its parts; caption shows the picked part). Path routes `/` home, `/p/<slug>`, `/p/<slug>/<component>` (CI copies index.html to 404.html so GitHub Pages serves the app on any path; `<base href="/">` keeps relative asset paths working; old `#/…` links are rewritten) (opens the deepest section on that component's path and selects it; use these for Substack image links). Old `#/map/<component>` links open the first post the same way. Maps build ~1.5 screens ahead and stop drawing off screen (`paused`).
- `src/posts.tsx`: publication info (`site`, set `substack` to show Subscribe) and the `posts` list. New post = new entry; bodies are JSX with `<Video/>`, `<MapEmbed id/>` (lazy-mounted, click to orbit; labels go to a per-map `LabelRoot` in `Scene.tsx`), `<C id>` links. Authors: Hrishabh Ayush and Rohit Lamba (collaborator).
- `public/media/`: web encode of the film (`intro.mp4`, ~33 MB web encode of the final cut `~/Documents/Project-AI-econ-final-cut-v2.mp4`, 6:08, exported from the Cardboard project "Project AI Econ Ep1": explainer graphics over the Remotion render `film/out/ai-atlas-film-smooth-1080p.mp4`), and `cover.jpg` / `intro-poster.jpg` (the 12 s "journey" frame of that cut).
- `src/style.css`: Tailwind plus layered style blocks. The latest blocks at the bottom win.
- `film/`:
  - `script.ts`: **source of truth for narration**. `gpuSample` (4 lines) is the approved GPU segment, reused as scene 7.
  - `narration.mjs`: makes per-line MP3s + `index.json` word timings.
  - `kit.tsx`: camera keyframes, packets, chat screen, label overlay and `FilmScene`.
  - `scenes.tsx`: the 12 scenes, cued to narration words with `T.sXX.at(line,'word')`.
  - `GpuSample.tsx`: scene 7 / `GPU-Context-Sample` (die, HBM stacks, weight heatmap, read→compute→token cycles). Pure helpers in `gpu-sample-layout.ts`.
  - `ContextVisuals.tsx`: real photos popped into scenes as context (`film/public/context/*.jpg`, token IDs in `tokens.json`).
  - `label-focus.ts`: labels hide while the camera travels, show briefly, then keep only the narrated part; camera holds before moves.
  - `Root.tsx`: compositions.
  - `full-film.check.mjs`, `gpu-sample.check.mjs`: assert-based checks (see Commands).
  - `labels.css`: label styles at 1080p.
  - `film/script.md` and `film/scene1/` are older drafts. Ignore them.
- `remotion.config.ts`: entry `film/index.ts`, public dir `film/public`, ports 3123/3124 (3000 is used by another app).
- `.github/workflows/pages.yml`: GitHub Pages deploy. Vite `base:'./'`.

## Design decisions (keep these)

- **Clay look:** matte materials, no tone mapping (`Canvas flat`), exact Figma palette hexes written at each call site. Cream plinths `#F3E9DC`. Resource colours: data `#0A9B6E`, power `#E7A93B`, cooling `#4FA3E0`. Figma concepts live at https://www.figma.com/design/SPNcTCdVQnmwARvbB4HflF.
- **Labels:** white pills with a coloured dot, leader line to an anchor dot. Playground: two screen-space columns either side of the system, pushed apart so none overlap (`columnLayout`). Film: the original ring (no `screen` arg), kept so approved renders do not change. A view only labels its own children (`focus[id].parent===owner`).
- **Camera:** clicking a leaf part doesn't move the camera. It only moves when a label opens a deeper level with more labels. Zoom fits the label ring (`ZOOM_IN`, `w+5` margins).
- **Electrical vs Energy:** kept as separate stations. Energy = off-site plants + grid. Electrical = on-site transformer, switchgear, UPS, generators.
- **Film labels:** drawn as a 2D overlay projected from the film camera (`PartLabelOverlay`), not drei `<Html>`, which doesn't update during Remotion capture.
- **Film photos:** real photos are context, not the exact modelled hardware. Credits go in the sources file, not on screen. Token IDs come from tiktoken `cl100k_base`; the weight heatmap is illustrative.
- **Film transitions:** each scene opens on the previous scene's last camera (continuity in `scenes.tsx`).
- **Remotion gotchas:**
  - Compositions must close over scene defs, never pass them as props; functions get dropped by JSON serialization.
  - Don't name a composition `Film`: on case-insensitive macOS it collides with the `film/` folder.
- **Narration voice:** the user's own recorded take (`film/out/voice-take1/recording.wav`, gitignored). `film/voice-cut.mjs` cuts it into per-line clips + word timings using `words.json` (ElevenLabs Scribe transcript), dropping retakes and spoken notes. **Don't run `npm run film:narration` after deleting a clip**: it would regenerate that line in the synthetic ElevenLabs voice ("Jessica Anne Bogart", `lxYfHSkYm1EzQzGhdbfc`, `eleven_v4`). That voice now only serves as a guide; the backup is in `film/out/narration-guide-v3/`. `script.ts` holds the lines as the user actually spoke them.

## Secrets

`ELEVENLABS_API_KEY` lives in `.env.local` (gitignored). Never print it, commit it or put it in code. Load it with `node --env-file=.env.local`.

## User preferences

- Commit messages are 4–7 words with **no** Claude/AI co-author trailer.
- Show the visual result: take screenshots or render stills and check them before saying something is done.
- Prefer small diffs that match the existing code style.

## State as of 2026-11-06

- `main` = `c95d26b` (Add Remotion explainer film). The playground changes are in `57de3fc`.
- **Uncommitted on `main` (film v2):**
  - Scene 7 replaced by the GPU sample (`GpuSample.tsx`, `film/public/gpu-sample/`, `gpu-sample-N` narration copied to `s07-0..3`).
  - Scene 8 stats are now from the IEA (415 TWh, ~1.5% of global electricity in 2024). Coal and the 17%/50% figures are gone.
  - Rewritten s02 and s12 lines, plus re-recorded audio for s02, s07, s08 and s12. The old clips are in `film/out/original-narration/`.
  - Context photos (`ContextVisuals.tsx`, `film/public/context/`), label focus/visibility (`label-focus.ts`), and small `kit.tsx` / `Scene.tsx` / `exploration.ts` tweaks.
  - Both check scripts pass.
- Latest render: `film/out/ai-atlas-film-final-1080p.mp4` (4:53). It is newer than every source edit. Picture + technical credits are in `film/out/ai-atlas-film-final-sources.md`. The first cut is `ai-atlas-film-1080p.mp4`. `film/out/` is gitignored.
- `film/out/voice-preview/` (2026-11-01): an experiment with the opening using the user's own recorded voice (`recording.wav`, `prepare.py` builds a separate project copy). It is not merged into the film.

## Open items / ideas

- **Film:** commit film v2. Scene 5's server parts snap instead of sliding out. There's no music or extra sound effects yet. Decide whether to use the user's own voice for the opening.
- **Rack realism:** the model lacks an NVLink spine, busbar/PDU, management switch/BMC, and multiple compute trays per rack.
- **Playground:** some labels overlap in busy views. The prompt-journey UI was removed; the `journey` data still exists in `graph.ts`.
