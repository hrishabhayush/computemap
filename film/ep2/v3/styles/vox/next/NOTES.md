# next: "What's next" (film 300.138–367.108)

Deliverable: `next/next.mp4`, 1920×1080, 30 fps, 2009 frames, no audio. Contact sheet: `next/sheet.jpg` (one frame every 3 s). Key stills: `next/keys/` + `keys/sheet.jpg`. Sound cues: `next/sfx.json`. Scene code: `engine/films/next/next.js` (+ `eras.js`).

## Beats (chunk-local seconds; add 300.138 for film time)

| Time | Shot | What happens |
|---|---|---|
| 0–3.3 | 1 split desk | Red string runs top to bottom of the desk; chapter label "What's next" typed across the printout and the drug print, red underline. |
| 3.3–8.6 | 2 cheap side | Find to the left side. "Checking is cheap" typed; MATH (Lean statement, certify line highlighted, green tick), CODE (red circle round the printout), GAMES (Go record) each land on their word. |
| 8.6–14.35 | 3 test printout | Close on the feed paper. It unspools at 3 rows/s, a red-pen tick lands on each new row; "Code is next" on the second "Code", "Instantly" on "instantly", last visible "ok" circled on "works". |
| 14.35–20.1 | 4 slow side | Drug, robot and Fed halftone prints, overlapping. Labels on "medicine / robots / economy"; one red-pen loop round all three on "people", label "People stay in the loop". |
| 20.1–25.2 | 5 the skill shifts | Black tag "THE VALUABLE SKILL" slides along a red string (12 fps) from the card "finding answers" (struck out on "finding") to "checking them" (circled on "them"). |
| 25.2–30.3 | 6 AI Index | HAI takeaway page; camera finds its headline before "It's best…". Card "best where grading is easy" typed on "best"; red underlines under "AI models can win a gold medal at the / International Mathematical Olympiad" on "grading" and "easy". Cover shown only as a small greyscale halftone print. |
| 30.3–35.05 | 7 gold | AI Index p. 104 ("Theorem Proving"). Camera finds the line; highlighter on "winning a gold medal," over "win gold"; hand-cut GOLD on "gold". |
| 35.05–38.85 | 8 clock | Back on the takeaway body. Highlighter on "the top model reads analog clocks" and "correctly just 50.1% of the time."; red circle on 50.1% and punch on "half"; hand-cut HALF. |
| 38.85–41.05 | 9 not because it's easy | Index card "because it's easy" struck out twice in red; label "Math fell first". |
| 41.05–46.6 | 10 the thesis | The struck card is pushed aside (12 fps). Label "It fell first because"; cut-paper words land one per spoken word: THE ONE PLACE / A COMPUTER CAN TELL / WHEN IT'S RIGHT, lying on the Lean statement (not re-read, no highlight). Punch and one big green tick on "right". |
| 46.6–49.75 | 11 Tao | Tight on the Tao print with hand-cut 2050 already on it; name and source tags there at the cut. |
| 49.75–52.25 | 12 callback | Pull out (0.9 s, from 0.5 s before "It took") along the red string to Alpöge's note; frame is full by 50.65; hand-cut 36 DAYS on "thirty-six"; proof sentence highlighted on "days". |
| 52.25–56.75 | 13 scorekeeper | Proof line underlined on "hard"; string runs to the Lean statement (green CHECKED); camera finds it; label "The scorekeeper"; red circle on "scorekeeper". |
| 56.75–61.25 | 14 who builds yours | Lean statement + card "SCOREKEEPER: Lean ✓" at left; medicine, robots, economy prints each with an empty scorekeeper card taped on its lower edge. A red string runs through all four cards on "for every other field"; a red "?" is penned on each empty card ("every / other / field"); paper strip "WHO'S GOING TO BUILD" on "who's"; punch-in and hand-cut, highlighted "YOURS?" on "yours". |
| 61.25–66.97 | 15 end card | Torn black card on the dressed desk; logo on a taped paper chip; hand-cut PROJECT / AI / ECON land on their words; red underline; "Subscribe for the next one." typed. Holds from 64.1 s to the last frame. No Cornell logo. |

## Choices

