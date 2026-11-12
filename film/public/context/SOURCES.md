# AI Atlas film — picture and technical sources

Photography is presented as real-world context, not as a photograph of the exact modeled hardware. Images are resized, placed in perspective, and sometimes dimmed or highlighted. Credits accompany the film here rather than appearing on screen.

- **fiber.jpg** — [Fiber optic illuminated.jpg](https://commons.wikimedia.org/wiki/File:Fiber_optic_illuminated.jpg) by Hustvedt; [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0). A consumer optical cable, shown as context for light in fiber (replaced FibreAPC.JPG on 2026-11-10).
- **ont.jpg** — [Boitier-Fibre-Orange - IMG 6457.jpg](https://commons.wikimedia.org/wiki/File:Boitier-Fibre-Orange_-_IMG_6457.jpg) by Poudou99; [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0). Home fibre box (ONT), rear view with the green fibre port, shown at the ONT moment (replaced the Movistar wall-box photo on 2026-11-10).
- **wafer.jpg** — [12-inch silicon wafer.jpg](https://commons.wikimedia.org/wiki/File:12-inch_silicon_wafer.jpg) by Peellden; [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0).
- **racks.jpg** — [Rear of rack at NERSC data center - closeup.jpg](https://commons.wikimedia.org/wiki/File:Rear_of_rack_at_NERSC_data_center_-_closeup.jpg) by Derrick Coetzee from Berkeley, CA, USA; [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en).
- **board.jpg** — [Supermicro X10SLM+-LN4F server motherboard, oblique view from rear.jpg](https://commons.wikimedia.org/wiki/File:Supermicro_X10SLM%2B-LN4F_server_motherboard,_oblique_view_from_rear.jpg) by Phiarc; [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0).
- **transformer.jpg** — [Muurame electrical substation transformer.jpg](https://commons.wikimedia.org/wiki/File:Muurame_electrical_substation_transformer.jpg) by Antti Leppänen; [CC BY 4.0](https://creativecommons.org/licenses/by/4.0).
- **router.jpg** — [Linksys WRT54G.jpg](https://commons.wikimedia.org/wiki/File:Linksys_WRT54G.jpg) by User:Vidarlo ENWP; [CC BY-SA 3.0](http://creativecommons.org/licenses/by-sa/3.0/).
- **coldplate.jpg** — [NexXxos-XP Makro DSCF3762 (16426073950).jpg](https://commons.wikimedia.org/wiki/File:NexXxos-XP_Makro_DSCF3762_(16426073950).jpg) by Fritzchens Fritz from Berlin; [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en).
- **fiber-core.jpg** — [Macro close-up of an Optical fiber core.png](https://commons.wikimedia.org/wiki/File:Macro_close-up_of_an_Optical_fiber_core.png) by Dennis van Zuijlekom from Ermelo, The Netherlands; [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0).
- **dram.jpg** — [DDR4 DIMM 4GB -2133 IMGP5813 smial wp.jpg](https://commons.wikimedia.org/wiki/File:DDR4_DIMM_4GB_-2133_IMGP5813_smial_wp.jpg) by smial; [FAL](http://artlibre.org/licence/lal/en).

GPU photographs and microscope images: see [GPU sources](../gpu-sample/SOURCES.md).

## Technical references and illustration limits

- Electricity use: [IEA, Energy and AI — Energy demand from AI](https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai), published April 2025: approximately 415 TWh and 1.5% of global electricity consumption in 2024. These are dated worldwide data-center totals, not AI-only use.
- Token IDs were generated with OpenAI’s [tiktoken](https://github.com/openai/tiktoken), `cl100k_base`. Other models can use different tokenizers. Exact tokens and IDs are saved in `tokens.json`.
- The weight heatmap and numerical examples illustrate learned parameters; they are not extracted from a trained model. See the GPU source notes.
- Light pulses, coolant flow, wafer processing and data transfer timing are schematic animations, not measured simulations. The wafer detail is a crop of the source photograph.
