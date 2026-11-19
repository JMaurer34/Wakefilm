// ============================================================ 4. HOW IT THINKS
// We dive into the mark and travel through Wake's reasoning on one continuous path: the
// customer's normal, the drift, the thread across teams to the cause, the dollars at stake, the
// ranking, and the hand-off to the person who can act. Each step is labelled on screen.
const css4 = document.createElement('style'); css4.textContent = `
.pane{border-radius:26px;background:linear-gradient(180deg,#171430,#0e0c1c);box-shadow:0 0 0 1.5px rgba(160,140,255,.24) inset,0 40px 90px -30px rgba(0,0,0,.9)}
.node{display:flex;align-items:center;gap:16px;padding:22px 32px 22px 24px;border-radius:22px;background:#151230;box-shadow:0 0 0 1.5px rgba(160,140,255,.3) inset,0 20px 50px -20px rgba(0,0,0,.8);white-space:nowrap}
.node .d{width:16px;height:16px;border-radius:50%}
.node b{font:600 32px FS;letter-spacing:-.015em;color:#f3efe6}
.node i{font:normal 400 24px FS;color:#a49fc0}
.row{position:absolute;left:28px;right:28px;height:84px;border-radius:18px;background:#1b1734;box-shadow:0 0 0 1px rgba(236,232,255,.06) inset;display:flex;align-items:center;gap:20px;padding:0 26px;font:500 26px FS}
.row .n{font:600 17px MM;color:#8e89a8;width:30px}
.row .v{margin-left:auto;font:600 32px FD;letter-spacing:-.03em}
.step{position:absolute;left:96px;top:78px;white-space:nowrap}
.step .k{font:600 18px MM;letter-spacing:.2em;color:#a99cff}
.step .h{font:600 50px FD;letter-spacing:-.04em;margin-top:8px}
`; document.head.appendChild(css4);
$('shots').insertAdjacentHTML('beforeend', `<div class="shot" id="sThink"><div class="world e" id="wThink" style="width:1920px;height:1080px"></div><div class="screen" id="thkScr"></div></div>`);
const T_THK = T_DIVE2 + .45, T_OPEN = S('d1') - .6;
const STEPS = [['01', 'Learns your normal'], ['02', 'Spots the drift'], ['03', 'Traces the cause'], ['04', 'Sizes what’s at stake'], ['05', 'Ranks what matters'], ['06', 'Hands it off']];
let TK = {};
BUILDERS.push(() => {
  const th = $('wThink');
  mk(th, 'e', '', 'left:-2000px;top:-1400px;width:9000px;height:4000px;background-image:linear-gradient(rgba(140,120,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(140,120,255,.06) 1px,transparent 1px);background-size:80px 80px');
  const cw = 1720, ch = 380; let band = '', line = '';   // the chart runs in from the left edge of the frame
  const yN = x => 210 + Math.sin(x * .012) * 40 + Math.sin(x * .031 + 1) * 14;
  for (let x = 0; x <= cw; x += 10) band += (x ? ' L' : 'M') + x + ' ' + (yN(x) - 54).toFixed(1);
  for (let x = cw; x >= 0; x -= 10) band += ' L' + x + ' ' + (yN(x) + 54).toFixed(1);
  for (let x = 0; x <= cw; x += 6) { const brk = Math.max(0, x - (cw - 220)) / 220; line += (x ? ' L' : 'M') + x + ' ' + (yN(x) + (hash(x) - .5) * 22 + brk * brk * 150).toFixed(1); }
  TK.chart = mk(th, 'e', `<div style="position:absolute;left:0;top:-70px;display:flex;align-items:center;gap:14px;white-space:nowrap"><div style="width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#a8d3ff,#3b8cf5);display:grid;place-items:center;font:700 18px FD;color:#0b1d3a">H</div><span style="font:600 28px FS">Halvorsen Supply</span><span class="mono" style="font-size:14px;color:#8e89a8">Weekly orders</span></div>
      <svg width="${cw}" height="${ch}" style="overflow:visible">
      <path id="tkBand" d="${band}Z" fill="rgba(124,92,255,.18)" stroke="rgba(160,140,255,.4)" stroke-width="1.2"/>
      <path id="tkLine" d="${line}" fill="none" stroke="#efeaff" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="2400" stroke-dashoffset="2400"/>
      <circle id="tkB" cx="${cw}" cy="${yN(cw) + 150}" r="14" fill="#4ea4ff"/><circle id="tkB2" cx="${cw}" cy="${yN(cw) + 150}" r="14" fill="none" stroke="#4ea4ff" stroke-width="2.5"/></svg>
      <div class="mono" id="tkBandL" style="position:absolute;left:${cw - 300}px;top:${yN(cw - 300) - 92}px;font-size:14px;color:#b8a9ff;white-space:nowrap">Normal range</div>
      <div id="tkBrkL" style="position:absolute;left:${cw - 250}px;top:${yN(cw) + 186}px;white-space:nowrap;font:600 30px FS;color:#8cc4ff">18% below normal</div>`, `width:${cw}px;height:${ch}px`);
  TK.band = TK.chart.querySelector('#tkBand'); TK.line = TK.chart.querySelector('#tkLine'); TK.ll = TK.line.getTotalLength(); TK.line.setAttribute('stroke-dasharray', TK.ll); TK.line.setAttribute('stroke-dashoffset', TK.ll); TK.brk = TK.chart.querySelector('#tkB'); TK.brk2 = TK.chart.querySelector('#tkB2'); TK.bandL = TK.chart.querySelector('#tkBandL'); TK.brkL = TK.chart.querySelector('#tkBrkL');
  TK.bx = 960 - cw / 2 + cw; TK.by = 600 - ch / 2 + yN(cw) + 150;
  TK.nodes = [
    { x: 2140, y: 360, c: DEPTS[0].c, b: 'Orders down 18%', i: 'Sales' },
    { x: 2500, y: 610, c: DEPTS[1].c, b: 'Paying 11 days late', i: 'Finance' },
    { x: 2180, y: 860, c: DEPTS[2].c, b: 'Two tickets still open', i: 'Operations' },
  ].map(n => ({ ...n, el: mk(th, 'e node', `<span class="d" style="background:${n.c};box-shadow:0 0 12px ${n.c}"></span><b>${n.b}</b><i>${n.i}</i>`) }));
  TK.cx = 3280; TK.cy = 610;
  TK.cause = mk(th, 'e pane', `<div class="mono" style="position:absolute;left:36px;top:32px;font-size:15px;color:#9ccbff">Root cause</div>
     <div class="fd" style="position:absolute;left:34px;top:66px;right:30px;font-size:48px;font-weight:600;line-height:1.06">Two late deliveries to Halvorsen in October</div>`, 'width:640px;height:270px');
  const n = TK.nodes, pth = `M ${TK.bx} ${TK.by} C ${TK.bx + 260} ${TK.by}, ${n[0].x - 520} ${n[0].y}, ${n[0].x} ${n[0].y} C ${n[0].x} ${n[0].y + 160}, ${n[1].x} ${n[1].y - 160}, ${n[1].x} ${n[1].y} C ${n[1].x} ${n[1].y + 160}, ${n[2].x} ${n[2].y - 160}, ${n[2].x} ${n[2].y} C ${n[2].x + 520} ${n[2].y}, ${TK.cx - 660} ${TK.cy}, ${TK.cx - 320} ${TK.cy}`;
  TK.thread = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); TK.thread.setAttribute('class', 'e'); TK.thread.setAttribute('width', 10); TK.thread.setAttribute('height', 10); TK.thread.style.overflow = 'visible';
  th.insertBefore(TK.thread, TK.nodes[0].el);
  TK.thread.innerHTML = `<defs><linearGradient id="gTk" gradientUnits="userSpaceOnUse" x1="${TK.bx}" x2="${TK.cx}" y1="0" y2="0"><stop offset="0" stop-color="#4ea4ff"/><stop offset=".5" stop-color="#a58bff"/><stop offset="1" stop-color="#6f9bff"/></linearGradient></defs><path d="${pth}" fill="none" stroke="url(#gTk)" stroke-width="6" stroke-linecap="round" style="filter:drop-shadow(0 0 10px rgba(160,130,255,.9))"/>`;
  TK.tp = TK.thread.querySelector('path');
  TK.vx = 4340;
  TK.val = mk(th, 'e pane', `<div class="mono" style="position:absolute;left:36px;top:32px;font-size:15px">Against your plan</div>
     <svg width="320" height="120" style="position:absolute;left:36px;top:84px"><path d="M0 30 L320 20" stroke="#8e89a8" stroke-width="2" stroke-dasharray="6 6" fill="none"/><path id="tkAct" d="M0 32 C 80 34, 170 52, 320 106" stroke="#4ea4ff" stroke-width="4" fill="none" stroke-dasharray="420" stroke-dashoffset="420"/><text x="320" y="12" text-anchor="end" font-family="MM" font-size="12" fill="#8e89a8">PLAN</text></svg>
     <div class="mono" style="position:absolute;right:38px;top:32px;font-size:15px;color:#9ccbff">At stake this year</div>
     <div id="tkV" class="fd" style="position:absolute;right:36px;top:62px;font-size:112px;font-weight:600;color:#5aabff;letter-spacing:-.05em">$0</div>`, 'width:820px;height:230px');
  TK.act = TK.val.querySelector('#tkAct'); TK.v = TK.val.querySelector('#tkV');
  TK.rank = mk(th, 'e pane', `<div class="mono" style="position:absolute;left:30px;top:28px;font-size:15px">This week, ranked by dollars</div>`, 'width:820px;height:450px');
  TK.rows = [['Margin, product line B', '$186K'], ['Receivables past 60 days', '$128K'], ['Overtime at the Mesa site', '$94K'], ['Halvorsen Supply', '$412K']].map((r, i) =>
    mk(TK.rank, 'row', `<span class="n">0${i + 1}</span><span>${r[0]}</span><span class="v" style="color:${i === 3 ? '#5aabff' : '#d6d0ea'}">${r[1]}</span>`, `top:78px`));
  TK.mx = 5300; TK.my = 560;
  TK.msg = mk(th, 'e pane', `<div style="position:absolute;left:0;right:0;top:0;height:70px;border-bottom:1px solid rgba(236,232,255,.08);display:flex;align-items:center;padding:0 30px;gap:12px"><span style="width:12px;height:12px;border-radius:50%;background:#3a3550"></span><span style="width:12px;height:12px;border-radius:50%;background:#3a3550"></span><span class="mono" style="margin-left:14px;font-size:14px;color:#8e89a8">Messages · Dana Ruiz</span></div>
     <div style="position:absolute;left:32px;top:104px;width:62px;height:62px;border-radius:18px;background:linear-gradient(135deg,#6d4cff,#4f7dff);display:grid;place-items:center">${markSVG(42, '#fff')}</div>
     <div style="position:absolute;left:116px;top:102px;font:600 23px FS">Wake <span class="mono" style="font-size:12px;margin-left:8px;color:#8e89a8">Monday 7:02 AM</span></div>
     <div style="position:absolute;left:116px;top:138px;right:36px;font:400 26px FS;color:#e8e3f6;line-height:1.36">Halvorsen Supply needs attention this week. <span style="color:#5aabff">$412K</span> a year at stake.</div>
     <div style="position:absolute;left:116px;top:236px;right:36px;padding:18px 22px;border-radius:16px;background:#201c3d;font:500 23px FS;color:#d4caff"><span class="mono" style="font-size:12px;color:#a99cff;display:block;margin-bottom:8px">Next step</span>Call their buyer by Wednesday</div>
     <div style="position:absolute;left:116px;bottom:32px;display:flex;gap:12px"><span style="padding:14px 22px;border-radius:12px;background:#6d4cff;font:600 19px FS">Open in Wake</span></div>`, 'width:760px;height:460px');
  TK.who = mk(th, 'e', `<div style="display:flex;align-items:center;gap:16px"><div style="width:60px;height:60px;border-radius:50%;background:linear-gradient(135deg,#bcdcff,#7c5cff);display:grid;place-items:center;font:700 22px FD;color:#2a140d">DR</div><div><div style="font:600 26px FS">Dana Ruiz</div><div class="mono" style="font-size:13px;margin-top:4px;color:#8e89a8">Account owner</div></div></div>`, 'white-space:nowrap');
  TK.steps = STEPS.map(s => mk($('thkScr'), 'step', `<div class="k">${s[0]}</div><div class="h">${s[1]}</div>`));
});
const STEP_T = () => [S('k1') + .2, P('k2', 'so the moment') - .1, S('k3') - .1, P('k3', 'works out') - .1, P('k3', 'and ranks') - .2, S('k4') - .1, T_OPEN];
const thinkCam2 = t => {
  const a = S('k3'), b = P('k3', 'works out');
  return {
    x: K(t, [[T_THK, 960], [P('k2', 'so the moment'), 960], [P('k2', 'drifts') + .1, 1670, 'io3'], [a - .2, 1720, 'lin'], [a + 1.0, 2330, 'io4'], [b - .9, 2420, 'lin'], [b - .2, TK.cx, 'io4'], [b + .2, TK.cx + 40, 'lin'], [b + .9, TK.vx, 'io4'], [S('k4') - .1, TK.vx + 20, 'lin'], [S('k4') + .6, TK.mx - 140, 'io4'], [T_OPEN - .15, TK.mx - 20, 'lin'], [T_OPEN + .7, TK.mx, 'io2']]),
    y: K(t, [[T_THK, 540], [P('k2', 'drifts') + .1, 700, 'io3'], [a - .2, 700], [a + 1.0, 610, 'io4'], [b - .2, TK.cy, 'io4'], [b + .9, 560, 'io4'], [S('k4') + .6, TK.my, 'io4'], [T_OPEN + .7, TK.my, 'lin']]),
    s: KZ(t, [[T_THK, .55], [S('k1') + .5, 1, 'o4'], [P('k2', 'so the moment'), 1], [P('k2', 'drifts') + .1, 1.3, 'io3'], [a - .2, 1.25], [a + 1.0, .86, 'io4'], [b - .9, .88, 'lin'], [b - .2, 1.15, 'io4'], [b + .2, 1.15], [b + .9, .9, 'io4'], [S('k4') - .1, .9], [S('k4') + .6, 1.08, 'io4'], [T_OPEN - .15, 1.11, 'lin'], [T_OPEN + .7, 1920 / 760, 'io2']]),
  };
};
shot('sThink', T_THK, T_OPEN + .75, t => {
  const sh = $('sThink'); CAM($('wThink'), thinkCam2(t), t, .8); MB(sh, thinkCam2, t, .3);
  sh.style.opacity = pr(t, T_THK, T_THK + .3);
  const ST = STEP_T();
  TK.steps.forEach((s, i) => {
    const q = EZ.o4(pr(t, ST[i], ST[i] + .5)), qo = EZ.i3(pr(t, ST[i + 1] - .25, ST[i + 1] + .1));
    s.style.opacity = q * (1 - qo); s.style.transform = `translateY(${(1 - q) * 30 - qo * 20}px)`; s.style.filter = (1 - q) * 8 + qo * 8 > .3 ? `blur(${(1 - q) * 8 + qo * 8}px)` : '';
  });
  A(TK.chart, { x: 960, y: 600, o: EZ.o3(pr(t, S('k1'), S('k1') + .5)) });
  const bq = EZ.io3(pr(t, S('k2') - .3, P('k2', 'so the moment'))); TK.band.style.opacity = bq; TK.band.style.transform = `scaleY(${lerp(.2, 1, bq)})`; TK.band.style.transformOrigin = '0 210px'; TK.bandL.style.opacity = bq;
  TK.line.style.strokeDashoffset = TK.ll * (1 - .82 * EZ.io2(pr(t, S('k1') + .2, P('k2', 'so the moment'))) - .18 * EZ.o3(pr(t, P('k2', 'drifts') - .3, P('k2', 'drifts') + .3)));
  const kq = pr(t, P('k2', 'drifts') + .1, P('k2', 'drifts') + .4); TK.brk.style.opacity = clamp(kq * 3); TK.brk.setAttribute('r', 14 * EZ.back(kq));
  const ring = ((t - P('k2', 'drifts')) % 1.1) / 1.1; TK.brk2.setAttribute('r', 14 + ring * 60); TK.brk2.style.opacity = kq > 0 ? 1 - ring : 0;
  TK.brkL.style.opacity = EZ.o3(pr(t, P('k2', 'drifts') + .25, P('k2', 'drifts') + .7));
  if (!TK.tl) TK.tl = TK.tp.getTotalLength();
  const a = S('k3'), b = P('k3', 'works out');
  const tq = EZ.io2(pr(t, a - .1, b - .3)); TK.tp.style.strokeDasharray = TK.tl; TK.tp.style.strokeDashoffset = TK.tl * (1 - tq);
  TK.nodes.forEach((n, i) => { const q = EZ.back(pr(t, a + .4 + i * .7, a + .9 + i * .7)); A(n.el, { x: n.x, y: n.y, s: lerp(.6, 1, q), o: clamp(q * 2) }); });
  const cq = EZ.o4(pr(t, b - .55, b)); A(TK.cause, { x: TK.cx, y: TK.cy, s: lerp(.8, 1, cq), o: cq, blur: (1 - cq) * 8 });
  const vq = EZ.o4(pr(t, b + .2, b + .8)); A(TK.val, { x: TK.vx, y: 330, o: vq, s: lerp(.85, 1, vq) });
  TK.act.style.strokeDashoffset = 420 * (1 - EZ.io2(pr(t, b + .4, b + 1.2)));
  TK.v.textContent = '$' + Math.round(412 * EZ.o3(pr(t, b + .5, P('k3', 'and ranks')))) + 'K';
  const rk = P('k3', 'ranks it'), rq = EZ.o4(pr(t, rk - .7, rk - .2)); A(TK.rank, { x: TK.vx, y: 700, o: rq, s: lerp(.9, 1, rq) });
  const sw = EZ.io4(pr(t, rk - .05, rk + .65));
  TK.rows.forEach((r, i) => {
    const y = lerp(i, i === 3 ? 0 : i + 1, sw);
    r.style.transform = `translateY(${y * 88}px) scale(${i === 3 ? 1 + .04 * Math.sin(sw * Math.PI) : 1})`; r.style.zIndex = i === 3 ? 2 : 1;
    r.querySelector('.n').textContent = '0' + (Math.round(y) + 1);
    r.style.boxShadow = i === 3 ? `0 0 0 ${1 + sw}px rgba(78,164,255,${.2 + .5 * sw}) inset, 0 0 ${40 * sw}px -10px rgba(64,145,247,.6)` : '';
  });
  const hq = EZ.io4(pr(t, S('k4') + .05, S('k4') + .75)); A(TK.msg, { x: TK.mx, y: TK.my, o: hq * (1 - EZ.io2(pr(t, T_OPEN + .35, T_OPEN + .65))), s: lerp(.5, 1, hq), ry: (1 - hq) * 30, blur: (1 - hq) * 10 });
  const wq = EZ.back(pr(t, P('k4', 'the person'), P('k4', 'the person') + .5)); A(TK.who, { x: TK.mx - 250, y: TK.my - 310, o: clamp(wq * 2) * (1 - pr(t, T_OPEN - .2, T_OPEN + .2)), s: wq });
});
