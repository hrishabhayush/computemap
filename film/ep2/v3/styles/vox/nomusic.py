# Makes _tmp/bed_nomusic.wav from bed.wav with RNNoise (speech kept, music suppressed). A stopgap: the exact fix is vo.wav + the clips' own sound.
#   uv run --with pyrnnoise --with soundfile --with "numpy<2" python nomusic.py   then   BED=_tmp/bed_nomusic.wav node assemble.mjs
import numpy as np, soundfile as sf, os
from pyrnnoise import RNNoise
here = os.path.dirname(os.path.abspath(__file__)); x, sr = sf.read(here + '/bed.wav')
outs = [fr for _, fr in RNNoise(sample_rate=sr).denoise_chunk((x * 32767).astype(np.int16).T)]
y = np.concatenate(outs, axis=1).T.astype(np.float32) / 32767
y = y[:len(x)] if len(y) >= len(x) else np.vstack([y, np.zeros((len(x) - len(y), y.shape[1]), np.float32)])
os.makedirs(here + '/_tmp', exist_ok=True); sf.write(here + '/_tmp/bed_nomusic.wav', y, sr, subtype='PCM_16'); print('wrote', y.shape)
