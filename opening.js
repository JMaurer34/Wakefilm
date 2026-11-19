// ============================================================ 1. OPENING
// A dark sea of light. Something cuts through it and leaves a wake. The camera rises, the wake
// lifts off the water and flows into the Wake mark, the name resolves. Then we fly through the
// mark into the company: a ring of five departments lighting up on track, which swirls into a row.
// Amber starts to show in the gaps between them, and we dive into one.
const css1 = document.createElement('style'); css1.textContent = `
.word{font-family:FD;font-weight:600;font-size:132px;letter-spacing:-.05em;white-space:nowrap}
.sch{display:flex;align-items:center;gap:12px;padding:12px 19px 12px 15px;border-radius:14px;background:rgba(19,16,33,.92);box-shadow:0 0 0 1px rgba(200,190,255,.22) inset,0 18px 40px -14px rgba(0,0,0,.9);font:500 19px FS;color:#ece8f8;white-space:nowrap}
.sch .k{display:block;font-size:11px;letter-spacing:.26em;margin-bottom:5px}
.sch i{width:10px;height:10px;border-radius:50%}
.w3{position:absolute;left:960px;top:540px;width:0;height:0;transform-style:preserve-3d}
.rp{position:absolute;left:-290px;top:-360px;width:580px;height:720px;border-radius:30px;transform-style:flat;backface-visibility:visible;box-sizing:border-box;
  background:linear-gradient(180deg,rgba(26,23,44,.97),rgba(12,11,22,.97));border:2px solid rgba(236,232,255,.14)}
.rp .top{position:absolute;left:44px;top:44px;display:flex;align-items:center;gap:14px;font:600 30px FS;letter-spacing:-.01em}
.rp .dot{width:14px;height:14px;border-radius:50%}
.rp .big{position:absolute;left:42px;top:150px;font:600 132px FD;letter-spacing:-.055em;line-height:1;white-space:nowrap}
.rp .lab{position:absolute;left:46px;top:300px;font:400 30px FS;color:#a9a4c2;letter-spacing:-.01em}
.rp .trk{position:absolute;left:46px;right:46px;top:430px;height:16px;border-radius:8px;background:rgba(236,232,255,.07)}
.rp .fill{position:absolute;left:0;top:0;height:16px;border-radius:8px;width:0}
.rp .tgt{position:absolute;top:-14px;width:3px;height:44px;border-radius:2px;background:#e9e4f7}
.rp .tl{position:absolute;top:470px;font-size:15px;color:#7d7896}
.rp .pill{position:absolute;left:44px;bottom:48px;display:flex;align-items:center;gap:14px;padding:16px 26px 16px 18px;border-radius:999px;font:600 26px FS;background:rgba(70,227,160,.12);color:#7af0bd;box-shadow:0 0 0 1.5px rgba(70,227,160,.45) inset}
.rp .pill i{width:34px;height:34px;border-radius:50%;background:#46e3a0;display:grid;place-items:center}
.rp .glow{position:absolute;inset:0;border-radius:28px;pointer-events:none}
.fl{position:absolute;transform-style:flat}
`; document.head.appendChild(css1);

