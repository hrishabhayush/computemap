# STATUS: Vox-style "Why Math Fell First"

Newest first.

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
