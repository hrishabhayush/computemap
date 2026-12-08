// Example chunk: the smallest working scene on the kit. Render:
//   cd engine && uv run --with playwright==1.63.0 python render.py --film films/_example --fps 30 --stills 0.5,2.5,5 --out /tmp/ex
window.PUNCH = 0;
window.FILM_DURATION = 6;                       // = chunk duration; frames = round(dur × 30)
window.SCENE_LIBS = ['films/_kit/vox.js', 'films/_example/example.js'];
window.ERAS = [{ id: '_example', dur: 6 }];