const DEPTS = [
  { n: 'Sales', c: '#5b8cff', big: '104%', lab: 'of quarterly target', fill: .86, tgt: .8, tl: 'Target' },
  { n: 'Finance', c: '#8070ff', big: '4 days', lab: 'to close the books', fill: .9, tgt: .75, tl: 'Goal: 5 days' },
  { n: 'Operations', c: '#a46bff', big: '98%', lab: 'of orders shipped on time', fill: .93, tgt: .85, tl: 'Target 95%' },
  { n: 'Inventory', c: '#c58cff', big: 'Healthy', lab: 'stock in every warehouse', fill: .78, tgt: .7, tl: 'Minimum' },
  { n: 'People', c: '#4cc3ff', big: 'Staffed', lab: 'every shift this week', fill: 1, tgt: .9, tl: 'Plan' },
];
const CHECK = '<svg width="18" height="18" viewBox="0 0 20 20"><path d="M4 10.5l4 4 8-9" fill="none" stroke="#06140d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function deptPanel(parent, d) {
  const el = mk(parent, 'rp', `<div class="glow"></div>
    <div class="top"><span class="dot" style="background:${d.c};box-shadow:0 0 14px ${d.c}"></span>${d.n}</div>
    <div class="big">${d.big}</div><div class="lab">${d.lab}</div>
    <div class="trk"><div class="fill" style="background:linear-gradient(90deg,${d.c}55,${d.c})"></div><div class="tgt" style="left:${d.tgt * 100}%"></div></div>
    <div class="tl mono" style="left:calc(46px + ${d.tgt} * (100% - 92px) - 40px)">${d.tl}</div>
    <div class="pill"><i>${CHECK}</i>On track</div>`);
  return { el, d, big: el.querySelector('.big'), fill: el.querySelector('.fill'), pill: el.querySelector('.pill'), glow: el.querySelector('.glow'), lab: el.querySelector('.lab') };
}
const markSVG = (w, fill = 'url(#gMark)') => `<svg width="${w}" height="${(w * 657 / 1269).toFixed(1)}" viewBox="0 0 1269 657" style="overflow:visible">${MARKP.map(d => `<path d="${d}" fill="${fill}"/>`).join('')}</svg>`;

