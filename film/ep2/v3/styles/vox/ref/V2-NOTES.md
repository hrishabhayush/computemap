# Why Math Fell First: V2 status (updated 2026-11-28)

**V2 is on the timeline (6:48):** four real clips (Tao on Numberphile, Numberphile reaction, Tao at Harvard, Sutherland), real posts and photos in the scenes, and the script corrections below re-voiced. Credits are in `sources.md`. Assets are in `research/assets/`. The sections below are the earlier plan, kept for reference; items 1, 2, 3, 5, 6 (partly), 7 and 10 of the script list are now fixed.

Cardboard project: "Why Math Fell First". Rebuild: `node build.mjs && cb source apply "Why Math Fell First" gen.tsx --eval`.
Real clips and photos are configured in `v2.json` (inserts cut a clip into a narration line; assets hand photos to scenes).

## Done in V2
- Cold open plays the real Tao clip: Numberphile "No More Heroes" (youtube.com/watch?v=bAnwMdfcMVw, uploaded 2026-10-15), source 1044.35–1054.68 s, with lower third and a "2050" pop. Opening narration re-voiced to match what he says.
- Photo slots (render nothing until the asset is named in `v2.json`): `what` riemann / manuscript / hilbert; `chip` alpogePost / vakilPost / levinson / conrey; `act4` drug / robot / fed; `close` taoStill.

## Research (raw results in `research/`, 01 = run-up, 02 = Tao, 03 = proof)
Stopped early to save usage: the history-photos group never reported, and the skeptic pass did not finish, so treat these as found but not independently re-checked.

### Real clips worth cutting in (YouTube, standard licence: short excerpts for commentary, not cleared)
- Tao at Harvard, 16 Nov (pOQ7IO4_Vxg) 371.8–381.3: "Math has ... been regarded as one of the hardest subjects for humans ... counterintuitively, it's almost the easiest task for AI to do." Slides with a small shot of Tao, not a talking head. Good before Act 1.
- Andrew Sutherland, MIT verifier (DHNFtd0yfds) 2151.1–2157.2: "it's fair to say we don't understand the details of this proof. There's nobody who completely understands that." Good in Act 3. Check by ear and that he is on camera.
- Numberphile reaction, 20 Nov (sMZMpsHeFKc) 104.3–110.9: "it's the holy grail of mathematical proofs, right? And it's just gone." Speaker not confirmed.
- Anthropic's Fermat time-lapse, silent, direct mp4: https://assets.claude.com/6d5e1a90507ea4171510b907134139bf716b7d15.mp4 (Act 2 b-roll).

### Real posts and pages to capture (`cb capture "<url>" --width 760 --height 480 --scale 2 --out x.jpg`, then `cb media add`)
- Alpöge's announcement is not a tweet: it is a 4-page note, https://alpo.ge/remark.pdf ("I believe I have, working with Claude, discovered a proof of the Riemann Hypothesis."). Copy in `research/alpoge-remark.pdf`.
- Vakil's announcement is not a tweet either: https://math216.wordpress.com/2026/11/20/hurried-announcement-alessandro-masullo-grh/ ("It is all human, with no AI.")
- A real tweet that fits: @leanprover, 21 Nov, https://x.com/leanprover/status/2124159121645801562
- Joint statement: https://leanprover-community.github.io/blog/posts/riemann-hypothesis/ ("We hereby certify that both the statement and the proof of the Riemann Hypothesis are correct.")
- Waterloo re-check: https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/ (captured: `research/waterloo.jpg`)
- Metaculus card, "May 2035": https://web.archive.org/web/20261021143317im_/https://www.metaculus.com/questions/6494/image-preview/
- Real Lean statement (Mathlib, Apache-2.0), for the Act 3 card:
  `def RiemannHypothesis : Prop :=`
  `  ∀ (s : ℂ) (_ : riemannZeta s = 0) (_ : ¬∃ n : ℕ, s = -2 * (n + 1)) (_ : s ≠ 1), s.re = 1 / 2`
- Still needed (group did not report): Riemann portrait and 1859 manuscript, Hilbert, drug / robot / Fed photos from Wikimedia Commons.

## Script lines that contradict sources (not yet fixed; each needs a re-voice)
1. Act 4, clock: "every frontier model scored under one percent" is wrong. Stanford AI Index 2026: the top model reads analog clocks correctly 50.1% of the time (humans 90.1%). ClockBench now tops out near 88%. The under-1% figure belongs to ARC-AGI-3.
2. Act 2: "650 ideas across sixty subagents, kept only what compiled" merges two sessions. The 650 ideas all failed; a second session used about 60 subagents for a day and a half; Lean came afterwards.
3. Act 2: the 11-day Fermat run was in August (announced 4 Sept). The November run was 28.7 hours with a head start, so not like for like.
4. Act 2: Navier–Stokes is disputed over priority, not correctness (it is Lean-checked).
5. Act 3: "only a third came with Lean proofs": sources say a third, 42% or about half. "Within days" was the next day (7 Oct); 3 withdrawn and 14 revised are confirmed. Do not print 377.
6. Close: Tao said humans and AIs might make "further progress" in "2050 or something", not a proof. Metaculus 2035 was for Clay ruling, which has not happened.
7. Lean scene: "no human has read this proof" was true at release; since then a 76,000-line rewrite (25 Nov) and a 265-page third-party guide exist. Exact size: 17,374,215 lines, 175,187 files.
8. Act 3 quote card is a paraphrase. On record: Radziwiłł, "The object of mathematics ... is really the question 'why?' and this doesn't answer it at all."
9. Clay now tags the problem "Active", not "Unsolved" (since 23 Nov). The prize is still unawarded.
10. Spell it "Alpöge".

## Next steps
1. Capture the pages above, add to `v2.json` assets, check with `cb look`.
2. Re-voice Act 2, Act 3, Act 4, lean and close with the corrections (`cb generate voice ... --voice lxYfHSkYm1EzQzGhdbfc`), refresh `words.json`, fix cue names in `build.mjs`.
3. Add the three clips as `inserts` in `v2.json` (download only the ranges).
4. Write `sources.md` with credits.
