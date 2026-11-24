"""Render film.html to MP4 (silent). Length comes from the narration timing.
python3 render.py                      full render -> out/film-silent.mp4
python3 render.py --stills 12.5 40 ... PNG stills -> out/stills/
python3 render.py --range 100 120      render only that span -> out/range.mp4
SPEED=1.1 python3 render.py ...       play everything 10% faster (times are output times)
"""
import json, os, pathlib, subprocess, sys
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).resolve().parent; SRC = (HERE / "film.html").as_uri(); OUT = HERE / "out"; OUT.mkdir(exist_ok=True)
FPS, W, H = 30, 1920, 1080
SPEED = float(os.environ.get("SPEED", "1"))   # playback speed: 1.1 plays the whole film 10% faster
TOTAL = json.loads((OUT / "vo" / "timing.json").read_text())["total"] / SPEED
ENC = ["-c:v", "libx264", "-crf", "18", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-r", str(FPS)]
def page_ctx(p):
    exe = "/usr/bin/google-chrome" if os.path.exists("/usr/bin/google-chrome") else None
    b = p.chromium.launch(executable_path=exe) if exe else p.chromium.launch()
    pg = b.new_page(viewport={"width": W, "height": H}, device_scale_factor=1)
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(SRC); pg.wait_for_load_state("networkidle"); pg.evaluate("document.fonts.ready")
    pg.wait_for_function("window.READY === true && document.fonts.status === 'loaded'"); pg.evaluate("seek(1)")
    if errs: sys.exit("page errors: " + "; ".join(errs))
    return b, pg, errs
def stills(times):
    d = OUT / "stills"; d.mkdir(exist_ok=True)
    with sync_playwright() as p:
        b, pg, errs = page_ctx(p)
        for t in times: pg.evaluate(f"seek({t})"); pg.screenshot(path=str(d / f"s-{t:06.2f}.png"))
        b.close()
        if errs: sys.exit("page errors: " + "; ".join(errs))
def render(a, z, name):
    pre = name.replace('.mp4', '')
    chunks, parts, x = [], [], a
    while x < z - 1e-6: chunks.append((x, min(z, x + 20))); x += 20
    with sync_playwright() as p:
        b, pg, errs = page_ctx(p)
        for i, (c0, c1) in enumerate(chunks):
            tmp, fin = OUT / f"{pre}-part{i:02d}.tmp.mp4", OUT / f"{pre}-part{i:02d}.mp4"
            ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-", *ENC, str(tmp)], stdin=subprocess.PIPE)
            for f in range(round(c0 * FPS), round(c1 * FPS)): pg.evaluate(f"seek({f / FPS * SPEED})"); ff.stdin.write(pg.screenshot(type="jpeg", quality=92))
            ff.stdin.close()
            if ff.wait() != 0 or errs: sys.exit(f"chunk {i} failed {errs}")
            tmp.rename(fin); parts.append(fin); print(f"chunk {i+1}/{len(chunks)}", flush=True)
        b.close()
    lst = OUT / f"{pre}-parts.txt"; lst.write_text("".join(f"file '{x.name}'\n" for x in parts))
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(lst), "-c", "copy", "-movflags", "+faststart", str(OUT / name)], check=True)
    for x in parts: x.unlink()
    print("done", name)
if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "--stills": stills([float(x) for x in sys.argv[2:]])
    elif len(sys.argv) > 1 and sys.argv[1] == "--range": render(float(sys.argv[2]), float(sys.argv[3]), sys.argv[4] if len(sys.argv) > 4 else "range.mp4")
    else: render(0, TOTAL, "film-silent.mp4")
