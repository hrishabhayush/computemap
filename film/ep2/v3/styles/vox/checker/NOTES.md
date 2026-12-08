# checker chapter (film 156.468–222.368, 1977 frames)

Lines s5a, s5b, s6a, clip 4 (Tao at Harvard), s6b. Scene code: `engine/films/checker/checker.js` (+ `eras.js`). Storyboard: `镜头表.md` (lint green). Keys: `keys/` + `keys/sheet.jpg`. Contact sheet: `sheet.jpg`.

## Beats (chunk-local seconds; film = +156.468)
| t | shot | what happens |
|---|---|---|
| 0–2.7 | site | "The checker" label typed on the desk over the real lean-lang.org page; camera finds the LEAN logo; red circle on "Lean?" |
| 2.7–7.2 | human | Vakil's post, highlighter on "been looking closely at it for months"; calendar pages pile up at 12 fps; hand-cut YEARS on "years" |
| 7.2–9.6 | tagline | close on the Lean tagline; highlighter on "programming language" word by word |
| 9.6–15.2 | proof | real Mathlib proof (infinitude of primes): green ticks march down lines 35–40 and stop; punch in; red bracket round line 41 + hand note "if this step didn't follow…" (hypothetical, no strike-through); empty dashed stamp box; label NOT ACCEPTED |
| 15.2–18.6 | feed | feed paper unspools across the desk, numbered rows, green ticks; pull out; counter rolls to hand-cut 17,374,215; label LINES OF LEAN |
| 18.6–21.9 | unread | pan to Rubinstein's Waterloo page, highlighter on "175,187 files, about 17 million lines"; second strip ends on row 17,374,215, circled; label NO PERSON HAD READ IT ALL |
| 21.9–24.0 | statement | Lean FRO / Mathlib joint statement; highlighter on "We hereby certify…"; punch; green CHECKED stamp on "checked" |
| 24.0–29.3 | states | highlighter on item 1; red string to the Mathlib source; camera follows; highlighter on `def RiemannHypothesis : Prop :=` and the statement; circle on `s.re = 1 / 2` |
| 29.3–31.69 | peer | camera moves from the stamped statement to an index card on Alpöge's remark: "Peer review: still to come.", underline, empty dashed stamp box (no green) |
| 31.69–34.7 | why | "Why math" label; pull out to the whole desk tied with red string |
| 34.7–36.94 | tao | push in on Tao at the podium in the halftone print; note "strange?" |
| 36.94–41.8 | clip print | cut wider: the print plays clip 4 in colour; source label |
| 41.8–46.59 | clip full | clip 4 full frame; one two-line label block top-left |
| 46.59–49.4 | learn | frozen print of Tao's own slide (clip 4 last frame); camera on its words; highlighter on "objective verifiability", "machine learning", "techniques that power modern AI." |
| 49.4–51.9 | tally | extreme close: red tally strokes land on the score sheet; label SCOREKEEPER |
| 51.9–55.6 | loop | three cards land on their words on top of the real proof page; red string loops round the score sheet; a red pin starts running |
| 55.6–58.1 | RL | wider: pin laps faster, tallies fill, REINFORCEMENT LEARNING typed on a paper strip |
| 58.1–61.7 | lean | the real LEAN logo clipping slides in over the "score" card; green tick; label THE PERFECT SCOREKEEPER |
| 61.7–65.9 | verdict | green YES stamp on the real proof clipping; a copy with one step masked, red "?" and red NO; slip "CHECKED IN SECONDS"; price tag "COST: ALMOST NOTHING" |

## Choices
- Clip 4 is on screen for its whole span (film 193.408–203.058): playing desk print, then full frame.
- Green `#0A9B6E` appears only as Lean's ticks, CHECKED, YES and the tick beside the Lean logo.
- Numbers on screen: 17,374,215 (ref/sources.md), row numbers counting up to it, and what the real documents print (175,187 files; 17 million lines). The rolling counter passes through intermediate values on its way to 17,374,215.
- Vakil's post is about a different, human proof (Masullo, GRH). It is used only as an honest example of experts reading a proof "for months"; its label says only READ BY EXPERTS. The word YEARS is the narration's.
- "If a single step doesn't follow": the real proof is not altered or struck out; the bracket and note are worded as a hypothetical. In the verdict shot the NO copy has a step masked with a paper strip, not struck through.
- "Peer review is still to come" has no supporting document (MANIFEST conflict 8): typed card only.
- Feed-paper rows are grey bars with line numbers, not invented code.
- The slide in shot "learn" is a real frame of clip 4 (the last one), shown as a page so its words stay legible; the halftone print beside it is the podium half of the same frame.
- Not used: `flt-still.jpg`, `hilbert.jpg` (neither fits these lines), `s5b-rh-repo-page.png`.
- Layouts live on separate stretches of desk (x = n × 4000) joined by hard cuts. `layerZ` replaces `VX.layer` for parallax there (see `_kit/REQUESTS.md`).

