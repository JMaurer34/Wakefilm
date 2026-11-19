import sys, subprocess, pathlib, numpy as np
from PIL import Image, ImageDraw
# usage: strip.py out.png a1:b1 a2:b2 ...   (8 frames per range, one row each)
out = sys.argv[1]; rngs = [tuple(map(float, r.split(':'))) for r in sys.argv[2:]]
rows = [[round(x, 2) for x in np.linspace(a, b, 8)] for a, b in rngs]
st = pathlib.Path('out/stills'); [f.unlink() for f in st.glob('*.png')]
subprocess.run(['python3', 'render.py', '--stills'] + [str(x) for r in rows for x in r], check=True, capture_output=True)
w, h = 320, 180; im = Image.new('RGB', (8 * w, len(rows) * h)); d = ImageDraw.Draw(im)
for j, r in enumerate(rows):
    for i, x in enumerate(r):
        f = st / f's-{x:06.2f}.png'
        if f.exists(): im.paste(Image.open(f).convert('RGB').resize((w, h)), (i * w, j * h))
        d.text((i * w + 4, j * h + 3), f'{x:.2f}', fill='yellow')
im.save(out)
