"""Wake product film: voice, score and sound design, mixed to -16 LUFS.

Voice: completely dry. Clean EQ (no parallel band copies, which smear phase), gentle de-essing,
smooth compression. No reverb anywhere on the voice.
Score (120 BPM): a bright, pulsing hook; the problem pulls into D minor with a heartbeat pulse and
a ticking clock; near silence on "a connection problem"; the full theme lands on "That's why we
built Wake" in D major and carries the rest, with a lighter section for "how it thinks", a lift
for the results and a resolve on the close.
Effects follow the picture: shards locking, decoding, whips, stamps, signals, merges, risers, hits.
python3 soundtrack.py [cues.json] -> out/film-mix.wav
"""
import json, math, pathlib, subprocess, sys
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve, lfilter

HERE = pathlib.Path(__file__).resolve().parent; OUT = HERE / "out"; SR = 48000
TM = json.loads((OUT / "vo" / "timing.json").read_text()); LN = {l["id"]: l for l in TM["lines"]}
DUR = TM["total"]; N = int(DUR * SR); t = np.arange(N) / SR; rng = np.random.default_rng(7)
def S(i): return LN[i]["start"]
def E(i): return LN[i]["end"]
def P(i, ph):
    l = LN[i]; k = l["text"].find(ph); assert k >= 0, (i, ph); return l["start"] + (l["end"] - l["start"]) * k / len(l["text"])
NOTE = {'C':0,'C#':1,'Db':1,'D':2,'D#':3,'Eb':3,'E':4,'F':5,'F#':6,'Gb':6,'G':7,'G#':8,'Ab':8,'A':9,'A#':10,'Bb':10,'B':11}
def hz(n): return 440 * 2 ** ((NOTE[n[:-1]] + 12 * (int(n[-1]) + 1) - 69) / 12)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def bp(x, a, b, o=2): return sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x)
def sm(x): x = np.clip(x, 0, 1); return x * x * (3 - 2 * x)
def biquad(x, kind, f, gdb, q=.8):
    A = 10 ** (gdb / 40); w = 2 * np.pi * f / SR; al = np.sin(w) / (2 * q); c = np.cos(w)
    if kind == 'peak': b = [1 + al * A, -2 * c, 1 - al * A]; a = [1 + al / A, -2 * c, 1 - al / A]
    elif kind == 'hs':
        sA = 2 * np.sqrt(A) * al
        b = [A * ((A + 1) + (A - 1) * c + sA), -2 * A * ((A - 1) + (A + 1) * c), A * ((A + 1) + (A - 1) * c - sA)]
        a = [(A + 1) - (A - 1) * c + sA, 2 * ((A - 1) - (A + 1) * c), (A + 1) - (A - 1) * c - sA]
    else:
        sA = 2 * np.sqrt(A) * al
        b = [A * ((A + 1) - (A - 1) * c + sA), 2 * A * ((A - 1) - (A + 1) * c), A * ((A + 1) - (A - 1) * c - sA)]
        a = [(A + 1) + (A - 1) * c + sA, -2 * ((A - 1) + (A + 1) * c), (A + 1) + (A - 1) * c - sA]
    return lfilter(np.array(b) / a[0], np.array(a) / a[0], x)
def env_follow(x, att, rel, win=.005):
    fr = max(1, int(win * SR)); e = np.sqrt(np.convolve(x ** 2, np.ones(fr) / fr, 'same')) + 1e-9
    hop = fr; ee = e[::hop]; o = np.zeros_like(ee); aa, rr = math.exp(-1 / (att / win)), math.exp(-1 / (rel / win))
    for i in range(1, len(ee)): a = aa if ee[i] > o[i - 1] else rr; o[i] = a * o[i - 1] + (1 - a) * ee[i]
    return np.interp(np.arange(len(x)), np.arange(len(ee)) * hop, o)

# ============================================================ VOICE (dry, crisp)
vo, vsr = sf.read(OUT / "narration.wav", dtype='float64'); assert vsr == SR
vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]
vo = hp(vo, 85, 4)
vo = biquad(vo, 'peak', 230, -2.0, 1.0)          # less boxiness
vo = biquad(vo, 'ls', 140, 1.5)                  # a little chest
vo = biquad(vo, 'peak', 3200, 2.0, .9)           # presence
vo = biquad(vo, 'hs', 8000, 1.5)                 # air
# de-ess: duck only the 5-9 kHz band when it spikes
sib = bp(vo, 5000, 9000); se = env_follow(sib, .002, .04); be = env_follow(vo, .005, .08)
ratio = np.clip(se / (be * .35 + 1e-6), 1, None); g = 1 / ratio ** .5
vo = vo - sib + sib * g
# smooth compression (3:1 above threshold), then gentle level riding
e = env_follow(vo, .008, .18); thr = np.percentile(e[e > 1e-3], 55)
gc = np.where(e > thr, (thr / np.maximum(e, 1e-9)) ** (2 / 3), 1.0); vo = vo * gc
vo = vo / np.max(np.abs(vo)) * .95
speak = np.clip(env_follow(vo, .05, .45, .01) / (np.percentile(env_follow(vo, .05, .45, .01), 97) + 1e-9) * 1.4, 0, 1)

# ============================================================ helpers
mus = np.zeros((N, 2)); fx = np.zeros((N, 2))
def put(buf, sig, at, pan=.5, g=1.):
    i0 = int(round(at * SR))
    if i0 >= N or len(sig) == 0: return
    if i0 < 0: sig = sig[-i0:]; i0 = 0
    L = min(N - i0, len(sig)); s = sig[:L] * g
    if s.ndim == 1: buf[i0:i0 + L, 0] += s * math.sqrt(1 - pan); buf[i0:i0 + L, 1] += s * math.sqrt(pan)
    else: buf[i0:i0 + L] += s
