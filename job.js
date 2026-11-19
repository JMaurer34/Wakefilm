// ============================================================ 2b. THE JOB NOBODY CAN DO
// The report falls away and the real job appears: every system the business runs on, all live at
// once. Amber threads try to join them, and the count of possible connections runs into the hundreds
// of millions. Questions pile up over the windows: what matters, who owns it. Then the week turns
// over and it all starts again. When the narrator says the data is never connected, the windows
// collapse to points of light, and those points become the dark field Wake is about to cross.
const css2b = document.createElement('style'); css2b.textContent = `
#sJob{perspective:1600px;perspective-origin:960px 560px}
.jt{width:262px;height:164px;border-radius:16px;box-sizing:border-box;background:linear-gradient(180deg,#1a1731,#110f21);border:1.5px solid rgba(200,190,255,.16);overflow:hidden}
.jt .hd{position:absolute;left:14px;right:14px;top:12px;display:flex;align-items:center;gap:9px;font:600 16px FS;color:#ece8f8;white-space:nowrap}
.jt .hd i{width:9px;height:9px;border-radius:50%;flex:none}
.jt .bd{position:absolute;left:14px;right:14px;top:46px;height:104px;overflow:hidden}
.jt .rw{height:14px;margin-bottom:10px;display:flex;gap:8px}
.jt .rw span{border-radius:4px;background:rgba(200,190,255,.13)}
.jq{width:34px;height:34px;border-radius:50%;background:#15223a;box-shadow:0 0 0 1.5px rgba(78,164,255,.75) inset,0 0 18px rgba(59,140,245,.5);display:grid;place-items:center;font:700 17px FS;color:#b9dcff}
.jr{padding:5px 10px;border-radius:8px;background:rgba(14,24,42,.95);box-shadow:0 0 0 1px rgba(78,164,255,.55) inset;font-size:13px;color:#b9dcff;white-space:nowrap}
`; document.head.appendChild(css2b);
$('shots').insertAdjacentHTML('beforeend', `<div class="shot" id="sJob"><div class="e" id="wJob" style="width:1920px;height:1080px;transform-style:preserve-3d"></div><canvas id="jobCv" width="1920" height="1080" style="position:absolute;left:0;top:0"></canvas><div class="screen" id="jobScr"></div></div>`);

const J0 = T_CON, JC = P('p6b', 'connect all'), JW = P('p6b', 'play out'), JD = P('p6b', '24 hours a day'), J7 = S('p7');
const JOB_APPS = [['CRM', 0], ['ERP', 2], ['Accounting', 1], ['Helpdesk', 2], ['Inventory', 3], ['Payroll', 4], ['Email', 0], ['Spreadsheets', 1], ['Scheduling', 4],
  ['Shipping', 2], ['Quoting', 0], ['Purchasing', 3], ['Reporting', 1], ['HR', 4], ['Field service', 2], ['Team chat', 0], ['Forecasts', 1], ['Contracts', 3]];
