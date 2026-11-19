// ============================================================ BACKDROP FOR THE SECOND HALF
// Once the film moves from the problem to the product, a quiet backdrop sits under every card:
// two slow pools of violet and blue light, a fine dot grid drifting a few pixels a second, and a
// handful of soft contour lines. It never competes with the content; it just keeps the space alive.
const BG0 = S('k1') - .6, BG1 = SEA_END - .5;
const BG_BLOBS = [[.24, .3, '110,80,255', .17], [.78, .72, '70,140,255', .13], [.62, .18, '150,110,255', .08]];
function drawBg(t) {
  const x = $('bgCv').getContext('2d'); x.clearRect(0, 0, 960, 540);
  const o = EZ.io2(pr(t, BG0, BG0 + 1.8)) * (1 - EZ.io2(pr(t, BG1, BG1 + 1.2)));
  if (o <= 0) return;
  x.globalAlpha = o;
  BG_BLOBS.forEach(([bx, by, c, a], i) => {
    const px = (bx + .09 * Math.sin(t * .07 + i * 2.1)) * 960, py = (by + .07 * Math.cos(t * .06 + i * 1.3)) * 540;
    const g = x.createRadialGradient(px, py, 0, px, py, 430); g.addColorStop(0, `rgba(${c},${a})`); g.addColorStop(1, `rgba(${c},0)`);
    x.fillStyle = g; x.fillRect(0, 0, 960, 540);
  });
  const sp = 24, ox = (t * 2.4) % sp, oy = (t * 1.2) % sp;
  for (let yy = -sp; yy < 560; yy += sp) for (let xx = -sp; xx < 980; xx += sp) {
    const px = xx + ox, py = yy + oy, d = Math.hypot((px - 480) / 480, (py - 270) / 300), a = .17 * clamp(1.15 - d);
    if (a > .005) { x.fillStyle = `rgba(200,190,255,${a})`; x.fillRect(px, py, 1.3, 1.3); }
  }
  x.lineWidth = 1;
  for (let k = 0; k < 7; k++) {
    x.strokeStyle = `rgba(140,150,255,${.07 + .015 * (k % 2)})`; x.beginPath();
    for (let xx = 0; xx <= 960; xx += 12) { const yy = 372 + k * 24 + Math.sin(xx * .006 + t * .14 + k * .7) * 18 + Math.sin(xx * .013 - t * .09 + k) * 7; xx ? x.lineTo(xx, yy) : x.moveTo(xx, yy); }
    x.stroke();
  }
  x.globalAlpha = 1;
}
const _seekBg = window.seek;
window.seek = function (t) { _seekBg(t); drawBg(t); };