NZ = rng.standard_normal(SR * 8)
def nz(L, off=0): return NZ[off:off + L] if off + L <= len(NZ) else rng.standard_normal(L)
def tt_(d): return np.arange(int(d * SR)) / SR
def adsr(L, a, r):
    e = np.ones(L); A = max(1, int(a * SR)); R = max(1, int(r * SR)); e[:A] = np.linspace(0, 1, A); e[-R:] *= np.linspace(1, 0, R); return e

# ---- instruments
def pluck(f, g=1., d=.45, bright=4500):
    tt = tt_(d); x = np.zeros(len(tt))
    for h in range(1, 9): x += (1 / h ** 1.2) * np.sin(2 * np.pi * f * h * tt + h) * np.exp(-tt * (5 + 3.5 * h))
    x += .5 * np.sin(2 * np.pi * f * 1.004 * tt) * np.exp(-tt * 6)
    return lp(x * np.minimum(1, tt / .002), bright) * g
def piano(f, g=1., d=2.6):
    tt = tt_(d); x = np.zeros(len(tt))
    for h, a in zip(range(1, 8), [1, .55, .3, .2, .12, .08, .05]):
        fh = f * h * (1 + .0004 * h * h); x += a * np.sin(2 * np.pi * fh * tt) * np.exp(-tt * (1.1 + .9 * h))
    x += .25 * bp(nz(len(tt), 1000), 2000, 6000) * np.exp(-tt * 60)
    return x * np.minimum(1, tt / .003) * adsr(len(tt), .001, .3) * g
def pad(notes, d, g=1., bright=2200, det=.006):
    tt = tt_(d); x = np.zeros((len(tt), 2))
    for n in notes:
        f = hz(n)
        for k, dd in enumerate((-det, 0, det)):
            ph = rng.uniform(0, 6.28); sw = np.zeros(len(tt))
            for h in range(1, 7): sw += (1 / h) * np.sin(2 * np.pi * f * (1 + dd) * h * tt + ph * h)
            pan = [.2, .5, .8][k]; x[:, 0] += sw * math.sqrt(1 - pan); x[:, 1] += sw * math.sqrt(pan)
    x[:, 0] = lp(x[:, 0], bright); x[:, 1] = lp(x[:, 1], bright)
    return x * (adsr(len(tt), min(1.2, d * .3), min(1.5, d * .4)) * g / len(notes))[:, None]
def sub(f, d, g=1.):
    tt = tt_(d); return np.sin(2 * np.pi * f * tt) * adsr(len(tt), .02, .2) * g
def kick(g=1., punch=1.):
    tt = tt_(.5); f = 44 + 120 * punch * np.exp(-tt * 34)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 7.5) + .18 * bp(nz(len(tt)), 1500, 5000) * np.exp(-tt * 200)) * g
def heart(g=1.):
    tt = tt_(.45); f = 40 + 30 * np.exp(-tt * 20); return lp(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9), 300) * g
def clap(g=1.):
    tt = tt_(.35); e = np.zeros(len(tt))
    for d in (0, .009, .019, .028): e += np.exp(-np.clip(tt - d, 0, None) * 55) * (tt >= d)
    return bp(nz(len(tt), 2 * SR), 1000, 6000) * e * .45 * g
def hat(g=1., op=False):
    tt = tt_(.25 if op else .06); return hp(nz(len(tt), 3 * SR), 8000, 4) * np.exp(-tt * (16 if op else 85)) * g
def tick(g=1., f=3200):
    tt = tt_(.04); return (np.sin(2 * np.pi * f * tt) * np.exp(-tt * 220) + .4 * hp(nz(len(tt)), 6000) * np.exp(-tt * 300)) * g
def boom(g=1., d=2.5, f0=34):
    tt = tt_(d); f = f0 + 70 * np.exp(-tt * 14)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 1.8) + .35 * lp(nz(len(tt), 4 * SR), 500) * np.exp(-tt * 4)) * g
def impact(g=1., d=3.):
    tt = tt_(d); body = boom(1, d, 30); crack = hp(nz(len(tt), 5 * SR), 2500) * np.exp(-tt * 14) * .5
    tail = bp(nz(len(tt), 6 * SR), 300, 4000) * np.exp(-tt * 1.6) * .18
    return (body + crack + tail) * g
def riser(d, g=1., f0=200, f1=2400):
    tt = tt_(d); p = tt / d; f = f0 * (f1 / f0) ** (p ** 1.6)
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * .3 + np.sin(2 * np.pi * np.cumsum(f * 1.5) / SR) * .15
    noise = np.zeros(len(tt)); seg = len(tt) // 6
    for k in range(6):
        a, b = 300 + k * 900, 1200 + k * 1500
        noise[k * seg:(k + 1) * seg + 1 if k < 5 else len(tt)] = bp(nz(len(tt), 7 * SR), a, b)[k * seg:(k + 1) * seg + 1 if k < 5 else len(tt)]
    return (tone + noise * .6) * p ** 2.4 * sm((d - tt) / .03) * g
def revcym(d, g=1.):
    tt = tt_(d); p = tt / d; return hp(nz(len(tt), 2 * SR), 3000) * p ** 3 * sm((d - tt) / .02) * g
