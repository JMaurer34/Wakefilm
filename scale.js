// ============================================================ 6. YOUR COMPANY, OR A WHOLE PORTFOLIO
// The app folds down into the company it runs in, Wake attached. We hold on that one company at
// ground level, then the camera tilts and pulls back across a landscape of companies reaching to
// the horizon, each with its own Wake lighting up in a ripple. Then the investor level: Wake Pro
// hubs rise above the landscape, beams of light connect each company up to its hub, and the whole
// portfolio comes into one view.
const css7 = document.createElement('style'); css7.textContent = `
#sScale{perspective:1500px;perspective-origin:960px 540px}
#wScale{transform-style:preserve-3d}
.cc{width:364px;height:200px;border-radius:24px;box-sizing:border-box;background:linear-gradient(180deg,#191536,#100e20);border:2px solid rgba(160,140,255,.22)}
.cc .mo{position:absolute;left:22px;top:20px;width:38px;height:38px;border-radius:11px;display:grid;place-items:center;font:700 15px FS;letter-spacing:.02em}
.cc .nm{position:absolute;left:72px;top:27px;right:80px;font:600 22px FS;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cc .bd{position:absolute;right:20px;top:18px;width:50px;height:50px;border-radius:15px;background:linear-gradient(135deg,#6d4cff,#4f7dff);display:grid;place-items:center}
.cc .dp{position:absolute;left:24px;bottom:62px;display:flex;gap:10px}
.cc .dp i{width:12px;height:12px;border-radius:50%}
.cc .st{position:absolute;left:24px;bottom:24px;display:flex;align-items:center;gap:10px;font:500 17px FS;color:#a49fc0;white-space:nowrap}
.cc .st b{width:10px;height:10px;border-radius:50%}
.hub3{width:420px;height:420px;border-radius:50%;background:radial-gradient(circle,rgba(60,44,150,.95) 0%,rgba(24,18,60,.95) 60%,rgba(24,18,60,.85) 100%);border:3px solid rgba(190,170,255,.75);box-sizing:border-box;display:grid;place-items:center;box-shadow:0 0 120px 20px rgba(120,90,255,.45)}
.beam{position:absolute;left:0;top:-2px;height:4px;transform-origin:0 50%;border-radius:2px;background:linear-gradient(90deg,rgba(150,130,255,.15),rgba(190,170,255,.95));box-shadow:0 0 10px rgba(150,120,255,.8)}
.halo{width:520px;height:520px;border-radius:50%;border:4px solid rgba(170,150,255,.5);box-shadow:0 0 60px rgba(140,110,255,.5),inset 0 0 60px rgba(140,110,255,.35)}
`; document.head.appendChild(css7);
$('shots').insertAdjacentHTML('beforeend', `<div class="shot" id="sScale"><div class="world e" id="wScale" style="width:1920px;height:1080px"></div><div class="screen" id="scScr"></div></div>`);
const SC_COLS = 13, SC_ROWS = 9, SCX = c => 960 + (c - 6) * 520, SCY = r => 540 + (r - 4) * 360, HUB_Z = 320;
const HUBS = [{ x: SCX(3) - 100, y: SCY(3) + 180, n: 'Fund I' }, { x: SCX(6), y: SCY(2), n: 'Holding company' }, { x: SCX(9) + 100, y: SCY(3) + 180, n: 'Fund II' }];
let SC = {};
BUILDERS.push(() => {
  const w = $('wScale');
  SC.floor = mk(w, 'e', '', `width:8400px;height:4600px;border-radius:50%;background:radial-gradient(closest-side,rgba(60,46,140,.42),rgba(22,18,48,.35) 55%,rgba(5,4,10,0) 100%),
    linear-gradient(rgba(150,130,255,.07) 2px,transparent 2px),linear-gradient(90deg,rgba(150,130,255,.07) 2px,transparent 2px);background-size:auto,260px 180px,260px 180px;background-position:center`);
  const A1 = ['Northwind', 'Coastline', 'Summit', 'Ridgeline', 'Harbor', 'Cedar', 'Atlas', 'Bluepeak', 'Ironwood', 'Silverline', 'Granite', 'Meridian', 'Lakeshore', 'Redrock', 'Pinecrest', 'Keystone', 'Brightwater', 'Oakmont', 'Copper Canyon', 'Westfield', 'Mesa', 'Juniper', 'Highline'];
  const A2 = ['Industrial', 'HVAC', 'Dental Group', 'Logistics', 'Foods', 'Home Services', 'Distribution', 'Software', 'Fabrication', 'Supply', 'Health', 'Electric', 'Plumbing', 'Roofing', 'Labs'];
  const HUE = ['#3ad6c4', '#ff7a6b', '#5fb4ff', '#ff6fae', '#9be15d', '#e8d36a', '#c77dff', '#4fe0ff', '#ff9e7a', '#7ee0a8', '#8f9bff', '#f2a8ff'];   // every company keeps its own colours
  SC.cards = []; let k = 0;
  for (let r = 0; r < SC_ROWS; r++) for (let c = 0; c < SC_COLS; c++) {
    const center = r === 4 && c === 6, name = center ? 'Northwind Industrial' : `${A1[(k * 7 + 3) % A1.length]} ${A2[(k * 5 + 1) % A2.length]}`;
    const warn = !center && hash(k * 4.3) < .1;
    const x = SCX(c) + (center ? 0 : (hash(k * 1.3) - .5) * 80), y = SCY(r) + (center ? 0 : (hash(k * 2.9) - .5) * 60);
    const hue = center ? HUE[0] : HUE[(k * 5 + Math.floor(hash(k * 8.7) * 3)) % HUE.length], ini = name.split(' ').map(s => s[0]).join('').slice(0, 2);
    const el = mk(w, 'e cc', `<div class="mo" style="background:color-mix(in srgb,${hue} 20%,transparent);color:${hue};box-shadow:inset 0 0 0 1.5px color-mix(in srgb,${hue} 45%,transparent)">${ini}</div><div class="nm">${name}</div><div class="bd">${markSVG(32, '#fff')}</div>
      <div class="dp">${DEPTS.map(d => `<i style="background:${d.c};box-shadow:0 0 8px ${d.c}"></i>`).join('')}</div>
      <div class="st"><b style="background:#46e3a0;box-shadow:0 0 8px #46e3a0"></b><span>On track</span></div>`);
    const hub = HUBS.reduce((b, h, i) => Math.hypot(h.x - x, h.y - y) < Math.hypot(HUBS[b].x - x, HUBS[b].y - y) ? i : b, 0);
    SC.cards.push({ el, x, y, r, d: Math.hypot(x - 960, y - 540), warn, hub, hue, bd: el.querySelector('.bd'), stb: el.querySelector('.st b'), sts: el.querySelector('.st span'), center });
    k++;
  }
  SC.beams = SC.cards.map(() => mk(w, 'beam'));
  SC.halos = HUBS.map(() => mk(w, 'e halo'));
  SC.mk = HUBS.map(() => mk(w, 'e', '', 'width:100px;height:100px;opacity:0;pointer-events:none'));   // invisible anchors for the hubs
  SC.hubs = HUBS.map(h => mk($('scScr'), 'e hub3', `<div style="text-align:center">${markSVG(150)}<div style="font:600 70px FD;letter-spacing:-.04em;margin-top:8px">Wake <span style="background:linear-gradient(90deg,#c0adff,#7fa6ff);-webkit-background-clip:text;color:transparent">Pro</span></div><div class="mono" style="font-size:26px;color:#cdbfff;margin-top:6px">${h.n}</div></div>`));
  SC.sum = mk($('scScr'), 'e pane', `<div style="display:flex;align-items:center;gap:22px;padding:26px 40px 26px 30px;white-space:nowrap">
      <div style="width:64px;height:64px;border-radius:18px;background:linear-gradient(135deg,#6d4cff,#4f7dff);display:grid;place-items:center">${markSVG(42, '#fff')}</div>
      <div><div class="mono" style="font-size:14px;color:#a99cff">Wake Pro · your portfolio</div><div style="font:600 34px FS;margin-top:6px">117 companies<span style="color:#77728f"> · </span><span style="color:#5aabff">12 need attention this week</span></div></div></div>`);
});
function projScale(c, t, x, y, z, hand = .5) {
  const hx = noise1(t * .35, 1) * 4 * hand, hy = noise1(t * .3, 2) * 3 * hand, hr = (noise1(t * .25, 3) * .12 * hand + (c.r || 0)) * Math.PI / 180, ax = (c.rx || 0) * Math.PI / 180;
  let X = (x - c.x - hx) * c.s, Y = (y - c.y - hy) * c.s, Z = z * c.s;
  const X1 = X * Math.cos(hr) - Y * Math.sin(hr), Y1 = X * Math.sin(hr) + Y * Math.cos(hr);
  const Y2 = Y1 * Math.cos(ax) - Z * Math.sin(ax), Z2 = Y1 * Math.sin(ax) + Z * Math.cos(ax), k = 1500 / (1500 - Z2);
  return { x: 960 + X1 * k, y: 540 + Y2 * k, k };
}
const PRO_R = () => ({ x: 960, y: 540, w: 340 * 1920 / 1680 });
const T_OUT = P('s1', 'Inside your company') - .25, T_HUB = P('s2', 'Wake Pro') - .35, T_SUM = P('s2', 'see your entire') - .2;
const proCam = t => {
  const R = PRO_R(), s0 = 1920 / R.w;
  return {
    x: 960,
    y: K(t, [[T_PRO, 540], [T_OUT, 540], [T_OUT + 2.8, 380, 'io3'], [T_HUB, 360, 'lin'], [T_HUB + 1.6, 150, 'io3'], [S('v1') + .3, 130, 'lin']]),
    s: KZ(t, [[T_PRO, s0], [T_PRO + 1.2, 1.7, 'io3'], [T_OUT, 1.55, 'lin'], [T_OUT + 2.8, .46, 'io3'], [T_HUB, .45, 'lin'], [T_HUB + 1.6, .36, 'io3'], [S('v1') + .3, .345, 'lin']]),
    rx: K(t, [[T_OUT - .1, 0], [T_OUT + 2.8, 54, 'io3'], [T_HUB, 55, 'lin'], [T_HUB + 1.6, 46, 'io3']]),
    r: K(t, [[T_OUT + .4, 0], [T_OUT + 2.8, -8, 'io2'], [S('v1') + .3, -22, 'lin']]),
  };
};
shot('sScale', T_PRO, S('v1') + .4, t => {
  const sh = $('sScale'), c = proCam(t); CAM($('wScale'), c, t, .5); MB(sh, proCam, t, .3);
  sh.style.opacity = EZ.io2(pr(t, T_PRO + .5, T_PRO + .95)) * (1 - EZ.io2(pr(t, S('v1') - .4, S('v1') + .15)));
  const tilt = pr(c.rx, 0, 55), hubQ = EZ.io3(pr(t, T_HUB, T_HUB + 1.2)), gq = EZ.io2(pr(t, S('s2') - .2, T_HUB + .9)) * .14;
  A(SC.floor, { x: 960, y: 540, o: .3 + .7 * tilt });
  SC.cards.forEach((cd, i) => {
    const t0 = T_OUT + .5 + cd.d / 3300 * 1.9, q = cd.center ? 1 : EZ.back(pr(t, t0, t0 + .45)), h = HUBS[cd.hub];
    const fog = lerp(1, .3 + .7 * (cd.r / (SC_ROWS - 1)), tilt);
    cd.px = lerp(cd.x, h.x, gq); cd.py = lerp(cd.y, h.y, gq);
    A(cd.el, { x: cd.px, y: cd.py, s: q, o: (cd.center ? 1 : clamp(q * 2)) * fog * (1 - .35 * hubQ * (cd.center ? .3 : 1)) });
    const lit = cd.center ? EZ.o3(pr(t, T_PRO + 1.0, T_PRO + 1.6)) : EZ.o3(pr(t, t0 + .25, t0 + .6)), pulse = .5 + .5 * Math.sin(t * 3 - cd.d / 300);
    cd.bd.style.boxShadow = `0 0 ${20 + 22 * pulse * lit}px ${lit * 4}px rgba(130,100,255,${.25 + .55 * lit})`;
    cd.el.style.borderColor = `color-mix(in srgb,${cd.hue} ${Math.round(44 + 40 * lit)}%,transparent)`;
    const wn = cd.warn && t > T_SUM + .2 + (i % 5) * .08;
    cd.stb.style.background = wn ? '#4ea4ff' : '#46e3a0'; cd.stb.style.boxShadow = `0 0 8px ${wn ? '#4ea4ff' : '#46e3a0'}`; cd.sts.textContent = wn ? '1 priority' : 'On track'; cd.sts.style.color = wn ? '#9ccbff' : '#a49fc0';
    // a beam of light from each company up to its Wake Pro hub
    const bq = EZ.io3(pr(t, T_HUB + .35 + cd.d / 3300 * .7, T_HUB + 1.0 + cd.d / 3300 * .7)), b = SC.beams[i];
    if (bq <= 0) { b.style.opacity = 0; return; }
    const dx = h.x - cd.px, dy = h.y - cd.py, dz = HUB_Z, L = Math.hypot(dx, dy, dz);
    b.style.width = L + 'px'; b.style.opacity = .85 * fog + .15;
    b.style.transform = `translate3d(${cd.px}px,${cd.py}px,0) rotateZ(${Math.atan2(dy, dx)}rad) rotateY(${-Math.atan2(dz, Math.hypot(dx, dy))}rad) scaleX(${bq})`;
  });
  // the investor level: hubs rise above the landscape and face the camera
  SC.hubs.forEach((hb, i) => {
    const q = EZ.back(pr(t, T_HUB + i * .15, T_HUB + .6 + i * .15)), rise = EZ.o3(pr(t, T_HUB + i * .15, T_HUB + .9 + i * .15));
    const m = SC.mk[i]; m.style.transform = `translate3d(${HUBS[i].x}px,${HUBS[i].y}px,${HUB_Z * rise}px) rotate(${-c.r}deg) rotateX(${-c.rx}deg) translate(-50%,-50%)`; m.style.visibility = 'visible';
    const bb = m.getBoundingClientRect(), k = Math.max(bb.width, bb.height) / 100;   // where the beams meet, on screen
    A(hb, { x: bb.x + bb.width / 2, y: bb.y + bb.height / 2, s: q * .46 * k, o: clamp(q * 2) });
    const hq = EZ.o3(pr(t, T_HUB + .2 + i * .15, T_HUB + 1.0 + i * .15)), pul = 1 + .05 * Math.sin(t * 2.4 + i);
    A(SC.halos[i], { x: HUBS[i].x, y: HUBS[i].y, s: hq * pul * .75, o: hq * .8 });
  });
  const sq = EZ.o4(pr(t, T_SUM, T_SUM + .6)); A(SC.sum, { x: 960, y: lerp(1080, 965, sq), o: sq });
});
