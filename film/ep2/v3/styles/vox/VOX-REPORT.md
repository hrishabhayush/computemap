# Vox-style "Why Math Fell First": report

**Film:** `why-math-fell-first-vox-1080p.mp4` (1920×1080, 30 fps, 11013 frames, AAC; not committed, too big). **Review cut (committed):** `delivery/vox-film-part1.mp4` (0–156.468 s) and `delivery/vox-film-part2.mp4` (156.468 s–end). Contact sheet: `sheet.jpg` (a frame every 6 s). Rebuild from code: `sh render-master.sh`.

## Hook direction
- **Picked: A, "the freeze becomes evidence".** The Tao clip plays full frame; hand-cut "2050" lands on it with a red circle; the freeze becomes a halftone print on the desk; 37 calendar pages (Oct 15 → Nov 20) and "36 DAYS" lead to Alpöge's own sentence, highlighted, with "proof" circled.
- **B, the timeline** (a red string 2026 → 2050): its 2050 shot was mostly empty desk; one beat of it survives as the paper year-ruler at 15–21 s.
- **C, the wager in close-up:** hid the desk and went soft on the Tao crop; its magnifier was tried and removed after review (it read as clip art).
- Sheets: `directions/directions.jpg`, `style-frames/style.jpg`.

## Chapters
- **Hook (0–52.8 s):** Tao clips, 2050, the year ruler over Riemann's page and the Metaculus forecast, the 36-day calendar, the proof sentence, the Numberphile reaction clip, Alpöge + Claude, the Lean statement with the first green CHECKED, the two questions, cut-letter title.
- **The problem (–156.5 s):** number strip with primes cut out in red, 7's divisions, counts 4 and 25, the staircase in red ink from `math.json`, Riemann's smooth curve and "never exactly", tracing sheets wave by wave, wave strips as notes, the zeros as pins on one taut string, Clay's $1,000,000, the zeros table and Platt–Trudgian's count, "examples don't count", the proportion ruler: 1/3 (Levinson 1974), about 42% (κ > 0.417293), 67%, November 20, "the whole thing".
- **The checker (–222.4 s):** Lean's site, a hand-checked proof (Vakil's post, labelled as another proof), a real Mathlib proof with green ticks and a hypothetical failed step, fan-fold paper and 17,374,215, the joint statement stamped CHECKED, the Mathlib definition, "peer review: still to come", Tao at Harvard with highlights on his own slide, the try → score → more loop, Lean as scorekeeper.
- **The real world (–300.1 s):** attempt strips with one score, Karpathy's "sucking supervision through a straw", xAI's "at pretraining scale", tries nearly free vs. every try costs something, Goldberg's 100,000 years, head-camera headlines, Waymo and RAND on rare events, the Fed and the world never seen, the judge's score vs. actually better.
- **What's next (–367.1 s):** cheap vs. slow checking, the valuable skill moves to checking, Stanford AI Index (gold vs. 50.1% on clocks), "the one place a computer can tell" with the green tick, the 2050 → 36 days callback, "who's going to build yours?", end card.

## Gates
- Every chapter: exact frame count (1583 / 3111 / 1977 / 2333 / 2009), storyboard lint green, `deliver.py` film_gate green with its slice of the soundtrack.
- `qa.py`: ran for hook (on a twin with still clips), problem and realworld; it cannot sample the live-clip span in the checker, and was not re-run after the fix round.
- Whole film: 11013 frames; loudness −19.5 LUFS integrated, true peak −2.8 dBFS on the first cut (same soundtrack and sound-effect levels in the final).
- `deliver.py` on the whole film was not run (time).

## Independent review (`审片/review.md`)
- One round, on the first cut: **7/10**, "keeps watching" at 10 s and 60 s, best stretch 52–133 s. No on-screen number contradicted the narration.
- **Fixed after it:** labels now start early and type fast so they are complete on their word (kit change); hook: calendar fills the frame, magnifier removed, both question beats held, title built from cut letters; problem: "examples don't count" held, "UP TO 10 / UP TO 100" reframed, the teal Clay card replaced by a grey clipping with a readable "unproved", staircase starts on "Plot", denser timeline start; checker: highlights on Tao's slide during the Harvard clip, counter lands on time and in frame, chapter-end tags land finished, Vakil shot labelled, grey fan-fold marks; next: "PEOPLE STAY IN THE LOOP" completes, Stanford label off the sentence, the thesis line gets its own cut-letter image, tighter 2050 callback, cut-letter end card.
- **Not fixed:** the **real world chapter is still the first-cut render**. The usage limit stopped its agent twice during the fix round (and stopped a second review round). Its code has unrendered, unchecked edits from that round. Open items there: the self-driving beat (276–284 s) is thin, "THE MISTAKES THAT MATTER" is clipped at the left edge, the "XAI · GROK 4" and "JUST TO MAKE TRAINING DATA" labels sit on text, the Dwarkesh frame keeps its burned-in subtitle. Its labels are from the first render, so several are still mid-typing on their word.

