"""Rebuild deliver/Wake-Film-Captions.srt and the timestamps in deliver/Wake-Film-Script.txt
from out/vo/timing.json (or another timing file). Run after narrate.py:  python3 tools/captions.py [timing.json]"""
import json, re, sys, textwrap, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
T = json.load(open(sys.argv[1] if len(sys.argv) > 1 else ROOT / 'out/vo/timing.json'))

def ts(t):
    ms = round(t * 1000); return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"

cues = []
for L in T['lines']:
    txt, a, b = L['text'], L['start'], L['end'] + .2
    parts = re.split(r'(?<=[.?!])\s+', txt) if len(txt) > 100 else [txt]
    out = []
    for q in parts:                      # keep each caption to a readable length
        if len(q) > 110 and ', or ' in q: i = q.index(', or ') + 1; out += [q[:i], q[i + 1:]]
        elif len(q) > 110 and ' — ' in q: i = q.index(' — '); out += [q[:i], q[i + 3:]]
        else: out.append(q)
    tot, x = sum(map(len, out)), a
    for q in out:
        d = (b - a) * len(q) / tot; cues.append((x, x + d - .02, q)); x += d
(ROOT / 'deliver/Wake-Film-Captions.srt').write_text(''.join(f"{i}\n{ts(a)} --> {ts(b)}\n{t}\n\n" for i, (a, b, t) in enumerate(cues, 1)))

# script file: keep its header and section titles, rewrite each line with its new start time
p = ROOT / 'deliver/Wake-Film-Script.txt'; lines = p.read_text().split('\n')
heads, cur = {}, None
for l in lines[12:]:
    if re.match(r"^[A-Z][A-Z ,'&:.-]*$", l): cur = l
    m = re.match(r"^  ([a-z]\d+b?)\s+\[", l)
    if m and cur: heads.setdefault(m.group(1)[0], cur)
fmt = lambda t: f"{int(t // 60)}:{t % 60:04.1f}"
out, last = lines[:12], None
for L in T['lines']:
    h = heads.get(L['id'][0], L['id'][0].upper())
    if h != last: out += ([''] if last else []) + [h]; last = h
    out.append(f"  {L['id']:<3} [{fmt(L['start'])}]  " + ("\n" + " " * 17).join(textwrap.wrap(L['text'], 80)))
p.write_text('\n'.join(out) + '\n')
print(f"{len(cues)} captions, film {T['total']:.1f}s")
