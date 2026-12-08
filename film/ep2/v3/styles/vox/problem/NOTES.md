# problem — notes (film 52.758–156.468 s, 103.71 s, 3111 frames)

Code: `engine/films/problem/eras.js`, `engine/films/problem/problem.js`. Storyboard: `镜头表.md` (lint green, 29 shots). Keys: `keys/sheet.jpg`. Contact sheet of the render: `sheet.jpg`. SFX cues: `sfx.json`.

## Beats (chunk-local seconds; film time = +52.758)

| t | shot | what happens |
|---|---|---|
| 0–2.9 | 01 | Printed number strip pasted in 8 rows (1–205) on a backing sheet, the rest still on the roll. Chapter label "THE PROBLEM" typed. Hold. |
| 2.9–6.2 | 02 | Close on row 1. 2, 3, 5, 7, 11 are cut out as red chips on their words (black hole left behind). One small pan. |
| 6.2–10.4 | 03 | Hand-cut "7" and seven slips: 7÷2…7÷6 struck in red on "can't / divide / evenly", 7÷1 and 7÷7 circled on "one" / "themselves". |
| 10.4–14.0 | 04 | Pull out: every prime to 199 pops out; uneven red arcs between neighbours from "with no obvious pattern". |
| 14.0–18.7 | 05 | Index card typed: "How many primes are there up to a given number?" Push to it. |
| 18.7–20.8 | 06a | Red line 1→10 on "Up to ten", cut "4" on "four". |
| 20.8–23.6 | 06b | Pull out; red line row by row to 100, counter label, cut "25" on "twenty-five". |
| 23.6–28.2 | 07 | Graph paper over Werke p.139 and Riemann's draft. Red-ink staircase (math.json `pi`) drawn on "staircase … every prime". Hold. |
| 28.2–33.4 | 08 | Ink smooth curve (`R`); push in on "but"; red circles on the misses; "never exactly" in red pen. |
| 33.4–37.5 | 09 | Riemann halftone print, name label on "Bernhard", cut "1859" on "eighteen fifty-nine". |
| 37.5–40.4 | 10 | Extreme close-up travelling down the real 1859 draft; red circle on his ξ(t) line on "zeros". |
| 40.4–44.5 | 11 | Eight tracing sheets (`curves` N = 1, 2, 3, 5, 10, 20, 50, 100) laid on "wave / by / wave / until…"; punch on "exactly". |
| 44.5–47.5 | 12 | Five wave strips (`waves_lnx`) slide in over the manuscript while the camera tracks down; pinned; "ONE ZERO · ONE WAVE". |
| 47.5–50.5 | 13 | Pull out; on "Together" the strips fly onto the graph and stack; on "play" the summed curve (N = 100 tracing) snaps onto the staircase, red circle. Callback to shot 11. |
| 50.5–53.2 | 14a | Werke p.139 clipping: highlighter on "und es ist sehr wahrscheinlich, dass alle Wurzeln reell sind"; translation card; portrait and draft overlap. From "every one" the first pins go in one per 12 fps step on the sheet at right. |
| 53.2–56.1 | 14b | The big critical-strip sheet (first 100 zeros from math.json). Pins race up the page; on "single straight line" one red string is pulled through all of them and the camera tracks up with it. |
| 56.1–59.9 | 15 | Highlighter band swept along the curve; the staircase stays inside; camera follows. |
| 59.9–63.3 | 16 | Whole-desk reveal: strip rows, Werke page, graph with the stacked strips, draft, pins sheet, clipping, strings; "THE RIEMANN HYPOTHESIS" plaque typed on paper. |
| 63.3–67.9 | 17 | Clay RH page header, "unproved" in red pen → Millennium page: "$1 million allocated…" highlighted, "2000" circled, cut "$1,000,000". |
| 67.9–70.4 | 18a | Continuous-feed table of the real zeros, red pen ticks marching down, camera follows. |
| 70.4–72.6 | 18b | Platt–Trudgian Theorem 1: "lowest 12 363 153 437 138 non-trivial zeroes" highlighted, cut "12,000,000,000,000", underline on "ℜρ = 1/2" for "all on the line". |
| 72.6–76.0 | 19 | Pull out; big red X across the printout on "But in math"; card "examples don't count." written word by word. |
| 76.0–80.6 | 20 | Top of the pins sheet with the zeros table alongside; camera tilts up as the string runs off the paper and over the desk edge; "infinitely many"; card "A proof has to cover every one." |
| 80.6–86.4 | 21 | Timeline. Wide printed paper ruler ("ZEROS PROVED TO BE ON THE LINE") over the pins sheet laid sideways; red pen underlines longer and longer runs of pins on "more / and more / zeros"; "HOW MUCH IS PROVED?" |
| 86.4–89.2 | 22 | Levinson 1974 scan slides in; "April 1974" circled; title highlighted; ruler filled in red marker to a third; cut "1/3". |
| 89.2–93.3 | 23 | PRZZ page + title + p.9 clipping slide in; "κ > 0.417293" highlighted; cut "42%" with "ABOUT"; fill to 41.7 %. |
| 93.3–96.2 | 24a | Anthropic page slides in; "THIS AUGUST"; its headline highlighted on "an AI model". |
| 96.2–99.5 | 24b | Punch on black cut "67%"; fill jumps to 67 %; card "in a day and a half". |
| 99.5–103.7 | 25 | NOVEMBER 20 calendar page and Alpöge's note slide in; "discovered a proof of the Riemann Hypothesis" highlighted on "the whole thing"; ruler slams full; hand-cut "THE WHOLE THING". |

