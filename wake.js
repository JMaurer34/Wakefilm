// ============================================================ 3. WAKE
// The pieces drift apart in the dark, trying and failing to connect. A wake of light cuts through
// them, gathers them up, and they lock into the Wake mark. The mark rises, the five departments
// return beneath it, Wake connects to each one, and the amber gaps between them turn to light.
$('shots').insertAdjacentHTML('beforeend', `
<div class="shot" id="sThread"><canvas id="thCv" width="1920" height="1080"></canvas><svg id="thMark" class="e" width="400" height="207" viewBox="0 0 1269 657" style="overflow:visible"></svg></div>
<div class="shot" id="sWake"><div class="world e" id="wWake" style="width:1920px;height:1080px"></div></div>`);
const T_TH0 = S('p7') - .4, L_W = E('w1') + .05;            // the mark locks just as "Wake" is said
let TH0 = {};
BUILDERS.push(() => {
  TH0.pts = [];
  for (let i = 0; i < 900; i++) TH0.pts.push({ x: (hash(i * 1.7) - .5) * 3600, y: (hash(i * 2.3 + 4) - .5) * 2000, z: hash(i * 3.9 + 8) * 2400 - 400, a: hash(i * 5.1) });
  TH0.sheen = sheenMark($('thMark'), 'b');
  // the mark's outline, sampled evenly along its three contours, for the comet's trail to become
  const sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); sv.style.cssText = 'position:absolute;width:0;height:0'; document.body.appendChild(sv);
  const ps = MARKP.map(d => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); sv.appendChild(p); return p; });
  const Ls = ps.map(p => p.getTotalLength()), tot = Ls.reduce((a, b) => a + b, 0), NP = 900;
  TH0.out = []; TH0.grp = [];
  ps.forEach((p, g) => { const n = Math.round(NP * Ls[g] / tot); for (let k = 0; k <= n; k++) { const q = p.getPointAtLength(Ls[g] * k / n); TH0.out.push({ x: q.x, y: q.y }); TH0.grp.push(g); } });
});
// the comet: enters on the left, crosses the frame, and leaves a line of light behind it
const CM0 = S('w1') - 1.05, CM1 = S('w1') + .2, MM0 = S('w1') + .05;
const cometAt = q => ({ x: lerp(-160, 2080, q), y: 560 - Math.sin(q * Math.PI) * 120 + (q - .5) * 40 });
shot('sThread', T_TH0, S('w2') + .75, t => {
  const cv = $('thCv'), x = cv.getContext('2d'); x.clearRect(0, 0, 1920, 1080); x.globalCompositeOperation = 'lighter';
  $('sThread').style.opacity = EZ.o2(pr(t, S('p7') - .1, S('p7') + .9));
  const camZ = K(t, [[T_TH0, -300], [L_W, 500, 'lin']]), camX = noise1(t * .2, 7) * 50;
  const hq = EZ.io2(pr(t, CM0, CM1)), head = cometAt(hq);
  const starsOut = EZ.io2(pr(t, S('w1') - .1, L_W + .3));                 // the starfield gives way to clean dark
  // stars: amber pieces of data, turning violet as the light passes them
  const proj = [];
  TH0.pts.forEach((p, i) => {
    const zz = p.z - camZ; if (zz < -1300) { proj.push(null); return; }
    const f = 1500 / (1500 + zz), sx = 960 + (p.x - camX) * f, sy = 540 + p.y * f;
    const touched = clamp((head.x - sx) / 300) * clamp(1 - Math.abs(sy - cometAt(clamp((sx + 160) / 2240)).y) / 500);
    proj.push({ x: sx, y: sy, r: Math.max(1, 3.8 * f), a: p.a, tq: hq > 0 ? touched : 0 });
  });
  const tryC = pr(t, S('p7'), S('p7') + .6) * (1 - .6 * EZ.io2(pr(t, P('p7', 'connected or'), E('p7') + .4))) * (1 - pr(t, CM0, CM0 + .6));
  x.lineWidth = 1.2;
  for (let k = 0; k < 90; k++) {
    const a = proj[(k * 37) % proj.length], b = proj[(k * 53 + 11) % proj.length]; if (!a || !b) continue;
    if (noise1(t * 4 + k * 3.3, k) < .3) continue;
    const L = clamp(noise1(t * 1.5 + k, 2) * .5 + .5) * .55;
    x.strokeStyle = `rgba(90,170,255,${.3 * tryC})`; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(lerp(a.x, b.x, L), lerp(a.y, b.y, L)); x.stroke();
  }
  proj.forEach(p => {
    if (!p) return; const v = p.tq;
    x.fillStyle = `rgba(${Math.round(lerp(90, 205, v))},${Math.round(lerp(168, 190, v))},${Math.round(lerp(255, 255, v))},${(.35 + .55 * p.a) * (1 - starsOut)})`;
    x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.283); x.fill();
  });
  // the trail, then the trail becomes the mark
  if (t > CM0) {
    const ms = 400 / 1269, mx = 960 - 200, my = 470 - 103.5, mspan = L_W - MM0;
    const N = TH0.out.length, lineOut = 1 - EZ.io2(pr(t, L_W - .05, L_W + .45));
    const P2 = TH0.out.map((o, i) => {
      const u = i / (N - 1), tp = cometAt(Math.min(u, hq));          // the trail only exists behind the comet
      const m = EZ.io3(pr(t, MM0 + u * mspan * .3, MM0 + u * mspan * .3 + mspan * .7));   // it folds in from left to right
      return { x: lerp(tp.x, mx + o.x * ms, m), y: lerp(tp.y, my + o.y * ms, m), on: u <= hq + .001 };
    });
    for (const pass of [[14, .10], [6, .28], [2.6, .95]]) {
      x.lineWidth = pass[0]; x.strokeStyle = `rgba(${pass[0] > 3 ? '150,120,255' : '240,235,255'},${pass[1] * lineOut})`; x.lineJoin = 'round'; x.lineCap = 'round';
      x.beginPath(); let on = false, g0 = -1;
      P2.forEach((p, i) => { if (!p.on) { on = false; return; } const g = TH0.grp[i]; if (on && g === g0) x.lineTo(p.x, p.y); else { x.moveTo(p.x, p.y); on = true; g0 = g; } });
      x.stroke();
    }
    if (hq < 1) {   // the comet's head
      const g = x.createRadialGradient(head.x, head.y, 0, head.x, head.y, 70); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.3, 'rgba(205,190,255,.6)'); g.addColorStop(1, 'rgba(120,90,255,0)'); x.fillStyle = g; x.fillRect(head.x - 70, head.y - 70, 140, 140);
      const fw = 520, fg = x.createLinearGradient(head.x - fw, 0, head.x + fw, 0); fg.addColorStop(0, 'rgba(140,120,255,0)'); fg.addColorStop(.5, 'rgba(235,228,255,.85)'); fg.addColorStop(1, 'rgba(140,120,255,0)'); x.fillStyle = fg; x.fillRect(head.x - fw, head.y - 1.5, 2 * fw, 3);
    }
  }
  // the mark
  markLock($('thMark'), t, L_W);
  TH0.sheen.setAttribute('x', K(t, [[L_W + .2, -500], [L_W + 1.1, 1700, 'io2']]));
  const up = EZ.io3(pr(t, S('w2') - .25, S('w2') + .45));
  const breathe = K(t, [[L_W, 1], [L_W + .12, 1.035, 'o2'], [L_W + .8, 1.0, 'o3'], [S('w2') - .25, 1.025, 'lin']]);
  A($('thMark'), { x: 960, y: lerp(470, 215, up), s: lerp(breathe, 220 / 400, up), o: EZ.io2(pr(t, L_W - .2, L_W + .2)) });
});
FLASHES.push([L_W, .45, .8]);

