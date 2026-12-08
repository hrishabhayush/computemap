# Paper-collage cold open: notes

Section: film 10.048–49.808 s (39.76 s, 1193 frames at 30 fps). Frame 0 = film 10.048, the frame right after the Tao freeze.
Deliverable: `collage-cold-open.mp4`. Contact sheet: `sheet.jpg`.

## Inputs

- `prep.mjs` (copied from `styles/prep.mjs`, T0 10.048, T1 49.808, lines s2a–s2d) writes three files:
  - `segment.json`: the lines and their segment-relative word times.
  - `vo.wav`: narration only, 39.76 s.
  - `audio.wav`: the final mix, described below.
- `audio.wav` contains:
  - The narration.
  - The **Numberphile reaction clip's own sound**: `clip-reaction2.mp4`, source in 2.15, 6.8 s, volume 1.4 as in the film, at 14.95–21.75. That slot is the film's 7.5 s gap between s2b and s2c, so the clip is part of this section.
  - Eleven quiet paper sounds from the bundle's SFX: page-turn-soft/quick, page-scuffle, impact-soft-heavy-1 and impact-wood-heavy-1. They peak 13–17 dB under the narration.
  - No music.
  - Integrated −20.1 LUFS, true peak −3.5 dBFS.
- Real material, from the bundle and checked by eye before use:
  - `tao-freeze.jpg`: the film's Numberphile freeze of Tao.
  - `remark-crop.jpg`: Alpöge's note ("I believe I have, working with Claude, discovered a proof…").
  - `leanstatement.jpg`: the Lean FRO / Mathlib joint statement, dated 2026-11-21.
  - `riemann.jpg`: Bernhard Riemann's portrait.
  - The `clip-reaction2.mp4` frames.
- Not used:
  - `leantweet-top.jpg`, `waterloo.jpg` (Rubinstein's re-check page) and `anthropic67.jpg` (an Anthropic page on Claude's maths) belong to later beats or other claims.
  - There is no photo of Alpöge in the bundle, so his face never appears.

## Opening directions (`directions/`)

Each still is the opening shot at 9.9 s, after "2050" lands.

| | Composition | Verdict |
|---|---|---|
| **A, picked** | Frame 0 is the film's freeze at 1.12×. It pulls back in 0.55 s into a torn halftone print that fills about 73 % of the frame. The tear-off calendar peeks in at the right on OCT 15, and the 2050 sticky note bridges the photo and the calendar. | Seamless cut in from the Tao clip. The subject fills more than half the frame, and the next beat (the calendar) is already planted on the desk. |
| B | A wide investigation-desk overview: smaller photo, whole calendar, 2050 note stuck on the calendar. | Too much empty kraft and the subject is under half the frame. It reads as a layout, not a moment. |
| C | A poster: tight vertical face crop, with big ransom-cut "2050" numerals cut from different papers. | Graphic but loud. It loses the frame-0 continuity and has no calendar to hand off to. |

## Beats (segment seconds; every entrance lands on the spoken word)

