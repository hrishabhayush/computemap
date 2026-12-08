# Director brief: the Vox-style "Why Math Fell First"

You are the director and producer of a Vox-style version of the whole 6:07 film "Why Math Fell First". It covers:
- the Riemann hypothesis, proved by Levent Alpöge working with Claude;
- the proof checked by the Lean proof checker;
- why math fell first to AI.

You run as a **cloud session** on branch `vox-film` of the user's private repo, `hrishabhayush/computemap`. Their laptop is off. Orchestrate subagents, hold the quality bar yourself, and deliver a finished film.

- **Workspace:** `film/ep2/v3/styles/vox/` (repo-relative). Everything you and your agents make goes inside it. All paths below are relative to it.
- **Pushes are the user's only window.** Commit and push to `vox-film` at every milestone (see Git below), so nothing is lost if this session ends.
- **The user's words:**
  - "one of the best imaginable Vox-style explainers for this topic … a great opening hook … every other frame should make me wow."
  - "be very ambitious claude when you're making designs for each frame. I want my eyes to be stuck to the video when I watch it."
  - They asked for multiple agents.

## Read first

1. `BIBLE.md`, the locked brief: ambition bar, Vox grammar, palette, materials, facts, the engine and kit layout, chunks, render rules.
2. `AGENTS.md` at the repo root, the project rules.
3. `_skill/SKILL.md` and the skill files the BIBLE names (Chinese).
4. `ref/collage-NOTES.md` and `ref/collage-sheet.jpg`: lessons from an earlier 40 s paper-collage test. Its grammar is not Vox: no tear wipes, no overshoot drops, no drift. Avoid its weak spots:
   - ghost alpha frames at entrances;
   - labels in the caption band;
   - a chaotic, unreadable moment;
   - soft upscaled text (use `assets/alpoge-remark.pdf.png`, not the 824 px crop);
   - frames lost to `-shortest` (use `-frames:v`).

What the user has said about taste in the past: "you should have taste"; no neon or glows; keep figure and ground opposite in value; they rejected looks that are "very AI-generated" or "cheap".

## Environment (cloud, Linux): set it up first

Install, and check each:
- **ffmpeg with libx264 and aac:** `apt-get install -y ffmpeg`, or a static build if apt is unavailable.
- **uv:** `pip install uv` or the astral installer.
- **Playwright Chromium:** `uv run --with playwright python -m playwright install --with-deps chromium`.
- **Fonts:** the engine ships its own woff fonts in `engine/lib/fonts/`.
- **Clip frames:** run `sh engine/films/_kit/extract-frames.sh` once. It regenerates the clip frames, which are gitignored.
- **Renders:**
  - Always pass `--fps 30`.
  - Full renders go through `./slot.sh`. It allows 2 at once; edit it down to 1 if `nproc` < 8.
- **If headless Chromium can't run here:** stop. Write `BLOCKED: <exact error>` at the top of `STATUS.md`, commit and push it, and end.

## Git (branch `vox-film` only)

- **What to commit:**
  - `STATUS.md`;
  - code;
  - stills and sheets;
  - notes;
  - manifests;
  - found assets.
- **Messages and safety:**
  - 4–7 words, with **no** co-author or AI trailer. This is the project's rule in `AGENTS.md`, and it overrides any default attribution.
  - Never push to `main` and never force-push.
- **Renders stay uncommitted** (`.gitignore` covers `*.mp4`), except the review cut in `delivery/`. GitHub rejects files over 100 MB.
- **Push after every milestone:** phase 1 sheets, each chunk's key sheet, each finished chunk's `sheet.jpg` and `NOTES.md`, the review, and the delivery.

## Hard rules

- Don't touch anything outside the workspace, except committing and pushing it on `vox-film`.
- Never run `npm run film:narration`. Never print secrets. No API keys are needed.
- Never fabricate documents. Keep numbers faithful to `ref/script.json`. The narration, `bed.wav`, is fixed: picture fits it.
- The three real clips must be on screen during their spans, because their sound is in `bed.wav`:
  - Tao, Numberphile: 0–9.548 s, then the freeze to 10.048 s;
  - Numberphile reaction: 24.998–31.798 s;
  - Tao at Harvard: 193.408–203.058 s.
  They can be shown full frame or inside a desk print. `film.json` has the `clips` list.
