// ============================================================ 5. THE PRODUCT
// The hand-off message opens into Wake itself: the account story, the steps, the timeline that
// shows week one against month end. Finance and operations flip in with their own Monday briefs.
// Someone asks a question and gets an answer. Then the app pulls back to become one company in
// a Wake Pro portfolio.
const css5 = document.createElement('style'); css5.textContent = `
.app{width:1680px;height:940px;border-radius:30px;background:#0c0b15;box-shadow:0 0 0 1.5px rgba(236,232,255,.1) inset,0 60px 140px -40px rgba(0,0,0,.9);overflow:hidden}
.side{position:absolute;left:0;top:0;bottom:0;width:250px;background:#100e1c;box-shadow:1px 0 0 rgba(236,232,255,.06)}
.nav{position:absolute;left:18px;width:214px;height:50px;border-radius:12px;display:flex;align-items:center;padding-left:18px;font:500 19px FS;color:#a8a3c2}
.panel{position:absolute;border-radius:22px;background:#14121f;box-shadow:0 0 0 1px rgba(236,232,255,.07) inset}
.srow{position:absolute;left:28px;right:28px;height:88px;border-radius:16px;background:#1a1729;display:flex;align-items:center;gap:16px;padding:0 24px}
.srow .d{width:12px;height:12px;border-radius:50%}
.srow .t{font:500 22px FS;color:#ece8f7}
.srow .m{font:400 16px FS;color:#8e89a8;margin-top:4px}
.srow .v{margin-left:auto;font:600 30px FD;color:#5aabff;letter-spacing:-.03em}
.stp{position:absolute;left:30px;right:30px;display:flex;gap:16px;align-items:flex-start;font:400 21px FS;color:#dcd7ec;line-height:1.35}
.stp .c{flex:none;width:32px;height:32px;border-radius:50%;box-shadow:0 0 0 1.5px #5d5679 inset;display:grid;place-items:center}
.brief{width:520px;height:620px}
.brief .it{position:absolute;left:30px;right:30px;height:104px;border-radius:18px;background:#1b1832;padding:20px 22px;box-sizing:border-box}
.brief .it .k{font:600 14px MM;letter-spacing:.12em;text-transform:uppercase}
.brief .it .x{font:500 22px FS;color:#ece8f7;margin-top:8px;letter-spacing:-.01em}
.ask{width:1120px;height:100px;border-radius:50px;background:#161330;box-shadow:0 0 0 1.5px rgba(160,140,255,.38) inset,0 0 70px -10px rgba(124,92,255,.55)}
.co{width:340px;height:200px}
.co .nm{position:absolute;left:24px;top:22px;font:600 22px FS;letter-spacing:-.01em}
`; document.head.appendChild(css5);
$('shots').insertAdjacentHTML('beforeend', `<div class="shot" id="sApp"><div class="world e" id="wApp" style="width:1920px;height:1080px"></div></div>`);
const T_PRO = S('s1') - .45, CHK = CHECK.replace('#06140d', '#fff');
let AP = {};
BUILDERS.push(() => {
  const ap = $('wApp');
  AP.win = mk(ap, 'e app', `<div class="side"><div style="position:absolute;left:30px;top:32px;display:flex;align-items:center;gap:12px">${markSVG(40)}<span style="font:600 28px FD;letter-spacing:-.04em">Wake</span></div>
      ${['Monday brief', 'Operations', 'Ask Wake', 'Portfolio'].map((n, i) => `<div class="nav" style="top:${116 + i * 58}px">${n}</div>`).join('')}
      <div class="mono" style="position:absolute;left:32px;bottom:32px;font-size:11px;color:#6f6a88">Northwind Industrial</div></div>
    <div style="position:absolute;left:250px;right:0;top:0;height:80px;border-bottom:1px solid rgba(236,232,255,.06)"><div style="position:absolute;left:44px;top:22px;width:540px;height:38px;border-radius:10px;background:#16141f"></div><div class="mono" style="position:absolute;right:44px;top:32px;font-size:13px;color:#8e89a8">Monday · 7:02 AM</div></div>
    <div id="apMain" style="position:absolute;left:250px;right:0;top:80px;bottom:0"></div>`);
  AP.navs = [...AP.win.querySelectorAll('.nav')]; const main = AP.win.querySelector('#apMain');
  AP.ins = mk(main, 'e', `<div style="position:absolute;left:50px;top:40px;display:flex;gap:10px"><span class="mono" style="font-size:12px;padding:8px 13px;border-radius:99px;background:rgba(78,164,255,.13);color:#9ccbff">Priority 1</span><span class="mono" style="font-size:12px;padding:8px 13px;border-radius:99px;background:rgba(124,92,255,.15);color:#c4b5ff">Flagged in week 1</span></div>
      <div class="fd" style="position:absolute;left:48px;top:90px;font-size:64px;font-weight:600;white-space:nowrap">Overtime is climbing at Mesa</div>
      <div class="fd" id="apV" style="position:absolute;right:56px;top:74px;font-size:84px;font-weight:600;color:#5aabff;letter-spacing:-.05em">$186K</div><div class="mono" style="position:absolute;right:58px;top:168px;font-size:13px;color:#8e89a8">A year in extra labor</div>
      <div class="panel" id="apSig" style="left:50px;top:220px;width:800px;height:430px"><div class="mono" style="position:absolute;left:30px;top:26px;font-size:13px;color:#8e89a8">Three signals, one cause</div></div>
      <div class="panel" id="apDo" style="left:874px;top:220px;width:530px;height:430px"><div class="mono" style="position:absolute;left:30px;top:26px;font-size:13px;color:#8e89a8">What to do</div></div>
      <div class="panel" id="apTl" style="left:50px;top:672px;width:1354px;height:170px"><div class="mono" style="position:absolute;left:30px;top:26px;font-size:13px;color:#8e89a8">When it shows up</div></div>`, 'width:1430px;height:860px;transform-origin:50% 50%');
  AP.v = AP.ins.querySelector('#apV');
  const sg = AP.ins.querySelector('#apSig');
  AP.srows = [[DEPTS[1].c, 'Overtime up 22%', 'Payroll · against the last 90 days', '+22%'], [DEPTS[2].c, 'Second shift two people short', 'Scheduling · every week since August', '−2'], [DEPTS[4].c, 'Shift lead role still open', 'People · posted 41 days ago', '41d']]
    .map((r, i) => mk(sg, 'srow', `<span class="d" style="background:${r[0]};box-shadow:0 0 10px ${r[0]}"></span><div><div class="t">${r[1]}</div><div class="m">${r[2]}</div></div><span class="v">${r[3]}</span>`, `top:${74 + i * 108}px`));
  AP.link = mk(sg, '', '', 'position:absolute;left:57px;top:118px;width:3px;height:0;border-radius:2px;background:linear-gradient(#8b6cff,#4f8cff);box-shadow:0 0 12px rgba(139,108,255,.9)');
  const dp = AP.ins.querySelector('#apDo');
  AP.steps = ['Approve the open shift lead hire', 'Cross-train two operators for second shift', 'Review overtime approvals weekly'].map((s, i) => mk(dp, 'stp', `<span class="c">${CHK}</span><span>${s}</span>`, `top:${78 + i * 86}px`));
  AP.stepC = AP.steps.map(s => s.querySelector('.c'));
  AP.owner = mk(dp, '', `<div style="display:flex;align-items:center;gap:14px"><div style="width:48px;height:48px;border-radius:50%;background:linear-gradient(135deg,#bcdcff,#7c5cff);display:grid;place-items:center;font:700 17px FD;color:#10173a">AW</div><div><div style="font:600 20px FS">Alex Wilson</div><div class="mono" style="font-size:11px;margin-top:3px;color:#8e89a8">Operations lead · notified 7:02 AM</div></div></div>`, 'position:absolute;left:30px;bottom:28px');
  const tl = AP.ins.querySelector('#apTl');
  AP.tlBar = mk(tl, '', `${Array.from({ length: 8 }, (_, i) => `<div style="position:absolute;left:${i * 162}px;top:0;width:1px;height:16px;background:#3a3650"></div><div class="mono" style="position:absolute;left:${i * 162 - 30}px;top:26px;width:60px;text-align:center;font-size:12px;color:#77728f">Week ${i + 1}</div>`).join('')}
      <div id="tlW" style="position:absolute;left:-12px;top:-12px;width:24px;height:24px;border-radius:50%;background:#8b6cff;box-shadow:0 0 22px #8b6cff"></div><div class="mono" style="position:absolute;left:-10px;top:-46px;color:#c4b5ff;white-space:nowrap;font-size:13px">Wake flags it</div>
      <div style="position:absolute;left:1124px;top:-9px;width:18px;height:18px;border-radius:50%;background:#3a4d6a"></div><div class="mono" style="position:absolute;left:1000px;top:-44px;color:#7f93b0;white-space:nowrap;font-size:13px">Month end report</div>
      <div id="tlFill" style="position:absolute;left:0;top:7px;height:3px;width:0;background:linear-gradient(90deg,#8b6cff,rgba(139,108,255,0))"></div>`, 'position:absolute;left:66px;top:100px;width:1240px;height:40px');
  AP.tlW = AP.tlBar.querySelector('#tlW'); AP.tlFill = AP.tlBar.querySelector('#tlFill');
  const BR = [
    { r: 'Sales', who: 'Dana Ruiz', role: 'Account owner', c: DEPTS[0].c, it: [['At risk', 'Halvorsen Supply, $412K a year'], ['Opportunity', 'Two accounts ready to expand'], ['Watch', 'Quote win rate down 6 points']] },
    { r: 'Finance', who: 'Marcus Lee', role: 'Controller', c: DEPTS[1].c, it: [['Cash', '$680K stuck past 60 days'], ['At risk', 'Halvorsen paying 11 days late'], ['Watch', 'Freight costs up 12% this month']] },
    { r: 'Operations', who: 'Alex Wilson', role: 'Operations lead', c: DEPTS[2].c, it: [['Cost', 'Overtime ahead of volume at Mesa'], ['At risk', 'Two late deliveries to Halvorsen'], ['Watch', 'Supplier lead times up 6 days']] },
  ];
  AP.briefs = BR.map(b => mk(ap, 'e pane brief', `<div style="position:absolute;left:30px;top:32px;display:flex;align-items:center;gap:10px"><span style="width:11px;height:11px;border-radius:50%;background:${b.c};box-shadow:0 0 10px ${b.c}"></span><span class="mono" style="font-size:13px;color:#cfc9e6">Monday brief · ${b.r}</span></div>
      <div style="position:absolute;left:30px;top:70px;font:600 30px FS;letter-spacing:-.01em">${b.who}</div><div class="mono" style="position:absolute;left:30px;top:112px;font-size:12px;color:#8e89a8">${b.role}</div>
      ${b.it.map((x, i) => `<div class="it" style="top:${158 + i * 118}px"><div class="k" style="color:${x[0] === 'At risk' || x[0] === 'Cash' || x[0] === 'Cost' ? '#9ccbff' : '#b8a9ff'}">${x[0]}</div><div class="x">${x[1]}</div></div>`).join('')}
      <div class="mono" style="position:absolute;left:30px;bottom:30px;font-size:11px;color:#6f6a88">Delivered Monday, 7:00 AM</div>`));
  AP.ask = mk(ap, 'e ask', `<div style="position:absolute;left:28px;top:24px;width:52px;height:52px;border-radius:15px;background:linear-gradient(135deg,#6d4cff,#4f7dff);display:grid;place-items:center">${markSVG(34, '#fff')}</div>
      <div id="askT" style="position:absolute;left:104px;top:31px;font:400 30px FS;color:#f3efe6;white-space:nowrap"></div><div id="askC" style="position:absolute;top:30px;width:3px;height:40px;background:#a58bff"></div>`);
  AP.askT = AP.ask.querySelector('#askT'); AP.askC = AP.ask.querySelector('#askC');
  AP.ans = mk(ap, 'e pane', `<div class="mono" style="position:absolute;left:38px;top:32px;font-size:13px;color:#b8a9ff">Answer · 2.1 seconds</div>
      <div id="ansT" style="position:absolute;left:38px;top:70px;right:40px;font:400 29px FS;line-height:1.42;color:#ece8f7"></div>
      <div style="position:absolute;left:38px;top:236px;width:540px">${[['Supplier price increase on 3 parts', '−1.6 pts', 320], ['More expedited freight', '−0.8 pts', 160]].map(r => `<div style="margin-bottom:24px"><div style="display:flex;justify-content:space-between;font:500 21px FS;color:#cfc9e6"><span>${r[0]}</span><span style="color:#5aabff;font-family:FD;font-weight:600">${r[1]}</span></div><div style="height:10px;border-radius:5px;background:#1d1a30;margin-top:10px"><div class="ab" data-w="${r[2]}" style="height:10px;border-radius:5px;width:0;background:linear-gradient(90deg,#4ea4ff,#7c5cff)"></div></div></div>`).join('')}</div>
      <div id="ansA" style="position:absolute;right:40px;bottom:40px;padding:18px 26px;border-radius:14px;background:#6d4cff;font:600 20px FS;box-shadow:0 10px 40px -10px rgba(109,76,255,.8)">Update pricing on 3 parts</div>`, 'width:1120px;height:380px');
  AP.ansT = AP.ans.querySelector('#ansT'); AP.ab = [...AP.ans.querySelectorAll('.ab')]; AP.ansA = AP.ans.querySelector('#ansA');
});
const CON = () => P('d2', 'traces it'), FW = () => P('d2', 'first week'), OWN = () => P('d2', 'person who owns'), EXA = () => P('d2', 'exactly what');
const appCam = t => ({
  // a guided look: when it was caught, who owns it, what to do
  x: K(t, [[T_OPEN + .7, 960], [FW() - .7, 960], [FW() + .3, 1033, 'io3'], [CON() - .1, 1036, 'lin'], [CON() + .8, 800, 'io3'], [OWN() - .3, 805, 'lin'], [OWN() + .6, 1308, 'io3'], [EXA() - .5, 1312, 'lin'], [EXA() + .3, 1507, 'io3'], [S('d3') - .25, 1510, 'lin'], [S('d3') + .5, 960, 'io3']]),
  y: K(t, [[T_OPEN + .7, 540], [S('d2') + .5, 520, 'io3'], [FW() - .7, 520], [FW() + .3, 906, 'io3'], [CON() - .1, 908, 'lin'], [CON() + .8, 590, 'io3'], [OWN() - .3, 588, 'lin'], [OWN() + .6, 751, 'io3'], [EXA() - .5, 748, 'lin'], [EXA() + .3, 553, 'io3'], [S('d3') - .25, 550, 'lin'], [S('d3') + .5, 540, 'io3'], [S('d4') - .3, 540], [S('d4') + .5, 520, 'io3']]),
  s: KZ(t, [[T_OPEN + .7, 1], [S('d2') + .3, 1.05, 'io3'], [FW() - .7, 1.06], [FW() + .3, 1.3, 'io3'], [CON() - .1, 1.31, 'lin'], [CON() + .8, 1.3, 'io3'], [OWN() - .3, 1.32, 'lin'], [OWN() + .6, 1.36, 'io3'], [EXA() - .5, 1.37, 'lin'], [EXA() + .3, 1.32, 'io3'], [S('d3') - .25, 1.33, 'lin'], [S('d3') + .5, 1.0, 'io3'], [P('d3', 'start their') - .3, 1], [P('d3', 'start their') + .5, .93, 'io3'], [S('d4') - .3, .94], [S('d4') + .3, 1.04, 'io3'], [T_PRO, 1.0, 'io2']]),
  ry: K(t, [[S('d3') - .3, 0], [S('d3') + .2, 3, 'io3'], [P('d3', 'start their') + .5, 0, 'io3']]),
});
const MSG_R = () => ({ x: TK.mx, y: TK.my, w: 760 * 1920 / 1680 });
shot('sApp', T_OPEN, T_PRO + .9, t => {
  const sh = $('sApp'), w = $('wApp');
  if (t < T_OPEN + .7) { w.style.transform = camStr(thinkCam2(t), t, .8) + ' ' + pinStr(MSG_R()); sh.style.filter = ''; }
  else if (t < T_PRO) { CAM(w, appCam(t), t, lerp(.8, .6, pr(t, T_OPEN + .7, T_OPEN + 1.5))); MB(sh, appCam, t); }
  else { w.style.transform = camStr(proCam(t), t, .6) + ' ' + pinStr(PRO_R()); MB(sh, proCam, t); }
  sh.style.opacity = EZ.io2(pr(t, T_OPEN + .32, T_OPEN + .62)) * (1 - EZ.io2(pr(t, T_PRO + .55, T_PRO + 1.0)));
  const fanT = P('d3', 'start their') - .35;
  const briefOut = EZ.io4(pr(t, fanT, fanT + .6));
  A(AP.win, { x: 960, y: 540, o: 1 - briefOut, s: lerp(1, .6, briefOut) });
  AP.navs.forEach((n, i) => { const on = (t > T_PRO + .2 ? 3 : t > S('d4') - .3 ? 2 : t < S('d3') - .2 ? 1 : 0) === i; n.style.background = on ? 'rgba(124,92,255,.17)' : 'transparent'; n.style.color = on ? '#f3efe6' : '#a8a3c2'; });
  AP.v.textContent = '$' + Math.round(186 * EZ.o3(pr(t, T_OPEN + .5, S('d2') + .6))) + 'K';
  AP.srows.forEach((r, i) => { const q = EZ.o4(pr(t, S('d1') + .1 + i * .25, S('d1') + .6 + i * .25)); r.style.opacity = q; r.style.transform = `translateX(${(1 - q) * -40}px)`; });
  const lq = EZ.io3(pr(t, S('d2') - .2, S('d2') + .6)); AP.link.style.height = lq * 216 + 'px'; AP.link.style.opacity = lq > 0 ? 1 : 0;
  const fw = P('d2', 'first week'), tq = EZ.io3(pr(t, fw - .2, fw + .9));
  AP.tlFill.style.width = 1130 * tq + 'px'; AP.tlW.style.transform = `scale(${EZ.back(pr(t, fw - .3, fw + .2))})`;
  AP.steps.forEach((s, i) => {
    const ex = P('d2', 'exactly what'), q = EZ.o4(pr(t, ex - .5 + i * .3, ex + i * .3)); s.style.opacity = .3 + .7 * q;
    const cq = pr(t, ex + .1 + i * .35, ex + .4 + i * .35); AP.stepC[i].style.background = cq > 0 ? `rgba(124,92,255,${cq})` : 'transparent'; AP.stepC[i].firstChild.style.opacity = cq;
  });
  AP.owner.style.opacity = EZ.o3(pr(t, P('d2', 'person who owns'), P('d2', 'person who owns') + .5));
  // Monday briefs: finance and operations flip in, then all three line up
  const fl = [S('d3') - .1, P('d3', 'operations') - .2];
  const fan = EZ.io4(pr(t, fanT, fanT + .7)), out = EZ.io4(pr(t, S('d4') - .45, S('d4') + .1));
  AP.briefs.forEach((b, i) => {
    let o = 0, x = 960, ry = 0, s = 1.2;
    if (i > 0) { const q = EZ.io4(pr(t, fl[i - 1], fl[i - 1] + .5)); ry = lerp(-90, 0, q); o = clamp(q * 2) * (i === 1 ? 1 - EZ.io4(pr(t, fl[1], fl[1] + .5)) * (1 - fan) : 1); }
    x = lerp(x, 960 + (i - 1) * 580, fan); s = lerp(s, 1, fan); ry = lerp(ry, (1 - i) * 4, fan); o = i === 0 ? fan : Math.max(o, fan);
    if (t > S('d3') - .3) A(b, { x, y: 560 - out * 120, ry, s, o: o * (1 - out) }); else A(b, { o: 0 });
  });
  const flipAway = EZ.io4(pr(t, fl[0] - .15, fl[0] + .3));
  AP.ins.style.transform = `perspective(1600px) rotateY(${flipAway * 90}deg)`; AP.ins.style.opacity = 1 - pr(flipAway, .85, 1);
  // ask anything
  const TQ = P('d4', 'context') - .3, aq = EZ.o4(pr(t, S('d4') - .2, S('d4') + .4)), up = EZ.io3(pr(t, TQ + 1.3, TQ + 1.8));
  A(AP.ask, { x: 960, y: lerp(540, 300, up), o: aq, s: lerp(.85, 1, aq) });
  const Q = 'Why did margin dip on product line B last month?', qt = pr(t, TQ + .05, TQ + 1.2);
  AP.askT.textContent = qt > 0 ? Q.slice(0, Math.round(Q.length * qt)) : 'Ask anything about your business'; AP.askT.style.color = qt > 0 ? '#f3efe6' : '#6f6a88';
  AP.askC.style.left = (104 + (qt > 0 ? AP.askT.offsetWidth + 4 : 0)) + 'px'; AP.askC.style.opacity = (Math.floor(t * 2.2) % 2 || (qt > 0 && qt < 1)) ? 1 : 0;
  const nq = EZ.o4(pr(t, TQ + 1.4, TQ + 1.9));
  A(AP.ans, { x: 960, y: lerp(660, 620, nq), o: nq, s: lerp(.92, 1, nq) });
  const ANS = 'Two things: a supplier price increase on three parts, and more expedited freight than usual.';
  AP.ansT.textContent = ANS.slice(0, Math.round(ANS.length * pr(t, TQ + 1.5, TQ + 2.8)));
  AP.ab.forEach((b, i) => b.style.width = +b.dataset.w * EZ.o3(pr(t, TQ + 2.2 + i * .2, TQ + 2.9 + i * .2)) + 'px');
  const aa = EZ.o3(pr(t, TQ + 2.6, TQ + 3.1)); AP.ansA.style.opacity = aa; AP.ansA.style.transform = `translateY(${(1 - aa) * 14}px)`;
});