// ---------------------------------------------------------------- the sea (used for the title and the close)
const T_SURGE = 2.4, T_LOCK = 4.3, T_WORD = 4.7;
const SEA = { pts: [], rows: [] };
function seaCam(t) {
  const q = EZ.io2(pr(t, 1.4, 5.0));
  return { th: lerp(19, 70, q) * Math.PI / 180, H: lerp(620, 2900, q), cz: lerp(-300, 1500, q) + t * 170, cx: lerp(vessel(Math.min(t, 3.75)).x * .3, -300, q) };
}
function seaField(p, t, v, vd) {
  let y = 18 * Math.sin(p.x * .0032 + t * .8) + 12 * Math.sin(p.z * .0045 - t * 1.05) + 6 * Math.sin((p.x + p.z) * .011 + t * 1.6), b = 0;
  if (v.on > 0) {
    const rx = p.x - v.x, rz = p.z - v.z, along = -(rx * vd.x + rz * vd.z), perp = Math.abs(rx * vd.z - rz * vd.x);
    if (along > -260) {
      const al = Math.max(0, along), w = 34 + al * .045, TAN = .354;
      const arm = Math.exp(-(((perp - al * TAN) / w) ** 2)) * Math.exp(-al / 4200);
      const core = Math.exp(-((perp / (26 + al * .02)) ** 2)) * Math.exp(-al / 2600);
      const rip = perp < al * TAN ? Math.cos(al * .022 - t * 3.2) * Math.exp(-al / 1900) : 0;
      const bow = Math.exp(-((rx * rx + rz * rz) / 40000));
      b = (arm * .75 + core * .65 + Math.max(0, rip) * .1 + bow * .8) * v.on; y += (arm * 16 + rip * 4 + bow * 10 + core * 7) * v.on;
    }
  }
  return { y, b };
}
const VD = (() => { const d = { x: -5000, z: -3200 }, l = Math.hypot(d.x, d.z); return { x: d.x / l, z: d.z / l }; })();
function vessel(t) { const q = pr(t, .5, 3.75); return { x: lerp(2700, -2300, q), z: lerp(4300, 1100, q), on: pr(t, .35, .85) * (1 - EZ.io2(pr(t, 3.6, 4.7))) }; }
BUILDERS.push(() => {
  for (let j = 0; j < 118; j++) {
    const z = 320 * 1.03 ** j, sp = 34 + z * .028, n = Math.ceil(5200 / sp), row = [];
    for (let i = -n; i <= n; i++) { row.push(SEA.pts.length); SEA.pts.push({ x: i * sp + (j % 2) * sp / 2, z, r: hash(i * 13 + j * 7) }); }
    SEA.rows.push(row);
  }
  SEA.mk = samplePieces(2600, 1);
  const tv = T_SURGE - .1, v = vessel(tv);
  const sc = SEA.pts.map((p, k) => [seaField(p, tv, v, VD).b + hash(k) * .02, k]).sort((a, b) => b[0] - a[0]);
  SEA.mkIdx = SEA.mk.map((_, k) => sc[k % Math.min(sc.length, 5200)][1]);      // the brightest water of the wake becomes the mark
});
// draw the sea at local time t; mir flips it left to right
function drawSea(cv, t, mir = 1, calm = 1) {
  const x = cv.getContext('2d'); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, 1920, 1080);
  const c = seaCam(t), F = 1150, ct = Math.cos(c.th), st = Math.sin(c.th), v = vessel(t);
  const surge = t > T_SURGE - .1, gone = EZ.io2(pr(t, T_SURGE + .2, T_LOCK + .7));
  const proj = (px, py, pz) => { const dx = mir * px - c.cx, dy = py - c.H, dz = pz - c.cz; const yz = dy * ct + dz * st, zz = -dy * st + dz * ct; return zz > 40 ? [960 + F * dx / zz, 520 - F * yz / zz, zz] : null; };
  x.globalCompositeOperation = 'lighter';
  const P2 = new Array(SEA.pts.length), B = new Float32Array(SEA.pts.length);
  for (let k = 0; k < SEA.pts.length; k++) { const p = SEA.pts[k], f = seaField(p, t, v, VD); P2[k] = proj(p.x, f.y, p.z); B[k] = f.b; }
  const fadeIn = EZ.o2(pr(t, 0, 1.1)) * calm, surgeOut = surge ? 1 - gone : 1;
  for (let j = SEA.rows.length - 1; j >= 0; j--) {
    const row = SEA.rows[j], z = SEA.pts[row[0]].z, fog = clamp(1 - (z - c.cz) / 10500) ** 1.25;
    const a0 = (.32 + .36 * (1 - j / SEA.rows.length)) * fog * fadeIn * surgeOut; if (a0 < .004) continue;
    x.strokeStyle = `rgba(118,110,255,${a0})`; x.lineWidth = clamp(2.4 - j * .018, .8, 2.2); x.beginPath(); let on = false;
    for (const k of row) { const q = P2[k]; if (!q) { on = false; continue; } if (on) x.lineTo(q[0], q[1]); else { x.moveTo(q[0], q[1]); on = true; } }
    x.stroke();
    for (let m = 1; m < row.length; m++) {
      const k0 = row[m - 1], k1 = row[m], bb = (B[k0] + B[k1]) / 2; if (bb < .04) continue;
      const q0 = P2[k0], q1 = P2[k1]; if (!q0 || !q1) continue;
      x.strokeStyle = `rgba(232,224,255,${.75 * clamp(bb) * fog * surgeOut})`; x.lineWidth = 1 + clamp(bb) * 1.3; x.beginPath(); x.moveTo(q0[0], q0[1]); x.lineTo(q1[0], q1[1]); x.stroke();
    }
  }
  if (v.on > 0) { const s = proj(v.x, 30, v.z); if (s) { const r = 1100 / s[2] * 50; const g = x.createRadialGradient(s[0], s[1], 0, s[0], s[1], r); g.addColorStop(0, `rgba(250,248,255,${.7 * v.on})`); g.addColorStop(.3, `rgba(190,175,255,${.32 * v.on})`); g.addColorStop(1, 'rgba(120,90,255,0)'); x.fillStyle = g; x.fillRect(s[0] - r, s[1] - r, 2 * r, 2 * r); } }
  // the wake lifts off the water and flows into the mark
  if (surge) {
    const ms = 400 / 1269, mx = 960 - 200, my = 470 - 103.5, lockFade = 1 - EZ.io2(pr(t, T_LOCK - .05, T_LOCK + .5));
    SEA.mk.forEach((m, k) => {
      const tx0 = mx + m.x * ms, src = [960 + (tx0 - 960) * (2.4 + 1.4 * hash(k * 4.3)) + (hash(k * 6.1) - .5) * 160, 690 + 330 * hash(k * 3.3) ** 1.4];   // the water across the frame draws in toward the mark
      const t0 = T_SURGE - .35 + hash(k * 1.9) * .75, q = EZ.io3(pr(t, t0, t0 + 1.35));
      if (q <= 0) return;
      const tx = mx + m.x * ms, ty = my + m.y * ms;
      const cx2 = lerp(src[0], tx, .55), cy2 = lerp(src[1], ty, .3) + 20;   // glide in low across the water, then rise into place
      const u = 1 - q, px = u * u * src[0] + 2 * u * q * cx2 + q * q * tx, py = u * u * src[1] + 2 * u * q * cy2 + q * q * ty;
      const a = clamp(q * 6) * (.45 + .55 * q) * lockFade, sz = lerp(2.4, 2.6, q);
      x.fillStyle = `rgba(${Math.round(lerp(190, 245, q))},${Math.round(lerp(178, 240, q))},255,${a})`;
      x.fillRect(px - sz / 2, py - sz / 2, sz, sz);
    });
  }
}