- Cards from `film.json`:
  - title "Why Math Fell First" at 49.808 s;
  - chapter cards "The problem", "The checker", "Why math", "The real world", "What's next";
  - an end card for s10c ("This is Project AI Econ. Subscribe for the next one."), using `assets/project-ai-econ-logo-*.png`.
- **The user is away. Don't ask questions; decide and record the decision in `STATUS.md`.** They can redirect you by attaching to this session.
- Never end your turn while a subagent is still running: wait for its completion notification. If this session restarts, read `STATUS.md` and the chunk folders, and resume from there.

## STATUS.md: the user's window into the job

Update `STATUS.md` at every milestone. Each entry gets the local time, the phase, what's done, and the paths to look at (sheets and videos). Keep it short and newest first. When the film is delivered, its first line reads `DONE`.

## Plan

**State left by an interrupted local run (read before phase 1).**
- `assets/found/` already holds about 37 items: screenshots and page scans for s3c, s3e, s4a, s5a/b, s7a, s7c, s7d and s9a, plus the PDFs in `_dl/`.
- There is no `MANIFEST.md` or `SOURCES-ADDED.md` yet. The research agent reviews those items, checks that each really says what the line claims, writes the manifest, and fills only the gaps.
- `engine/films/_kit/` has only `extract-frames.sh`, `frames.json` and two symlinks (`assets`, `film.json`). `vox.js` isn't written yet.

**Phase 0. Smoke test (you).**
- Render one still of the skill demo (`render.py --film demos/y2_vox --fps 30 --stills 1 --out <tmp>`) to prove the toolchain.
- Check that `bed.wav` and `film.json` line up: s2a starts at 10.848.

**Phase 1. Two agents in parallel.** Briefs are in the appendix; adapt them.
- **Kit + hook-directions agent:**
  - builds `engine/films/_kit/vox.js` and its README;
  - designs three genuinely different directions for the opening hook (`directions/directions.jpg`);
  - makes four style frames for the later chapters (`style-frames/style.jpg`).
- **Research agent:** gathers real documents into `assets/found/` with `MANIFEST.md` and `SOURCES-ADDED.md`.

Then review everything yourself at full size:
- Pick the hook direction. The user normally chooses, but is away, so pick the strongest and log why in `STATUS.md`.
- Demand fixes until the kit and style frames hit the ambition bar.
- Check that research items really say what the narration says.

**Phase 2. Five chunk agents.**
- The chunks are hook, problem, checker, realworld and next. Ranges are in `film.json` `chapters`.
- The kit agent can carry on with the hook via SendMessage, since it has the context. Use the chunk brief in the appendix for the others.
- **Each chunk agent works in two stages:**
  - **Stage A.** It writes `<chunk>/镜头表.md` and passes `storyboard_lint` with `--script`. It renders a key still for every shot (`<chunk>/keys/`, plus a sheet), critiques them honestly against the ambition bar, and reports. **It stops there.**
  - **Stage B.** You review every chunk's key sheet for quality and for consistency with the others: same desk, palette, label style, pen weights and type sizes. Send each one concrete notes. Only then does it build, render, run the gates and deliver.
- Run chunk agents in parallel. Renders queue through `slot.sh`.

**Phase 3. Assemble (you).**
- Run `node assemble.mjs`. It checks the frame count of every chunk and mixes `bed.wav` with each chunk's `sfx.json`.
- Run `_skill/scripts/deliver.py` (film_gate) on the full film.
- Check loudness (about −16 to −20 LUFS integrated, true peak below −1 dBFS).
- Spot-check frames at the cut points between chunks.

