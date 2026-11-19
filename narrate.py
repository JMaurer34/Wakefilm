"""Narration and the timing map the whole film is built on.

python3 narrate.py            -> AI stand-in voice (Kokoro, am_fenrir), one take per line
python3 narrate.py --human    -> uses recorded takes in vo_in/<id>.wav (one file per line) instead
Writes out/vo/<id>.wav, out/vo/timing.json, out/narration.wav (48 kHz) and timing.js.
"""
import json, pathlib, sys
import numpy as np
import soundfile as sf
from scipy.signal import resample_poly
HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from script import LINES, INTRO

VO = HERE / "out" / "vo"; VO.mkdir(parents=True, exist_ok=True)
SR = 48000; HUMAN = "--human" in sys.argv

def trim(x, sr, thresh=.01, pad=.04):
    e = np.convolve(np.abs(x), np.ones(int(.005 * sr)) / int(.005 * sr), 'same')
    idx = np.where(e > thresh * np.max(e) * 4)[0]
    if len(idx) == 0: return x
    return x[max(0, idx[0] - int(pad * sr)): min(len(x), idx[-1] + int(pad * 2 * sr))]

if not HUMAN:
    from kokoro_onnx import Kokoro
    k = Kokoro(str(HERE / "models/kokoro-v1.0.onnx"), str(HERE / "models/voices-v1.0.bin"))
    voice = .7 * k.get_voice_style("am_fenrir") + .3 * k.get_voice_style("am_puck")

FIX = [('lˈaɪvz', 'lˈɪvz')]          # pronunciation fixes: 'lives' as in 'Wake lives here'
timing, pieces, cur = [], [], INTRO
for lid, text, pause in LINES:
    if HUMAN:
        src = sorted((HERE / "vo_in").glob(f"{lid}.*"))[0]           # any format: wav, m4a, mp3...
        import subprocess, io
        raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(src), "-ac", "1", "-ar", str(SR), "-f", "wav", "-"], capture_output=True, check=True).stdout
        x, sr = sf.read(io.BytesIO(raw), dtype='float32')
    else:
        # sentence by sentence, each with its own small change of pace, joined with natural breaths
        import re
        parts = [p for p in re.split(r'(?<=[.?!])\s+', text) if p]
        base = 1.0 if lid[0] == "p" else 1.06
        segs = []
        for j, part in enumerate(parts):
            ph = k.tokenizer.phonemize(part, "en-us")
            for wrong, right in FIX: ph = ph.replace(wrong, right)
            y, sr = k.create(ph, voice=voice, speed=base * (1 + .025 * np.sin(j * 2.1 + len(lid))), lang="en-us", is_phonemes=True)
            y = trim(np.asarray(y, dtype=np.float32), sr); segs.append(y)
            if j < len(parts) - 1:
                gap = .34 if part.endswith('...') else .3 if part.endswith('?') else .26
                segs.append(np.zeros(int(gap * sr), dtype=np.float32))
        x = np.concatenate(segs)
    if sr != SR: x = resample_poly(x, SR, sr).astype(np.float32)
    x = trim(x, SR); x = x / (np.max(np.abs(x)) + 1e-9) * .9
    sf.write(VO / f"{lid}.wav", x, SR)
    d = len(x) / SR
    timing.append({"id": lid, "start": round(cur, 3), "end": round(cur + d, 3), "text": text})
    pieces.append((cur, x)); cur += d + pause
    print(f"{lid:4s} {cur - d - pause:6.2f}  {d:5.2f}  {text[:70]}")
total = cur
track = np.zeros(int(total * SR) + SR, dtype=np.float32)
for st, x in pieces: i = int(st * SR); track[i:i + len(x)] += x
sf.write(HERE / "out" / "narration.wav", track[:int(total * SR)], SR)
data = {"total": round(total, 2), "intro": INTRO, "lines": timing}
(VO / "timing.json").write_text(json.dumps(data, indent=1))
(HERE / "timing.js").write_text("window.TIMING = " + json.dumps(data) + ";\n")
print(f"total {total:.1f}s")