// ---------------------------------------------------------------- TITLE
const SP = 1.2, TL = T_LOCK / SP;                   // the closing sea runs a little faster than real time
const DL = 2.0, TW = DL + .38;                        // the title: dots gather into the mark
function drawDots(cv, t) {
  const x = cv.getContext('2d'); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, 1920, 1080); x.globalCompositeOperation = 'lighter';
  const ms = 400 / 1269, mx = 960 - 200, my = 470 - 103.5, fade = 1 - EZ.io2(pr(t, DL - .05, DL + .45)), zoom = 1 + .06 * t;
  SEA.mk.forEach((m, k) => {
    const a = hash(k * 2.1) * 6.283, rr = 260 + Math.pow(hash(k * 3.7), .7) * 1100;
    const sx = 960 + Math.cos(a) * rr * 1.5 * zoom, sy = 470 + Math.sin(a) * rr * .78 * zoom;
    const t0 = .5 + hash(k * 1.9) * .55, q = EZ.io3(pr(t, t0, t0 + .95));
    const tx = mx + m.x * ms, ty = my + m.y * ms;
    const cx2 = lerp(sx, tx, .5) - Math.sin(a) * 260, cy2 = lerp(sy, ty, .5) + Math.cos(a) * 140;     // a gentle swirl inward
    const u = 1 - q, px = u * u * sx + 2 * u * q * cx2 + q * q * tx, py = u * u * sy + 2 * u * q * cy2 + q * q * ty;
    const al = EZ.o2(pr(t, hash(k * 5.3) * .45, hash(k * 5.3) * .45 + .4)) * (.75 + .25 * q) * fade, sz = lerp(2.2 + 1.6 * hash(k), 2.6, q);
    if (al < .01) return;
    x.fillStyle = q > .9 ? `rgba(245,240,255,${al})` : `rgba(${Math.round(lerp(140, 200, q))},${Math.round(lerp(130, 185, q))},255,${al})`;
    x.fillRect(px - sz / 2, py - sz / 2, sz, sz);
  });
}
const T_FLY = S('o1') - 1.05;
$('shots').insertAdjacentHTML('beforeend', `
<div class="shot" id="sSea"><div id="seaIn" class="e" style="width:1920px;height:1080px;transform-origin:960px 470px">
  <canvas id="seaCv" width="1920" height="1080"></canvas>
  <svg id="seaMark" class="e" width="400" height="207" viewBox="0 0 1269 657" style="overflow:visible"></svg>
  <div class="e word" id="seaWord"></div>
  <div class="e mono" id="seaSub" style="font-size:22px;letter-spacing:.5em;color:#ddd7f2;white-space:nowrap"></div>
  <div class="e mono" id="seaCo" style="font-size:16px;letter-spacing:.36em;color:#9c97b8;white-space:nowrap">A Bliztic Group company</div>
</div></div>
<div class="shot" id="sSig"><div id="sigIn" class="e" style="width:1920px;height:1080px"><canvas id="sigCv" width="1920" height="1080"></canvas></div><div class="screen" id="sigScr"></div></div>`);
function sheenMark(svg, id) {
  svg.innerHTML = MARKP.map(d => `<path d="${d}" fill="url(#gMark)"/>`).join('') +
    `<defs><linearGradient id="sh${id}" x1="0" x2="1" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><clipPath id="mc${id}">${MARKP.map(d => `<path d="${d}"/>`).join('')}</clipPath></defs>
     <rect class="sheen" x="-400" y="-50" width="300" height="760" fill="url(#sh${id})" clip-path="url(#mc${id})" transform="skewX(-20)"/>`;
  return svg.querySelector('.sheen');
}
let TI = {};
BUILDERS.push(() => {
  TI.sheen = sheenMark($('seaMark'), 'a');
  $('seaWord').innerHTML = 'Wake'.split('').map(c => `<span style="display:inline-block">${c}</span>`).join('');
  TI.letters = [...$('seaWord').children];
});
function markLock(el, t, lock, pop = .035, glow = 70, fin = .25) {
  A(el, { x: 960, y: 470, o: EZ.io2(pr(t, lock - fin, lock + .2)), s: K(t, [[lock, 1], [lock + .12, 1 + pop, 'o2'], [lock + .8, 1, 'o3']]) });
  el.style.filter = `drop-shadow(0 0 ${lerp(glow, 22, EZ.o3(pr(t, lock, lock + 1.6)))}px rgba(150,120,255,.85))`;
}
shot('sSea', 0, T_FLY + .75, t => {
  drawDots($('seaCv'), t);
  markLock($('seaMark'), t, DL);
  TI.sheen.setAttribute('x', K(t, [[DL + .2, -500], [DL + 1.1, 1700, 'io2']]));
  TI.letters.forEach((l, i) => { const q = EZ.o4(pr(t, TW + i * .07, TW + .6 + i * .07)); l.style.transform = `translateY(${(1 - q) * 70}px) rotateX(${(1 - q) * -80}deg)`; l.style.opacity = q; l.style.filter = q < 1 ? `blur(${(1 - q) * 10}px)` : ''; });
  A($('seaWord'), { x: 960, y: 668 });
  scramble($('seaSub'), 'OPERATIONAL INTELLIGENCE', pr(t, TW + .4, TW + 1.3), 5);
  A($('seaSub'), { x: 960, y: 768, o: pr(t, TW + .35, TW + .45) });
  A($('seaCo'), { x: 960, y: 985, o: EZ.o2(pr(t, TW + .55, TW + 1.15)) });
  const fq = EZ.ix(pr(t, T_FLY, T_FLY + .75));
  $('seaIn').style.transform = `scale(${lerp(1, 16, fq) * (1 + .03 * pr(t, TW, T_FLY))})`;
  $('seaIn').style.opacity = 1 - pr(t, T_FLY + .3, T_FLY + .6);
  $('sSea').style.filter = fq > .02 ? `blur(${fq * 30}px)` : '';
});
FLASHES.push([DL, .5, .8]);

