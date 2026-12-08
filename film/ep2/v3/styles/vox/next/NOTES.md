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
| 41.05–46.6 | 10 the tick | Extreme close-up of the Lean statement. "We hereby certify that both the / statement and the proof of the Riemann Hypothesis are correct." highlighted over "one place a computer can tell"; punch; one green tick on "right". |
| 46.6–49.95 | 11 Tao | Tao print, labels, hand-cut 2050 on "twenty". |
| 49.95–52.25 | 12 callback | Pull out along the red string from 2050 to Alpöge's note; hand-cut 36 DAYS on "thirty-six"; the proof sentence highlighted on "days". |
| 52.25–56.75 | 13 scorekeeper | Proof line underlined on "hard"; string runs to the Lean statement (green CHECKED); camera finds it; label "The scorekeeper"; red circle on "scorekeeper". |
| 56.75–61.05 | 14 who builds yours | Lean statement + card "SCOREKEEPER: Lean ✓" at left; medicine, robots, economy prints each with an empty scorekeeper card taped on its lower edge. A red string runs through all four cards on "for every other field"; a red "?" is penned on each empty card ("every / other / field"); paper strip "WHO'S GOING TO BUILD" on "who's"; punch-in and hand-cut, highlighted "YOURS?" on "yours". |
| 61.05–66.97 | 15 end card | Black card on the dressed desk, Project AI Econ logo, "THIS IS / PROJECT AI ECON" typed with the narration, red underline, "Subscribe for the next one." Holds from 64.3 s to the last frame. No Cornell logo. |

## Choices

- **Clock number.** Only the HAI web takeaway (50.1 %) carries the clock claim. The PDF page (p. 104) is used only for the gold line, so 50.6 / 90.1 / 90.70 never appear (manifest conflict 4). On the takeaway, "12% to ~66%" (not the narration's numbers) is covered by the label "Stanford AI Index 2026" from the first frame of shots 6 and 8, then by HALF.
- **Hand-cut words** are the narration's own: GOLD, HALF, 2050, 36 DAYS, YOURS?.
- **Green** appears only on Lean: the tick on the certify line (shots 2, 10), the CHECKED stamp, and the tick on the "Lean" scorekeeper card. The test printout uses red-pen ticks.
- **Drawn, not documents:** the test printout (generic test names, typed on feed paper) and the Go record. Everything else is a real scan or photo from `assets/`.
- **Purple AI Index cover** is shown only as a greyscale halftone print; the purple page corners were removed from shots 1, 12 and 15. The report's inside pages (pale lilac) remain in shots 6–7.
- **Parallax:** `VX.layer` pivots on the desk origin, so this chunk uses its own `lift()` / `liftP()` (pivot on the piece) for the cut numerals and the tag.
- **Camera:** three punches (HALF, the tick, YOURS?) in 67 s; every other move is a find or a pull, and the camera is still while a line is read.

## Gates

- `storyboard_lint.py next/镜头表.md --script next/文稿.txt`: green (15 shots). `文稿.txt` carries "(2050)" and "(36 days)" after the spoken words so the number check accepts the cut numerals.
- Frame count: 2009 (ffprobe `-count_packets`), h264 yuv420p, 30 fps.
- `deliver.py` (film_gate) on the chunk muxed with `bed.wav` 300.138 + 66.97 s: green. Fast-motion frames 0.079, blue-purple 0.000, longest still 4.67 s, events 3.13 per 10 s, longest gap 5.92 s. Output and the script-written facts: `next/deliver/`.
- `qa.py --project engine --film films/next --fps 30 --out next/qa`: see the end of this file.
- Render cost: 0.34 s/frame on the shared machine (2009 frames in 11 min).

## Known weak spots

- Shot 12: the string between 2050 and the note is short; the frame reads through the numerals more than through the string.
- Shot 5: the top middle of the frame is bare desk while the tag travels.
- Shot 8: the left end of the "Stanford AI Index 2026" label shows beside HALF.
- Shot 6: the blank card is visible for ~3 s before its line is typed.
- Shot 14: the backing documents under the cards are small; the three field labels sit at the very top of the frame before the punch.
- `style-frames/next-build-yours.jpg` was followed for shot 14; the other style frames were not compared in detail.