def whoosh(d=.5, g=1., up=True):
    tt = tt_(d); p = tt / d; o = np.zeros(len(tt))
    for b, (lo, hi) in enumerate([(150, 450), (450, 1200), (1200, 3000), (3000, 7000), (7000, 14000)]):
        c = (b + .5) / 5; c = c if up else 1 - c; o += bp(nz(len(tt), b * SR // 2), lo, hi) * np.exp(-((p - c) / .3) ** 2)
    return o * np.sin(np.pi * p) ** 1.4 * g
def whip(g=1.):
    tt = tt_(.32); p = tt / .32; f = 300 + 2500 * np.sin(np.pi * p) ** 2
    return (bp(nz(len(tt), 3000), 800, 6000) * np.sin(np.pi * p) ** 3 * .9 + .2 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * p) ** 4) * g
def pop(g=1., f0=650):
    tt = tt_(.1); f = f0 + 800 * (1 - np.exp(-tt * 60)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 40) * np.minimum(1, tt / .001) * g
def thud(g=1.):
    tt = tt_(.3); return (np.sin(2 * np.pi * 120 * tt) * np.exp(-tt * 24) + lp(nz(len(tt), 9000), 1200) * np.exp(-tt * 35) * .8 + .3 * bp(nz(len(tt), 99), 2000, 5000) * np.exp(-tt * 80)) * g
def glitch(d=.4, g=1.):
    tt = tt_(d); o = np.zeros(len(tt)); k = 0
    while k < len(tt):
        L = int(rng.uniform(.008, .03) * SR); f = rng.choice([800, 1200, 1800, 2600, 3400]) * rng.uniform(.9, 1.1)
        seg = np.sin(2 * np.pi * f * np.arange(min(L, len(tt) - k)) / SR) * (rng.random() > .35)
        o[k:k + len(seg)] = seg; k += L
    return o * np.exp(-tt * 3) * .5 * g
def shimmer(f, d=2., g=1.):
    tt = tt_(d); x = np.zeros(len(tt))
    for k, m in enumerate([1, 1.5, 2, 3, 4]):
        x += np.sin(2 * np.pi * f * m * tt + k) * np.exp(-tt * (1.2 + k * .6)) / (k + 1)
    return x * (.6 + .4 * np.sin(2 * np.pi * 7 * tt)) * np.minimum(1, tt / .01) * g
def blip(f=1400, g=1.):
    tt = tt_(.12); return np.sin(2 * np.pi * f * tt) * np.exp(-tt * 35) * np.minimum(1, tt / .002) * g
def key(g=1.):
    tt = tt_(.03); return (bp(nz(len(tt), int(rng.uniform(0, 5) * SR)), 1800, 7000) * np.exp(-tt * 260) + .2 * np.sin(2 * np.pi * 900 * tt) * np.exp(-tt * 200)) * g

# ============================================================ SCORE AND SOUND DESIGN (mirrors the picture files)
SP = 1.2
T_SURGE, T_LOCK = 2.4 / SP, 4.3 / SP; T_WORD = T_LOCK + .38
T_FLY = S('o1') - 1.05; RING0 = T_FLY + .45
SIG0 = S('o1') - .75; SIG1 = E('o1') - .3; D0 = P('o2', 'only about'); DK = P('o2', 'go dark')
T_RUSH = P('o3', 'trouble starts') + .35; T_GAP = T_RUSH + .45; T_CON = P('p6b', 'read every') - .2
L_W = E('w1') + .05; T_DIVE2 = S('k1') - .55; T_OPEN = S('d1') - .6; T_PRO = S('s1') - .45
T_CHG = S('v1') - .1; T_ONE = S('v1b') - .35; T_CTA = S('n1') - .4; SEA_END = S('c2') + .35 - T_LOCK
DUR_ = TM['total']
BPM = 112; B = 60 / BPM; BAR = 4 * B
def sea_design(o, mir=1):          # the title and the close share this
    L = int((T_FLY if o == 0 else 9) * SR) + SR; tt = np.arange(L) / SR
    air = np.stack([lp(bp(rng.standard_normal(L), 200, 2400), 1600), lp(bp(rng.standard_normal(L), 200, 2400), 1600)], 1)
    swell = (.55 + .45 * np.sin(2 * np.pi * .23 * tt)) * sm(tt / 1.6) * (sm((T_FLY + .4 - tt) / 1.2) if o == 0 else sm((9 - tt) / 2.5))
    put(fx, air * (swell * .09)[:, None], o)
    put(fx, sub(36.7, T_SURGE + .5, .35) * sm(tt[:int((T_SURGE + .5) * SR)] / 1.2), o)
    Lp = int(2.4 * SR); tp = np.arange(Lp) / SR + .2; dop = 1 + .22 * np.tanh((1.75 - tp) * 2.4)
    ph = 2 * np.pi * np.cumsum(180 * dop) / SR; amp = np.exp(-((tp - 1.75) / .5) ** 2)
    tone = (np.sin(ph) * .5 + np.sin(ph * 2.01) * .25 + lp(rng.standard_normal(Lp), 3000) * .25) * amp
    pan = np.clip((2.4 - tp) / 1.6, .1, .9) if mir == 1 else np.clip(1 - (2.4 - tp) / 1.6, .1, .9)
    put(fx, np.stack([tone * np.sqrt(1 - pan), tone * np.sqrt(pan)], 1) * .35, o + .2)
    put(fx, whoosh(1.0, .35, True), o + 1.3, .4)
    put(fx, riser(T_LOCK - T_SURGE + .05, .6, 300, 3600), o + T_SURGE)
    for i in range(140):
        x0 = T_SURGE + .1 + (T_LOCK - T_SURGE - .1) * (i / 140) ** .7
        put(fx, tick(.025 * (.5 + rng.random()), rng.uniform(3000, 6000)), o + x0 + rng.normal(0, .01), rng.uniform(.2, .8))
    put(fx, revcym(1.0, .25), o + T_LOCK - 1.0); put(fx, impact(1.0, 3.5), o + T_LOCK)
    put(fx, shimmer(hz('D6'), 2.6, .09), o + T_LOCK + .02, .35); put(fx, shimmer(hz('A6'), 2.4, .07), o + T_LOCK + .1, .65)
    put(fx, whoosh(.9, .15, True), o + T_LOCK + .2, .2)
    for i in range(4): put(fx, whoosh(.35, .06, True), o + T_WORD + i * .07, .4 + .07 * i)
    for i in range(24): put(fx, tick(.045, 2400 + 70 * (i % 7)), o + T_WORD + .45 + i * .042, .35 + .3 * ((i * .37) % 1))
# ---- 1. title
DL = 2.0; DW = DL + .38                   # the title: dots gather into the mark
Ld = int((DL + 1) * SR); td = np.arange(Ld) / SR
air = np.stack([lp(bp(rng.standard_normal(Ld), 300, 3000), 2400), lp(bp(rng.standard_normal(Ld), 300, 3000), 2400)], 1)
put(fx, air * (sm(td / .5) * sm((DL + .2 - td) / .3) * .05)[:, None], 0)
put(fx, sub(36.7, DL + .3, .3) * sm(td[:int((DL + .3) * SR)] / .8), 0)
for i in range(120): put(fx, tick(.022 * (.5 + rng.random()), rng.uniform(3200, 6500)), .1 + 1.9 * (i / 120) ** .8 + rng.normal(0, .01), rng.uniform(.15, .85))
put(fx, riser(DL - .45, .5, 300, 3600), .45); put(fx, revcym(.8, .25), DL - .8)
put(fx, impact(1.0, 3.5), DL); put(fx, shimmer(hz('D6'), 2.6, .09), DL + .02, .35); put(fx, shimmer(hz('A6'), 2.4, .07), DL + .1, .65)
put(fx, whoosh(.9, .15, True), DL + .2, .2)
for i in range(4): put(fx, whoosh(.35, .06, True), DW + i * .07, .4 + .07 * i)
for i in range(22): put(fx, tick(.045, 2400 + 70 * (i % 7)), DW + .4 + i * .041, .35 + .3 * ((i * .37) % 1))
put(mus, pad(['D3', 'A3', 'E4', 'F#4', 'A4'], T_FLY - DL + .8, .22, 3200), DL - .02)
put(fx, pluck(hz('A5'), .12, 1.2), DW + .9, .6)
put(fx, revcym(.8, .35), T_FLY - .05); put(fx, whoosh(.9, .4, True), T_FLY - .1)
put(fx, boom(.8, 3.0, 30), RING0); put(fx, impact(.4, 2.5), RING0)

# ---- the rhythm section, section by section
UP = [['D3', 'A3', 'F#4', 'E5'], ['B2', 'F#3', 'D4', 'A4'], ['G2', 'D3', 'B3', 'F#4'], ['A2', 'E3', 'C#4', 'A4']]
DN = [['D3', 'A3', 'F4', 'C5'], ['Bb2', 'F3', 'D4', 'A4'], ['G2', 'D3', 'Bb3', 'F4'], ['A2', 'E3', 'C#4', 'G4']]
SECT = [(0, 'title'), (RING0, 'ring'), (D0 - .1, 'hush'), (T_GAP, 'prob'), (S('p7') + .1, 'void'), (L_W, 'hit'), (S('w2') - .2, 'wake'), (T_DIVE2 + .5, 'think'),
        (T_OPEN, 'act'), (T_CHG - .2, 'lift'), (T_CTA, 'cta'), (SEA_END + .6, 'end')]
def sec(x):
    s = 'title'
    for a, n in SECT:
        if x >= a: s = n
    return s
k = 0; GRID0 = RING0
while True:
    x = GRID0 + k * B / 4
    if x > DUR_: break
    s = sec(x); p16 = k % 16; bar = k // 16; prog = DN if s in ('prob', 'hush') else UP; ch = prog[(bar // 2) % 4]; xs = x + (.012 if p16 % 2 else 0)
    if s in ('ring', 'wake', 'act', 'lift'):
        full = s in ('act', 'lift') or (s == 'wake' and x > S('w2') + 1.5) or (s == 'ring' and x > S('o1') + 1)
        if p16 % 4 == 0: put(mus, kick(.48 if s != 'lift' else .55, .8), xs)
        if p16 in (4, 12) and full: put(mus, clap(.17), xs, .55)
        if p16 % 2 == 0: put(mus, hat(.05 + .025 * (p16 % 4 == 2)), xs, .65)
        if p16 % 4 == 2 and s in ('act', 'lift'): put(mus, hat(.035, True), xs, .35)
        if p16 % 2 == 0: put(mus, pluck(hz(ch[1 + [0, 2, 1, 2][(k // 2) % 4]]) * 2, .15 if s != 'lift' else .19, .38, 5200 if s != 'lift' else 6200), xs, .3 + .4 * ((k // 2) % 2))
        if p16 in (0, 6, 10): put(mus, pluck(hz(ch[0]), .36, .5, 900), xs)
        if p16 == 0 and bar % 2 == 0: put(mus, pad(ch, BAR * 2 + .4, .07, 2400), xs - .05); put(mus, sub(hz(ch[0]) / 2, BAR * 2 - .1, .26), xs)
        if s == 'lift' and p16 == 0: put(mus, piano(hz(ch[3]) * 2, .14), xs, .6)
    elif s == 'think':
        if p16 % 8 == 0: put(mus, kick(.38, .6), xs)
        if p16 % 2 == 0: put(mus, pluck(hz(ch[1 + [0, 2, 1, 2][(k // 2) % 4]]) * 2, .13, .5, 3800), xs, .25 + .5 * ((k // 2) % 2))
        if p16 % 4 == 2: put(mus, hat(.06), xs, .6)
        if p16 == 0 and bar % 2 == 0: put(mus, pad(ch, BAR * 2 + .4, .07, 2000), xs - .05); put(mus, sub(hz(ch[0]) / 2, BAR * 2 - .1, .22), xs)
    elif s == 'prob':
        if p16 in (0, 3): put(mus, heart(.6 if p16 == 0 else .38), xs)
        if p16 % 4 == 0: put(mus, tick(.07, 2600 if p16 % 8 else 3400), xs, .6)
        if p16 % 4 == 2 and x > S('p2'): put(mus, pluck(hz(ch[2 + (k // 4) % 2]), .1, .55, 2400), xs, .3 + .4 * ((k // 4) % 2))
        if p16 == 0 and bar % 2 == 0: put(mus, pad(ch, BAR * 2 + .4, .09, 1500), xs - .05); put(mus, sub(hz(ch[0]) / 2, BAR * 2 - .1, .3), xs)
        if x > S('p5') and p16 in (4, 12): put(mus, clap(.14), xs, .5)
    elif s == 'cta':
        if p16 % 8 == 0: put(mus, kick(.45, .7), xs)
        if p16 % 2 == 0: put(mus, pluck(hz(ch[1 + [0, 2, 1, 2][(k // 2) % 4]]) * 2, .2, .45, 4800), xs, .3 + .4 * ((k // 2) % 2))
        if p16 % 4 == 2: put(mus, hat(.07), xs, .65)
        if p16 == 0 and bar % 2 == 0: put(mus, pad(ch, BAR * 2 + .4, .14, 2800), xs - .05); put(mus, sub(hz(ch[0]) / 2, BAR * 2 - .1, .26), xs)
        if p16 == 0: put(mus, piano(hz(ch[3]) * 2, .1, 2.2), xs, .6)
    k += 1
# sections with no grid
put(mus, pad(['D2', 'A2', 'D#3', 'A3'], T_GAP - D0 + 1.2, .3, 900, .012), D0 - .1); put(mus, sub(hz('D1'), T_GAP - D0, .4), D0 - .1)
for i in range(int((T_GAP - DK) / (B * 2))): put(fx, heart(.5), DK + .2 + i * B * 2); put(fx, heart(.3), DK + .2 + i * B * 2 + .28)
put(mus, pad(['D2', 'A2', 'F3', 'A3'], L_W - S('p7') + .5, .25, 900, .012), S('p7') + .1)
for i, n in enumerate(['A4', 'F4', 'D4']): put(mus, piano(hz(n), .18, 3.0), S('p7') + .3 + i * 1.1, .45)

CH = ['D5', 'E5', 'F#5', 'A5', 'B5']
# ---- 1b. the signals pour in, then nine in ten go dark
Ls = int((D0 - SIG0 + 1) * SR); ts_ = np.arange(Ls) / SR
air = np.stack([lp(bp(rng.standard_normal(Ls), 400, 5000), 3000), lp(bp(rng.standard_normal(Ls), 400, 5000), 3000)], 1)
put(fx, air * (sm(ts_ / 2.5) * sm((D0 - SIG0 + .4 - ts_) / .5) * .06)[:, None], SIG0)
for i in range(320):
    u = (i + rng.random()) / 320; x0 = SIG0 + (SIG1 - SIG0) * u ** .62 + 1.0
    put(fx, tick(.018 * (.4 + rng.random()), rng.uniform(2600, 7000)), x0, rng.uniform(.1, .9))
c0 = SIG0 + .9; c1 = D0 - 1.9
for k_ in range(36):
    x0 = c0 + (c1 - c0) * k_ / 35; put(fx, pop(.07, 620 + 45 * (k_ % 5)), x0 + .05, .15 + .7 * ((k_ * .618) % 1))
put(fx, whoosh(1.8, .4, False), D0 - .15, .5); put(fx, sub(hz('D1'), 2.4, .35), D0); put(fx, thud(.45), D0 + .1)
put(fx, impact(.3, 2.0), D0 + .4); put(fx, shimmer(hz('A5'), 1.6, .05), D0 + .45, .5)
put(fx, boom(.45, 3.0), DK); put(fx, shimmer(hz('D5'), 2.4, .025), DK + .3, .7)
put(fx, riser(.9, .4, 300, 2600), T_RUSH - .4); put(fx, whoosh(.8, .45, True), T_RUSH); put(fx, impact(.55, 2.5), T_RUSH + .5)

# ---- 2. the problem
for w in (2, 4, 5):
    tIn = S('p2') + .6 + (E('p2') - .8 - S('p2')) * ((w - .55) / 5.2); put(fx, pop(.22, 620 + 60 * w), tIn, .3 + .08 * w); put(fx, blip(880 + 60 * w, .07), tIn + .1, .3 + .08 * w)
put(fx, pop(.18, 520), S('p2') + .1, .5)
sb = P('p1', 'space between'); put(fx, shimmer(hz('A4'), 1.4, .03), sb, .5)
for i in range(3): put(fx, tick(.06, 1800), P('p3', 'Each team') + i * .35, .3 + .2 * i)
tog = P('p4', 'together'); about = P('p4', 'adds up')
put(fx, whoosh(.9, .3, True), tog - .55); put(fx, riser(about - tog + .3, .25, 300, 2000), tog - .2)
for i in range(3): put(fx, blip(660 + 110 * i, .1), tog + .1 + i * .12, .3 + .2 * i)
put(fx, impact(.75, 3.0), about - .1); put(fx, boom(.4, 2.5), about - .1)
for i in range(18): put(fx, tick(.045, 2800), about + i * .07 * (1 + i * .03), .5)
put(fx, whoosh(1.8, .35, False), S('p5') + .2, .5); put(fx, sub(hz('D1'), 2.0, .25), S('p5') + .2)
for i in range(12): put(fx, pop(.09, 500 + 40 * i), S('p5') + .9 + i * .12, .15 + .06 * i)
for i in range(60): u_ = (i + rng.random()) / 60; put(fx, blip(rng.uniform(700, 1400), .025 + .02 * u_), S('p5') + 2.2 + (E('p5') + .2 - S('p5') - 2.2) * u_ ** .8, rng.uniform(.1, .9))
put(fx, whoosh(.9, .3, True), S('p6') + .2, .5); put(fx, thud(.45), S('p6') + 1.0); put(fx, boom(.5, 2.0), S('p6') + 1.0)
for i in range(4): put(fx, tick(.07, 1500), P('p6', 'shows up') + i * .22, .55)
put(fx, whoosh(1.2, .25, False), T_CON - .1, .5)
# ---- 2b. the job nobody can do
JC = P('p6b', 'connect all'); JW = P('p6b', 'play out'); JD = P('p6b', '24 hours a day'); J7 = S('p7')
for i in range(18): put(fx, pop(.12, 520 + 37 * (i % 9)), T_CON + .05 + i * .065 + .12, .15 + .7 * ((i * .618) % 1))
put(fx, riser(JD - JC + .4, .3, 250, 2600), JC - .2)
for i in range(90):
    x0 = JC + (J7 - JC) * (i / 90) ** .85; put(fx, tick(.02 + .025 * (i / 90), rng.uniform(2200, 4200)), x0 + rng.normal(0, .02), rng.uniform(.2, .8))
for k_ in range(10): put(fx, blip(523.25 + 30 * (k_ % 4), .06), JW - .1 + k_ * .13, .2 + .06 * k_)
for d_ in range(7): x0 = JD - .05 + (J7 + .55 - JD + .05) * d_ / 7; put(fx, thud(.22 + .03 * d_), x0); put(fx, tick(.08, 1600), x0, .5)
put(fx, whoosh(1.4, .4, False), J7 + .05, .5); put(fx, sub(hz('D1'), 2.0, .35), J7 + .2); put(fx, shimmer(hz('D5'), 2.2, .03), J7 + .6, .5)

# ---- 3. Wake
CM0 = S('w1') - 1.05; CM1 = S('w1') + .2
Lc = int((CM1 - CM0 + .4) * SR); tc = np.arange(Lc) / SR; pc = np.clip(tc / (CM1 - CM0), 0, 1)
cw = whoosh(CM1 - CM0 + .4, .55, True); cpan = np.clip(.05 + .9 * pc, 0, 1)
put(fx, np.stack([cw * np.sqrt(1 - cpan), cw * np.sqrt(cpan)], 1), CM0)                      # the comet crosses left to right
put(fx, riser(L_W - S('w1') + .2, .4, 300, 3600), S('w1') - .1); put(fx, shimmer(hz('A5'), 1.4, .05), S('w1') + .1, .5)
put(fx, revcym(1.1, .35), L_W - 1.1); put(fx, impact(1.0, 3.5), L_W)
put(mus, pad(['D3', 'A3', 'F#4', 'A4', 'E5'], 4.5, .2, 3600), L_W)
for i, n in enumerate(['D6', 'A6', 'F#6']): put(fx, shimmer(hz(n), 2.5, .06), L_W + .05 + i * .07, .3 + .2 * i)
put(fx, whoosh(.8, .2, True), S('w2') - .1, .5)
for i in range(5): put(fx, pop(.12, 600 + 60 * i), S('w2') + .55 + i * .08, .2 + .15 * i)
conn, reads, betw = P('w2', 'plugs into'), P('w2', 'reads every'), P('w2', 'including')
for i in range(5): put(fx, blip(hz(CH[i]) * 2, .1), conn + .5 + i * .1, .2 + .15 * i)
for i in range(70): put(fx, tick(.025, 2900 * rng.uniform(.95, 1.05)), reads + (betw + 1.2 - reads) * (i / 70) ** 1.3, .35 + .3 * rng.random())
for i in range(4): put(fx, shimmer(hz('A5') * (1 + i * .12), .9, .035), betw + i * .1, .25 + .17 * i)
put(fx, whoosh(1.0, .2, True), betw + .5, .5)
put(fx, riser(.6, .35, 400, 3000), T_DIVE2); put(fx, impact(.4, 2.0), T_DIVE2 + .55); put(fx, shimmer(hz('D6'), 1.8, .05), T_DIVE2 + .55)

# ---- 4. how it thinks
for x in [S('k1') + .2, P('k2', 'so the moment') - .1, S('k3') - .1, P('k3', 'works out') - .1, P('k3', 'and ranks') - .2, S('k4') - .1]: put(fx, whoosh(.4, .12, True), x - .1, .2); put(fx, tick(.07, 2200), x + .2, .2)
put(fx, shimmer(hz('A5'), 2.2, .035), S('k2'), .4)
dr = P('k2', 'drifts'); put(fx, blip(1320, .14), dr + .1); put(fx, blip(990, .12), dr + .22)
a3 = S('k3'); put(fx, whoosh(1.4, .25, True), a3 - .2, .2)
for i in range(3): put(fx, pop(.15, 760 + 120 * i), a3 + .4 + i * .7, [.4, .65, .4][i])
wo = P('k3', 'works out'); put(fx, thud(.3), wo - .5); put(fx, shimmer(hz('F#5'), 1.6, .05), wo - .45, .7)
for i in range(26): put(fx, tick(.04, 3100), wo + .5 + (P('k3', 'and ranks') - wo - .5) * (i / 26) ** 1.3, .5)
rk = P('k3', 'ranks it'); put(fx, whip(.22), rk - .05, .5); put(fx, blip(1568, .14), rk + .55, .5)
put(fx, whoosh(.8, .25, True), S('k4') - .05, .6); put(fx, blip(1318.5, .16), S('k4') + .65, .6); put(fx, blip(1975.5, .14), S('k4') + .78, .6)

# ---- 5. the product
put(fx, whoosh(.8, .3, True), T_OPEN - .05); put(fx, impact(.3, 1.6), T_OPEN + .65)
for i in range(3): put(fx, pop(.12, 700 + 110 * i), S('d1') + .15 + i * .25, .4)
put(fx, riser(.8, .12, 500, 2000), S('d2') - .2, .4)
fw = P('d2', 'first week'); put(fx, blip(1174.7, .13), fw, .3)
ex = P('d2', 'exactly what')
for i in range(3): put(fx, blip(hz(CH[i]) * 2, .13), ex + .15 + i * .35, .7)
for x in (S('d3') - .15, P('d3', 'operations') - .25): put(fx, whoosh(.55, .28, True), x, .6); put(fx, thud(.15), x + .45, .5)
put(fx, whoosh(.7, .25, False), P('d3', 'start their') - .4, .5)
put(fx, whoosh(.6, .22, True), S('d4') - .25, .5); TQ = P('d4', 'context') - .3
Q = 'Why did margin dip on product line B last month?'
for i in range(len(Q)):
    if Q[i] != ' ' or rng.random() < .4: put(fx, key(.22 * rng.uniform(.6, 1)), TQ + .05 + 1.15 * i / len(Q) + rng.normal(0, .006), .45 + rng.uniform(-.06, .06))
put(fx, key(.35), TQ + 1.25, .45); put(fx, shimmer(hz('A5'), 1.8, .045), TQ + 1.4, .5)
for i in range(2): put(fx, blip(880 + 220 * i, .1), TQ + 2.3 + i * .2, .4)
put(fx, pop(.14, 900), TQ + 2.65, .7)
put(fx, whoosh(.6, .22, False), T_PRO - .8, .5); put(fx, whoosh(1.2, .3, False), T_PRO, .4); put(fx, thud(.25), T_PRO + .65); put(fx, shimmer(hz('D6'), 1.6, .05), T_PRO + .7)
T_OUT = P('s1', 'Inside your company') - .25; T_HUB = P('s2', 'Wake Pro') - .35; T_SUM = P('s2', 'see your entire') - .2
put(fx, shimmer(hz('A5'), 1.4, .04), T_PRO + 1.0, .5)
put(fx, whoosh(2.8, .32, False), T_OUT, .5); put(fx, sub(hz('D1'), 2.8, .2), T_OUT)
for i in range(22): put(fx, tick(.04, 2600 + 90 * (i % 6)), T_OUT + .4 + 1.6 * (i / 22) ** 1.2 + rng.normal(0, .01), rng.uniform(.15, .85))
for i in range(3): put(fx, pop(.18, 600 + 120 * i), T_HUB + i * .15, [.2, .5, .8][i]); put(fx, thud(.18), T_HUB + i * .15 + .05, [.2, .5, .8][i])
put(fx, riser(1.0, .2, 400, 2600), T_HUB); put(fx, shimmer(hz('D6'), 2.0, .06), T_HUB + .9)
for i in range(20): put(fx, tick(.03, 3000 + 60 * (i % 5)), T_HUB + .35 + .9 * i / 20, rng.uniform(.2, .8))
put(fx, whoosh(.6, .2, True), T_SUM - .1, .5); put(fx, blip(1318.5, .12), T_SUM + .3, .5); put(fx, blip(1760, .1), T_SUM + .42, .5)

# ---- 6. what changes
put(fx, whoosh(.7, .25, True), T_CHG - .1); put(fx, blip(1760, .14), T_CHG + .3, .3)
put(fx, riser(P('v1', 'not quarters') + .3 - S('v1') - .9, .2, 300, 2000), S('v1') + .9, .5); put(fx, whoosh(1.4, .3, False), S('v1') + 1.0, .6)
put(fx, impact(.35, 2.0), P('v1', 'not quarters') + .1)
for i in range(5): put(fx, whoosh(.5, .12, True), T_ONE + i * .05, .1 + .2 * i)
put(fx, thud(.3), T_ONE + .65); put(fx, shimmer(hz('D6'), 2.0, .06), T_ONE + .7)
for i in range(5): put(fx, blip(hz(CH[i]) * 2, .1), T_ONE + .65 + i * .12, .2 + .15 * i)
T_DB = S('v2') - .1; T_TOOL = P('v2', 'Wake works inside') - .3; T_SMART = P('v2', 'smarter') - .2
put(fx, whoosh(.6, .22, False), T_DB - .2, .5)
for k_ in range(4): put(fx, pop(.13, 480 + 50 * k_), T_DB + k_ * .2 + .1, .3 + .13 * k_)
FOLD = P('v2', 'Wake works') - .75; put(fx, whoosh(.7, .3, False), FOLD - .05, .5); put(fx, thud(.25), FOLD + .4)
put(fx, shimmer(hz('A5'), 1.4, .05), FOLD + .4, .5); put(fx, riser(.9, .12, 600, 3000), FOLD + .3)
TF_ = lambda i: T_TOOL + (T_SMART - T_TOOL) * [.24, .55, .86][i]
for i in range(3): put(fx, whoosh(.5, .16, True), TF_(i) - .65, .3 + .2 * i); put(fx, blip(hz(CH[i]) * 2, .1), TF_(i) + .05, .25 + .25 * i)
put(fx, whoosh(.8, .25, True), T_TOOL - .1, .5)
for i in range(3): put(fx, pop(.13, 700 + 110 * i), T_TOOL + .2 + i * .14, .2 + .3 * i); put(fx, blip(hz(CH[i]) * 2, .12), T_SMART + .1 + i * .2, .2 + .3 * i)
put(fx, shimmer(hz('D6'), 1.8, .05), T_SMART + .5, .5)
# ---- 7. next steps
put(fx, whoosh(.9, .3, True), T_CTA); put(fx, blip(1318.5, .12), S('n1') - .1, .5)
for i in range(3): put(fx, pop(.13, 700 + 120 * i), T_CTA + .3 + i * .15, .25 + .25 * i)
vv = lambda i: S(['n2', 'n3', 'n4'][i]) - .25; OVT = E('n4') + .35
for i in range(3): put(fx, whoosh(.7, .22, True), vv(i) - .05, .3 + .2 * i); put(fx, blip(hz(CH[i]) * 2, .1), vv(i) + .5, .3 + .2 * i)
for i in range(30): put(fx, tick(.022, 2400), vv(0) + .5 + (E('n2') - vv(0) - .5) * i / 30, .3)
put(fx, blip(1174.7, .13), vv(1) + 1.4, .5)
for k2 in range(3): put(fx, blip(hz(CH[k2]) * 2, .11), vv(2) + 1.6 + k2 * 1.2, .7)
put(fx, whoosh(.9, .28, False), OVT - .1, .5); put(fx, shimmer(hz('A5'), 2, .05), OVT + .5, .5)
put(mus, pad(['D3', 'A3', 'F#4', 'A4', 'E5'], 3.6, .16, 3000), E('d4') - .1)          # a warm bed under the question
put(mus, pad(['G2', 'D3', 'B3', 'F#4', 'A4'], 3.0, .16, 3000), OVT - .3)              # and under the final overview
put(mus, pad(['D3', 'A3', 'F4', 'C5'], 2.6, .12, 1800), P('p4', 'adds up') + .6)
# ---- 8. close: the sea again
put(fx, whoosh(1.4, .3, False), SEA_END - .5, .5); put(fx, sub(hz('D1'), 1.6, .15), SEA_END - .3)     # the cards lie down into the sea
def close_design(o):            # the close: calm water drawing in to the mark, no hits
    L = int(10 * SR); tt = np.arange(L) / SR
    air = np.stack([lp(bp(rng.standard_normal(L), 200, 2000), 1300), lp(bp(rng.standard_normal(L), 200, 2000), 1300)], 1)
    swell = (.6 + .4 * np.sin(2 * np.pi * .18 * tt)) * sm(tt / 2.0) * sm((T_LOCK + 2.5 - tt) / 2.5)
    put(fx, air * (swell * .07)[:, None], o)
    put(fx, sub(36.7, T_LOCK + 1.5, .22) * sm(tt[:int((T_LOCK + 1.5) * SR)] / 2.5), o + .3)
    put(fx, riser(T_LOCK - T_SURGE + .6, .32, 250, 2400), o + T_SURGE - .5)
    for i in range(36):
        x0 = T_SURGE + (T_LOCK - T_SURGE) * (i / 36) ** .8
        put(fx, tick(.02 * (.4 + rng.random()), rng.uniform(3200, 5200)), o + x0 + rng.normal(0, .02), rng.uniform(.25, .75))
    put(fx, sub(hz('D1'), 2.2, .16), o + T_LOCK - .1)
    put(fx, shimmer(hz('D6'), 3.0, .07), o + T_LOCK - .05, .4); put(fx, shimmer(hz('A6'), 2.8, .05), o + T_LOCK + .15, .6)
    for i in range(24): put(fx, tick(.035, 2400 + 70 * (i % 7)), o + T_LOCK + .45 + .45 + i * .042, .35 + .3 * ((i * .37) % 1))
close_design(SEA_END)
CL = SEA_END + T_LOCK
ends = np.ones(N); i0 = int((SEA_END + .4) * SR); ends[i0:] = sm((SEA_END + 1.4 - t[i0:]) / 1.0); mus *= ends[:, None]
put(mus, pad(['D3', 'A3', 'D4', 'F#4', 'A4', 'E5'], DUR_ - CL + .5, .45, 3200), CL - .05); put(mus, sub(hz('D1'), DUR_ - CL, .3), CL)
for i, n in enumerate(['A5', 'D6', 'F#6', 'A6']): put(mus, piano(hz(n), .14, 3.5), CL + .15 + i * .12, .35 + .1 * i)
fe = np.ones(N); i0 = int((DUR_ - 2.0) * SR); fe[i0:] = sm((DUR_ - t[i0:]) / 2.0); mus *= fe[:, None]; fx *= fe[:, None]
DROP = L_W
# ============================================================ MIX
def ir(seed, secs, decay, cut):
    r = np.random.default_rng(seed); L = int(secs * SR); x = r.standard_normal(L) * np.exp(-np.arange(L) / SR / decay); x = lp(x, cut); x[:int(.012 * SR)] = 0; return x / np.sqrt(np.sum(x ** 2))
for buf, amt in ((mus, .3), (fx, .35)):
    wet = np.stack([fftconvolve(buf[:, 0], ir(3, 2.6, .7, 6500))[:N], fftconvolve(buf[:, 1], ir(4, 2.6, .7, 6500))[:N]], 1)
    buf += wet * amt
mus[:, 0] = hp(mus[:, 0], 28); mus[:, 1] = hp(mus[:, 1], 28); fx[:, 0] = hp(fx[:, 0], 30); fx[:, 1] = hp(fx[:, 1], 30)
v_rms = np.sqrt(np.mean(vo[speak > .5] ** 2)); m_rms = np.sqrt(np.mean(mus[int(DROP * SR):] ** 2)) + 1e-9
mg = v_rms / m_rms * 10 ** (-12.5 / 20)
duck_m = (1 - .55 * speak)[:, None]; duck_f = (1 - .25 * speak)[:, None]
mix = np.stack([vo, vo], 1) + mus * mg * duck_m + fx * mg * 2.2 * duck_f
mix *= sm(t / .05)[:, None]
pk = np.max(np.abs(mix)); mix = np.tanh(mix / pk * 1.15) / np.tanh(1.15) * .9
pre = OUT / "film-premaster.wav"; sf.write(pre, mix.astype(np.float32), SR)
m = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(pre), "-af", "loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
j = json.loads(m[m.rfind("{"):m.rfind("}") + 1])
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(pre), "-af",
                f"loudnorm=I=-16:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true",
                "-ar", "48000", "-c:a", "pcm_s16le", str(OUT / "film-mix.wav")], check=True)
print("music", round(20 * math.log10(mg), 1), "dB | input", j["input_i"], "LUFS -> -16")