// ---------------------------------------------------------------- THE SIGNALS
// Out of the title, tens of thousands of signals pour in from every corner of the business. Then
// nine in ten of them go grey: only a sliver ever reaches a decision. In the dark, something amber
// is growing. We dive toward it, into the space between the teams.
const N_SIG = 4200, SIG_N = 14862, DARK = { x: 1250, y: 650 };
const SIG0 = S('o1') - .75, SIG1 = E('o1') - .3, D0 = P('o2', 'only about'), DK = P('o2', 'go dark');
const T_RUSH = P('o3', 'trouble starts') + .35;
// signals of every kind, cycling through on screen; the narrator doesn't read them
const CHIPS = [['Order #48213 placed', 0], ['Line 4 down 38 minutes', 2], ['Timesheet submitted', 4], ['Invoice 2291 paid', 1], ['Support ticket opened', 2], ['Stock below reorder point', 3],
  ['Quote sent · Brightline Foods', 0], ['Overtime logged · Plant 2', 4], ['Payment 6 days late', 1], ['Shipment 40177 delayed', 2], ['New user added to CRM', 3], ['Webinar sign-up', 0],
  ['PO 7712 approved', 3], ['Shift swap approved', 4], ['Expense report submitted', 1], ['Work order closed', 2], ['Return requested · SKU 3301', 0], ['Integration sync failed', 3],
  ['Renewal due in 30 days', 0], ['Certification expiring', 4], ['Credit limit reached', 1], ['Truck 12 maintenance due', 2], ['Cycle count variance', 3], ['Campaign email opened', 0],
  ['Safety inspection passed', 4], ['Supplier lead time +3 days', 3], ['Deal moved to negotiation', 0], ['Scrap rate 2.1% on line 2', 2], ['Software seat unused 30 days', 1], ['NPS response: 6', 0],
  ['Service call completed', 2], ['New hire starts Monday', 4], ['Login from new device', 3], ['Fuel spend up 9%', 1], ['Demo request · website', 0], ['Contract renewal signed', 1]];