// ---------------------------------------------------------------- Wake connects the company
let WK = {};
const WKX = i => 960 + (i - 2) * 366, WKY = 655, WKS = .56;
BUILDERS.push(() => {
  const w = $('wWake');
  WK.ring = mk(w, 'e', `<svg width="360" height="360" viewBox="-180 -180 360 360"><circle r="168" fill="none" stroke="rgba(160,140,255,.18)" stroke-width="2"/><circle id="wkArc" r="168" fill="none" stroke="url(#gWk)" stroke-width="4" stroke-linecap="round" stroke-dasharray="1056" stroke-dashoffset="900" transform="rotate(-90)"/><defs><linearGradient id="gWk"><stop offset="0" stop-color="#8b6cff" stop-opacity="0"/><stop offset="1" stop-color="#c9b8ff"/></linearGradient></defs></svg>`);
  WK.arc = WK.ring.querySelector('#wkArc');
  WK.mark = mk(w, 'e', markSVG(220)); WK.mark.style.filter = 'drop-shadow(0 0 22px rgba(150,120,255,.85))';
  WK.cnt = mk(w, 'e', `<div class="mono" style="font-size:13px;color:#a99cff">Signals read this week</div><div id="wkN" class="fd" style="font-size:46px;font-weight:600;margin-top:4px;font-variant-numeric:tabular-nums">0</div>`, 'white-space:nowrap');
  WK.n = WK.cnt.querySelector('#wkN');
  WK.always = mk(w, 'e mono', '<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#9effc1;box-shadow:0 0 10px #9effc1;margin-right:12px"></span>Always on', 'font-size:14px;color:#cfe9da;white-space:nowrap;display:flex;align-items:center');
  WK.beams = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); WK.beams.setAttribute('class', 'e'); WK.beams.setAttribute('width', 1920); WK.beams.setAttribute('height', 1080); WK.beams.style.overflow = 'visible'; w.insertBefore(WK.beams, WK.ring);
  WK.beams.innerHTML = `<defs><linearGradient id="gBm" gradientUnits="userSpaceOnUse" x1="0" y1="300" x2="0" y2="${WKY - 205}"><stop offset="0" stop-color="#c9b8ff"/><stop offset="1" stop-color="#6f8cff" stop-opacity=".6"/></linearGradient></defs>` +
    DEPTS.map((d, i) => `<path d="M960 300 C 960 380, ${WKX(i)} 360, ${WKX(i)} ${WKY - 205}" fill="none" stroke="url(#gBm)" stroke-width="3" style="filter:drop-shadow(0 0 8px rgba(150,120,255,.9))"/>`).join('') +
    Array.from({ length: 15 }, () => `<circle r="5" fill="#fff" style="filter:drop-shadow(0 0 8px #b9a6ff)"/>`).join('');
  WK.bp = [...WK.beams.querySelectorAll('path')]; WK.dots = [...WK.beams.querySelectorAll('circle')];
  WK.panels = DEPTS.map(d => { const p = deptPanel(w, d); p.el.classList.add('e'); p.el.style.left = '0'; p.el.style.top = '0'; return p; });
  WK.panels.forEach(p => { p.fill.style.width = p.d.fill * 100 + '%'; });
  WK.seams = [0, 1, 2, 3].map(() => mk(w, 'e', '', `width:8px;height:470px;border-radius:6px;background:linear-gradient(180deg,transparent,#c9b8ff 18%,#7f9bff 82%,transparent);box-shadow:0 0 30px 8px rgba(140,120,255,.6),0 0 100px 26px rgba(110,130,255,.25)`));
  WK.amber = [0, 1, 2, 3].map(() => mk(w, 'e', '', `width:8px;height:470px;border-radius:6px;background:linear-gradient(180deg,transparent,rgba(100,176,255,.98) 18%,rgba(50,120,235,.98) 82%,transparent);box-shadow:0 0 30px 8px rgba(59,140,245,.5)`));
  WK.thread = mk(w, 'e', '', 'width:1840px;height:4px;border-radius:2px;background:linear-gradient(90deg,transparent,#c9b8ff 8%,#7f9bff 92%,transparent);box-shadow:0 0 18px 4px rgba(140,120,255,.6)');
  WK.bl = WK.bp.map(p => p.getTotalLength());
});
const T_DIVE2 = S('k1') - .55;
const wakeCam = t => ({
  x: 960, y: K(t, [[S('w2') + .45, 540], [S('w2') + 2.2, 556, 'io2'], [T_DIVE2 - .2, 548, 'lin'], [T_DIVE2 + .6, 215, 'ix']]),
  s: KZ(t, [[S('w2') + .45, 1.0], [T_DIVE2 - .2, 1.075, 'io2'], [T_DIVE2 + .6, 14, 'ix']]),
});
shot('sWake', S('w2') + .5, T_DIVE2 + .65, t => {
  const sh = $('sWake'); CAM($('wWake'), wakeCam(t), t, .6 * EZ.io2(pr(t, S('w2') + .75, S('w2') + 2))); MB(sh, wakeCam, t);
  A(WK.mark, { x: 960, y: 215 });
  const conn = P('w2', 'plugs into'), reads = P('w2', 'reads every'), between = P('w2', 'including');
  A(WK.ring, { x: 960, y: 215, o: EZ.o3(pr(t, reads - .2, reads + .4)), r: (t - reads) * 90 });
  WK.arc.style.strokeDashoffset = 1056 - 160;
  A(WK.always, { x: 640, y: 215, o: EZ.o3(pr(t, reads, reads + .5)) });
  A(WK.cnt, { x: 1300, y: 210, o: EZ.o3(pr(t, reads, reads + .5)) });
  WK.n.textContent = fmt(15240 * EZ.o2(pr(t, reads, between + 1.2)) + Math.max(0, t - between - 1.2) * 46);
  WK.panels.forEach((p, i) => {
    const q = EZ.o4(pr(t, S('w2') + .5 + i * .08, S('w2') + 1.2 + i * .08));
    A(p.el, { x: WKX(i), y: WKY + (1 - q) * 80, s: WKS, o: q });
    p.el.style.borderColor = p.d.c + 'cc'; p.glow.style.boxShadow = `inset 0 0 70px -24px ${p.d.c}`;
    p.pill.style.opacity = 1;
  });
  // Wake plugs into every system
  WK.bp.forEach((b, i) => { const q = EZ.io3(pr(t, conn + i * .1, conn + .7 + i * .1)); b.style.strokeDasharray = WK.bl[i]; b.style.strokeDashoffset = WK.bl[i] * (1 - q); });
  WK.dots.forEach((d, k) => {
    const i = k % 5, ph = (t * .75 + k * .21) % 1, live = pr(t, reads - .1, reads + .4);
    const pt = WK.bp[i].getPointAtLength(WK.bl[i] * (1 - ph)); d.setAttribute('cx', pt.x); d.setAttribute('cy', pt.y); d.style.opacity = live * Math.sin(ph * Math.PI);
  });
  A(WK.beams, { x: 960, y: 540 });
  // the amber gaps become light
  WK.amber.forEach((g, i) => A(g, { x: (WKX(i) + WKX(i + 1)) / 2, y: WKY, o: (1 - EZ.io2(pr(t, between - .1 + i * .1, between + .5 + i * .1))) * EZ.o2(pr(t, S('w2') + 1, S('w2') + 1.6)) * (.7 + .3 * (noise1(t * 9 + i, i) > -.3 ? 1 : .2)) }));
  WK.seams.forEach((g, i) => { const q = EZ.o3(pr(t, between - .1 + i * .1, between + .5 + i * .1)); A(g, { x: (WKX(i) + WKX(i + 1)) / 2, y: WKY, o: q, sy: lerp(.3, 1, q) }); });
  const tq = EZ.io3(pr(t, between + .5, between + 1.4)); A(WK.thread, { x: 960, y: WKY + 30, sx: tq, o: tq });
  sh.style.opacity = 1;
});
FLASHES.push([T_DIVE2 + .55, .7, .7]);
