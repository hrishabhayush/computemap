// QA-only twin of films/hook (same scene code): the three clips snap to a few preloaded stills because qa.py draws without the async frame loader.
window.HOOK_QA = true; window.PUNCH = 0; window.FILM_DURATION = 52.758;
window.SCENE_LIBS = ['films/_kit/vox.js', 'films/hook/hook.js'];
window.ERAS = [{ id: 'hook', dur: 52.758 }];