## Remaining weak spots
- The robot arm / injection / Fed photos are still the main picture several times; new photos could not be fetched (the network refused Wikimedia Commons).
- The reviewer's score applies to the first cut; the fixed cut has not been independently reviewed.
- Problem: "HOW MUCH IS PROVED?" slides off during a camera move; checker: "LINES OF LEAN" completes 0.05 s late.

## Fact conflicts found by research (`assets/found/MANIFEST.md`)
- **Twelve trillion zeros:** Platt–Trudgian says 12,363,153,437,138 (supports it); Clay's page says ten trillion, so Clay is used only for the prize.
- **"About forty-two percent":** the theorem is "more than five-twelfths", κ > 0.417293. The film shows the real figure highlighted and "ABOUT 42%" as the narration's words. "Nearly fifty years later" is loose (44–46 years); no such label is drawn.
- **Clock result:** the AI Index says 50.1% on its web page and 50.6% in the chapter PDF; only the web takeaway (50.1%) is shown.
- **100,000 years:** Ken Goldberg's estimate; his Berkeley News interview matches the narration's wording.
- **Karpathy:** the quote is verbatim, but the page does not say "OpenAI founding member", so that is not put on screen.
- **Peer review still to come:** no document found; it is a typed card.
- **17,374,215 lines:** from `ref/sources.md` (MIT and Waterloo check pages); the documents on screen say "17 million" and "175,187 files, about 17 million lines".
- **"Experts … can take years":** the document shown (Vakil's post on another, human proof) says "months"; "YEARS" is the narration's word.

## Process notes
- `git push` was refused all night (403, no write access for the Claude GitHub App), on `vox-film` and on `claude/vox-film-cloud`. Everything is committed locally in the cloud session only.
- Playwright had to be pinned to 1.63.0 to use the pre-installed Chromium.

## Revision 2 (2026-12-08 17:56 UTC, from the user's feedback on the first delivery)
The user asked for a wider camera, less text (written and document), no green ticks/stamps or similar overlays, and more drawings. All five chapters were revised and re-rendered; the delivery files and `sheet.jpg` are this version. The sections above describe the first delivery.
- **Camera:** pushes reduced by about a third; documents stay whole objects, and the pen finds the line.
- **Text cut:** most black labels, all typed index cards, price tags, "SCOREKEEPER" cards, hand notes. Kept: chapter cards, title, one name tag per person, a few source tags, the hand-cut numerals.
- **Removed:** all green (ticks, CHECKED/YES/NO stamps, "Lean ✓"), stamp boxes, fan-fold printouts with invented rows, the test printout, the Go board. Lean's yes is now a red-pen circle on the real "We hereby certify … are correct".
- **Drawn instead:** the try → score → again loop with tallies and a stopwatch; one squiggly attempt ending in one dot; practice vs. building bars for Grok; a camera with its view cone over a plate and cup; a road with dashes for real miles; model and judge as two circles with arrows, and the two diverging curves; math / code / games as three line sketches; an analog clock beside HALF; a hand-hatched progress bar for 1/3 → 42% → 67% → the whole thing; red ticks on zeros then one stroke through "…".
- **Realworld** now also has its missed review fixes (new self-driving beat, "EWEEK.COM", subtitle cropped).
- **Not checked:** no independent review of this version; film_gate not re-run for checker, realworld or the whole film; checker and realworld `NOTES.md`/`sfx.json` may lag their final code (their agents were cut off by the usage limit after rendering). Weak spots the problem agent flagged: about 1.5–2 s of half-bare desk before "67%" and before "$1,000,000" land.

## Revision 3 (2026-12-08 22:25 UTC)
- **Font:** labels and chapter cards use Playfair Display Bold, tracked capitals, on the black bar.
- **Music:** suppressed with RNNoise over the mixed soundtrack (`nomusic.py`); pauses go silent, speech level changes by under 1 dB in a 30 s sample. Not checked by ear; music may still be faintly audible under the voice. Paper and pen sound effects are still mixed in.
- **Not done:** video snippets (stock-footage hosts blocked) and a new ElevenLabs voice (connector not enabled in the session).