**Phase 4. Independent review.**
- Spawn a fresh agent that never saw the production. It gets only the final mp4 plus `film.json` for word times.
- It writes `审片/review.md`: timecoded problems, worst first, covering:
  - picture-to-word sync;
  - readability;
  - repetition;
  - dead moments;
  - consistency;
  - facts on screen;
  - anything cheap or AI-looking;
  - the hook's first 10 s;
  - whether it would keep watching.

**Phase 5. Fix.**
- Route the real problems to chunk agents with SendMessage, re-render only what changed, and re-assemble.
- At most two review-and-fix rounds.

**Phase 6. Deliver.**
- `why-math-fell-first-vox-1080p.mp4` (1920×1080, 30 fps, 11013 frames, AAC). It stays uncommitted because it's too big for GitHub.
- **Committed review cut:** `delivery/vox-film-part1.mp4` (0–156.468 s) and `delivery/vox-film-part2.mp4` (156.468 s–end).
  - Both are H.264 1080p30 + AAC, cut from the full film, **each under 95 MB**: cap the bitrate (two-pass or `-maxrate`) and check the size.
- `render-master.sh`: re-renders every chunk from code at full quality and runs `node assemble.mjs`, so the user can rebuild the master on their Mac.
- `sheet.jpg`: one frame every ~6 s.
- `VOX-REPORT.md`, covering:
  - the hook direction picked, and the other two;
  - what's in each chapter;
  - the gates;
  - what the reviewer found and what was fixed;
  - the remaining weak spots;
  - any fact conflicts the research found.
- Put `DONE` at the top of `STATUS.md`, commit and push.

Aim for quality over speed. There's no hard deadline, but a sensible target is about 6–8 hours. Keep total agents at 10 or fewer.

## Appendix A: kit + hook-directions agent brief (adapt)

Work in the workspace. Read `BIBLE.md` and then the skill files it names, plus the `engine/demos/y2_vox/` demo and `engine/lib/collage.js`, `media.js`, `camera.js`, `motion.js`, `diagram.js`.

**1. Shared kit: `engine/films/_kit/vox.js` + `README.md`.** Four chapter agents will build on it in parallel, so it must make the look consistent by construction. It needs:
- the desk world, with depth layers and parallax;
- a camera helper with the BIBLE's eases and a "frame this rect" solver;
- pieces:
  - halftone photo prints with border and tape;
  - document pages and torn clippings built from screenshots;
  - index cards with typed text;
  - black labels;
  - graph paper;
  - tracing-paper overlays;
  - continuous-feed printer paper;
  - a magnifier;
- pen work, stepped at 12 fps and synced to word times:
  - highlighter;
  - red underline;
  - red circle;
  - red string;
  - green tick and stamp (Lean only);
- typing and a rolling counter;
- a deterministic clip player for real clip frames, full frame or inside a print (pre-extract frames with ffmpeg if needed);
- `W(lineId, word)`, which returns chunk-local word times from `film.json`;
- chapter-card and title helpers.

Lock the fonts (from `engine/lib/fonts/`) in the README. The README is the API doc: short, with one tiny example scene.

**2. Three hook directions.** These are genuinely different compositions and ideas, not palette swaps. For each, render 3 stills:
- the first frame;
- the "2050" moment (s2a);
- the "proof" moment (s2b, about 24.1 s).

Add a two-line rationale for each. Use the real material (`tao-freeze.jpg`, clip frames, `alpoge-remark.pdf.png`, `leanstatement.jpg`, `riemann.jpg`). Make `directions/directions.jpg`, a labelled 3×3 grid.

**3. Four style frames for the hardest beats of the later chapters:**
- **problem:** the staircase and Riemann's curve in red ink on graph paper, from `math.json`, with Riemann's page;
- **checker:** "seventeen million lines", with the real count 17,374,215;
- **realworld:** "every try costs something";
- **next:** "who's going to build yours?".

Make `style-frames/style.jpg`.

**Bar and report.** Look at every still at full size and fix what's weak before reporting. Report briefly: the sheets, the kit API in five lines, your recommended direction, and the problems you hit.