- **Clock number.** Only the HAI web takeaway (50.1 %) carries the clock claim. The PDF page (p. 104) is used only for the gold line, so 50.6 / 90.1 / 90.70 never appear (manifest conflict 4). On the takeaway, "12% to ~66%" (not the narration's numbers) is under a blank paper slip taped over those words from the first frame of shots 6 and 8; HALF then lands over the same spot. The source label sits on the card's top-left corner.
- **Hand-cut words** are the narration's own: GOLD, HALF, the thesis line, 2050, 36 DAYS, YOURS?, PROJECT AI ECON.
- **Green** appears only on Lean: the tick on the certify line (shots 2, 10), the CHECKED stamp, and the tick on the "Lean" scorekeeper card. The test printout uses black ink ticks.
- **Drawn, not documents:** the test printout (generic test names, typed on feed paper) and the Go record. Everything else is a real scan or photo from `assets/`.
- **Purple AI Index cover** is shown only as a greyscale halftone print; the purple page corners were removed from shots 1, 12 and 15. The report's inside pages (pale lilac) remain in shots 6–7.
- **Parallax:** `VX.layer` pivots on the desk origin, so this chunk uses its own `lift()` / `liftP()` (pivot on the piece) for the cut numerals and the tag.
- **Camera:** three punches (HALF, the tick, YOURS?) in 67 s; every other move is a find or a pull, and the camera is still while a line is read.

## Gates

- `storyboard_lint.py next/镜头表.md --script next/文稿.txt`: green (15 shots). `文稿.txt` carries "(2050)" and "(36 days)" after the spoken words so the number check accepts the cut numerals.
- Frame count: 2009 (ffprobe `-count_packets`), h264 yuv420p, 30 fps.
- `deliver.py` (film_gate) on the chunk muxed with `bed.wav` 300.138 + 66.97 s: green. Fast-motion frames 0.079, blue-purple 0.000, longest still 4.67 s, events 3.13 per 10 s, longest gap 5.92 s. Output and the script-written facts: `next/deliver/`.
- `qa.py --project engine --film films/next --fps 30 --out next/qa`: deterministic (cold = warm render); numbers in `next/qa/qa.md`. Its "jumps" are the hard cuts and the 12 fps desk steps (the chunk is one era). Remaining framing flags: the printout's own rows reach the bottom band in shot 3 (document text, not labels); the pushed-aside "because it's easy" card and the CHECKED stamp on end-card dressing are cut by the frame edge.
- Render cost: about 0.3 s/frame on the shared machine (2009 frames in 9–11 min).

## Review round 1 (what changed)

| # | Fix |
|---|---|
| 1 (blocker) | "People stay in the loop" now sits inside the red loop on the drug print (screen y ≈ 770), starts before "people" and is complete by ~19.3 s; readable 0.8 s before the cut at 20.1. The shot was not extended to 320.7 because the next line starts at 320.3. |
| 7 | "Stanford AI Index 2026" moved to the card's top-left corner, there at the cut. The OSWorld figures are covered by a blank taped slip instead. |
| 13 | No new photos arrived (`assets/found/photos/STATUS.txt`: blocked). The slow beat (shots 1, 4, 5) uses new crops of the three photos with a finer halftone (`cell: 3.5`); the familiar full crops are kept only for "who's going to build yours?". |
| 14 | The thesis line has its own image (shot 10 above). The Lean-statement re-read with the redrawn highlight is gone; the statement is only what the tick sits on. Shots 12–13 (note, then statement) are kept as the callback and the scorekeeper beat. |
| 17 | Labels re-checked against the kit's early type-on; names and source tags (Tao, Numberphile, Stanford AI Index, field names in shot 14) are there at the cut. |
| 29 | Test ticks are black ink. |
| 34 | Tao shot starts tighter with 2050 on the print; the string, note and 36 DAYS fill the frame by 350.8. |
| 35 | Cut to the end card moved from 61.05 to 61.25 (the line "This is…" starts at 61.27, so +0.2 s is all it allows; YOURS? is on screen 1.1 s). End card rebuilt from paper and cut letters. |
| 36 | Label sizes set per shot for the resting zoom (about 40–47 px bar text at 1080p). |

After the first round-1 render (07:56 UTC) two label positions were corrected from the qa report and the chunk re-rendered after 09:12 UTC: "Medicine" lifted out of the bottom band in shot 4, and "Math" moved inside the frame in shot 14 (it was sliced by the left edge after the punch).

Protected: 360–361 (four scorekeeper cards + YOURS?) is unchanged apart from the 0.2 s longer hold.

## Known weak spots

- Shot 12: the string between 2050 and the note is short; the frame reads through the numerals more than through the string.
- Shot 10: the pushed-aside "because it's easy" card is cut by the top-left frame edge.
- Shot 5: the top middle of the frame is bare desk while the tag travels.
- Shots 6 and 8: the blank slip over the OSWorld figures can read as a redaction.
- Shot 6: the blank card is visible for ~3 s before its line is typed.
- Shot 14: the backing documents under the cards are small; the three field labels sit at the very top of the frame before the punch.
- `style-frames/next-build-yours.jpg` was followed for shot 14; the other style frames were not compared in detail.

## Revision 2 (user feedback: zoom out, less text, no green/"AI-looking" overlays, more drawings)

This section describes the current film; the Beats table and Choices above describe revision 1 and are superseded where they differ. The revision-1 scene file is kept as `next/_rev1-next.js.bak`.

| Time (chunk s) | Shot | Now |
|---|---|---|
| 0–14.35 | s8a, one shot | One sheet of graph paper, about 75 % of the frame, real prints tucked at its edges. Chapter card "What's next" (0–3.1). The pen draws a red arrow captioned "fast"; then three line sketches on their words: ∑ "math", </> "code", a 3×3 grid with an X and an O "games". At 8.5 the camera eases in slightly; red circle round the code sketch on "Code is next", a red zigzag on "tell", two quick opposite arrows on "instantly". |
| 14.35–20.1 | s8b | The three real prints (new crops, finer halftone) with an hourglass sketched on a blank card, caption "slow"; one red loop round the prints on "people". No labels. |
| 20.1–25.2 | skill | One torn sheet: a drawn "?" captioned "finding", a red arrow on "shifts", a drawn ruler with ticks captioned "checking", underlined on "them". |
| 25.2–38.85 | s9a, one shot | The AI Index takeaway seen whole (65 % of frame width), source tag on its corner. Red bracket beside the headline on "best"; highlighter on the headline over "win gold at the Math Olympiad"; hand-cut GOLD beside the page. The pen draws an analog clock (face, 12 ticks, two hands) on a taped sheet below the page over "read an analog clock"; highlighter on "the top model reads analog clocks / correctly just 50.1% of the time."; hand-cut HALF with the chapter's only document punch-in. The clock sheet also covers the takeaway's "12% to ~66%". |
| 38.85–46.6 | s9b, one shot | The real Lean statement seen whole (about 70 % of frame width). Red underline under "We hereby certify that both the" on "the one place"; red circle on "are correct." on "right". No tick, no cut words. |
| 46.6–56.75 | s10a + scorekeeper | Tao print with 2050; pull out along the string to the note; 36 DAYS. Then, staying wide: underline on Alpöge's sentence on "the math", string to the Lean statement, red circle round it on "scorekeeper". One easy move toward the right half at 54.1. Only label: "Terence Tao". |
| 56.75–61.25 | s10b | Lean statement (red circle on "are correct.") beside the three field prints; under the prints a paper strip where the pen draws three empty frames on "every / other / field"; hand-cut, highlighted YOURS? with a punch-in on "yours". |
| 61.25–66.97 | end card | Unchanged (cut letters + logo chip), without the green stamp and Go board in the dressing. |

**Cut:** the test printout, the Go board, every green mark (ticks, CHECKED stamps, "Lean ✓"), the scorekeeper cards with "?", the struck index cards, the cut-word thesis line, the moving tag, the masking slip, and 17 of 19 black labels (two remain: "Stanford AI Index 2026" on the takeaway, "Terence Tao" on the print).

**Drawn (pen on paper, 12 fps, seeded wobble):** fast arrow, ∑, </>, 3×3 grid, circle + zigzag + double arrow on code, hourglass, "?" → ruler, bracket, analog clock, three empty frames. Hand-written captions: fast, math, code, games, slow, finding, checking.

**Zoom:** no line-level close-ups remain. Camera zoom is 0.83–1.28 throughout (was up to 2.5); documents stay whole in frame.

**Written elements on screen:** hand-cut GOLD, HALF, 2050, 36 DAYS, YOURS?, PROJECT AI ECON; the chapter card; two labels; the seven one-word captions. The s8a sheet shows up to four captions at once (they name the sketches), which is over the "one written element at a time" target.

**Gates:** 2009 frames; film_gate result in `next/deliver/`. `qa.py` was not re-run for revision 2; `next/qa/` is from revision 1.

**Weak spots (rev 2):** 25.2–38.85 and 38.85–46.6 are long single framings (13.6 s and 7.8 s) carried by pen events only; the circle on "are correct." is small at this zoom; the three empty frames in s10b are plain rectangles on a strip; the lilac AI Index page still peeks in at the right of s9a; `镜头表.md` still describes the Stage A shot list.
