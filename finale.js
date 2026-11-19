// ============================================================ 6–8. WHAT CHANGES, NEXT STEPS, CLOSE
// A ruler of weeks: Wake flags it in week one; the camera pulls back to show how far away the
// quarter close is. Five teams fly in and fuse into one shared view of the same account. That
// view opens into three ways to get started. Then back to the sea: the wake crosses again, rises,
// and becomes the mark, the name and the address.
const css6 = document.createElement('style'); css6.textContent = `
#sCta{perspective:1300px;perspective-origin:960px 540px}
.cta{width:540px;height:620px}
.cta .ic{position:absolute;left:42px;top:42px;width:68px;height:68px;border-radius:20px;display:grid;place-items:center}
.cta .h{position:absolute;left:42px;top:142px;right:40px;font:600 48px FD;letter-spacing:-.04em;line-height:1.02}
.cta .p{position:absolute;left:42px;top:272px;right:40px;font:400 22px FS;color:#b8b3cf;line-height:1.42}
.cta .go{position:absolute;left:42px;bottom:42px;font:600 16px MM;letter-spacing:.08em;text-transform:uppercase;color:#c4b5ff}
.shr .rw{position:absolute;left:40px;right:40px;height:66px;border-radius:16px;background:#1a1730;display:flex;align-items:center;gap:16px;padding:0 24px;font:500 23px FS}
.shr .rw .d{width:12px;height:12px;border-radius:50%}
.shr .rw .n{width:150px;font:600 14px MM;letter-spacing:.12em;text-transform:uppercase;color:#a49fc0}
`; document.head.appendChild(css6);
$('shots').insertAdjacentHTML('beforeend', `
<div class="shot" id="sChg"><div class="world e" id="wChg" style="width:1920px;height:1080px"></div></div>
<div class="shot" id="sCta"><div class="world e" id="wCta" style="width:1920px;height:1080px"></div></div>
<div class="shot" id="sEnd"><canvas id="endCv" width="1920" height="1080"></canvas><svg id="endMark" class="e" width="400" height="207" viewBox="0 0 1269 657" style="overflow:visible"></svg>
  <div class="e word" id="endWord"></div><div class="e mono" id="endSub" style="font-size:22px;letter-spacing:.5em;color:#ddd7f2;white-space:nowrap"></div>
  <div class="e fd" id="endUrl" style="font-size:44px;font-weight:600;letter-spacing:-.03em;white-space:nowrap">wakepe.com</div>
  <div class="e mono" id="endCo" style="font-size:16px;letter-spacing:.36em;color:#9c97b8;white-space:nowrap">A Bliztic Group company</div></div>`);
