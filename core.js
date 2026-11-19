// ============================================================ shared engine: timing, easing, camera, overlays
const TM = window.TIMING, LN = {}; TM.lines.forEach(l => LN[l.id] = l);
const S = id => LN[id].start, E = id => LN[id].end;
const P = (id, ph) => { const l = LN[id], k = l.text.indexOf(ph); if (k < 0) throw 'phrase ' + id + ' ' + ph; return l.start + (l.end - l.start) * k / l.text.length; };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, q) => a + (b - a) * q;
const pr = (t, a, b) => clamp((t - a) / (b - a));
const EZ = {
  lin: q => q, o2: q => 1 - (1 - q) ** 2, o3: q => 1 - (1 - q) ** 3, o4: q => 1 - (1 - q) ** 4, o5: q => 1 - (1 - q) ** 5,
  i2: q => q * q, i3: q => q ** 3, io2: q => q < .5 ? 2 * q * q : 1 - (-2 * q + 2) ** 2 / 2, io3: q => q < .5 ? 4 * q ** 3 : 1 - (-2 * q + 2) ** 3 / 2,
  io4: q => q < .5 ? 8 * q ** 4 : 1 - (-2 * q + 2) ** 4 / 2, io5: q => q < .5 ? 16 * q ** 5 : 1 - (-2 * q + 2) ** 5 / 2,
  ox: q => q === 1 ? 1 : 1 - 2 ** (-10 * q), ix: q => q === 0 ? 0 : 2 ** (10 * q - 10),
  iox: q => q === 0 ? 0 : q === 1 ? 1 : q < .5 ? 2 ** (20 * q - 10) / 2 : (2 - 2 ** (-20 * q + 10)) / 2,
  back: q => { const c = 1.5; return 1 + (c + 1) * (q - 1) ** 3 + c * (q - 1) ** 2; },
};
function K(t, keys) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) {
    const [t0, v0] = keys[i - 1], [t1, v1, ez] = keys[i]; return lerp(v0, v1, (EZ[ez || 'io3'])((t - t0) / (t1 - t0 || 1)));
  }
  return keys[keys.length - 1][1];
}
function KZ(t, keys) { return Math.exp(K(t, keys.map(k => [k[0], Math.log(k[1]), k[2]]))); }
const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const noise1 = (x, seed = 0) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i + seed * 97), hash(i + 1 + seed * 97), u) * 2 - 1; };
const $ = id => document.getElementById(id);
function mk(parent, cls, html = '', style = '') { const d = document.createElement('div'); d.className = cls; if (html) d.innerHTML = html; if (style) d.style.cssText = style; parent.appendChild(d); return d; }
function A(el, o) {
  const x = o.x ?? 0, y = o.y ?? 0, z = o.z ?? 0, s = o.s ?? 1, sx = o.sx ?? 1, sy = o.sy ?? 1;
  let tr = `translate3d(${x}px,${y}px,${z}px)`;
  if (o.ry) tr += ` rotateY(${o.ry}deg)`; if (o.rx) tr += ` rotateX(${o.rx}deg)`; if (o.r) tr += ` rotate(${o.r}deg)`;
  tr += ` scale(${s * sx},${s * sy}) translate(-50%,-50%)`;
  el.style.transform = tr;
  const op = o.o ?? 1; el.style.opacity = op; el.style.visibility = op <= .002 ? 'hidden' : 'visible';
  el.style.filter = o.blur > .3 ? `blur(${o.blur.toFixed(1)}px)` : (o.f || '');
}
function setBlur(shot, bx, by) {
  bx = Math.min(40, bx); by = Math.min(40, by);
  if (bx > 1.2 || by > 1.2) { $('mbG').setAttribute('stdDeviation', `${bx.toFixed(1)} ${by.toFixed(1)}`); shot.style.filter = 'url(#mb)'; }
  else shot.style.filter = '';
}
function scramble(el, text, q, seed) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+=';
  let out = ''; for (let i = 0; i < text.length; i++) {
    const r = q * (text.length + 6) - i;
    out += text[i] === ' ' ? ' ' : r > 6 ? text[i] : r > 0 ? chars[Math.floor(hash(i * 13 + Math.floor(q * 40) + seed) * chars.length)] : ' ';
  } el.textContent = out;
}
let MARKP = [];
function samplePieces(n, seed = 0) {
  const c = document.createElement('canvas'); c.width = 1269; c.height = 657; const x = c.getContext('2d'); const pts = [];
  const paths = MARKP.map(d => new Path2D(d)); let g = seed * 100000;
  while (pts.length < n && g < seed * 100000 + 400000) { g++; const px = hash(g * 3.1) * 1269, py = hash(g * 7.7 + 1) * 657;
    for (let i = 0; i < 3; i++) if (x.isPointInPath(paths[i], px, py)) { pts.push({ x: px, y: py, p: i }); break; } }
  return pts;
}
const SHOTS = [], FLASHES = [], BUILDERS = [];
function shot(id, t0, t1, fn) { SHOTS.push({ el: $(id), t0, t1, fn }); }