## Choices

- One desk world, six zones, hard cuts between shots; every cue comes from `VX.W(line, word)`.
- All plotted maths is from `assets/math.json` (`pi`, `R`, `curves`, `waves_lnx`, `zeros`). The table rows and pins are the real first 100 zeros.
- Numbers on screen are the narration's: 4, 25, 1859, $1,000,000, 2000, 12,000,000,000,000, 1974, 1/3, 42 % (with "ABOUT"), 67 %. The ruler fills to 41.7 % (the real bound κ > 0.417293 is the highlighted line). No "100 %": the last beat uses the narration's words. The ÷ slips in shot 03 are a drawn working.
- Manifest conflicts respected: the Clay "10,000,000,000,000" sentence is never framed (only the RH header); Platt–Trudgian carries the count; the Levinson crop avoids the NIH banner; PRZZ p.1 is cropped to title/authors/abstract.
- `anthropic67.jpg` shows only the page header, headline and art, not the 67 % sentence, so the headline is highlighted and the cut "67%" carries the number.
- Green is not used anywhere in this chunk. Ticks on the zeros table are red pen.
- Parallax: `VX.layer` shifts by the camera's absolute position, which throws raised pieces off-frame far from the origin, so this chunk uses its own `lift()` (shift relative to the piece). Logged in `_kit/REQUESTS.md`.
- Punches: shot 11 ("exactly", 43.4 s) and shot 24b ("sixty-seven", 96.3 s). Shot 25 holds and lets the bar slam.
- The desk edge appears once (shot 20) so the string and the printout can run "off the desk".

## Gates