const JOB_LINKS = 240, JOB_CONN = 14862 * 14861 / 2;
let JB = {};
BUILDERS.push(() => {
  const w = $('wJob');
  const order = JOB_APPS.map((_, i) => i).sort((a, b) => hash(a * 3.3) - hash(b * 3.3));
  JB.tiles = JOB_APPS.map(([n, d], i) => {
    const c = i % 6, r = Math.floor(i / 6), col = DEPTS[d].c;
    const rows = Array.from({ length: 10 }, (_, k) => { const a = 40 + hash(i * 9 + (k % 5) * 3.1) * 90, b = 20 + hash(i * 7 + (k % 5) * 5.3) * 60; return `<div class="rw"><span style="width:${a}px"></span><span style="width:${b}px"></span></div>`; }).join('');
    const el = mk(w, 'e jt', `<div class="hd"><i style="background:${col};box-shadow:0 0 8px ${col}"></i>${n}<span class="mono" style="margin-left:auto;font-size:10px;letter-spacing:.14em;color:#8e89a8">LIVE</span></div><div class="bd"><div class="rs">${rows}</div></div>`);
    return { el, rs: el.querySelector('.rs'), x: 960 + (c - 2.5) * 286 + (hash(i * 1.7) - .5) * 14, y: 575 + (r - 1) * 188 + (hash(i * 2.9) - .5) * 12, ord: order.indexOf(i), sp: 22 + 30 * hash(i * 4.4), col };
  });
  JB.links = Array.from({ length: JOB_LINKS }, (_, k) => {
    const a = Math.floor(hash(k * 1.31) * 18); let b = Math.floor(hash(k * 2.77) * 18); if (b === a) b = (a + 7) % 18;
    return { a, b, ax: (hash(k * 3.1) - .5) * 200, ay: (hash(k * 3.7) - .5) * 110, bx: (hash(k * 4.3) - .5) * 200, by: (hash(k * 4.9) - .5) * 110,
      tk: JC + (JW + .8 - JC) * Math.pow(k / JOB_LINKS, 1.3), per: 1.0 + .7 * hash(k * 5.7), reach: .5 + .42 * hash(k * 6.1) };
  });
  JB.q = Array.from({ length: 10 }, (_, k) => ({ el: mk(w, 'e jq', '?'), tile: (k * 7 + 3) % 18, dx: 96, dy: -58 }));
  JB.r = Array.from({ length: 8 }, (_, k) => ({ el: mk(w, 'e jr mono', '#1'), tile: (k * 5 + 1) % 18, dx: -70, dy: 58 }));
  const sc = $('jobScr');
  JB.cnt = mk(sc, 'e', `<div class="mono" style="font-size:15px;letter-spacing:.3em;color:#94c6ff;text-align:center">POSSIBLE CONNECTIONS BETWEEN 14,862 SIGNALS</div><div class="fd" id="jobN" style="font-size:78px;font-weight:600;letter-spacing:-.03em;text-align:center;font-variant-numeric:tabular-nums;margin-top:6px;color:#eaf4ff">0</div>`, 'white-space:nowrap');
  JB.n = JB.cnt.querySelector('#jobN');
  JB.days = mk(sc, 'e', ['12 AM', '4 AM', '8 AM', '12 PM', '4 PM', '8 PM', '12 AM'].map(d => `<span class="mono" style="display:inline-block;width:96px;text-align:center;font-size:16px;letter-spacing:.2em;padding:10px 0;border-radius:10px">${d}</span>`).join(''), 'white-space:nowrap');
  JB.dayEls = [...JB.days.children];
});
function jobPos(tl) { return JB.tiles[tl]; }
shot('sJob', J0 - .1, J7 + 1.4, t => {
  const sh = $('sJob'); sh.style.opacity = EZ.o2(pr(t, J0 - .1, J0 + .5)) * (1 - EZ.io2(pr(t, J7 + .55, J7 + 1.3)));
  const sc = K(t, [[J0, .86], [JC, .95, 'o3'], [JD, .99, 'lin'], [J7 + 1.2, 1.12, 'i2']]), ry = K(t, [[J0, -7], [JD, 4, 'io2'], [J7 + 1.2, 0, 'io2']]);
  const tf = `translate(960px,560px) scale(${sc}) rotateY(${ry}deg) translate(-960px,-560px)`;
  $('wJob').style.transform = tf; $('wJob').style.transformOrigin = '0 0';
  // the week turning over: a fast day counter that resets the effort each time
  const dpos = clamp(pr(t, JD - .05, J7 + .55)) * 6.999, day = Math.floor(dpos), dfr = dpos - day, inDays = t > JD - .05;
  const flash = inDays ? Math.exp(-dfr * 7) : 0;
  const col = EZ.io2(pr(t, J7 + .05, J7 + 1.0));                                  // the collapse into points of light
  JB.tiles.forEach((tl, i) => {
    const t0 = J0 + .05 + tl.ord * .065, q = EZ.back(pr(t, t0, t0 + .45)), cq = EZ.i3(pr(t, J7 + .05 + hash(i * 8.1) * .35, J7 + .75 + hash(i * 8.1) * .35));
    A(tl.el, { x: tl.x, y: tl.y, z: (1 - EZ.o3(pr(t, t0, t0 + .5))) * -500, s: lerp(.7, 1, q) * lerp(1, .04, cq), o: clamp(q * 2) * (1 - cq * .6) });
    tl.rs.style.transform = `translateY(${-((t * tl.sp * (1 + 1.6 * (t > JD ? 1 : 0)) + i * 37) % 120)}px)`;
    const amb = clamp(EZ.o3(pr(t, JC + hash(i) * 1.2, JC + .6 + hash(i) * 1.2)) * .6 + .4 * flash);
    tl.el.style.borderColor = `color-mix(in srgb, rgba(90,170,255,.85) ${Math.round(amb * 100)}%, rgba(200,190,255,.16))`;
    tl.el.style.boxShadow = amb > .05 ? `0 0 ${30 * amb}px -6px rgba(59,140,245,${.55 * amb})` : '';
  });
  // threads trying to join the windows, never quite reaching
  const cv = $('jobCv'), x = cv.getContext('2d'); x.clearRect(0, 0, 1920, 1080);
  cv.style.transform = tf; cv.style.transformOrigin = '0 0';
  x.globalCompositeOperation = 'lighter'; x.lineCap = 'round';
  const lineOut = 1 - EZ.io2(pr(t, J7 - .1, J7 + .6)), dayDim = inDays ? .35 + .65 * EZ.o2(clamp(dfr * 1.6)) : 1;
  JB.links.forEach(l => {
    if (t < l.tk) return;
    const A_ = JB.tiles[l.a], B_ = JB.tiles[l.b], u = ((t - l.tk) / l.per) % 1, g = EZ.o3(clamp(u * 1.7)) * l.reach;
    const ax = A_.x + l.ax, ay = A_.y + l.ay, bx = B_.x + l.bx, by = B_.y + l.by, mx = (ax + bx) / 2, my = (ay + by) / 2 - 60 - 80 * hash(l.a + l.b);
    const a = .42 * Math.sin(Math.PI * clamp(u * 1.15)) * lineOut * dayDim * clamp((t - l.tk) * 3);
    if (a < .01) return;
    // a quadratic curve drawn only partway
    x.strokeStyle = `rgba(86,166,255,${a})`; x.lineWidth = 1.6; x.beginPath(); x.moveTo(ax, ay);
    const N = 14; for (let k = 1; k <= N; k++) { const s = g * k / N, v = 1 - s; x.lineTo(v * v * ax + 2 * v * s * mx + s * s * bx, v * v * ay + 2 * v * s * my + s * s * by); }
    x.stroke();
    x.fillStyle = `rgba(150,205,255,${a * 1.6})`; x.beginPath(); x.arc(ax, ay, 2.6, 0, 6.283); x.fill();
  });
  // the questions nobody has time to answer
  JB.q.forEach((qq, k) => {
    const tl = JB.tiles[qq.tile], t0 = JW - .1 + k * .13, q = EZ.back(pr(t, t0, t0 + .35));
    A(qq.el, { x: tl.x + qq.dx, y: tl.y + qq.dy + Math.sin(t * 3 + k) * 3, s: q * (1 + .12 * flash), o: clamp(q * 2) * (1 - col) });
  });
  JB.r.forEach((rr, k) => {
    const tl = JB.tiles[rr.tile], t0 = JW + .2 + k * .12, q = EZ.back(pr(t, t0, t0 + .35));
    rr.el.textContent = 'Priority #' + (1 + Math.floor(hash(k * 7 + Math.floor(t * 6)) * 18));
    A(rr.el, { x: tl.x + rr.dx, y: tl.y + rr.dy, s: q, o: clamp(q * 2) * (1 - col) });
  });
  // the counter
  const cq = EZ.o3(pr(t, JC - .2, JC + .4));
  JB.n.textContent = fmt(Math.max(0, t - JC) * 82e6 / (J7 + .5 - JC));          // keeps climbing, never settles
  A(JB.cnt, { x: 960, y: 150, o: cq * (1 - EZ.io2(pr(t, J7, J7 + .6))), blur: (1 - cq) * 8 });
  // the week
  const dq = EZ.o3(pr(t, JD - .35, JD + .15));
  A(JB.days, { x: 960, y: 965, o: dq * (1 - EZ.io2(pr(t, J7 + .2, J7 + .8))) });
  JB.dayEls.forEach((el, i) => {
    const on = inDays && i === day, past = inDays && i < day;
    el.style.color = on ? '#0b1d3a' : past ? '#b9dcff' : '#6f6a88';
    el.style.background = on ? 'linear-gradient(135deg,#a8d3ff,#3b8cf5)' : 'transparent';
    el.style.boxShadow = on ? `0 0 ${24 + 30 * flash}px rgba(64,145,247,.6)` : 'none';
  });
});