const T_CHG = S('v1') - .1, T_ONE = S('v1b') - .35, T_CTA = S('n1') - .4, T_DB = S('v2') - .1, T_TOOL = P('v2', 'Wake works inside') - .3, T_SMART = P('v2', 'smarter') - .2;
const SEA_END = S('c2') + .35 - TL;          // local time 0 of the closing sea
const RX = w => 600 + (w - 1) * 300;
let CG = {}, CT = {}, EN = {};
BUILDERS.push(() => {
  const w = $('wChg');
  CG.ruler = mk(w, 'e', '', 'left:0;top:0;width:10px;height:10px');
  CG.ruler.innerHTML = `<div style="position:absolute;left:${RX(1) - 40}px;top:536px;width:${RX(13) - RX(1) + 80}px;height:6px;border-radius:3px;background:#221e36"></div>` +
    Array.from({ length: 13 }, (_, i) => `<div style="position:absolute;left:${RX(i + 1) - 1}px;top:524px;width:2px;height:30px;background:#3d3856"></div><div class="mono" style="position:absolute;left:${RX(i + 1) - 90}px;top:574px;width:180px;text-align:center;font-size:30px;color:#8a85a3">Week ${i + 1}</div>`).join('') +
    `<div id="cgFill" style="position:absolute;left:${RX(1)}px;top:533px;height:12px;border-radius:6px;width:0;background:linear-gradient(90deg,#4ea4ff,rgba(59,140,245,.25));box-shadow:0 0 20px rgba(59,140,245,.5)"></div>
     <div id="cgW" style="position:absolute;left:${RX(1) - 26}px;top:513px;width:52px;height:52px;border-radius:50%;background:#8b6cff;box-shadow:0 0 40px #8b6cff"></div>
     <div style="position:absolute;left:${RX(1) - 200}px;top:300px;width:400px;text-align:center"><div class="mono" style="font-size:30px;color:#c4b5ff">Wake flags it</div><div class="fd" style="font-size:120px;font-weight:600;margin-top:6px">Week 1</div></div>
     <div id="cgQ" style="position:absolute;left:${RX(13) - 22}px;top:517px;width:44px;height:44px;border-radius:50%;background:#5a4a3c"></div>
     <div style="position:absolute;left:${RX(13) - 250}px;top:300px;width:500px;text-align:center"><div class="mono" style="font-size:30px;color:#7f93b0">Quarter close report</div><div class="fd" style="font-size:120px;font-weight:600;margin-top:6px;color:#9a948c">Week 13</div></div>
     <div id="cgGap" style="position:absolute;left:${RX(7) - 500}px;top:650px;width:1000px;text-align:center;font:600 120px FD;letter-spacing:-.04em;color:#8cc4ff">12 weeks sooner</div>`;
  CG.fill = CG.ruler.querySelector('#cgFill'); CG.gap = CG.ruler.querySelector('#cgGap');
  const SH = [['Sales', 'Orders down 18%'], ['Finance', 'Paying 11 days late'], ['Operations', 'Two late deliveries, tickets open'], ['Inventory', 'Replacement parts reserved'], ['People', 'Dana Ruiz is leading the save']];
  CG.card = mk(w, 'e pane shr', `<div style="position:absolute;left:40px;top:36px;display:flex;align-items:center;gap:16px"><div style="width:50px;height:50px;border-radius:50%;background:linear-gradient(135deg,#a8d3ff,#3b8cf5);display:grid;place-items:center;font:700 22px FD;color:#0b1d3a">H</div><div style="font:600 32px FS">Halvorsen Supply</div></div>
     <div class="mono" style="position:absolute;right:40px;top:52px;font-size:14px;color:#a99cff">Every team, the same view</div>` +
    SH.map((r, i) => `<div class="rw" style="top:${118 + i * 78}px"><span class="d" style="background:${DEPTS[i].c};box-shadow:0 0 10px ${DEPTS[i].c}"></span><span class="n">${r[0]}</span><span>${r[1]}</span></div>`).join(''), 'width:1080px;height:540px');
  CG.rows = [...CG.card.querySelectorAll('.rw')];
  CG.chips = DEPTS.map(d => mk(w, 'e', `<span style="width:12px;height:12px;border-radius:50%;background:${d.c};box-shadow:0 0 10px ${d.c}"></span>${d.n}`, `display:flex;align-items:center;gap:12px;padding:16px 26px;border-radius:999px;background:#1a1730;box-shadow:0 0 0 1.5px ${d.c}88 inset;font:600 26px FS;white-space:nowrap`));
  // not another dashboard: Wake inside the tools the team already uses
  const wkChip = `<span class="wk" style="display:inline-flex;align-items:center;gap:8px;padding:6px 12px 6px 8px;border-radius:10px;background:rgba(109,76,255,.22);box-shadow:0 0 0 1.5px rgba(160,140,255,.55) inset;font:600 16px FS;color:#e2dbff"><span style="width:24px;height:24px;border-radius:7px;background:linear-gradient(135deg,#6d4cff,#4f7dff);display:grid;place-items:center">${markSVG(16, '#fff')}</span>Wake</span>`;
  const gl = (w, o = .12) => `<div style="height:12px;width:${w}%;border-radius:6px;background:rgba(236,232,255,${o})"></div>`;
  CG.db = mk(w, 'e pane', `<div class="mono" style="position:absolute;left:34px;top:28px;font-size:15px;color:#8e89a8">Another dashboard</div>
     <div style="position:absolute;left:34px;right:34px;top:72px;bottom:34px;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:1fr 1fr;gap:18px">${Array.from({ length: 6 }, (_, k) => `<div style="border-radius:16px;background:#16142a;padding:18px;display:flex;align-items:flex-end;gap:8px">${Array.from({ length: 9 }, (_, j) => `<div style="flex:1;height:${20 + hash(k * 9 + j) * 70}%;border-radius:4px;background:rgba(160,155,190,.28)"></div>`).join('')}</div>`).join('')}</div>`, 'width:1000px;height:560px');
  const DBS = ['Sales dashboard', 'Ops reporting', 'Finance BI'];
  CG.dbs = DBS.map((n, k) => mk(w, 'e pane', `<div style="position:absolute;left:0;right:0;top:0;height:54px;border-bottom:1px solid rgba(236,232,255,.07);display:flex;align-items:center;gap:9px;padding:0 22px"><span style="width:10px;height:10px;border-radius:50%;background:#3a3550"></span><span style="width:10px;height:10px;border-radius:50%;background:#3a3550"></span><span style="margin-left:8px;font:600 17px FS;color:#a9a3c2">${n}</span></div>
     <div style="position:absolute;left:26px;right:26px;top:76px;bottom:26px;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:1fr 1fr;gap:14px">${Array.from({ length: 6 }, (_, j) => `<div style="border-radius:12px;background:#16142a;padding:14px;display:flex;align-items:flex-end;gap:6px">${Array.from({ length: 7 }, (_, b) => `<span style="flex:1;border-radius:3px;background:rgba(150,140,200,.35);height:${18 + 70 * hash(k * 50 + j * 7 + b)}%"></span>`).join('')}</div>`).join('')}</div>`, 'width:900px;height:520px'));
  CG.login = mk(w, 'e pane', `<div style="position:absolute;left:0;right:0;top:0;height:54px;border-bottom:1px solid rgba(236,232,255,.07);display:flex;align-items:center;gap:9px;padding:0 22px"><span style="width:10px;height:10px;border-radius:50%;background:#3a3550"></span><span style="width:10px;height:10px;border-radius:50%;background:#3a3550"></span><span style="margin-left:8px;font:600 17px FS;color:#a9a3c2">One more dashboard</span></div>
     <div style="position:absolute;left:50%;top:110px;width:380px;margin-left:-190px"><div class="fd" style="font-size:38px;font-weight:600;text-align:center;letter-spacing:-.03em">Sign in</div><div style="margin-top:28px;height:52px;border-radius:12px;box-shadow:0 0 0 1.5px rgba(236,232,255,.14) inset"></div><div style="margin-top:14px;height:52px;border-radius:12px;box-shadow:0 0 0 1.5px rgba(236,232,255,.14) inset"></div><div style="margin-top:20px;height:52px;border-radius:12px;background:#3b3654"></div><div class="mono" style="margin-top:22px;text-align:center;font-size:13px;color:#7b7694">New user? Start training (4 modules)</div></div>`, 'width:900px;height:520px');
  CG.motes = Array.from({ length: 36 }, (_, k) => ({ el: mk(w, 'e', '', 'width:9px;height:9px;border-radius:50%;background:#c9b8ff;box-shadow:0 0 14px 3px rgba(150,120,255,.85)'), to: k % 3, h: hash(k * 3.7), h2: hash(k * 5.1) }));
  const TOOLS = [
    { h: 'Inbox', body: `${[70, 55, 62].map(x => `<div style="display:flex;gap:14px;align-items:center;padding:16px 0;border-bottom:1px solid rgba(236,232,255,.06)"><span style="width:34px;height:34px;border-radius:50%;background:#26233a"></span><div style="flex:1;display:grid;gap:8px">${gl(x * .6, .16)}${gl(x)}</div></div>`).join('')}
       <div class="hl" style="display:flex;gap:14px;align-items:center;padding:16px 14px;margin:6px -14px 0;border-radius:14px"><span style="width:34px;height:34px;border-radius:10px;background:linear-gradient(135deg,#6d4cff,#4f7dff);display:grid;place-items:center">${markSVG(22, '#fff')}</span><div><div style="font:600 19px FS">Halvorsen Supply needs attention</div><div style="font:400 16px FS;color:#a49fc0;margin-top:4px">Two late deliveries · $412K at stake</div></div></div>` },
    { h: '# accounts', body: `${[60, 80].map(x => `<div style="display:flex;gap:12px;margin:14px 0"><span style="width:34px;height:34px;border-radius:10px;background:#26233a;flex:none"></span><div style="flex:1;display:grid;gap:8px;padding-top:4px">${gl(30, .16)}${gl(x)}</div></div>`).join('')}
       <div class="hl" style="display:flex;gap:12px;margin:14px -14px 0;padding:14px;border-radius:14px"><span style="width:34px;height:34px;border-radius:10px;background:linear-gradient(135deg,#6d4cff,#4f7dff);display:grid;place-items:center;flex:none">${markSVG(22, '#fff')}</span><div style="font:400 18px FS;line-height:1.42;color:#e6e1f5"><b style="font-weight:600">Wake</b><br>Halvorsen is at risk after two late deliveries. Call their buyer by Wednesday.</div></div>` },
    { h: 'Halvorsen Supply', body: `${[['Owner', 'Dana Ruiz'], ['Stage', 'Renewal'], ['Annual value', '$412K']].map(r => `<div style="display:flex;justify-content:space-between;padding:12px 0;border-bottom:1px solid rgba(236,232,255,.06);font:500 18px FS"><span style="color:#8e89a8">${r[0]}</span><span>${r[1]}</span></div>`).join('')}
       <div class="hl" style="margin:18px -14px 0;padding:16px;border-radius:14px">${wkChip}<div style="font:600 20px FS;margin-top:12px">Churn risk: high</div><div style="font:400 16px FS;color:#a49fc0;margin-top:4px">Three linked signals across sales, finance and operations</div></div>` },
  ];
  CG.tools = TOOLS.map(tl => { const el = mk(w, 'e pane', `<div style="position:absolute;left:0;right:0;top:0;height:60px;border-bottom:1px solid rgba(236,232,255,.07);display:flex;align-items:center;gap:10px;padding:0 24px"><span style="width:11px;height:11px;border-radius:50%;background:#3a3550"></span><span style="width:11px;height:11px;border-radius:50%;background:#3a3550"></span><span style="margin-left:10px;font:600 19px FS;color:#cfc9e6">${tl.h}</span></div><div style="position:absolute;left:28px;right:28px;top:76px">${tl.body}</div>`, 'width:540px;height:460px'); return { el, hl: el.querySelector('.hl') }; });
  // calls to action
  const cw = $('wCta');
  CT.live = mk(cw, 'e', `<div style="display:flex;align-items:center;gap:16px"><span id="liveDot" style="width:14px;height:14px;border-radius:50%;background:#9effc1;box-shadow:0 0 16px #9effc1"></span><span class="mono" style="font-size:17px;letter-spacing:.3em;color:#e3def2">Explore Wake today</span></div>`);
  CT.dot = CT.live.querySelector('#liveDot');
  const C3 = [
    { ic: '<svg width="34" height="34" viewBox="0 0 34 34"><path d="M11 7l17 10-17 10z" fill="#fff"/></svg>', bg: 'linear-gradient(135deg,#6d4cff,#4f7dff)', h: 'The Wake Experience', p: 'Run a simulated company for a morning and watch Wake work, live.', go: 'Try the experience', viz: 'sim' },
    { ic: '<svg width="34" height="34" viewBox="0 0 34 34"><rect x="5" y="8" width="24" height="21" rx="4" fill="none" stroke="#fff" stroke-width="2.4"/><path d="M5 14h24M11 4v7M23 4v7" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>', bg: 'linear-gradient(135deg,#4f7dff,#36b4ff)', h: 'Talk with our team', p: 'Questions answered, and a guide through every step, whenever you need it.', go: 'Start a conversation', viz: 'cal' },
    { ic: '<svg width="34" height="34" viewBox="0 0 34 34"><path d="M17 4l3.7 7.6 8.3 1.2-6 5.9 1.4 8.3L17 23l-7.4 4 1.4-8.3-6-5.9 8.3-1.2z" fill="#fff"/></svg>', bg: 'linear-gradient(135deg,#a855f7,#6d4cff)', h: 'Founding Partner Program', p: 'A three month deployment ahead of commercial launch, at a founding rate.', go: 'Ask about partnering', viz: 'fp' },
  ];
  CT.cards = C3.map(c => {
    const el = mk(cw, 'e pane cta', `<div class="ic" style="background:${c.bg}">${c.ic}</div><div class="h">${c.h}</div><div class="p">${c.p}</div><div class="go">${c.go} →</div><div class="viz" style="position:absolute;left:42px;right:42px;top:400px;height:110px"></div>`);
    const v = el.querySelector('.viz');
    if (c.viz === 'sim') v.innerHTML = `<div style="display:flex;align-items:center;justify-content:space-between"><div class="fd" id="simClk" style="font-size:54px;font-weight:600;letter-spacing:-.04em">7:00 AM</div><div style="display:flex;gap:8px">${[0, 1, 2].map(() => `<span class="simI" style="width:54px;height:54px;border-radius:14px;background:#1d1936;box-shadow:0 0 0 1.5px rgba(160,140,255,.35) inset;opacity:0"></span>`).join('')}</div></div><div style="height:6px;border-radius:3px;background:#1d1a30;margin-top:26px"><div id="simBar" style="height:6px;border-radius:3px;width:0;background:linear-gradient(90deg,#8b6cff,#4f8cff)"></div></div>`;
    if (c.viz === 'cal') v.innerHTML = `<div style="display:flex;gap:12px">${['Tue 10:00', 'Wed 2:30', 'Thu 9:00'].map(s => `<span class="slot" style="flex:1;padding:20px 0;text-align:center;border-radius:14px;box-shadow:0 0 0 1.5px rgba(160,180,255,.32) inset;font:500 20px FS;color:#cfd8ff">${s}</span>`).join('')}</div>`;
    if (c.viz === 'fp') v.innerHTML = `<div style="display:flex;gap:12px">${['Weeks 1 – 4', 'Weeks 5 – 8', 'Weeks 9 – 12'].map(s => `<div style="flex:1"><div style="height:8px;border-radius:4px;background:#2a2342"><div class="fpb" style="height:8px;border-radius:4px;width:0;background:linear-gradient(90deg,#a855f7,#6d4cff)"></div></div><div class="mono" style="margin-top:14px;font-size:12px;letter-spacing:.1em;color:#a49fc0">${s}</div></div>`).join('')}</div>`;
    return { el, v };
  });
  CT.clk = CT.cards[0].v.querySelector('#simClk'); CT.simI = [...CT.cards[0].v.querySelectorAll('.simI')]; CT.simBar = CT.cards[0].v.querySelector('#simBar');
  CT.slots = [...CT.cards[1].v.querySelectorAll('.slot')]; CT.fpb = [...CT.cards[2].v.querySelectorAll('.fpb')];
  CT.url = mk(cw, 'e fd', 'wakepe.com', 'font-size:48px;font-weight:600;letter-spacing:-.03em;white-space:nowrap');
  // close
  EN.sheen = sheenMark($('endMark'), 'c');
  $('endWord').innerHTML = 'Wake'.split('').map(c => `<span style="display:inline-block">${c}</span>`).join('');
  EN.letters = [...$('endWord').children];
});
// ---------- what changes
const TD = () => T_SMART - T_TOOL, TF = i => T_TOOL + TD() * [.24, .55, .86][i];
const chgCam = t => ({
  x: K(t, [[T_CHG, RX(1)], [S('v1') + .9, RX(1)], [P('v1', 'not quarters') + .2, RX(7), 'io4'], [T_ONE, RX(7) + 40, 'lin'], [T_ONE + .7, 960, 'io4'], [TF(0) - 1.0, 960, 'lin'], [TF(0) - .1, 560, 'io2'], [TF(2) + .1, 1360, 'lin'], [T_SMART + .8, 960, 'io3']]),
  y: K(t, [[T_CHG, 520], [P('v1', 'not quarters') + .2, 560, 'io4'], [T_ONE + .7, 540, 'io4'], [TF(0) - 1.0, 540, 'lin'], [TF(0) - .1, 565, 'io2'], [TF(2) + .1, 565, 'lin'], [T_SMART + .8, 545, 'io3']]),
  s: KZ(t, [[T_CHG, 1.6], [S('v1') + .9, 1.25, 'io3'], [P('v1', 'not quarters') + .2, .44, 'io4'], [T_ONE, .42, 'lin'], [T_ONE + .7, 1, 'io4'], [T_DB - .3, 1.06, 'lin'], [T_DB + .5, .95, 'io3'], [TF(0) - 1.0, .98, 'lin'], [TF(0) - .1, 1.2, 'io2'], [TF(2) + .1, 1.22, 'lin'], [T_SMART + .8, .96, 'io3'], [T_CTA, .99, 'lin'], [T_CTA + .6, .9, 'io2']]),
});
shot('sChg', T_CHG, T_CTA + .6, t => {
  const sh = $('sChg'); CAM($('wChg'), chgCam(t), t, .5); MB(sh, chgCam, t, .12);
  sh.style.opacity = EZ.io2(pr(t, T_CHG, T_CHG + .6)) * (1 - EZ.io2(pr(t, T_CTA + .25, T_CTA + .65)));
  const rOut = EZ.io3(pr(t, T_ONE - .1, T_ONE + .5));
  A(CG.ruler, { x: 0, y: 0, o: 1 - rOut });
  CG.ruler.style.transform = 'none';
  const fq = EZ.io3(pr(t, S('v1') + .9, P('v1', 'not quarters') + .3)); CG.fill.style.width = (RX(13) - RX(1)) * fq + 'px';
  CG.gap.style.opacity = EZ.o3(pr(t, P('v1', 'not quarters'), P('v1', 'not quarters') + .6));
  const cq = EZ.o4(pr(t, T_ONE + .45, T_ONE + 1.05));
  const cOut = EZ.io3(pr(t, T_DB - .2, T_DB + .4));
  A(CG.card, { x: 960, y: 560 - cOut * 60, s: lerp(.8, 1, cq) * lerp(1, .85, cOut), o: cq * (1 - cOut), blur: cOut * 8 });
  // another dashboard comes up, then steps aside for the tools the team already uses
  A(CG.db, { o: 0 });
  const fold = P('v2', 'Wake works') - .75, stackW = [...CG.dbs, CG.login];
  stackW.forEach((d, k) => {
    const t0 = T_DB + k * .2, q = EZ.o4(pr(t, t0, t0 + .5)), f = EZ.i3(pr(t, fold + (3 - k) * .08, fold + .45 + (3 - k) * .08)), off = k - 1.5;
    A(d, { x: 960 + off * 60 + (1 - q) * 120, y: 560 - off * 34 + (1 - q) * 60 + f * 20, r: off * 2.2 * (1 - f), s: lerp(.9, 1, q) * lerp(1, .55, f), sy: lerp(1, .02, f), o: q * (1 - pr(f, .7, 1)) * (k < 3 ? .75 : 1), f: k < 3 ? 'grayscale(1) brightness(.8)' : '' });
  });
  CG.motes.forEach((m, k) => {
    const t0 = fold + .35 + m.h * .35, q = EZ.io3(pr(t, t0, t0 + .9)), tx = 960 + (m.to - 1) * 590, ty = 600 - 100 * m.h2;
    const sx = 960 + (m.h - .5) * 700, sy = 580 + (m.h2 - .5) * 30, cx = lerp(sx, tx, .5), cy = Math.min(sy, ty) - 180 - 120 * m.h;
    const u = 1 - q, x = u * u * sx + 2 * u * q * cx + q * q * tx, y = u * u * sy + 2 * u * q * cy + q * q * ty;
    A(m.el, { x, y, o: clamp(pr(t, t0 - .05, t0 + .1)) * (1 - pr(q, .85, 1)), s: lerp(1, .6, q) });
  });
  CG.tools.forEach((tl, i) => {
    const q = EZ.io3(pr(t, T_TOOL + i * .14, T_TOOL + .7 + i * .14)), out = EZ.io3(pr(t, T_CTA + .1, T_CTA + .55)), land = EZ.back(pr(t, TF(i) - .2, TF(i) + .35));
    tl.hl.style.opacity = clamp(land * 2); tl.hl.style.transform = `translateY(${(1 - clamp(land)) * 24}px) scale(${lerp(.94, 1, clamp(land))})`;
    A(tl.el, { x: 960 + (i - 1) * 590, y: lerp(640, 560, q), o: q * (1 - out), s: lerp(.9, 1, q) * lerp(1, .9, out) });
    const g = Math.max(.75 * EZ.o3(pr(t, TF(i), TF(i) + .5)), EZ.o3(pr(t, T_SMART + i * .2, T_SMART + .5 + i * .2))), pul = .5 + .5 * Math.sin(t * 4 + i);
    tl.hl.style.background = `rgba(109,76,255,${.08 + .17 * g})`; tl.hl.style.boxShadow = `0 0 0 ${1.5 * g}px rgba(160,140,255,${.6 * g}) inset, 0 0 ${40 * g * (.6 + .4 * pul)}px -6px rgba(124,92,255,${.7 * g})`;
  });
  const ow = EZ.o3(pr(t, P('v1b', 'owner') - .3, P('v1b', 'owner') + .3));
  CG.rows.forEach((r, i) => { const q = EZ.o4(pr(t, T_ONE + .6 + i * .42, T_ONE + 1.1 + i * .42)); r.style.opacity = q * (i === 4 ? 1 : lerp(1, .55, ow)); r.style.transform = `translateX(${(1 - q) * (i % 2 ? 40 : -40)}px)`;
    if (i === 4) { r.style.background = `rgba(109,76,255,${.22 * ow})`; r.style.boxShadow = `0 0 0 ${1.5 * ow}px rgba(160,140,255,${.6 * ow}) inset, 0 0 ${40 * ow}px -8px rgba(124,92,255,${.8 * ow})`; r.style.borderRadius = '14px'; } });
  CG.chips.forEach((c, i) => {
    const a = -Math.PI / 2 + i * Math.PI * 2 / 5, q = EZ.io4(pr(t, T_ONE + i * .05, T_ONE + .7 + i * .05));
    A(c, { x: lerp(960 + Math.cos(a) * 760, 960, q), y: lerp(560 + Math.sin(a) * 420, 400 + i * 78, q), s: lerp(1, .6, q), o: clamp(pr(t, T_ONE - .2, T_ONE + .1) * 3) * (1 - pr(q, .75, 1)) });
  });
});
// ---------- next steps
const CTA_V = i => S(['n2', 'n3', 'n4'][i]) - .25, CTA_E = i => E(['n2', 'n3', 'n4'][i]), CTA_OV = () => E('n4') + .35;
const ctaCam = t => {
  const X = i => 960 + (i - 1) * 600, v = CTA_V, e = CTA_E, ov = CTA_OV();
  return {
    x: K(t, [[T_CTA, 960], [v(0) - .1, 960, 'lin'], [v(0) + .55, X(0), 'io3'], [e(0), X(0) + 36, 'lin'], [v(1) + .55, X(1), 'io3'], [e(1), X(1) + 36, 'lin'], [v(2) + .55, X(2), 'io3'], [ov - .1, X(2) + 36, 'lin'], [ov + 1.7, 960, 'io3']]),
    y: K(t, [[T_CTA, 560], [v(0) + .55, 560, 'io3'], [ov + 1.7, 600, 'io3'], [SEA_END - .5, 590, 'lin'], [SEA_END + 1.5, 300, 'io2']]),
    s: KZ(t, [[T_CTA, .9], [S('n1') + 1.4, 1.0, 'io3'], [v(0) - .1, 1.0, 'lin'], [v(0) + .55, 1.42, 'io3'], [e(0), 1.46, 'lin'], [v(1) + .55, 1.42, 'io3'], [e(1), 1.46, 'lin'], [v(2) + .55, 1.42, 'io3'], [ov - .1, 1.47, 'lin'], [ov + 1.7, .9, 'io3'], [SEA_END - .5, .95, 'lin'], [SEA_END + .9, .9, 'lin']]),
    ry: K(t, [[v(1) - .05, 0], [v(1) + .2, -3, 'io2'], [v(1) + .55, 0, 'io2'], [v(2) - .05, 0], [v(2) + .2, -3, 'io2'], [v(2) + .55, 0, 'io2']]),
    rx: K(t, [[SEA_END - .6, 0], [SEA_END + 1.5, 74, 'io2']]),           // the cards lie down into the sea
  };
};
shot('sCta', T_CTA, SEA_END + 1.7, t => {
  const sh = $('sCta'); CAM($('wCta'), ctaCam(t), t, .5); MB(sh, ctaCam, t, .12);
  sh.style.opacity = EZ.io2(pr(t, T_CTA, T_CTA + .3)) * (1 - EZ.io2(pr(t, SEA_END + .3, SEA_END + 1.6)));
  const lq = EZ.o3(pr(t, S('n1') - .1, S('n1') + .6)); A(CT.live, { x: 960, y: 210, o: lq * (1 - .6 * pr(t, CTA_V(0), CTA_V(0) + .5)) + .6 * lq * pr(t, CTA_OV(), CTA_OV() + .6), blur: (1 - lq) * 10 });
  CT.dot.style.transform = `scale(${1 + .3 * Math.sin(t * 5)})`;
  const v = CTA_V, ov = CTA_OV();
  CT.cards.forEach((cd, i) => {
    const q = EZ.io3(pr(t, T_CTA + i * .08, T_CTA + .8 + i * .08));
    const hot = t > v(i) - .1 && t < (i < 2 ? v(i + 1) - .1 : ov) ? 1 : 0;
    const focus = t > v(0) - .1 && t < ov;
    A(cd.el, { x: lerp(960 + (i - 1) * 200, 960 + (i - 1) * 600, q), y: lerp(560, 580, q), o: clamp(q * 1.6) * (focus ? (hot ? 1 : .4) : 1), s: lerp(.6, 1, q) });
    cd.el.style.boxShadow = `0 0 0 ${hot ? 2 : 1.5}px rgba(160,140,255,${hot ? .65 : .24}) inset, 0 40px 90px -30px rgba(0,0,0,.9)${hot ? ',0 0 90px -20px rgba(124,92,255,.65)' : ''}`;
  });
  const sq = pr(t, v(0) + .5, CTA_E(0)), mins = 7 * 60 + Math.round(EZ.io2(sq) * 298);
  CT.clk.textContent = `${Math.floor(mins / 60) > 12 ? Math.floor(mins / 60) - 12 : Math.floor(mins / 60)}:${String(mins % 60).padStart(2, '0')} AM`;
  CT.simBar.style.width = sq * 100 + '%'; CT.simI.forEach((s, k) => s.style.opacity = sq > .2 + k * .25 ? 1 : 0);
  CT.slots.forEach((s, k) => { const on = k === 1 && t > v(1) + 1.4; s.style.background = on ? 'linear-gradient(135deg,#4f7dff,#36b4ff)' : 'transparent'; s.style.color = on ? '#fff' : '#cfd8ff'; });
  CT.fpb.forEach((b, k) => b.style.width = 100 * EZ.io2(pr(t, v(2) + .7 + k * 1.2, v(2) + 1.6 + k * 1.2)) + '%');
  A(CT.url, { x: 960, y: 1000, o: EZ.o3(pr(t, ov + .3, ov + 1.0)) });
});
// ---------- close: the sea again, and the wake becomes the mark
const EW = TL + .45;                                   // the wordmark follows the mark
shot('sEnd', SEA_END, TM.total + 1, t => {
  const tl = t - SEA_END;
  drawSea($('endCv'), tl * SP, -1);
  markLock($('endMark'), tl, TL, 0, 46, .55);              // no pop, no flash: the mark settles in
  EN.sheen.setAttribute('x', K(tl, [[TL + .2, -500], [TL + 1.1, 1700, 'io2']]));
  EN.letters.forEach((l, i) => { const q = EZ.o4(pr(tl, EW + i * .07, EW + .6 + i * .07)); l.style.transform = `translateY(${(1 - q) * 70}px) rotateX(${(1 - q) * -80}deg)`; l.style.opacity = q; l.style.filter = q < 1 ? `blur(${(1 - q) * 10}px)` : ''; });
  A($('endWord'), { x: 960, y: 668 });
  scramble($('endSub'), 'OPERATIONAL INTELLIGENCE', pr(tl, EW + .45, EW + 1.45), 9);
  A($('endSub'), { x: 960, y: 768, o: pr(tl, EW + .4, EW + .5) });
  A($('endUrl'), { x: 960, y: 868, o: EZ.o3(pr(tl, EW + 1.3, EW + 2.0)) });
  A($('endCo'), { x: 960, y: 990, o: EZ.o2(pr(tl, EW + 1.8, EW + 2.6)) });
});