## Gates
- Render: `checker/checker.mp4`, 1977 frames (ffprobe -count_packets), 1920×1080, 30 fps, no audio. Rendered 07:48 UTC through `./slot.sh`; about 0.3 s/frame.
- `storyboard_lint.py 镜头表.md --script 文稿.txt`: green (19 shots, no reds or yellows).
- `deliver.py` (film_gate) on the chunk muxed with `bed.wav` 156.468 + 65.9 s: green. Fast-motion frames 0.18; longest still run 4.67 s; longest gap without a visual event 4.83 s; 4.4 events / 10 s; no blank frames, no blue-purple, no crossfades. Report: `deliver/交付说明.md`.
- `qa.py`: did NOT complete. It stops with "VX: clip4 frame 1 not prepared" when it samples the live-clip span: qa jumps to arbitrary times without the kit's clip-frame preloading that render.py goes through. Not a scene bug (the full render plays the clip), but the QA numbers (determinism, per-frame timing, label framing report) are missing for this chunk.

## Review round 1 (審片/review.md rows 3, 4, 5, 6, 9, 17, 18, 19, 28, 30, 33)
Fixed:
- #3 Harvard clip (193.4–203.1): pen work now runs on the live clip. Highlighter on "objective verifiability" (1.0 s in), "digitizability" (3.5 s), "large, high-quality data sets" (6.0 s); red underline on "machine learning / techniques" (8.3 s). Timed evenly in reading order, not to Tao's speech. First half is the playing desk print with the speaker visible, cut to full frame at 198.27. The following shot keeps those marks and adds the highlighter on "machine learning … techniques that power modern AI." under "how AI models learn".
- #33 The still before the clip is framed at about 1.0× of the source frame (was about 2.4×).
- #4 Vakil: Wayback toolbar cropped off the page behind; finished label "ANOTHER PROOF · CHECKED BY HAND" there at the cut; highlighter now ends on "months"; a red-pen note "months…" then the hand-cut YEARS, both on the calendar pile.
- #5 Counter starts at "This one ran to" (171.8), lands on 17,374,215 at 173.36, all digits in frame throughout; "LINES OF LEAN" is larger (48) and complete at about 173.65.
- #6 The exact 17,374,215 is kept (director's decision; sourced in ref/sources.md).
- #28 The Waterloo highlight is now only "about 17 million lines".
- #9 "CHECKED IN SECONDS" and "COST: ALMOST NOTHING" are finished tags landing on "seconds" and "nothing" (no typing); final composition holds 0.85 s.
- #19 Camera frames the Mathlib page lower so "MATHLIB: THE STATEMENT" sits clear of the top edge.
- #18 "THE PERFECT SCOREKEEPER" complete by about 217.1.
- #30 The check marks on the fan-fold paper are grey. Green is now only: the six ticks on the real proof, CHECKED, YES, and the tick beside the Lean logo.
- #17 Labels follow the kit change; name and source tags (Terence Tao, Harvard…, Independent re-check, Tao's slide, Another proof…) are simply there at the cut.
- 170–171.2 ("if this step didn't follow… NOT ACCEPTED") is unchanged.
Not fixed / left:
- #4's first suggestion (a document that literally says "years") was not taken: no such document is in `assets/`, so the shot keeps the honest "months" evidence and the narration's word.
- "LINES OF LEAN" completes about 0.05 s after the 173.6 target.
- The grey marks mean the "green ticks marching down the paper" idea from the bible is gone from the feed shots.

## Known weak spots
- Shot "peer" is quiet: one camera move and typing.
- The Tao close-up (34.7–36.94) enlarges a 1080p frame about 2.4×, so the halftone is soft.
- In the loop shots the index cards are pale on a pale proof page; the string and pin carry the read.
- The clip-print shot and the full-frame shot show the same slide for 9.6 s (the clip itself is a static slide with Tao at the side).