| Time | Beat |
|---|---|
| 0–0.55 | The freeze frame (colour, 1.12×) turns grey, then halftone, in two 12 fps steps. The camera pulls back fast (long tail) to show a torn print on a kraft desk. |
| 1.62 "Tao" | Torn black label TERENCE TAO. |
| 4.99 "saying" | Newsprint credit strip: "Numberphile · Oct 15, 2026". |
| 9.23 "twenty fifty" | The manila 2050 sticky note slaps onto the photo corner, overshoots, and gets taped. |
| 11.15–12.05 | The camera glides onto the calendar. The 2050 note stays in frame as the bridge. |
| 12.16–13.48 "thirty-six days later" | 36 pages rip off in real date order (Thu Oct 15 → Fri Nov 20 2026) and drop into a pile. The schedule is slow at both ends so the first and last dates can be read. "36 DAYS" lands on "later". |
| 14.09 "proof" | Accent. Alpöge's note slams onto the torn days (scale 1.16 → 0.99 → 1) while the camera does a 0.3 s cubic-out pull. |
| 14.95 | The Numberphile reaction print drops beside the note. It plays as a 12 fps halftone print with its credit label "NUMBERPHILE · NOV 20, 2026" (the film's lower third) and the speaker's words as typed strips. |
| 21.75–22.21 | Paper-tear wipe: the print rips top-down along a seeded jagged line, the halves hinge open and pull apart, each with a white fibre edge and a shadow. Underneath is the note, close up. |
| 23.91 / 25.55–26.31 | The LEVENT ALPÖGE label lands. A graphite pencil underline runs under "working with Claude" exactly as it is spoken, and "+ CLAUDE" lands on "Claude". |
| 29.3–30.2 | The camera glides right. The Lean statement slides in over the note's edge on "Lean" (the note stays as the bridge). |
| 30.73–32.8 | A checker tape unrolls beside the statement. A green tick stamps on each row (12 fps), from "checked" through "every single". The rows are abstract graphite marks, not real Lean code. |
| 32.07–32.82 | Green underline across the statement's own sentence: "We hereby certify that both the statement and the proof of the Riemann Hypothesis are correct." |
| 32.92 "step" | The big green check slams on, with a wood clack. |
| 33.6–35.1 | Long-tail pull back over the whole desk: photo + 2050, calendar on NOV 20, pile, note, statement and tape. |
| 36.53 "hypothesis" | The Riemann slip drops in: halftone portrait, caption "Bernhard Riemann", and "the Riemann hypothesis?". |
| 38.65 "Lean" | The "Lean?" slip drops on top of the statement. Both hold. |
| 39.26–39.76 | Settles and drifts for the title card. |

## Motion settings

- **Entrances:**
  - backOut(s = 1.2) at full frame rate: about 5 % overshoot, first reaching the target at 45 % of the duration. Durations are 0.26–0.38 s.
  - Travel is 30–110 world px, with a 0.04–0.1 rad tilt that flattens and a 5–16 % lift scale that shrinks the shadow as the piece lands.
  - The 0.16-of-duration alpha ramp only stops a piece popping into existence.
  - Timed so the piece first touches its spot on the spoken word.
- **Camera:**
  - One camera; keys are in `engine/cold/world.js`.
  - Drift per shot alternates in, lateral and out. Every leg is 2.3–3 % except one:
    - Tao: push 2.5 %, then lateral (see below), then out 2.3 %.
    - Rip: push 2.6 %.
    - Reaction print: out 2.4 %.
    - Note: lateral 3.0 %.
    - Lean: push 2.75 %.
    - End: push 2.8 %.
  - **Known deviation:** the Tao lateral leg (4.6–8.9 s) moves 85 world px at 1.087×, about 92 screen px or 4.8 % of the frame width over 4.3 s. That is above the 2–3 % brief. It reveals the OCT 15 calendar, and I did not re-render for it.
  - Fast accents: the opening pull (0.55 s, long tail), the 0.3 s pull at "proof", and the tear wipe.
  - Glides are 0.8–0.9 s sineInOut. The overview pull is 1.5 s long tail.
- **Scene joins:**
  - c1→c2: the 2050 note and the calendar are already on the desk; the camera glides.
  - c2→c3: the reaction print drops onto the desk over the proof note, which stays visible.
  - c3→c4: the tear wipe, at 0.46 s.
  - c4→c5: the note stays while the Lean statement slides over it.
  - c5→c6: the pull back over the whole desk.
  - No crossfades and no plain cuts.
- **Palette:**
  - Kraft #B8996B, newsprint #EAE3D2, ink #1D1A16, graphite #5B554B, manila #DDCB97.
  - The only saturated colour is green #0A9B6E. It appears only for Lean's checking: the tape ticks, the underline and the big check.
  - Tao's lavender shirt, the statement's blue headings and the video are all printed grey or halftone.
- **Determinism:** every jitter comes from U.rng seeds, and every animation is a pure function of t. `window.PUNCH = 0`.

## Process

- Lint:
  - `镜头表.md` passes `storyboard_lint.py --script 文稿.txt` with all green, 11 shots and 0 text-led shots.
  - 文稿.txt writes the spoken "thirty-six" as 36.
  - The dates on the calendar and the credit strips are printed on those objects, so they sit in the object column.
- Beat stills are in `stills/` (15 times) and `stills/v2/`. Fixes made after looking at them:
  - Made the Tao halftone lighter (cell 8, gamma 0.8).
  - Made the video halftone lighter (gamma 0.62); faces had gone dark.
  - Moved "36 DAYS" out from under the proof note.
  - Stacked the two subtitle strips instead of overlapping them.
  - Clipped the tear-wipe fibre rim to the sheet.
  - Recentred the final framing.

## Render

- Command: `engine/render.py --fps 30 --out collage-cold-open.mp4 --audio audio.wav`, one whole-film pass.
- It took about 54 min because the machine was swapping under other jobs' load.
- The render's audio mux uses `-shortest`, which trimmed the video to 1191 frames. That file is kept as `render-1191f.mp4`.
  - I rendered the two missing frames (39.700 and 39.733 s) as stills from the same engine (`stills/tail/`).
  - I re-encoded once (libx264 crf 15, AAC 256k from `audio.wav`, `-frames:v 1193`).
- Final: 1920×1080, 30 fps, **1193 frames**, 39.767 s video, 39.76 s AAC.

## Gates

All gates are advisory; the mp4 is the deliverable.

**`storyboard_lint.py --script 文稿.txt`:** green. 11 shots, 0 text-led shots, 1 accent shot.

**`qa.py --project engine --out qa`:**
- Deterministic in all 6 segments (max pixel diff 0).
- Transition smoke test passes; the slowest transition is tearWipe at 343 ms per frame.
- Per-frame cost is 17–221 ms. The note close-up is the heaviest because of the 36-page pile with shadows.
- c1 reports 145 "jumps":
  - The opening pull (0.07–0.54 s).
  - The slow drift from 4.6 s, which moves the fine halftone dots by sub-pixel amounts each frame.
  - I measured dot sharpness in the final video: it swings about 4 % frame to frame, the same under the push drift and the lateral drift. The dots breathe slightly but don't flicker.
- c3 has 53 % static frame pairs because the reaction print steps at 12 fps on purpose.
- Framing cues:
  - Calendar text cut at the frame edge, which is intended (the calendar peeks in during s2a and sits behind the note close-up).
  - Labels and the Riemann question inside the y > 920 caption band.

**`deliver.py` / film_gate:** green, and it copied the film to `output/`.
- Fast-motion frames 0.177; worst 30 s window 0.117.
- 0 s of empty frames, 0 blue-purple, 0 crossfades.
- 1.5 push-ins per minute.
- The gate counts "3 hard cuts", at 21.83, 23.83 and 36.42 s (from `film_gate.py --json`, saved as `qa/film_gate.json`).
  - 21.83 is the middle of the tear wipe.
  - 23.83 is the big LEVENT ALPÖGE label landing.
  - 36.42 is the Riemann slip dropping in. That slip is large and fades in over its first 1–2 frames, which the gate reads as a cut.
  - I checked the frames: there are no plain cuts.
- No independent review was sent, as instructed.

## Known weak spots

- **The reaction slot is my call.** The brief didn't mention it, but the film's 7.5 s narration gap holds the Numberphile reaction clip, so I included it as a 12 fps halftone print with its own sound.
  - The speaker's mouth moves at 12 fps while his sound is continuous.
  - If the editor keeps the original clip over this range, mute 14.95–21.75 here.
- **The middle of the rip is chaos for about 0.6 s.** Big flying pages cover the block, and only the first and last few dates can be read.
  - The pile is large. It frames the note close-up with giant rotated "NOVEMBER"/"19" pages, busy but legible.
- **The note image is small (824 px wide).** At the 1.62× close-up its text is upscaled about 2× and slightly soft.
- **The checker tape's rows are abstract graphite marks** standing for proof steps, not real Lean code. The only real evidence for the check is the statement's own certify sentence.
- **Each entrance starts with 1–2 translucent frames** (a 40–60 ms alpha ramp). On the big Riemann slip you can see the ghost frame.
- **Bottom-band text:** TERENCE TAO, the credit strips and "the Riemann hypothesis?" sit in the lower 15 %, so they would collide with burned-in captions if the film adds them.
- **In the final overview,** the Riemann slip covers the pile and the ALPÖGE label, and the "Lean?" slip covers the statement's title. That is on purpose: the slips are placed on the evidence.
- **The two last frames were rendered as stills** and the film was re-encoded once (see Render).
