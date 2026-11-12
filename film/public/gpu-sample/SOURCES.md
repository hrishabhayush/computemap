# GPU context sample

A separate 40-second review sample using the full existing playground `World`. It opens on the map, moves into the server and GPU, and places a highlighted photo above the existing component. It never renders the isolated `GpuPackage` scene. The four revised narration clips remain unchanged. The word-by-word answer and bottom captions are removed. The weights beat uses a separate transparent 3D heatmap beside the chip photograph, connected to HBM. On “numbers learned during training,” three cells expand to reveal their numerical values. Those same tiles then travel into the original compute die during the first read while the rest of the grid fades away. The chip photograph stays unobscured. The 54 illustrative cells use blue for negative weights, warm ochre for positive weights, and a neutral color near zero; they remain fixed during inference. The values are illustrative, not extracted from a model or the photographed hardware. The imagery changes with the topic: package overview, microscope view of the die, closer HBM view, then animated transfers across the package. During the explanation, the photo remains in the world: moving data pulses travel from its HBM stacks into the die, a light sweep marks calculation, and an output pulse leaves afterward. These phases share timing with the existing 3D model and its active label.

The shared film label overlay hides labels during camera travel, fades them in over 0.3 seconds after arrival, and briefly shows the child labels before retaining only the narrated part. GPU labels use compact positions around the package. Memory uses muted blue, compute uses green, and active leaders match their component color. HBM points to the front-left memory stack rather than the compute die; anchor heights follow the emphasis lift. Weight values use charcoal typography on enlarged cells; there is no large white text panel. Labels, anchor dots and leader lines also shrink with camera zoom and fade away on wide map views. This behavior also applies when the main film is next rendered; its script, scene sequence and existing MP4 are unchanged.

## Images

The photographs are by **Fritzchens Fritz**, released under **CC0 1.0**.

- `package.jpg`: https://commons.wikimedia.org/wiki/File:AMD@28nm@GCN_3th_gen@Fiji@Radeon_R9_Nano@SPMRC_REA0356A-1539_215-0862120_DSC04466_(29461603171).jpg
- `package-detail.jpg`: 1240×1120 crop of that image, starting at x=1750, y=940. Highlight coordinates use this exact crop.
- `die.jpg` (shown during the calculation explanation): https://commons.wikimedia.org/wiki/File:AMD@28nm@GCN_3th_gen@Fiji@Radeon_R9_Nano@SPMRC_REA0356A-1539_215-0862120_DSCx1_polysilicon@5x.jpg
- License: https://creativecommons.org/publicdomain/zero/1.0/

The photo depicts AMD Fiji (2015); credits are kept here rather than on screen. It shows four HBM stacks. The generic clay model shows six; package layouts vary. This historical photo identifies physical parts, not a specific present-day AI accelerator or visible stored model weights.

Photographs rise from their component anchors within the original server. The film uses its existing orthographic camera and clay world; only the initial orientation shows all part labels.

The heatmap is drawn locally with illustrative values. Visual reference: [IBM’s before/after training weight heatmaps](https://community.ibm.com/community/user/blogs/james-liam-finnie/2025/09/20/db2-ai-query-optimizer-improved-model-training). No IBM image or model data is embedded in the video.

## Narration and technical grounding

Four new clips use the project's Jessica Anne Bogart voice, generated with ElevenLabs after user authorization. Word timestamps drive the highlights and animation.

https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization/

Token generation **can** be limited by data movement. Workload, batching, model and hardware affect whether it is memory-bound. The animated photo highlights, read/compute sequence and particles are explanatory overlays, not photographed chip activity or a simulation of scheduling, tokenization, memory access or measured timing. Real GPUs overlap work; HBM also holds data besides weights. These simplifications keep the sample focused on the dependency between memory bandwidth and computation.

## Render

```sh
npx remotion render GPU-Context-Sample film/out/gpu-context-sample-v9-1080p.mp4 --crf=16 --jpeg-quality=95 --concurrency=4
```
