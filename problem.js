// ============================================================ 2. THE PROBLEM
// Through the amber seam we arrive in the space between the teams: three lanes and a playhead
// moving through the weeks. One customer, three small changes, each in a different lane and each
// "within normal range". Pulled together they are a $412K account walking out. Pull back: the
// gaps are full of problems like it. A month later, the report finally shows the damage.
const css2 = document.createElement('style'); css2.textContent = `
.lane{width:1600px;height:118px;border-radius:24px;background:linear-gradient(180deg,rgba(26,22,40,.95),rgba(16,14,26,.95));box-shadow:0 0 0 1.5px rgba(236,232,255,.08) inset}
.lane .nm{position:absolute;left:34px;top:24px;display:flex;align-items:center;gap:12px;font:600 26px FS}
.lane .ok{position:absolute;left:34px;top:66px;display:flex;align-items:center;gap:8px;font:600 15px FS;color:#7af0bd}
.lane .ok i{width:18px;height:18px;border-radius:50%;background:#46e3a0;display:grid;place-items:center}
.ev{display:flex;align-items:center;gap:14px;padding:16px 24px 16px 18px;border-radius:16px;white-space:nowrap;font:500 23px FS;color:#eaf2ff;
  background:linear-gradient(180deg,#15233b,#101a2d);box-shadow:0 0 0 1.5px rgba(78,164,255,.5) inset,0 10px 40px -10px rgba(59,140,245,.45)}
.ev .d{width:12px;height:12px;border-radius:50%;background:#4ea4ff;box-shadow:0 0 12px #4ea4ff}
.tag{font-size:13px;color:#8e89a8;white-space:nowrap}
.clu{white-space:nowrap;font:600 52px FS;color:#b9dcff;letter-spacing:-.01em}
.rep{width:1000px;height:600px;border-radius:30px;background:linear-gradient(180deg,#f6f3ec,#ece7dc);color:#1b1724;box-shadow:0 60px 140px -30px rgba(0,0,0,.9)}
.rep .r{position:absolute;left:56px;right:56px;height:78px;border-top:1px solid rgba(27,23,36,.12);display:flex;align-items:center;font:500 28px FS}
.rep .r b{margin-left:auto;font:600 40px FD;letter-spacing:-.03em;color:#d2401c}
`; document.head.appendChild(css2);
$('shots').insertAdjacentHTML('beforeend', `<div class="shot" id="sGap"><div class="world e" id="wGap" style="width:1920px;height:1080px"></div><div class="screen" id="gapScr"></div></div>`);

const T_GAP = T_RUSH + .45, T_CON = P('p6b', 'read every') - .2;   // the report gives way to the job nobody can do
const WX = w => 420 + (w - .5) * 162, LY = i => 420 + i * 160;
const EVENTS = [
  { lane: 0, w: 2, txt: 'Order 18% smaller than usual' },
  { lane: 1, w: 4, txt: 'Invoice paid 11 days late' },
  { lane: 2, w: 5, txt: 'Two support tickets still open' },
];
const CLUSTERS = ['Margin slipping on product line B', 'Overtime rising at the Mesa site', 'Cash stuck past 60 days', 'Supplier prices creeping up', 'Returns climbing on one model',
  'Quotes going unanswered', 'Freight costs up 12%', 'Software seats 40% unused', 'Scrap rate drifting up', 'Discounts getting deeper', 'Payroll ahead of volume', 'Slow-moving stock piling up'];
