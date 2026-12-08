
## checker (06:25 UTC)
- `VX.layer` pivots its parallax on the desk origin (960,540) (CAM.layer lerps from W/2,H/2). Layouts placed far from the origin (I use one stretch of desk per shot, x = n×4000) get shifted by hundreds of px. Workaround in `films/checker/checker.js`: `layerZ(c, cam, h, zone, fn)` (same maths, pivot = the layout's own centre). A kit option `VX.layer(c, cam, h, fn, {ax, ay})` would be the shared fix.
- `VX.camera(start, …)`: a rect `start` is framed with the default fill 0.84 / sy 510 and takes no options; pass `VX.frame(rect, {fill: 1, sy: 540})` to frame edge to edge.

- (problem) `VX.layer(c, cam, h, fn)` scales the camera's ABSOLUTE position (CAM.layer), so a raised piece far from the world origin is displaced by ~3.5 % × h × cam.x (hundreds of px at x≈5000). Chunks with a large desk need parallax relative to the piece: `translate((piece.x-cam.x)*k*h, (piece.y-cam.y)*k*h)` inside `VX.world`. The problem chunk uses its own `lift()` helper for this.
