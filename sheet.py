import sys, pathlib
from PIL import Image, ImageDraw
fs = sorted(pathlib.Path('out/stills').glob('s-*.png')) if len(sys.argv) < 3 else [pathlib.Path(f'out/stills/s-{float(x):06.2f}.png') for x in sys.argv[2:]]
cols = 3; w, h = 640, 360
im = Image.new('RGB', (cols * w, ((len(fs) + cols - 1) // cols) * h), 'black'); d = ImageDraw.Draw(im)
for i, f in enumerate(fs):
    x, y = (i % cols) * w, (i // cols) * h; im.paste(Image.open(f).convert('RGB').resize((w, h)), (x, y)); d.text((x + 8, y + 6), f.stem[2:], fill='yellow')
im.save(sys.argv[1] if len(sys.argv) > 1 else '/tmp/sheet.png')