let GP = {};
BUILDERS.push(() => {
  const w = $('wGap');
  // the wider company, revealed when we pull back
  GP.field = [];
  for (let r = -5; r < 9; r++) for (let c = -2; c <= 2; c++) {
    if (c === 0 && r >= -3 && r <= 5) continue;
    GP.field.push({ el: mk(w, 'e lane', '', 'background:rgba(22,19,34,.9)'), x: 960 + c * 1700, y: LY(r), r, c });
  }
  const MORE = [[-3, 'Marketing', '#c58cff'], [-2, 'Customer success', '#4cc3ff'], [-1, 'Procurement', '#8070ff'], [3, 'Inventory', '#a46bff'], [4, 'People', '#5b8cff'], [5, 'IT systems', '#4cc3ff']];
  GP.more = MORE.map(([r, n, c]) => ({ r, el: mk(w, 'e lane', `<div class="nm"><span style="width:12px;height:12px;border-radius:50%;background:${c};box-shadow:0 0 12px ${c}"></span>${n}</div><div class="ok"><i>${CHECK.replace('width="18" height="18"', 'width="11" height="11"')}</i>On track</div>`),
    dots: Array.from({ length: 12 }, (_, k) => ({ el: mk(w, 'e', '', `width:10px;height:10px;border-radius:50%;background:${c};box-shadow:0 0 12px ${c}`), u: hash(r * 31 + k * 1.7 + 9), dy: (hash(r * 13 + k * 2.3) - .5) * 46, sp: .06 + .05 * hash(r * 7 + k) })) }));
  GP.gaps = [0, 1].map(i => mk(w, 'e', '', `width:1600px;height:4px;border-radius:2px;background:linear-gradient(90deg,transparent,rgba(88,168,255,.9) 15%,rgba(50,120,235,.9) 85%,transparent);box-shadow:0 0 22px 4px rgba(59,140,245,.45)`));
  GP.weeks = mk(w, 'e', Array.from({ length: 8 }, (_, i) => `<div class="mono" style="position:absolute;left:${WX(i + 1) - 420 - 30}px;top:0;width:60px;text-align:center;font-size:15px;color:#77728f">Week ${i + 1}</div>`).join(''), 'width:1300px;height:20px');
  GP.lanes = DEPTS.slice(0, 3).map(d => mk(w, 'e lane', `<div class="nm"><span style="width:12px;height:12px;border-radius:50%;background:${d.c};box-shadow:0 0 12px ${d.c}"></span>${d.n}</div><div class="ok"><i>${CHECK.replace('width="18" height="18"', 'width="11" height="11"')}</i>On track</div>`));
  // the company when it was small: one lane, before it splits into teams
  GP.one = mk(w, 'e lane', `<div class="nm"><span style="width:12px;height:12px;border-radius:50%;background:#8f7bff;box-shadow:0 0 12px #8f7bff"></span>Your company</div><div class="ok"><i>${CHECK.replace('width="18" height="18"', 'width="11" height="11"')}</i>On track</div>`);
  GP.head = mk(w, 'e', `<div style="width:66px;height:66px;border-radius:50%;background:linear-gradient(135deg,#a8d3ff,#3b8cf5);display:grid;place-items:center;font:700 30px FD;color:#0b1d3a">H</div>
     <div><div style="font:600 34px FS;letter-spacing:-.01em">Halvorsen Supply</div><div class="mono" style="font-size:14px;color:#8cc4ff;margin-top:6px">Example · one of your top five customers</div></div>`, 'display:flex;align-items:center;gap:20px;white-space:nowrap');
  GP.play = mk(w, 'e', '<div style="position:absolute;left:-1px;top:30px;width:2px;height:500px;background:linear-gradient(180deg,rgba(200,190,255,.9),rgba(200,190,255,.1))"></div><div class="mono" style="position:absolute;left:-60px;top:0;width:120px;text-align:center;font-size:13px;color:#cfc8f2">This week</div>', 'width:2px;height:530px');
  GP.links = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); GP.links.setAttribute('class', 'e'); GP.links.setAttribute('width', 1920); GP.links.setAttribute('height', 1080); GP.links.style.overflow = 'visible'; w.appendChild(GP.links);
  GP.links.innerHTML = [0, 1, 2].map(() => `<line stroke="#4ea4ff" stroke-width="3" stroke-linecap="round" style="filter:drop-shadow(0 0 8px rgba(72,155,250,.9))"/>`).join('');
  GP.ln = [...GP.links.querySelectorAll('line')];
  GP.ev = EVENTS.map(e => ({ ...e, el: mk(w, 'e ev', `<span class="d"></span>${e.txt}`), tag: mk(w, 'e mono tag', 'Within normal range') }));
  GP.acc = mk(w, 'e', `<div style="width:760px;height:340px;border-radius:30px;background:radial-gradient(120% 140% at 0% 0%,#16305a 0%,#0f1a2e 55%,#0c1220 100%);box-shadow:0 0 0 2px rgba(78,164,255,.55) inset,0 0 140px -20px rgba(59,140,245,.55);position:relative">
     <div style="position:absolute;left:44px;top:40px;display:flex;align-items:center;gap:16px"><div style="width:50px;height:50px;border-radius:50%;background:linear-gradient(135deg,#a8d3ff,#3b8cf5);display:grid;place-items:center;font:700 22px FD;color:#0b1d3a">H</div><div style="font:600 30px FS">Halvorsen Supply is about to leave</div></div>
     <div class="fd" id="gpV" style="position:absolute;left:40px;top:118px;font-size:150px;font-weight:600;color:#5aabff;letter-spacing:-.055em;line-height:1">$412K</div>
     <div style="position:absolute;left:46px;top:272px;font:400 26px FS;color:#b9d3ef">a year in revenue, at risk</div></div>`);
  GP.accV = GP.acc.querySelector('#gpV');
  // hundreds more, surfacing across the business while we watch
  GP.pings = Array.from({ length: 150 }, (_, k) => {
    const r = Math.floor(hash(k * 1.9) * 14) - 5, x = 960 + (hash(k * 2.3) - .5) * 6000, y = LY(r) + 80 + (hash(k * 5.5) - .5) * 30;
    const el = mk(w, 'e', `<div style="position:absolute;left:-17px;top:-17px;width:34px;height:34px;border-radius:50%;background:#4ea4ff;box-shadow:0 0 26px 6px rgba(64,145,247,.65)"></div><div class="rg" style="position:absolute;left:-60px;top:-60px;width:120px;height:120px;border-radius:50%;border:4px solid rgba(90,170,255,.8)"></div>`, 'width:0;height:0');
    return { el, rg: el.querySelector('.rg'), x, y, u: hash(k * 7.3) };
  });
  GP.clu = CLUSTERS.map((txt, i) => {
    const a = i * 2.39996 + .6, rr = 900 + 520 * hash(i * 3.1), x = 960 + Math.cos(a) * rr * 1.7, y = 560 + Math.sin(a) * rr * .95;
    const gy = LY(Math.round((y - 420) / 160)) + 80;                       // sit in a gap between lanes
    const n = 2 + (i % 2);
    const el = mk(w, 'e', `<svg width="420" height="120" style="overflow:visible">${Array.from({ length: n }, (_, k) => `<circle cx="${k * 170}" cy="${k % 2 ? -26 : 20}" r="15" fill="#4ea4ff" style="filter:drop-shadow(0 0 14px #3f91f7)"/>`).join('')}<polyline points="${Array.from({ length: n }, (_, k) => `${k * 170},${k % 2 ? -26 : 20}`).join(' ')}" fill="none" stroke="#4ea4ff" stroke-width="4" stroke-dasharray="10 12" opacity=".8"/></svg><div class="clu" style="position:absolute;left:0;top:52px">${txt}</div>`, 'width:420px;height:120px');
    return { el, x, y: gy };
  });
  // the report, in screen space
  GP.rep = mk($('gapScr'), 'e rep', `<div style="position:absolute;left:56px;top:46px;font:600 52px FD;letter-spacing:-.04em">Monthly report</div>
     <div class="mono" style="position:absolute;right:56px;top:64px;font-size:15px;color:#6b6478">October · closed on day 30</div>
     ${[['Revenue vs. plan', '−4.1%'], ['Gross margin', '−2.4 pts'], ['Cash collected vs. forecast', '−$680K'], ['Halvorsen Supply revenue', '−18%']].map((r, i) => `<div class="r" style="top:${150 + i * 84}px"><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')}
     <div class="mono" style="position:absolute;left:56px;bottom:40px;font-size:15px;color:#c2421f">The first place any of it shows up</div>
     <div id="repSt" class="mono" style="position:absolute;right:46px;bottom:28px;padding:12px 18px;border-radius:10px;border:2.5px solid #d2401c;color:#d2401c;font-size:15px;letter-spacing:.16em;transform:rotate(-4deg);opacity:0">36 DAYS AFTER THE FIRST SIGNAL</div>`);
  GP.rows = [...GP.rep.querySelectorAll('.r')];
  GP.vals = GP.rows.map(r => { const b = r.querySelector('b'), m = b.textContent.match(/^(.*?)([\d.]+)(.*)$/); return { b, pre: m[1], n: parseFloat(m[2]), dec: (m[2].split('.')[1] || '').length, post: m[3] }; });
  GP.st = GP.rep.querySelector('#repSt');
  // each team's own signals, moving through its own lane
  GP.flow = [0, 1, 2].map(i => Array.from({ length: 16 }, (_, k) => ({ el: mk(w, 'e', '', `width:10px;height:10px;border-radius:50%;background:${DEPTS[i].c};box-shadow:0 0 12px ${DEPTS[i].c}`), u: hash(i * 31 + k * 1.7), dy: (hash(i * 13 + k * 2.3) - .5) * 46, sp: .07 + .05 * hash(i * 7 + k) })));
  // nobody owns what falls in between
  GP.own = CLUSTERS.map(() => mk(w, 'e mono', 'NO OWNER', 'font-size:30px;letter-spacing:.2em;color:#b9dcff;padding:12px 22px;border-radius:14px;background:rgba(14,24,42,.95);box-shadow:0 0 0 2px rgba(78,164,255,.6) inset;white-space:nowrap'));
});
function tour(t, k, base) {
  if (!GP.clu) return [];
  const p = P5(), fx = c => k === 'x' ? c.x + 120 : k === 'y' ? c.y + 30 : .6, b = k === 's' ? .3 : base;
  return [[p.m - .3, b, 'lin'], [p.m + .7, fx(p.cm), 'io3'], [p.c - .25, k === 's' ? .62 : fx(p.cm), 'lin'], [p.c + .65, fx(p.cc), 'io3'], [p.s - .25, k === 's' ? .62 : fx(p.cc), 'lin'],
    [p.s + .65, fx(p.cs), 'io3'], [p.n - .2, k === 's' ? .62 : fx(p.cs), 'lin'], [p.n + 1.0, b, 'io3']];
}
const P5 = () => { const c = GP.clu, a = S('p5'), D = E('p5') - a; return { m: a + D * .36, c: a + D * .52, s: a + D * .68, n: P('p5', 'no one is watching'), cm: c[0], cc: c[2], cs: c[1] }; };
const gapCam = t => ({
  x: K(t, [[T_GAP, 960], [S('p2'), 960], [S('p4'), 960], [S('p4') + 1, 960], ...tour(t, 'x', 960)]),
  y: K(t, [[T_GAP, 560], [S('p2') - .2, 470, 'io3'], [S('p3'), 520, 'io3'], [S('p4') + .4, 560, 'io3'], ...tour(t, 'y', 560)]),
  s: KZ(t, [[T_GAP, 1.9], [S('p2') - .2, .98, 'o4'], [S('p3'), 1.0], [S('p3') + 2.5, 1.08, 'io2'], [S('p4') + .4, 1.12, 'io3'], [S('p5') + .2, 1.1], [S('p5') + 2.0, .29, 'io4'], ...tour(t, 's', .29), [S('p7'), .26, 'lin'], [S('w1'), .2, 'io2']]),
  r: K(t, [[S('p5') + .2, 0], [S('p5') + 2.0, -3, 'io4'], [S('p6'), -6, 'lin'], [S('w1'), -8, 'lin']]),
});
shot('sGap', T_GAP, S('w1') - .1, t => {
  const sh = $('sGap'); CAM($('wGap'), gapCam(t), t); MB(sh, gapCam, t, .3 * (1 - .85 * pr(t, P5().m - .5, P5().m) * (1 - pr(t, P5().n + .6, P5().n + 1.2))));
  sh.style.opacity = 1 - EZ.io2(pr(t, T_CON - .3, T_CON + .35));
  const together = EZ.io4(pr(t, P('p4', 'together') - .55, P('p4', 'together') + .45));
  const fieldQ = EZ.o3(pr(t, S('p5') + .4, S('p5') + 2.0));
  const back = 1 - .7 * together;                                          // the lanes fall back as the pieces come together
  // lanes, weeks, gaps
  A(GP.one, { o: 0 });
  GP.lanes.forEach((l, i) => { const q = EZ.o4(pr(t, T_GAP + .1 + i * .1, T_GAP + .7 + i * .1)); A(l, { x: 960, y: LY(i), o: q * lerp(back, .9, fieldQ), sx: lerp(.8, 1, q) }); });
  A(GP.weeks, { x: 1070, y: LY(0) - 92, o: EZ.o3(pr(t, S('p2') - .3, S('p2') + .4)) * back * (1 - fieldQ) });
  GP.field.forEach((f, k) => A(f.el, { x: f.x, y: f.y, o: fieldQ * (.5 + .3 * hash(k)) }));
  const ex = EZ.io2(pr(t, S('p2') - .4, S('p2') + .8));                       // the example takes the focus; everything else steps back
  GP.more.forEach((m, k) => {
    const d = m.r < 0 ? -m.r : m.r - 2, q = EZ.o4(pr(t, T_GAP + .2 + d * .12, T_GAP + .9 + d * .12));
    const o = q * lerp(lerp(.8 - .14 * d, .32 - .06 * d, ex), .55 + .25 * hash(k * 3), fieldQ), bl = lerp(1.2 * d + ex * 4, 0, fieldQ);
    const yy = LY(m.r) + (m.r < 0 ? -170 : 70) * ex * (1 - fieldQ);           // step aside to make room for the example
    A(m.el, { x: 960, y: yy, o, blur: bl, f: `grayscale(${ex * (1 - fieldQ)})` });
    m.dots.forEach(dd => { const u = (dd.u + t * dd.sp) % 1; A(dd.el, { x: 330 + u * 1380, y: yy + 8 + dd.dy * .5, o: o * clamp(u * 8) * clamp((1 - u) * 8) * (1 - .6 * ex) * (1 - fieldQ), blur: bl }); });
  });
  const sb = P('p1', 'space between'), g1 = EZ.o3(pr(t, sb - .1, sb + .6)) * (1 - EZ.io2(pr(t, S('p2') + .3, S('p2') + 1.2)));
  const gq = Math.max(g1, EZ.o3(pr(t, P('p3', 'on its own') - .2, P('p3', 'on its own') + .6)));
  GP.gaps.forEach((g, i) => A(g, { x: 960, y: LY(i) + 80, o: gq * (.65 + .35 * Math.sin(t * 5 + i * 2)) * (1 - fieldQ * .5) }));
  const flowQ = EZ.o3(pr(t, T_GAP + .6, T_GAP + 1.3)) * (1 - EZ.io2(pr(t, S('p2') - .3, S('p2') + .5)));
  GP.flow.forEach((lane, i) => lane.forEach(d => {
    const u = (d.u + t * d.sp) % 1, x = 330 + u * 1380, edge = clamp(u * 8) * clamp((1 - u) * 8);
    A(d.el, { x, y: LY(i) + 8 + d.dy * .5, o: flowQ * edge * .9 * lerp(back, 1, 0) });
  }));
  const p5 = P5();
  GP.own.forEach((o, i) => { const c = GP.clu[i], t0 = p5.n + .1 + i * .07, q = EZ.back(pr(t, t0, t0 + .35)), drain = EZ.i2(pr(t, S('p6') + .1 + hash(i) * .5, S('p6') + 1.2 + hash(i) * .5));
    A(o, { x: c.x + 120, y: c.y - 70 + drain * 900, s: q, o: clamp(q * 2) * (1 - drain) }); });
  // the customer and the weeks going by
  const hq = EZ.o4(pr(t, S('p2') + .1, S('p2') + .8));
  A(GP.head, { x: 960, y: LY(0) - 175 - (1 - hq) * 20, o: hq * back * (1 - fieldQ), blur: (1 - hq) * 10 });
  const wk = lerp(.55, 5.75, EZ.io2(pr(t, S('p2') + .6, E('p2') - .2)));
  A(GP.play, { x: WX(wk), y: LY(1) - 20, o: EZ.o3(pr(t, S('p2') + .5, S('p2') + 1)) * (1 - together) });
  // three small changes, each in its own lane
  const cen = [[960, 470], [740, 640], [1180, 640]];
  GP.ev.forEach((e, i) => {
    const tIn = S('p2') + .6 + (E('p2') - .8 - S('p2')) * ((e.w - .55) / 5.2), q = EZ.back(pr(t, tIn, tIn + .45));
    const x0 = WX(e.w) + 190, y0 = LY(e.lane);
    const ex = lerp(x0, cen[i][0], together), ey = lerp(y0, cen[i][1], together);
    const merge = EZ.io4(pr(t, P('p4', 'adds up') - .4, P('p4', 'adds up') + .3));
    A(e.el, { x: lerp(ex, 960, merge), y: lerp(ey, 560, merge), s: lerp(q, .6, merge) * (1 + .08 * together * (1 - merge)), o: clamp(q * 2) * (1 - merge) });
    const tq = EZ.o3(pr(t, P('p3', 'Each team') + i * .35, P('p3', 'Each team') + .5 + i * .35));
    A(e.tag, { x: x0, y: y0 + 44, o: tq * (1 - together) });
    // pulled together, they connect
    const a = cen[i], b = cen[(i + 1) % 3], lq = EZ.io3(pr(t, P('p4', 'together') + .1 + i * .12, P('p4', 'together') + .55 + i * .12)) * (1 - merge);
    GP.ln[i].setAttribute('x1', a[0]); GP.ln[i].setAttribute('y1', a[1]); GP.ln[i].setAttribute('x2', lerp(a[0], b[0], lq)); GP.ln[i].setAttribute('y2', lerp(a[1], b[1], lq)); GP.ln[i].style.opacity = lq > 0 ? 1 : 0;
  });
  A(GP.links, { x: 960, y: 540 });
  // ... and they are one story: an account walking out
  const aq = EZ.o4(pr(t, P('p4', 'adds up') - .15, P('p4', 'adds up') + .5));
  A(GP.acc, { x: 960, y: 560, s: lerp(.6, 1, aq), o: aq, blur: (1 - aq) * 12 });
  GP.accV.textContent = '$' + Math.round(412 * EZ.o3(pr(t, P('p4', 'adds up') - .1, E('p4') + .3))) + 'K';
  // never just one: the gaps are full of them
  GP.clu.forEach((c, i) => {
    const q = EZ.back(pr(t, S('p5') + .9 + i * .12, S('p5') + 1.4 + i * .12)), drain = EZ.i2(pr(t, S('p6') + .1 + hash(i) * .5, S('p6') + 1.2 + hash(i) * .5));
    const foc = i === 0 ? [p5.m, p5.c] : i === 2 ? [p5.c, p5.s] : i === 1 ? [p5.s, p5.n] : null, f = foc ? EZ.io2(pr(t, foc[0], foc[0] + .6)) * (1 - EZ.io2(pr(t, foc[1], foc[1] + .5))) : 0;
    A(c.el, { x: c.x, y: c.y + drain * 900, s: q * (1 + .04 * Math.sin(t * 3 + i)) * (1 + .22 * f), o: clamp(q * 2) * (1 - drain) });
  });
  const pg0 = S('p5') + 2.2, pg1 = E('p5') + .2;
  GP.pings.forEach((g, k) => {
    const t0 = pg0 + (pg1 - pg0) * Math.pow(g.u, .8), q = EZ.back(pr(t, t0, t0 + .4)), rq = pr(t, t0, t0 + 1.1), drain = EZ.i2(pr(t, S('p6') + .1 + hash(k) * .5, S('p6') + 1.2 + hash(k) * .5));
    A(g.el, { x: g.x, y: g.y + drain * 900, s: q, o: clamp(q * 2) * (1 - drain) * (.75 + .25 * Math.sin(t * 4 + k)) });
    g.rg.style.transform = `scale(${.4 + 1.8 * rq})`; g.rg.style.opacity = (1 - rq) * .9;
  });
  // the report: the first place any of it shows up
  const rq = EZ.o4(pr(t, S('p6') + .3, S('p6') + 1.1)), rOut = EZ.i3(pr(t, T_CON - .45, T_CON + .35));
  const rv = EZ.io2(pr(t, S('p6') + 1.6, T_CON));                     // the rear-view mirror: the report slips further behind
  A(GP.rep, { x: 960, y: lerp(1500, 560, rq) - rv * 30 + rOut * 80, o: 1 - rOut, r: lerp(4, 0, rq) - rOut * 4, blur: rOut * 16, s: (1 - rOut * .08) * lerp(1, .8, rv) });
  GP.rows.forEach((r, i) => { const q = EZ.o3(pr(t, P('p6', 'shows up') + i * .22, P('p6', 'shows up') + .4 + i * .22)); r.style.opacity = q; r.style.transform = `translateX(${(1 - q) * 30}px)`;
    const v = GP.vals[i], c = EZ.o3(pr(t, P('p6', 'shows up') + i * .22, P('p6', 'shows up') + 1.1 + i * .22)); v.b.textContent = v.pre + (v.n * c).toFixed(v.dec) + v.post; });
  const stq = EZ.back(pr(t, P('p6', 'already cost') - .1, P('p6', 'already cost') + .3)); GP.st.style.opacity = clamp(stq * 3); GP.st.style.transform = `rotate(-4deg) scale(${lerp(1.6, 1, clamp(stq))})`;
});