## Appendix B: research agent brief (adapt)

Gather real material into `assets/found/`, at least 1600 px wide where possible, saving both the crop of the exact passage and the full page. Keep your scripts in `assets/found/_scripts/`. Read `ref/sources.md` first. Earlier research notes are at `ref/research-journal.jsonl` and `ref/V2-NOTES.md`. Use WebSearch/WebFetch, and Playwright screenshots (viewport 1600–2000 px, `device_scale_factor` 2).

Priorities by line:
1. **s3c:** Riemann's 1859 paper. Public-domain scans of the Monatsberichte pages and/or the manuscript (Wikimedia Commons, Clay). The hypothesis sentence: "sehr wahrscheinlich, dass alle Wurzeln reell sind".
2. **s3e:**
   - The Clay Millennium Prize page for the Riemann Hypothesis.
   - Platt & Trudgian 2021, "The Riemann hypothesis is true up to 3·10^12" (arXiv 2004.09765), about 1.2×10^13 zeros. Verify the number.
3. **s4a:**
   - Levinson 1974, "More than one third of zeros …".
   - Pratt–Robles–Zaharescu–Zeindler, "More than five-twelfths …" (arXiv 1802.10521, 41.7 %).
   - The Anthropic 67 % page is already in `assets`.
4. **s5a/s5b:** the Mathlib `RiemannHypothesis` definition (GitHub, Apache-2.0); a real Lean 4 proof snippet; the Lean site.
5. **s7a:**
   - Karpathy, "sucking supervision through a straw" (find the real source).
   - xAI's Grok 4 launch, showing RL compute at pretraining scale.
6. **s7c:** the "a person would need about a hundred thousand years to read" estimate and who made it; coverage of head-mounted cameras filming workers' hands for robot data.
7. **s7d:** self-driving rare events and real miles (e.g., Waymo's safety-miles page).
8. **s9a:** the Stanford AI Index 2026 analog-clock result (top model 50.1 % vs people 90.1 %) and the math olympiad gold.

**Truth rules:**
- Every item must really say what the line claims.
- Conflicts with the script go in the manifest under "conflicts".
- Never edit an image's content.
- Record the licence for each item.
- No logins, no paywalls, no personal info.

**Deliverables:** `assets/found/MANIFEST.md`, a table with one row per item: file, what it shows (with a quote), URL and date, licence, script line id, and a key-sentence pixel rect on the full-size file. Also `assets/found/found.jpg` and the appended `SOURCES-ADDED.md`. Aim for 15–30 strong items.

## Appendix C: chunk agent brief (template)

You build the `<chunk>` chapter, film `<start>–<end>` s, of the Vox-style film. Work in `<chunk>/` and `engine/films/<chunk>/`. Read:
- `BIBLE.md`, with special attention to Ambition;
- `engine/films/_kit/README.md`;
- the skill files the BIBLE names;
- `assets/found/MANIFEST.md`;
- your lines in `film.json`;
- the style frame for your chunk in `style-frames/`.

Use the kit and don't edit it. Put helpers in your own files and shared fixes in `_kit/REQUESTS.md`.

**Stage A:**
- Write `<chunk>/文稿.txt` (your lines) and `<chunk>/镜头表.md`, one row per shot, timed to the word, with one visual idea each.
- Pass `storyboard_lint` with `--script`.
- Render a key still for every shot (`<chunk>/keys/` plus `keys/sheet.jpg`).
- Critique honestly at full size: would each frame stop a scroll?
- Report and stop.

**Stage B (after the director's notes):**
- Build.
- Check motion with `--stills` at several times per shot.
- Render through `./slot.sh` (`--film films/<chunk> --fps 30`) to `<chunk>/<chunk>.mp4`, with an exact frame count of `round((end − start) × 30)`.
- Run `qa.py` and `deliver.py` (with the chunk's slice of `bed.wav`).
- Deliver `sheet.jpg`, `NOTES.md` (beats, choices, gates, weak spots) and `sfx.json` (sparse paper and pen cues).
- Report briefly.
