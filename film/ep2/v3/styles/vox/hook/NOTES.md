# hook (film 0–52.758 s, 1583 frames)

Direction A, "the freeze becomes evidence". Code: `engine/films/hook/hook.js` + `eras.js`. Storyboard: `镜头表.md`, lines: `文稿.txt`.
The desk is laid out in three stretches (zone A: Tao + the 1859 paper + the 2026→2050 ruler; zone B: calendar, Alpöge's remark, reaction print, Lean; zone C: the title card among the same pieces). Shots hard-cut between them.

## Beats (film seconds; pen work lands on the spoken word)

| Time | Beat |
|---|---|
| 0–5.79 | Clip 1 full frame, colour. "TERENCE TAO" typed by 0.9 s, credit "Numberphile · Oct 15, 2026". At 3.5 a torn strip with his own words, "…they couldn't touch it.", red underline at 5.0. |
| 5.79–9.55 | Clip 2 full frame. Hand-cut "2050" lands at 7.44 beside his face (one oversized 12 fps step), red circle, handwritten "or something" at 8.0. |
| 9.55–12 | Freeze: colour → grey → halftone print in two 12 fps steps (no alpha), then a 1.1 s long-tail pull-out to the desk: Riemann's 1859 title page, portrait and manuscript at left. Label and "2050" keep their place on the print. |
| 12–15 | Find (0.8 s) to an index card typing his quote; underline at 14.2. |
| 15–17.5 | Cut wider on one dense desk: Tao print left, Riemann's p. 139, the Metaculus forecast (taped, tucked under the manuscript), a printed paper ruler 2026→2050. A red string leaves the Tao print and reaches the forecast (15.9–17.2). |
| 17.5–21.3 | Long-tail pull along the string to the far end; the string lands on a parchment sheet; big hand-cut "2050" lands at 19.03, circled as "twenty fifty" is said; "or so" written on "or". |
| 21.3–23.9 | Calendar: 37 pages Oct 15 → Nov 20 go down at 12 fps from "However"; camera holds. "36 DAYS" lands on "later". |
| 23.9–25 | The one punch (0.28 s) onto Alpöge's sentence: string from Nov 20, highlighter sweep on "I believe I have, working with Claude, discovered a proof", magnifier on "proof" with the red circle round its rim. |
| 25–28.4 | Clip 3 plays as a colour desk print, label "Numberphile · Nov 20, 2026" (speaker not named). |
| 28.4–31.8 | Clip 3 full frame. |
| 31.8–36.74 | The remark; "LEVENT ALPÖGE" typed on "Levent"; find to the sentence; red underline under "working with Claude" as it is said. |
| 36.74–40.3 | Cut back, then a long-tail pull along a red string from "proof" to the Lean community statement, the remark still in frame at left; "LEAN" typed on the word. |
| 40.3–45.5 | Find to "We hereby certify … are correct."; highlighter from "checked"; green ticks on "every" and "single"; green CHECKED stamp on "step". First green in the film. |
| 45.5–47.35 | "So what is this hypothesis?": Riemann's 1859 title page, portrait and manuscript fill the frame; highlighter on the paper's title; label "THIS HYPOTHESIS?"; red "?". |
| 47.35–49.81 | "And what exactly is Lean?": the statement with its ticks and stamp; label "LEAN?". |
| 49.81–52.76 | Title typed at 13 chars/s over a black card lying among the same evidence (calendar, Tao print, remark, Riemann page, "36 DAYS", "2050", CHECKED); red underline; hold. |

## Choices

- Sharper remark: `engine/films/hook/img/remark.png` is the PDF (`assets/alpoge-remark.pdf`) rendered at 300 dpi; the PDF's coloured link box round the footnote mark was painted out (pixels only, no text changed).
- "2050" sits left of Tao's face on the live clip so it never covers him; the same piece, same place, is on the print after the freeze.
- No number label was added to the Metaculus screenshot (the narration does not say 2035); the screenshot itself shows it.
- Tao's on-screen quotes are his own words from the clip (captions in `ref/layout.json`). Dates match `ref/sources.md` (Numberphile 15 Oct 2026; proof and reaction 20 Nov 2026). Manifest conflicts: none touch this chunk.
- The Vakil post was left out: its title names another person and would confuse this beat.
- Punches: one (23.94 s). Green: only the Lean ticks and stamp.

## Gates

- Storyboard lint: yellow only (the 1.1 s punch insert). `文稿.txt` carries one extra non-narration line (clip words and credit dates) so the lint's number check can match "36" and "2026".
- qa.py was run on `films/hook_qa`, a twin of the chunk that uses the same scene code but snaps the three clips to a few preloaded stills (qa.py draws frames without the kit's async clip loader, so the real chunk cannot run under it). Desk shots are measured as rendered; clip motion is not.
- See the end of this file for the numbers.

## Known weak spots

- Calendar shot (21.3–23.9): bare desk right of the remark until "36 DAYS" lands.
- The CHECKED stamp overlaps a few words of the statement.
- Title: the evidence round the card is a re-arrangement, not the same layout the camera just left.

## Numbers

- `hook/hook.mp4`: 1583 frames, 1920×1080, 30 fps, h264, no audio (ffprobe -count_packets). Rendered through `./slot.sh`; about 0.2 s/frame.
- deliver.py (film_gate) on `hook/_gate/hook-av.mp4` (the video muxed with `bed.wav` 0–52.758 s): **green**. Fast-motion frames 0.146; longest still 2.42 s; visual events 4.94 per 10 s; longest gap without an event 5.0 s; crossfades 0; blue-purple 0. Output in `hook/deliver/`.
- qa.py on `films/hook_qa` (see Gates): deterministic ✓; motion 4.33 %; still frame pairs 75 % (12 fps desk work plus camera holds); 38 "jumps" and 9 camera events (hard cuts, 12 fps steps and the QA twin's snapped clip frames; not inspected one by one); frame cost 37.6 ms mean / 336 ms max in-page.
- qa framing flags left: a year tab cut by the frame edge at 15–17.5 s; the Tao print's label cut by the frame edge in the Riemann shot (45.5–47.3 s); calendar digits under "36 DAYS" on the title desk. No text in the bottom band.
- Storyboard lint: yellow (1.1 s punch insert).
- `hook/keys/` still holds the Stage A stills; the current keys are in `hook/keys2/` (the sheet is copied to `hook/keys/sheet.jpg`).

## Review round 1 (reviewer rows 17, 20–24)

Fixed:
- **Labels (17):** names and source/date tags are simply there at the cut ("TERENCE TAO", the Numberphile credits, "LEVENT ALPÖGE", "BERNHARD RIEMANN, 1859"). "LEAN", "THIS HYPOTHESIS?" and "LEAN?" use the kit's early type-on and are complete on their word.
- **21.2–23.9 (20):** the shot now cuts at 21.2. The calendar is three rows of large pages across the frame, going down three per 12 fps step from the cut; "36 DAYS" completes the last row and lands at 22.5 (on "thirty-six days"); the remark sits large beneath, with a small Tao print and the Waterloo check page dressing the sides. The camera holds until the punch.
- **24.4–24.9 (21):** magnifier removed. The punch lands on the sentence and the red circle goes straight onto "proof", with the string from Nov 20.
- **45.5–49.8 (22):** two beats of 2.05 s and 2.26 s. Riemann: manuscript, portrait and title page fill the frame; "THIS HYPOTHESIS?" is complete on "this" and sits on bare desk/manuscript margin; the name label is off the title; the highlighter marks only the visible part of the paper's title. Lean: "LEAN?" complete on the word.
- **Title (23):** "WHY MATH FELL FIRST" is four hand-cut words (the numerals' chip style) landing word by word at 12 fps on a larger black card, centred, red underline last; the collage behind is dimmed and "36 DAYS", "2050", the portrait and CHECKED overlap the card's edges.
- **10–20.5 (24):** the pull-out no longer slices the manuscript at the left edge; the 12–15 s frame holds the whole Tao print; the parchment card slides in with "2050" already on it just before "twenty fifty" (no empty card).

Not changed, and why:
- 15–17.5 s still crops the Tao print at the left edge: the director asked for the print to stay in frame at left on this beat.
- The small Tao print at the right of the calendar/remark frames is cut by the frame edge (a photo, not text).
- The 8.5–9.5 s frame (Tao + circled 2050) is untouched.
- `sfx.json` timings moved with the picture (calendar 21.3, "36 DAYS" 22.5, parchment 18.9, four soft hits for the title words).

## Revision 2 (the user's feedback: zoom out, less text, no green, more drawings)

Cut:
- All green: the ticks and the CHECKED stamp on the Lean statement and in the title collage. No green in the chunk.
- Black labels: "LEAN", "THIS HYPOTHESIS?", "LEAN?", "BERNHARD RIEMANN, 1859", the Numberphile credit under Tao, the reaction label on the full-frame clip. Left: TERENCE TAO (one object, the clip and its print), the reaction tag on the desk print, LEVENT ALPÖGE.
- Typed text: both quote strips ("…they couldn't touch it."), the index card, the handwritten "or something" / "or so".
- The printed year ruler, the red string along it, the Lean tweet clipping, the highlighter on the Lean statement.

Drawn (pen on paper, 12 fps):
- 12.5–19.0: an ink line along a blank paper strip from a "2026" tick under the Tao print, past the forecast, to "2050" at the far end, with year ticks appearing as the pen passes.
- 21.5–22.9: red pen crosses off the calendar pages Oct 15 → Nov 19 as they land (36 slashes) and rings Nov 20.
- 25.4–27.3: beside the reaction print, a sheet with the contrast drawn to scale: a long bar "to 2050" and a dot "36 days".
- 41.1–43.0: red-pen underlines under "We hereby certify … are correct." and a ring on "are correct.", on "checked every single step".
- 46.4 and 48.6: the two questions as red-pen question marks drawn on Riemann's page and on the Lean statement.

Zoom:
- No push-ins on document text any more. The punch on Alpöge's sentence is gone: the camera eases down so the whole note (72 % of the frame width) is in frame and the highlighter and circle find the words. The Alpöge shot holds that same frame. The Lean statement is cropped to its headline-to-certify part and shown whole (68 % of the width) with the remark's edge at left; one frame serves 39–45.5 s and the "Lean?" beat.
- 12–15 s is wider (the whole Tao print plus the start of the strip).

Not done / to know:
- No pen-scratch cues were added: the sfx library has no pen sound. The stamp thud was removed from `sfx.json`.
- qa.py was not re-run for this revision; `镜头表.md` still describes the round-1 shots.
- The hook now has no punch at all; the hand-cut numerals land with their one-step oversize only.
