Last alive: 2026-12-08 06:13 UTC, doing phase 1 finishing (style frames, hook directions, manifest) + phase 2 stage A (4 chapter agents on key stills)

# STATUS: Vox-style "Why Math Fell First"

Newest first.

## 2026-12-08 06:13 UTC · Kit ready, chapter agents started
- `engine/films/_kit/vox.js` + `README.md` + `engine/films/_example/` proven (0.2 s/frame). Reviewed the example still: crisp scan text, highlighter and circle are right.
- Decision: started the problem, checker, realworld and next chapter agents early on the kit (storyboards first) instead of waiting for the style frames, to buy time for quality later. Briefs: `_tmp/brief-*.md` (not committed).
- The kit agent continues with style frames and the three hook directions, then builds the hook.

## 2026-12-08 06:08 UTC (01:08 ET) · Cloud director took over
- Deadline: delivered by 13:00 UTC (08:00 ET). Plan: phase 1 to ~07:15, key stills to ~08:30, builds to ~10:15, renders + assembly + review + one fix round after that.
- Cloud toolchain proven: ffmpeg + uv present; the demo still and a 4 s clip rendered (about 0.3 s per frame, 4 cores).
- Decision: use the pre-installed Chromium with `uv run --with playwright==1.63.0` (the newest Playwright looks for a browser build that is not installed, and installs are blocked). Every render command uses that pin.
- Decision: keep 2 render slots; long chunks render as parallel segments if time is short.
- **Push refused (06:10 UTC):** `git push` to `vox-film` and to `claude/vox-film-cloud` both fail with 403 (the Claude GitHub App has no write access to the repo). Fetch works. The user was notified. Work continues with local commits; the push is retried at every milestone; if it still fails at the end, the film is sent as a file from the session.
- Phase 1 agents launched 06:12 UTC: kit + hook directions (60 min budget), research manifest (35 min budget).
- Clip frames re-extracted (`engine/films/_kit/frames/`).

## 2026-12-08 01:00 · Moved to the cloud
- The user had to turn the laptop off, so the local run was stopped mid-phase 1 and the workspace was pushed to branch `vox-film`.
- The research agent had saved about 37 items in `assets/found/`, but no manifest yet.
- The kit had only frame extraction, with no `vox.js` yet.
- A cloud director takes over from here. See `DIRECTOR.md`, which is updated for the cloud: commit and push to `vox-film` at each milestone.

## 2026-12-08 00:45 · Phase 0 done, Phase 1 started
- Toolchain proven: skill demo still rendered (render.py + Playwright OK).
- `film.json` and `bed.wav` line up: s2a starts 10.848 s, both run 367.108 s.
- Decision: working in place, not in a git worktree. The workspace is untracked, so a worktree would not contain it, and the brief forbids commits.
- Now running: kit + hook-directions agent, research agent (parallel).