- `storyboard_lint.py 镜头表.md --script 文稿.txt`: green (29 shots, 103.71 s, 4 text-led).
- Render: `problem/problem.mp4`, h264 1920×1080, 30 fps, **3111 frames** (ffprobe -count_packets), no audio. 0.28 s/frame through `./slot.sh` (06:43–06:58 UTC).
- `deliver.py` (film_gate) on the render muxed with the bed slice (`ffmpeg -ss 52.758 -t 103.71 -i bed.wav`): **green**. Fast-motion share 0.215; longest blank 0.0 s; blue-purple 0; worst 30 s window (15–45 s) 0.147; longest still run 4.5 s; visual events 4.05 per 10 s; longest gap without an event 5.92 s; push-ins 5.2/min (1.7/min fast); crossfades 0. Output: `problem/_gate/out/` (`交付说明.md`).
- `qa.py`: ran on the scene code (`problem/qa/qa.md`, `qa.json`, `problem.jpg`): deterministic ✓; motion 6.5 %, still frame pairs 59.8 % (12 fps desk steps + held camera), 17 camera events, mean/peak draw 49/175 ms. 32 framing clues, read one by one: almost all are printed material that is meant to run off frame or sit low (strip numbers, graph axis ticks, zeros-table rows, the ruler's printed legend). Overlaps flagged are the cut numerals lying on the strip (4, 25) and "67%" over "42%", by design. Real but minor: "UP TO 100: 25" is clipped for 0.3 s during the shot-06b pull-out; the "BERNHARD RIEMANN" label is clipped for 0.4 s during the shot-13 pull; "unproved" is half out after the camera leaves it in shot 17; the "ABOUT" label and the "in a day and a half" card touch the frame edge in the shot-24b punch.

## Known weak spots

- Shot 21 is mostly graph paper (ruler + sideways pins sheet); the only events are the label and three red underlines.
- Shot 16 is denser than at Stage A but the lower right is blank graph paper.
- Shot 13 starts with the tracing stack from shot 11 gone (so the snap can happen again); it reads as "the overlays were lifted", but it is a small continuity cheat.
- Shot 14b's top half (after the tilt) is sparse: sheet, string, draft page.
- The Anthropic page does not show the 67 % figure itself.
- Shot 23: the cut "42%" sits close to the right frame edge.
- Shot 20: the proof card lies empty for about 2.5 s before its text is typed on "proof".
- Slide-in cards (22–25) arrive while the camera is still settling; pen work starts 0.6 s after each lands.

## Review round 1 (after `审片/review.md`, film seconds)

Fixed:
- **#8, 126.9–128.1** "examples don't count." is now written at 126.7 / 127.2 / 127.5 and the cut to the next shot moved from 128.06 to 128.76, so the finished phrase holds about 1.2 s. The card lies there from "math".
- **#11, 74.3–76.4** Labels are now "UP TO 10:" and "UP TO 100:" (slapped on at their words, no rolling count), with the cut "4" and "25" parked under them in the right margin of the backing sheet, clear of the number rows; "25" lands on the word (75.09). Both shots were reframed so labels and numerals are fully inside. Also found and fixed: `VX.W('s3b','Up')` was matching the earlier "up to a given number", so the "up to ten / up to a hundred" red lines were being drawn about 1.5 s early.
- **#15/#16, 116.1–118** The Clay header is printed as a greyscale clipping (no teal block). "unproved" is written large in red pen on a taped paper slip beside the title on "could", boxed in red on "prove", and held until 117.5 before the camera leaves; the slip is out of frame at rest in the prize framing.
- **#17 labels** Checked every label against the kit change. Names and source tags are now simply there (Bernhard Riemann on his name, "Riemann's own draft" at the cut, "THIS AUGUST · AN AI MODEL" as soon as the page lands, 0.25 s before "August", 1974, ABOUT, UP TO …). Typed ones ("one zero · one wave", the plaque, "How much is proved?") finish on or before their word.
- **#31, 76.0–78.0** The staircase starts drawing at "Plot" (76.4) and finishes on "prime".
- **#32, 53–55 / 64–66** The grid ends at 200 (eight equal rows of 25), numerals are larger (50 px type, about 27 px tall at the widest framing), and the opening shot uses the same wide frame so no row is sliced.
- **Director 6, 133.9–139** The timeline opens closer: ruler large with its legend readable, the Werke clipping (highlighted) overlapping the ruler and the pins sheet, and the red marker fills in six small 12 fps steps on "chipped / away / proving / more / more / zeros" before the 1974 jump. "How much is proved?" types on "chipped" and is out of frame before the camera rests.
- **Director 7, 147–151** Label is complete before "August"; the cut "42%" moved down onto the PRZZ page so nothing peeks from under "67%"; "67%" is fully in frame.
- Shot 20's proof card now appears just before it is typed.

Not changed:
- The six small marker steps in shot 21 are illustrative (no narrated numbers; they stay under 8 % of the ruler).
- Shot 13's continuity cheat and the sparse top of shot 14b stay as they were (reviewer rated that stretch highest; left alone).

Round-1 render: `problem/problem.mp4` re-rendered 07:56–08:09 UTC from the fixed code (last code edit 07:38), 3111 frames, no audio. deliver.py / film_gate on it with the bed slice: green (fast-motion share 0.233, longest blank 0 s, longest still 4.5 s, 4.34 events per 10 s, longest gap 5.25 s). qa.py was not re-run for this round. `sheet.jpg` and `keys/sheet.jpg` regenerated. `sfx.json` unchanged (no cue moved by more than a few frames; the shot-20 whoosh already sits on the new cut at 76.0).
Left: during the shot-21 camera move (about 136.6–138.3 film) the "HOW MUCH IS PROVED?" label slides out through the left edge; it is fully out when the camera rests.

## Revision 2 (user feedback: zoom out, less text, no AI-looking overlays, more drawings)

The beats table and "Choices" above describe the earlier cut where they differ; this section is the current state.

Cut (written text):
- Typed cards: the question card (shot 05), the translation card (14a), "A proof has to cover every one." (20), "examples don't count." card (19), "in a day and a half" (24b).
- Labels: "UP TO 10:", "UP TO 100:", "RIEMANN'S OWN DRAFT", "ONE ZERO · ONE WAVE", "THE RIEMANN HYPOTHESIS" plaque, "HOW MUCH IS PROVED?", "1974", "THIS AUGUST · AN AI MODEL", and the ruler's printed legend.
- Hand notes: "never evenly", "together", "infinitely many".
- Kept: chapter card; BERNHARD RIEMANN (one label, on his portrait); hand-cut 4, 25, 1859, $1,000,000, 2000, 12,000,000,000,000, 1/3, 42% (with the small "ABOUT"), 67%, THE WHOLE THING; "never exactly" (two-word caption on the curve drawing); "unproved" (one red-pen word on a slip beside the Clay title); "?" and "proved" as one-mark captions on drawings.

Cut (document text):
- Clay: the two paragraph close-ups are gone. One wide frame: grey header clipping, the Millennium title strip, one prize clipping seen whole with one highlighter mark, numerals.
- Platt–Trudgian: the full page of paragraphs is gone; only the theorem clipping, whole, with one highlight, lying on graph paper.
- PRZZ: the full first page is gone; title strip plus the κ clipping with one highlight. Levinson: smaller, one highlight (date circle removed).
- The Werke clipping copies used as dressing in the timeline are gone; the Alpöge note is back to its short crop.

Zoom:
- Shot 08 ("never exactly") now frames about two thirds of the graph instead of a 44-unit crop; shot 15 (highlighter along the curve) frames a 56-unit window instead of 28.
- Shot 10 shows Riemann's draft as a page (about 75 % of frame width, portrait and name in the opening frame) and tilts down it; the red circle finds the line.
- Shot 14a: clipping at 70 % of frame width. Shot 18a (zeros table): body text about 30 px instead of 53 px. Timeline frames are 2300–2400 wide instead of 1900–2100. The only punches left are on hand-cut numerals/curve match (shots 11, 24b).

Drawn instead:
- Shot 05: a red-pen arrow sweeps along the strip from 1 ("how many primes up to a given number") and a "?" is written in the margin; the cut "4" then lands beside it, "25" below.
- Shot 19: on graph paper, seven ink circles ("examples") each get a red tick, three dots follow, and one red stroke goes through the "…" on "don't"; underline on "count". The big X over the printout is gone.
- Shot 20: a red arrow runs up beside the string and off the desk edge, an ∞ is drawn on "many", and a long red brace is drawn down the side of the pins on "a proof that covers every one".
- Shots 21–25: the progress bar is now a hand-drawn ink frame on a wide strip of graph paper, filled with red pen hatching at 12 fps (six small steps on "chipped away … more and more", then 1/3, 41.7 %, 67 %, full). It is the top third of every timeline frame; documents are small beneath it, tied to their mark by a string.
- No green anywhere; ticks on the zeros table are red pen on the real first 100 zeros.

Not done / left:
- Shot 24a rests for about 1.5 s on a frame that is roughly 45 % bare desk (bar, "42%", the Anthropic page) before "67%" lands in the gap.
- Shot 09 has two written elements at once (name label and cut "1859").
- qa.py not re-run; film_gate result is in the line below.

Revision-2 render: `problem/problem.mp4`, 13:24–13:41 UTC, 3111 frames, no audio. deliver.py / film_gate with the bed slice: green (fast-motion share 0.185, longest blank 0 s, longest still 4.58 s, 3.76 events per 10 s, longest gap 6.5 s). `sheet.jpg`, `keys/sheet.jpg`, `sfx.json` (card-typing and X-slash cues removed, six quiet pen cues added) and `镜头表.md` (lint: one yellow, the Clay numerals shot) updated. Also left: shot 17 holds for about 2 s with its lower half bare before the numerals land.