const CHIP_SLOTS = [[430, 300], [960, 255], [1490, 300], [330, 560], [1590, 560], [470, 830], [1450, 830], [700, 430], [1230, 690], [700, 690], [1230, 430], [960, 860]];
const hexRGB = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
let SG = {};
BUILDERS.push(() => {
  SG.pts = [];
  for (let i = 0; i < N_SIG; i++) {
    const a = hash(i * 1.3) * 6.283, r = Math.sqrt(-2 * Math.log(1 - .995 * hash(i * 2.7))) * .5;
    const hx = 960 + Math.cos(a) * r * 780, hy = 560 + Math.sin(a) * r * 340;
    const ea = hash(i * 4.1) * 6.283, t0 = SIG0 + (SIG1 - SIG0) * Math.pow(hash(i * 5.9), .62);
    const nearDark = Math.hypot(hx - DARK.x, (hy - DARK.y) * 1.6) < 230;
    SG.pts.push({ hx, hy, ex: 960 + Math.cos(ea) * 1180, ey: 540 + Math.sin(ea) * 700, t0, rgb: hexRGB(DEPTS[i % 5].c), lit: !nearDark && hash(i * 7.7) < .1, ph: hash(i * 9.1) * 6.283, s: 1.7 + 1.9 * hash(i * 3.3) });
  }
  SG.t0s = SG.pts.map(p => p.t0).sort((a, b) => a - b);
  SG.trouble = Array.from({ length: 16 }, (_, k) => ({ x: DARK.x + (hash(k * 3.1) - .5) * 70, y: DARK.y + (hash(k * 4.7) - .5) * 40, ph: hash(k) * 6.283 }));
  const sc = $('sigScr');
  SG.cnt = mk(sc, 'e', `<div class="mono" style="font-size:15px;letter-spacing:.32em;color:#a99cff;text-align:center">SIGNALS THIS WEEK</div><div class="fd" id="sigN" style="font-size:88px;font-weight:600;letter-spacing:-.03em;text-align:center;font-variant-numeric:tabular-nums;margin-top:6px">0</div>`, 'white-space:nowrap');
  SG.n = SG.cnt.querySelector('#sigN');
  SG.stat = mk(sc, 'e', `<div style="display:flex;align-items:baseline;gap:26px"><div class="fd" style="font-size:104px;font-weight:600;letter-spacing:-.04em;background:linear-gradient(90deg,#fff,#c9b8ff);-webkit-background-clip:text;color:transparent">7–12%</div>
     <div class="mono" style="font-size:17px;line-height:1.7;letter-spacing:.22em;color:#cfc8f2">OF SIGNALS EVER<br>REACH A DECISION</div></div>`, 'white-space:nowrap');
  SG.chips = CHIPS.map(([txt, d], k) => ({ el: mk(sc, 'e sch', `<i style="background:${DEPTS[d].c};box-shadow:0 0 10px ${DEPTS[d].c}"></i>${txt}`), slot: CHIP_SLOTS[k % CHIP_SLOTS.length] }));
});
function sigPos(p, t) {
  const q = EZ.io3(pr(t, p.t0, p.t0 + 1.7)), rot = (t - SIG0) * .014, ca = Math.cos(rot), sa = Math.sin(rot);
  const dx = p.hx - 960, dy = (p.hy - 560) / .44, hx = 960 + dx * ca - dy * sa, hy = 560 + (dx * sa + dy * ca) * .44;
  return [lerp(p.ex, hx, q) + Math.sin(t * 1.3 + p.ph) * 4, lerp(p.ey, hy, q) + Math.cos(t * 1.1 + p.ph) * 3, q];
}
function drawSig(t) {
  const x = $('sigCv').getContext('2d'); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, 1920, 1080); x.globalCompositeOperation = 'lighter';
  const dim = EZ.io2(pr(t, D0 - .1, D0 + 1.5)), dark = EZ.io2(pr(t, DK - .1, DK + 1.3));
  const neb = EZ.io2(pr(t, SIG0 + .5, SIG1 + .5)) * (1 - dim);            // the cloud glows as it fills, then dies away
  if (neb > 0) { x.save(); x.translate(960, 560); x.scale(1, .45); const gr = x.createRadialGradient(0, 0, 0, 0, 0, 900); gr.addColorStop(0, `rgba(120,95,235,${.2 * neb})`); gr.addColorStop(.55, `rgba(80,70,190,${.08 * neb})`); gr.addColorStop(1, 'rgba(40,30,120,0)'); x.fillStyle = gr; x.fillRect(-900, -900, 1800, 1800); x.restore(); }
  for (const p of SG.pts) {
    if (t < p.t0) continue;
    const [px, py, q] = sigPos(p, t), [cr, cg, cb] = p.rgb;
    let r, g, b, a, sz;
    if (p.lit) { const pl = 1 + .18 * Math.sin(t * 3 + p.ph) * dim; r = lerp(cr, 238, dim); g = lerp(cg, 232, dim); b = lerp(cb, 255, dim); a = .62 + .38 * q; sz = p.s * (1 + .45 * dim) * pl; }
    else { r = lerp(cr, 92, dim); g = lerp(cg, 89, dim); b = lerp(cb, 112, dim); a = (.62 + .38 * q) * lerp(1, .13, dim) * lerp(1, .3, dark); sz = p.s * lerp(1, .7, dim); }
    if (q < 1) {                                           // a short streak while it flies in
      const [ox, oy] = sigPos(p, t - .028);
      x.strokeStyle = `rgba(${r | 0},${g | 0},${b | 0},${a * .4})`; x.lineWidth = sz * .55; x.beginPath(); x.moveTo(ox, oy); x.lineTo(px, py); x.stroke();
    }
    x.fillStyle = `rgba(${r | 0},${g | 0},${b | 0},${a})`;
    if (p.lit && dim > 0) { x.beginPath(); x.arc(px, py, sz * .55, 0, 6.283); x.fill(); x.fillStyle = `rgba(180,160,255,${.1 * dim})`; x.beginPath(); x.arc(px, py, sz * 2.2, 0, 6.283); x.fill(); }
    else x.fillRect(px - sz / 2, py - sz / 2, sz, sz);
  }
  // in the dark patch, something amber is growing
  const tq = EZ.o3(pr(t, DK + .2, S('o3') + .9));
  if (tq > 0) {
    const gr = x.createRadialGradient(DARK.x, DARK.y, 0, DARK.x, DARK.y, 150);
    gr.addColorStop(0, `rgba(64,145,247,${.32 * tq})`); gr.addColorStop(1, 'rgba(45,115,230,0)'); x.fillStyle = gr; x.fillRect(DARK.x - 150, DARK.y - 150, 300, 300);
    SG.trouble.forEach((d, k) => { const a = tq * (.55 + .45 * Math.sin(t * 4 + d.ph)), z = 2.4 + 1.6 * hash(k * 2.2); x.fillStyle = `rgba(${90 + (k % 3) * 20},170,255,${a})`; x.fillRect(d.x - z / 2, d.y - z / 2, z, z); });
  }
}
shot('sSig', T_FLY + .3, T_RUSH + .65, t => {
  drawSig(t);
  const sh = $('sSig'); sh.style.opacity = pr(t, T_FLY + .3, T_FLY + .75);
  const push = EZ.io2(pr(t, S('o3') - .3, T_RUSH)), rush = EZ.i3(pr(t, T_RUSH, T_RUSH + .6));
  const sc = (1 + .05 * pr(t, SIG0, S('o3'))) * lerp(1, 1.75, push) * (1 + rush * 9);
  const ox = lerp(960, DARK.x, push), oy = lerp(560, DARK.y, push);
  $('sigIn').style.transform = `translate(${960 - ox}px,${560 - oy}px) scale(${sc})`; $('sigIn').style.transformOrigin = `${ox}px ${oy}px`;
  sh.style.filter = rush > .01 ? `blur(${rush * 22}px)` : '';
  // how many have arrived
  let lo = 0, hi = SG.t0s.length; while (lo < hi) { const m = (lo + hi) >> 1; if (SG.t0s[m] <= t) lo = m + 1; else hi = m; }
  SG.n.textContent = fmt(Math.round(SIG_N * lo / SG.t0s.length));
  const out = EZ.io2(pr(t, S('o3') - .2, S('o3') + .5));
  A(SG.cnt, { x: 960, y: 128, o: EZ.o3(pr(t, SIG0 + .2, SIG0 + .8)) * lerp(1, .55, EZ.io2(pr(t, DK, DK + 1))) * (1 - out) });
  const sq = EZ.o4(pr(t, D0 + .35, D0 + 1.0));
  A(SG.stat, { x: 960, y: 950, o: sq * (1 - out), blur: (1 - sq) * 8, s: lerp(.96, 1, sq) });
  const c0 = SIG0 + .9, c1 = D0 - 1.9, cOut = EZ.io2(pr(t, D0 - .2, D0 + .4));
  SG.chips.forEach((c, k) => {
    const t0 = c0 + (c1 - c0) * k / (SG.chips.length - 1), q = EZ.back(pr(t, t0, t0 + .35)), f = 1 - EZ.io2(pr(t, t0 + 1.45, t0 + 1.85));
    A(c.el, { x: c.slot[0] + Math.sin(t * .6 + k) * 6, y: c.slot[1] + Math.cos(t * .5 + k) * 4 - (1 - f) * 12, o: clamp(q * 2) * f * (1 - cOut), s: lerp(.85, 1, q), blur: (1 - f) * 4 });
  });

});
AFLASHES.push([T_RUSH + .55, .95, .9, .45]);