let gctx, gimg;
function grain(t) {
  const f = Math.floor(t * 30); let s = (f * 9301 + 49297) % 233280; const d = gimg.data;
  for (let i = 0; i < d.length; i += 4) { s = (s * 9301 + 49297) % 233280; const v = s / 233280 * 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
  gctx.putImageData(gimg, 0, 0);
}
window.seek = function (t) {
  for (const s of SHOTS) { const on = t >= s.t0 && t < s.t1; s.el.style.display = on ? 'block' : 'none'; if (on) s.fn(t); }
  $('flash').style.opacity = Math.max(0, ...FLASHES.map(f => K(t, [[f[0] - .04, 0], [f[0] + .02, f[1], 'o2'], [f[0] + (f[2] || .7), 0, 'o3']])));
  $('fade').style.opacity = Math.max(1 - pr(t, 0, .35), pr(t, TM.total - 1.2, TM.total - .1));
  grain(t);
};
document.addEventListener('DOMContentLoaded', () => {
  MARKP = window.MARKP0; gctx = $('grain').getContext('2d'); gimg = gctx.createImageData(960, 540);
  BUILDERS.forEach(b => b()); window.READY = true;
});

// ---- camera helpers for 2D worlds (centre x,y, zoom s, tilt rx/ry, roll r) with hand-held drift
function camStr(c, t, hand = 1) {
  const hx = noise1(t * .35, 1) * 4 * hand, hy = noise1(t * .3, 2) * 3 * hand, hr = noise1(t * .25, 3) * .12 * hand;
  return `translate(960px,540px) rotateX(${c.rx || 0}deg) rotateY(${c.ry || 0}deg) rotate(${(c.r || 0) + hr}deg) scale(${c.s}) translate(${-(c.x + hx)}px,${-(c.y + hy)}px)`;
}
function CAM(world, c, t, hand = 1) { world.style.transform = camStr(c, t, hand); }
const pinStr = R => `translate(${R.x - R.w / 2}px,${R.y - R.w * 1080 / 1920 / 2}px) scale(${R.w / 1920})`;
function MB(shot, camAt, t, k = .4) {
  const a = camAt(t), b = camAt(t - 1 / 30);
  const dx = Math.abs((a.x - b.x) * a.s), dy = Math.abs((a.y - b.y) * a.s), dz = Math.abs(Math.log(a.s / b.s)) * 700;
  setBlur(shot, dx * k + dz * .22, dy * k + dz * .22);
}
const fmt = n => Math.round(n).toLocaleString('en-US');
function kin(parent, html, cls, style) {
  const d = mk(parent, 'kin ' + cls, '', style + ';position:absolute;white-space:nowrap');
  d.innerHTML = html.split(/(<em>.*?<\/em>|\s+)/).filter(x => x && !/^\s+$/.test(x)).map(w => `<span class="w" style="display:inline-block">${w}</span>`).join(' ');
  d._w = [...d.querySelectorAll('.w')]; return d;
}
function kinAt(d, t, t0, t1, o = {}) {
  const st = o.stagger ?? .09, dur = o.dur ?? .7, out = o.out ?? .45;
  d.style.display = (t < t0 - .05 || t > t1 + out + .3) ? 'none' : 'block';
  d._w.forEach((w, i) => {
    const q = EZ.o4(pr(t, t0 + i * st, t0 + i * st + dur)), qo = EZ.i3(pr(t, t1 + i * .03, t1 + i * .03 + out));
    const y = (1 - q) * (o.dy ?? 46) - qo * 30, b = (1 - q) * 14 + qo * 12;
    w.style.transform = `translate3d(0,${y}px,0)`; w.style.opacity = q * (1 - qo); w.style.filter = b > .3 ? `blur(${b}px)` : '';
  });
}
const AFLASHES = [];
const _seek0 = window.seek;
window.seek = function (t) { _seek0(t); $('aflash').style.opacity = Math.max(0, ...AFLASHES.map(f => K(t, [[f[0] - (f[3] || .04), 0], [f[0] + .02, f[1], 'i2'], [f[0] + (f[2] || .7), 0, 'o3']]))); };
