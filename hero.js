/* MadFutShop homepage hero v4 (LIVE) + quick links
   Preview on: madfutshop.com/?heropreview=1   off: ?heropreview=0
   Replaces the flat cover picture with an animated version (New Year 2027 look since 27 Dec 2026):
   cards slide out from behind the MF card, fireworks and gold dust, a real countdown to midnight on New Year's Eve (visitor's own clock). */
(function () {
  if (window.__mfhLoaded) return; window.__mfhLoaded = 1;
  var PREVIEW_ONLY = false;
  try {
    var qp = location.search.match(/[?&]heropreview=([01])/);
    if (qp) localStorage.setItem('mfh_preview', qp[1]);
    if (PREVIEW_ONLY && localStorage.getItem('mfh_preview') !== '1') return;
  } catch (e) { if (PREVIEW_ONLY) return; }

  var IMG = window.MFH_IMG || 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@2ead21a/hero/';
  var SHOP = '/products';

  var STARS = '<span class="mfh-stars" aria-label="5 stars">★★★★★</span>';

  var css = `
.ins-tile--cover.mfh-on { position: relative; }
.ins-tile--cover.mfh-on > *:not(#mfh) { visibility: hidden !important; }
#mfh { position: absolute; inset: 0; z-index: 2; overflow: hidden; display: flex; align-items: center; justify-content: center; font-family: inherit; -webkit-font-smoothing: antialiased;
  background:
    radial-gradient(38% 55% at 10% 70%, rgba(62,84,255,.36), transparent 70%),
    radial-gradient(38% 55% at 90% 35%, rgba(255,184,70,.17), transparent 70%),
    radial-gradient(26% 40% at 52% 95%, rgba(110,80,255,.24), transparent 70%),
    radial-gradient(60% 30% at 50% 0%, rgba(139,92,246,.22), transparent 70%),
    linear-gradient(180deg, #0f0b24 0%, #0d0a1f 30%, #08071a 70%, #07060f 100%); }
#mfh * { box-sizing: border-box; }
#mfh canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; }
#mfh .bk { position: absolute; border-radius: 50%; filter: blur(28px); opacity: .45; z-index: 0; animation: mfhDrift 14s ease-in-out infinite alternate; }
#mfh .row { position: relative; z-index: 3; width: min(1320px, 94%); display: flex; align-items: center; justify-content: center; padding: 0; }
#mfh .midw { position: relative; flex: 0 0 min(470px, 38%); display: flex; flex-direction: column; align-items: center; }
#mfh .ord { position: absolute; left: 0; right: 0; bottom: 100%; margin-bottom: 12px; z-index: 5; display: flex; align-items: center; justify-content: center; gap: 10px; color: #fff; white-space: nowrap; text-shadow: 0 2px 12px rgba(0,0,0,.55); opacity: 0; transform: translateY(-26px); transition: opacity .6s ease .15s, transform .8s cubic-bezier(.34,1.45,.64,1) .15s; }
#mfh.go .ord { opacity: 1; transform: none; }
#mfh .ord b { font-size: clamp(14px, 1.25vw, 18px); font-weight: 800; letter-spacing: .01em; }
#mfh .ord .mfh-stars { display: inline; font-size: clamp(13px, 1.15vw, 17px); letter-spacing: 3px; color: #fff; }
#mfh .bx { position: relative; width: 100%; padding: 5px; border-radius: 28px; background: linear-gradient(135deg, #fff0b4 0%, #e2a12c 34%, #ffe9a8 58%, #b8791a 100%); box-shadow: 0 18px 50px -18px rgba(0,0,0,.8), 0 0 60px -8px rgba(255,200,90,.55); }
#mfh .in { background: radial-gradient(120% 100% at 50% 0%, #ffffff 40%, #f1f1f4 100%); border-radius: 24px; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 22px 14px 16px; text-align: center; }
#mfh .mid { z-index: 3; transform: scale(.94); opacity: 0; transition: opacity .6s ease, transform .7s cubic-bezier(.34,1.4,.64,1); }
#mfh.go .mid { opacity: 1; transform: none; }
#mfh .stage { position: relative; width: 100%; height: clamp(170px, 19vw, 270px); display: flex; align-items: center; justify-content: center; }
#mfh .stage img { position: absolute; height: 100%; width: auto; user-select: none; -webkit-user-drag: none; }
#mfh .stage .mf { z-index: 3; filter: drop-shadow(0 10px 18px rgba(0,0,0,.35)); animation: mfhFloat 5s ease-in-out 1.6s infinite; }
#mfh .stage .pk, #mfh .stage .gd { height: 80%; z-index: 2; opacity: 0; transform: translateX(0) rotate(0) scale(.85); transition: transform 1s cubic-bezier(.22,1.2,.36,1), opacity .5s ease; filter: drop-shadow(0 8px 14px rgba(0,0,0,.35)); }
#mfh.go2 .stage .pk { opacity: 1; transform: translateX(-68%) rotate(-9deg) scale(1); }
#mfh.go2 .stage .gd { opacity: 1; transform: translateX(68%) rotate(9deg) scale(1); }
#mfh.go3 .stage .pk { animation: mfhSwayL 6s ease-in-out infinite; }
#mfh.go3 .stage .gd { animation: mfhSwayR 6s ease-in-out .6s infinite; }
#mfh .cap { margin-top: 12px; font-size: clamp(14px, 1.35vw, 20px); font-weight: 800; color: #111; display: flex; align-items: center; gap: 12px; }
#mfh .cap i { font-style: normal; font-size: .7em; }
#mfh .cap.ny { flex-direction: column; gap: 7px; margin-top: 10px; }
@media (min-width: 760px) { #mfh .bx .stage { height: clamp(160px, 15.5vw, 224px); } #mfh .cap.ny { margin-top: 4px; gap: 5px; } }
#mfh .cap .cdw { display: flex; gap: 6px; font-variant-numeric: tabular-nums; }
#mfh .cap .cdw span { min-width: 50px; padding: 6px 7px 5px; border-radius: 11px; background: #0d1550; color: #ffd76a; font-size: 21px; line-height: 1; font-weight: 800; }
#mfh .cap .cdw em { display: block; margin-top: 3px; font: 600 11px/1 inherit; font-size: 11px; font-weight: 600; font-style: normal; color: #dfe5ff; }
/* falling MF items behind the box */
#mfh-top { position: absolute; left: 0; width: 100%; z-index: 9; pointer-events: none; overflow: hidden; background: radial-gradient(60% 140% at 50% 0%, rgba(139,92,246,.22), transparent 70%), #0f0b24; }
html.mfh-top-on.mfh-top-on body .ins-header, html.mfh-top-on.mfh-top-on body .ins-tile--header .ins-header { background: transparent !important; background-color: transparent !important; }
#mfh-top .in { position: absolute; inset: 0; opacity: .32; -webkit-mask-image: linear-gradient(180deg, rgba(0,0,0,.35), #000); mask-image: linear-gradient(180deg, rgba(0,0,0,.35), #000); }
#mfh-top canvas { position: absolute; left: 0; top: 0; width: 100%; height: 100%; }
#mfh-top .fall { position: absolute; z-index: 0; pointer-events: none; will-change: transform; display: flex; flex-direction: column; align-items: center; }
#mfh-top .fall .tr { width: 46%; height: var(--tl); margin-bottom: -6px; border-radius: 999px; background: linear-gradient(180deg, transparent, var(--tc)); filter: blur(3px); opacity: .75; }
#mfh-top .fall img { display: block; width: auto; animation: mfhSpin var(--sd) linear infinite; }
@media (prefers-reduced-motion: reduce) { #mfh-top .in { display: none; } }
#mfh .fall { position: absolute; top: -110px; z-index: 2; pointer-events: none; will-change: transform; display: flex; flex-direction: column; align-items: center; }
#mfh .fall .tr { width: 46%; height: var(--tl); margin-bottom: -6px; border-radius: 999px; background: linear-gradient(180deg, transparent, var(--tc)); filter: blur(3px); opacity: .75; }
#mfh .fall img { display: block; width: auto; filter: drop-shadow(0 0 8px var(--tc)) drop-shadow(0 4px 8px rgba(0,0,0,.45)); animation: mfhSpin var(--sd) linear infinite; }
@keyframes mfhSpin { from { transform: rotate(var(--r0)); } to { transform: rotate(var(--r1)); } }
@keyframes mfhFall { from { transform: translate3d(0, 0, 0); } to { transform: translate3d(var(--dx), var(--dy), 0); } }
@keyframes mfhFloat { 50% { transform: translateY(-6px); } }
@keyframes mfhSwayL { 0%,100% { transform: translateX(-68%) rotate(-9deg); } 50% { transform: translateX(-71%) rotate(-11deg) translateY(-4px); } }
@keyframes mfhSwayR { 0%,100% { transform: translateX(68%) rotate(9deg); } 50% { transform: translateX(71%) rotate(11deg) translateY(-4px); } }
@keyframes mfhDrift { to { transform: translate(30px, -20px) scale(1.15); } }
/* scrolling promise bar (replaces the "Christmas has arrived" strip) */
.mfh-mq-on { position: relative; min-height: 0 !important; height: 58px !important; padding: 0 !important; overflow: hidden !important; background: #0b0820 !important; }
.mfh-mq-on > *:not(#mfh-mq) { display: none !important; }
#mfh-mq { position: absolute; inset: 0; display: flex; align-items: center; overflow: hidden; font-family: inherit;
  background: linear-gradient(90deg, #0b0820, #1a1240 30%, #22124a 50%, #1a1240 70%, #0b0820);
  border-top: 1px solid rgba(255,204,77,.28); border-bottom: 1px solid rgba(255,204,77,.28);
  box-shadow: inset 0 0 24px rgba(139,92,246,.25);
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent); mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent); }
#mfh-mq .tr { display: flex; flex-shrink: 0; align-items: center; animation: mfhMq 60s linear infinite; will-change: transform; }
#mfh-mq:hover .tr { animation-play-state: paused; }
#mfh-mq .it { display: inline-flex; align-items: center; gap: 10px; padding: 0 26px; white-space: nowrap; font-size: 15px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: #fff; text-shadow: 0 0 12px rgba(255,204,77,.55), 0 0 2px rgba(255,255,255,.6); }
#mfh-mq .it svg { width: 20px; height: 20px; color: #ffcc4d; filter: drop-shadow(0 0 6px rgba(255,184,0,.8)); flex-shrink: 0; }
#mfh-mq .sep { color: #ffcc4d; font-size: 12px; opacity: .85; text-shadow: 0 0 10px rgba(255,184,0,.9); }
@keyframes mfhMq { to { transform: translateX(-50%); } }
/* phone */
@media (max-width: 700px) {
  .ins-tile--cover.mfh-on { min-height: var(--mfh-h, 480px) !important; height: var(--mfh-h, 480px) !important; }
  #mfh .row { width: 92%; padding: 44px 0 26px; }
  #mfh .midw { flex: 0 0 86%; }
  #mfh .stage { height: 200px; }
  #mfh-mq .it { font-size: 12.5px; padding: 0 18px; letter-spacing: .12em; }
  #mfh-mq .tr { animation-duration: 45s; }
  .mfh-mq-on { height: 48px !important; }
}
@media (min-width: 701px) and (max-width: 1100px) { #mfh .midw { flex: 0 0 min(520px, 58%); } #mfh .stage { height: clamp(230px, 30vw, 300px); } #mfh .cap { font-size: 18px; } }
@media (prefers-reduced-motion: reduce) { #mfh *, #mfh { animation: none !important; transition: none !important; } #mfh .ord, #mfh .mid { opacity: 1 !important; transform: none !important; } #mfh .stage .pk { opacity: 1; transform: translateX(-68%) rotate(-9deg); } #mfh .stage .gd { opacity: 1; transform: translateX(68%) rotate(9deg); } #mfh .fall { display: none; } #mfh-mq .tr { animation: none !important; } }
`;

  /* header strip that the snow and items fall through, faded, before they reach the hero */
  function topLayer(host) {
    var hd = document.querySelector('.ins-tile--header');
    if (!hd) return null;
    var wrap = document.getElementById('mfh-top');
    if (!wrap) { wrap = document.createElement('div'); wrap.id = 'mfh-top'; wrap.setAttribute('aria-hidden', 'true'); wrap.innerHTML = '<div class="in"><canvas></canvas></div>'; document.body.appendChild(wrap); document.documentElement.classList.add('mfh-top-on'); }
    var r = hd.getBoundingClientRect(), y = Math.round(r.top + window.scrollY), h = Math.round(host.getBoundingClientRect().top - r.top);
    wrap.style.top = y + 'px'; wrap.style.height = Math.max(0, h) + 'px';
    return wrap.querySelector('.in');
  }
  function topH(host) { var hd = document.querySelector('.ins-tile--header'); if (!hd) return 0; var d = host.getBoundingClientRect().top - hd.getBoundingClientRect().top; return d > 20 && d < 400 ? d : 0; }
  /* gold dust drifting down + fireworks going off either side of the card (nothing runs off screen or in a hidden tab) */
  function sky(cv, host) {
    var ctx = cv.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1), W = 0, H = 0, T = 0, dust = [], sp = [], rk = [], run = true, last = 0, next = 500, tl = null, tc = null, tctx = null;
    var COL = [['255,215,106', '255,246,210'], ['143,166,255', '226,232,255'], ['255,179,71', '255,236,190'], ['186,130,255', '240,225,255'], ['90,230,200', '225,255,247']];
    function size() { W = host.clientWidth; H = host.clientHeight; cv.width = W * dpr; cv.height = H * dpr;
      tl = topLayer(host); T = tl ? topH(host) : 0; tc = tl && tl.querySelector('canvas'); tctx = null;
      if (tc && T) { tc.width = W * dpr; tc.height = T * dpr; tctx = tc.getContext('2d'); }
      var n = Math.round(Math.min(60, W * (H + T) / 20000)); dust = []; for (var i = 0; i < n; i++) dust.push(mk(true)); }
    function mk(any) { var r = Math.random(); return { x: Math.random() * W, y: any ? Math.random() * (H + T) : -6, r: .7 + r * 1.5, s: .22 + r * .35, w: Math.random() * 6.28, a: .3 + r * .5 }; }
    function rocket() { var ph = W < 700, left = Math.random() < .5, x = ph ? W * (left ? .02 + Math.random() * .2 : .78 + Math.random() * .2) : W * (left ? .06 + Math.random() * .22 : .72 + Math.random() * .22);
      rk.push({ x: x, y: H + T, ty: T + H * (.12 + Math.random() * .42), v: 0, c: COL[Math.random() * COL.length | 0], R: (ph ? 2.1 : 3.1) + Math.random() * 1.1 }); }
    function boom(r) { var n = W < 700 ? 44 : 70; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + Math.random() * .1, v = r.R * (i % 3 ? 1 : .6) * (.86 + Math.random() * .2); sp.push({ x: r.x, y: r.y, px: r.x, py: r.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, d: .0095 + Math.random() * .006, c: i % 4 ? r.c[0] : r.c[1] }); } }
    function put(f) { ctx.setTransform(dpr, 0, 0, dpr, 0, -T * dpr); f(ctx); if (tctx) { tctx.setTransform(dpr, 0, 0, dpr, 0, 0); f(tctx); } }
    function tick(t) {
      if (!run) return; var dt = Math.min(50, t - (last || t)) / 16.7; last = t;
      if (tl && !tl.isConnected) size();
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); if (tctx) { tctx.setTransform(1, 0, 0, 1, 0, 0); tctx.clearRect(0, 0, tc.width, tc.height); }
      next -= dt * 16.7; if (next <= 0 && !document.hidden) { rocket(); next = 1100 + Math.random() * 1500; }
      for (var i = 0; i < dust.length; i++) { var f = dust[i]; f.y += f.s * dt; f.w += .014 * dt; f.x += Math.sin(f.w) * .22 * dt; if (f.y > H + T + 6) dust[i] = mk(false); }
      for (i = rk.length - 1; i >= 0; i--) { var r = rk[i]; r.y += (r.ty - r.y) * .045 * dt - .5 * dt; if (r.y <= r.ty + 6) { boom(r); rk.splice(i, 1); } }
      for (i = sp.length - 1; i >= 0; i--) { var p = sp[i]; p.px = p.x; p.py = p.y; var k = Math.pow(.972, dt); p.vx *= k; p.vy = p.vy * k + .022 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.l -= p.d * dt; if (p.l <= 0) sp.splice(i, 1); }
      put(function (c) {
        for (var i = 0; i < dust.length; i++) { var f = dust[i]; c.beginPath(); c.arc(f.x, f.y, f.r, 0, 6.283); c.fillStyle = 'rgba(255,222,140,' + (f.a * (.6 + .4 * Math.sin(f.w * 5))).toFixed(2) + ')'; c.fill(); }
        c.lineCap = 'round';
        for (i = 0; i < rk.length; i++) { var r = rk[i], g = c.createLinearGradient(0, r.y, 0, r.y + 46); g.addColorStop(0, 'rgba(' + r.c[1] + ',.9)'); g.addColorStop(1, 'rgba(' + r.c[0] + ',0)'); c.strokeStyle = g; c.lineWidth = 2.2; c.beginPath(); c.moveTo(r.x, r.y); c.lineTo(r.x, r.y + 46); c.stroke(); }
        for (i = 0; i < sp.length; i++) { var p = sp[i]; c.strokeStyle = 'rgba(' + p.c + ',' + Math.min(1, p.l * 1.3).toFixed(2) + ')'; c.lineWidth = 1 + p.l * 1.3; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x - p.vx * 7 * p.l, p.y - p.vy * 7 * p.l); c.stroke(); }
      });
      requestAnimationFrame(tick);
    }
    size(); window.addEventListener('resize', size);
    var lt = setInterval(function () { if (!host.isConnected) { clearInterval(lt); run = false; var w = document.getElementById('mfh-top'); if (w) w.remove(); document.documentElement.classList.remove('mfh-top-on'); return; } topLayer(host); }, 1000);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { var v = es[0].isIntersecting; if (v && !run) { run = true; last = 0; requestAnimationFrame(tick); } else if (!v) run = false; }).observe(host);
    if (!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) requestAnimationFrame(tick); else { next = 1e12; tick(0); run = false; }
  }
  /* countdown to midnight on New Year's Eve, then "Happy New Year" */
  function capHTML() {
    var ms = new Date(2027, 0, 1).getTime() - Date.now(); if (ms <= 0) return 'Happy New Year!';
    var s = Math.floor(ms / 1000), a = [[Math.floor(s / 86400), 'days'], [Math.floor(s / 3600) % 24, 'hrs'], [Math.floor(s / 60) % 60, 'mins'], [s % 60, 'secs']];
    return '2027 starts in<div class="cdw">' + a.map(function (x) { return '<span>' + (x[0] < 10 ? '0' : '') + x[0] + '<em>' + x[1] + '</em></span>'; }).join('') + '</div>';
  }


  /* MadFut cards, packs, coins and LTM points falling behind the box, each with a glowing trail */
  var FIMG = window.MFH_IMG ? IMG.replace(/hero\/$/, 'fall/') : 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@9ccb750/fall/';
  var FALL = [
    ['coins', 'c', 'rgba(255,196,0,.8)'], ['ltm', 'c', 'rgba(255,140,0,.8)'], ['coins', 'c', 'rgba(255,196,0,.8)'], ['ltm', 'c', 'rgba(255,140,0,.8)'],
    ['p91', 'k', 'rgba(255,60,140,.75)'], ['p92', 'k', 'rgba(110,240,170,.75)'], ['p94', 'k', 'rgba(110,240,170,.75)'],
    ['x1', 'k', 'rgba(255,214,0,.75)'], ['x6', 'k', 'rgba(255,214,0,.75)'], ['x7', 'k', 'rgba(255,214,0,.75)'],
    ['bronze', 'k', 'rgba(230,140,80,.7)'], ['silver', 'k', 'rgba(220,230,255,.75)'], ['goldc', 'k', 'rgba(255,204,77,.8)'],
    ['flash', 'k', 'rgba(80,200,255,.8)'], ['tots', 'k', 'rgba(60,220,200,.75)'], ['icon', 'k', 'rgba(255,235,210,.75)']
  ];
  function faller(host) {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var live = 0, visible = true, MAX = 6, n = 0, deck = [];
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(host);
    FALL.forEach(function (f) { var i = new Image(); i.src = FIMG + f[0] + '.webp'; });
    function pick() { if (!deck.length) { deck = FALL.slice(); for (var k = deck.length - 1; k > 0; k--) { var m = Math.floor(Math.random() * (k + 1)), x = deck[k]; deck[k] = deck[m]; deck[m] = x; } } return deck.pop(); }
    function make(f, h, coin) { var wrap = document.createElement('span'); wrap.className = 'fall';
      wrap.innerHTML = '<span class="tr"></span><img alt="" src="' + FIMG + f[0] + '.webp">'; wrap.querySelector('img').style.height = Math.round(h) + 'px'; return wrap; }
    function drop() {
      if (!host.isConnected) return;
      var W = host.clientWidth, H = host.clientHeight, phone = W < 700;
      if (visible && !document.hidden && live < MAX) {
        var tl = topLayer(host), T = tl ? topH(host) : 0;
        var f = pick(), coin = f[1] === 'c';
        var h = coin ? (phone ? 20 : 24) : (phone ? 30 : 38) + Math.random() * 4;
        var lane = n++ % 2, side = lane ? 0.7 + Math.random() * 0.26 : 0.04 + Math.random() * 0.26;
        var dist = T + H + 230, speed = phone ? 85 : 95, dur = dist / speed;
        var r0 = (Math.random() * 40 - 20) | 0, r1 = r0 + (lane ? 1 : -1) * 240, sd = (dur * 1.1).toFixed(1) + 's';
        var dx = ((Math.random() * 40 - 20) | 0) + 'px', made = [];
        [[host, -110 - T], [tl, -110]].forEach(function (p) {
          if (!p[0] || (p[0] === tl && !T)) return;
          var w = make(f, h, coin), im = w.querySelector('img');
          w.style.left = Math.round(side * W) + 'px'; w.style.top = p[1] + 'px';
          w.style.setProperty('--tc', f[2]); w.style.setProperty('--tl', Math.round(h * (coin ? 2.4 : 1.9)) + 'px');
          im.style.setProperty('--r0', r0 + 'deg'); im.style.setProperty('--r1', r1 + 'deg'); im.style.setProperty('--sd', sd);
          w.style.setProperty('--dx', dx); w.style.setProperty('--dy', dist + 'px');
          w.style.animation = 'mfhFall ' + dur.toFixed(2) + 's linear forwards';
          made.push(w);
        });
        made.forEach(function (w, k) { (k ? tl : host).appendChild(w); });
        live++;
        setTimeout(function () { made.forEach(function (w) { w.remove(); }); live--; }, dur * 1000 + 200);
        setTimeout(drop, (dur * 1000) / MAX);
        return;
      }
      setTimeout(drop, 600);
    }
    setTimeout(drop, 1200);
  }

  /* the strip under the hero becomes a sliding promise bar */
  var Q_SHIELD = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>';
  var Q_BOLT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>';
  function marquee(cover) {
    var t = cover.nextElementSibling;
    if (!t || !/ins-tile/.test(t.className) || t.offsetHeight > 220 || t.querySelector('#mfh-mq')) return;
    var one = '<span class="it">' + Q_SHIELD + '100% Safe &amp; Secure</span><span class="sep">✦</span><span class="it">' + Q_BOLT + 'Same-Day Delivery</span><span class="sep">✦</span>';
    var half = ''; for (var i = 0; i < 6; i++) half += one;
    var mq = document.createElement('div'); mq.id = 'mfh-mq'; mq.setAttribute('aria-label', '100% Safe and Secure. Same-Day Delivery.');
    mq.innerHTML = '<div class="tr">' + half + half + '</div>';
    t.classList.add('mfh-mq-on'); t.appendChild(mq);
    quick(t);
  }

  /* five glowing shortcuts under the strip: Daily Codes, SBC Solutions, Spin the Wheel, Evolutions, Fatal Teams
     (5 across on laptops and phones, 2 x 2 + one wide on tablets) */
  var QPIC = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@7ff3632/menu/';
  window.__mfQuick = function (t) { return quick(t); };
  function quick(t) {
    if (document.getElementById('mfh-ql')) return;
    if (!document.getElementById('mfh-ql-css')) {
      var st = document.createElement('style'); st.id = 'mfh-ql-css';
      st.textContent =
        '#mfh-ql .in{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}' +
        '#mfh-ql{position:relative;z-index:1;max-width:980px;margin:0 auto;padding:30px 20px 10px;background:#000;box-shadow:0 0 0 100vmax #000;clip-path:inset(0 -100vmax);font-family:"Clash Display",Poppins,system-ui,sans-serif;transition:opacity .35s,transform .35s}' +
        'html.mfm-open #mfh-ql,html.mfq-hide #mfh-ql,body:has(.ins-tile--open-menu) #mfh-ql{opacity:0;transform:translateY(12px);pointer-events:none}' +
        '#mfh-ql a{--c:#fff;position:relative;display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:20px;text-decoration:none;color:#fff;background:linear-gradient(160deg,#1d1742,#100c27);border:1px solid color-mix(in srgb,var(--c) 45%,transparent);box-shadow:0 0 24px -8px var(--c),inset 0 1px 0 rgba(255,255,255,.08);overflow:hidden;transition:transform .25s,box-shadow .25s;opacity:0;animation:mfqlIn .6s cubic-bezier(.2,.8,.2,1) forwards}' +
        '#mfh-ql a:nth-child(2){animation-delay:.1s}#mfh-ql a:nth-child(3){animation-delay:.2s}#mfh-ql a:nth-child(4){animation-delay:.3s}#mfh-ql a:nth-child(5){animation-delay:.4s}' +
        '#mfh-ql a:hover{transform:translateY(-3px);box-shadow:0 0 34px -6px var(--c),inset 0 1px 0 rgba(255,255,255,.1)}' +
        '#mfh-ql a::before{content:"";position:absolute;inset:0;background:radial-gradient(120% 90% at 0% 50%,color-mix(in srgb,var(--c) 28%,transparent),transparent 60%);pointer-events:none}' +
        '#mfh-ql a::after{content:"";position:absolute;top:-30%;left:-60%;width:40%;height:160%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.22),transparent);transform:skewX(-18deg);animation:mfqlShine 5s ease-in-out infinite;animation-delay:var(--d,0s);pointer-events:none}' +
        '#mfh-ql .ic{position:relative;flex:0 0 52px;height:52px;display:flex;align-items:center;justify-content:center}' +
        '#mfh-ql .ic img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 0 10px var(--c));animation:mfqlFl 3.4s ease-in-out infinite;animation-delay:var(--d,0s)}' +
        '#mfh-ql b{position:relative;display:block;font-size:17px;font-weight:600;line-height:1.15;letter-spacing:.01em}' +
        '#mfh-ql small{position:relative;display:block;font-size:12.5px;color:rgba(255,255,255,.62);margin-top:3px}' +
        '#mfh-ql .tg{position:absolute;top:9px;right:10px;font:700 10px/1 system-ui,sans-serif;letter-spacing:.08em;padding:4px 7px;border-radius:999px;color:#1a1300;background:linear-gradient(135deg,#ffe27a,#ffb800);box-shadow:0 0 12px rgba(255,190,0,.6)}' +
        '@keyframes mfqlIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}' +
        '@keyframes mfqlShine{0%,60%{left:-60%}90%,100%{left:140%}}' +
        '@keyframes mfqlFl{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-4px) rotate(3deg)}}' +
        '@media (max-width:640px){#mfh-ql{padding:18px 12px 6px}' +
        '#mfh-ql .in{gap:0;border-radius:22px;background:linear-gradient(180deg,#1b1544,#0e0b26);border:1px solid rgba(255,255,255,.1);box-shadow:0 12px 32px -14px rgba(124,58,237,.55);overflow:hidden}' +
        '#mfh-ql a{flex-direction:column;text-align:center;gap:7px;padding:15px 4px 13px;border:0;border-radius:0;background:none;box-shadow:inset 0 -2px 0 color-mix(in srgb,var(--c) 75%,transparent)}' +
        '#mfh-ql a+a{border-left:1px solid rgba(255,255,255,.08)}' +
        '#mfh-ql a:hover{transform:none;box-shadow:inset 0 -2px 0 var(--c)}' +
        '#mfh-ql a::before{background:radial-gradient(60% 55% at 50% 32%,color-mix(in srgb,var(--c) 30%,transparent),transparent 70%)}' +
        '#mfh-ql .ic{flex:0 0 auto;width:38px;height:38px}#mfh-ql b{font-size:12.5px;font-weight:600;white-space:nowrap}#mfh-ql small{display:none}}' +
        '#mfh-ql .in{grid-template-columns:repeat(5,minmax(0,1fr))}#mfh-ql a{min-width:0}' +
        '@media (min-width:641px) and (max-width:1023px){#mfh-ql .in{grid-template-columns:repeat(2,minmax(0,1fr))}#mfh-ql a:nth-child(5){grid-column:1/-1}}' +
        '@media (min-width:1024px){#mfh-ql{max-width:1180px}#mfh-ql a{padding:14px 12px;gap:10px}#mfh-ql .ic{flex-basis:44px;height:44px}#mfh-ql b{font-size:16px}}' +
        '@media (max-width:640px){#mfh-ql a{justify-content:flex-start;padding:14px 2px 12px}#mfh-ql b{font-size:11.5px;letter-spacing:0;line-height:1.15;white-space:normal;text-wrap:balance}}' +
        '@media (max-width:360px){#mfh-ql .ic{width:34px;height:34px}#mfh-ql b{font-size:11px}}' +
        '@media (prefers-reduced-motion:reduce){#mfh-ql a,#mfh-ql a::after,#mfh-ql .ic img{animation:none!important;opacity:1}}';
      document.head.appendChild(st);
    }
    var q = document.createElement('div'); q.id = 'mfh-ql';
    function card(href, img, c, d, title, sub, tag, act) {
      return '<a href="' + href + '"' + (act ? ' data-act="' + act + '"' : '') + ' style="--c:' + c + ';--d:' + d + '">' + (tag ? '<span class="tg">' + tag + '</span>' : '') +
        '<span class="ic"><img alt="" src="' + (/^https?:/.test(img) ? img : QPIC + img) + '"></span><span><b>' + title + '</b><small>' + sub + '</small></span></a>';
    }
    q.innerHTML = '<div class="in">' +
      card('/MadFutCodes', 'codes-gift.png', '#22d3ee', '0s', 'Daily Codes', 'Fresh free codes every day') +
      card('/sbcsolutions', 'sbc.png', '#e826d6', '-1.6s', 'SBC Solutions', 'Every group solved') +
      card('#', 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@197e2ca/menu/mf27.png', '#ffb800', '-3.2s', 'Spin the Wheel', 'Prizes with £25+ orders', '', 'wheel') +
      card('/evolutions', 'evo.png', '#22c55e', '-4.8s', 'Evolutions', 'Best picks for every evo') +
      card('/fatal', 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@193a15ce342ffb359af74be8a81a3c97ad4144cb/fatal/fatal-icon-cut.png', '#ff6a28', '-6.4s', 'Fatal Teams', 'Best team for every series') + '</div>';
    q.addEventListener('click', function (e) {
      var a = e.target.closest('a[data-act="wheel"]'); if (!a) return;
      e.preventDefault(); var w = document.getElementById('mfs-btn'); if (w) w.click();
    });
    t.parentNode.insertBefore(q, t.nextSibling);
  }

  function build(tile) {
    if (tile.querySelector('#mfh')) return;
    if (!document.getElementById('mfh-css')) { var st = document.createElement('style'); st.id = 'mfh-css'; st.textContent = css; document.head.appendChild(st); }
    var el = document.createElement('div'); el.id = 'mfh';
    el.innerHTML =
      '<span class="bk" style="width:240px;height:240px;left:4%;top:40%;background:#3b52ff"></span>' +
      '<span class="bk" style="width:200px;height:200px;right:6%;top:12%;background:#e0962a;animation-delay:-5s"></span>' +
      '<span class="bk" style="width:140px;height:140px;left:44%;bottom:6%;background:#7a4dff;opacity:.28;animation-delay:-9s"></span>' +
      '<span class="bk" style="width:120px;height:120px;left:28%;top:8%;background:#ffc04d;opacity:.14;animation-delay:-3s"></span>' +
      '<canvas aria-hidden="true"></canvas>' +
      '<div class="row"><div class="midw">' +
        '<div class="ord"><b>Over 43,500 Orders</b>' + STARS + '</div>' +
        '<div class="bx mid"><div class="in">' +
          '<div class="stage"><img class="pk" alt="" src="' + IMG + 'pack.webp"><img class="gd" alt="" src="' + IMG + 'gold.webp"><img class="mf" alt="MadFutShop card" src="' + IMG + 'mf.webp"></div>' +
          '<div class="cap ny" role="timer" aria-live="off">' + capHTML() + '</div></div></div>' +
      '</div></div>';
    tile.classList.add('mfh-on'); tile.appendChild(el);
    var mf = el.querySelector('.mf');
    var setH = function () { if (innerWidth <= 700) tile.style.setProperty('--mfh-h', (el.querySelector('.row').scrollHeight + 6) + 'px'); };
    var start = function () {
      setH();
      requestAnimationFrame(function () { el.classList.add('go'); setTimeout(function () { el.classList.add('go2'); }, 550); setTimeout(function () { el.classList.add('go3'); }, 1700); });
    };
    var imgs = el.querySelectorAll('.stage img'), left = imgs.length, done = false;
    var fire = function () { if (done) return; done = true; start(); };
    [].forEach.call(imgs, function (im) { if (im.complete) { if (--left === 0) fire(); } else im.addEventListener('load', function () { if (--left === 0) fire(); }, { once: true }); });
    setTimeout(fire, 2500);
    window.addEventListener('resize', setH);
    var cap = el.querySelector('.cap'), ct = setInterval(function () { if (!el.isConnected) return clearInterval(ct); var h = capHTML(); if (cap._h !== h) { cap.innerHTML = h; cap._h = h; } }, 1000);
    sky(el.querySelector('canvas'), el);
    faller(el);
    marquee(tile);
  }

  function find(n) {
    var isHome = location.pathname === '/' || location.pathname === '' || window.MFH_FORCE;
    var tile = isHome && document.querySelector('.ins-tile--cover');
    var hydrated = document.getElementById('ecwid-products') ? !!document.getElementById('ecwid-products').__vue_app__ : true;
    if (tile && (hydrated || n > 30)) { setTimeout(function () { build(tile); }, 150); return; }
    if (n < 120) setTimeout(function () { find(n + 1); }, 150);
  }
  function boot() { find(0); }
  // Ecwid can re-draw the cover section after we've built (happens on phones); rebuild it if it disappears
  var pend = false;
  var mo = new MutationObserver(function () {
    if (pend) return; pend = true;
    setTimeout(function () {
      pend = false;
      if (!(location.pathname === '/' || location.pathname === '' || window.MFH_FORCE)) { var oq = document.getElementById('mfh-ql'); if (oq && !oq.classList.contains('pl')) oq.remove(); var ot = document.getElementById('mfh-top'); if (ot) ot.remove(); document.documentElement.classList.remove('mfh-top-on'); return; }
      var tile = document.querySelector('.ins-tile--cover');
      if (tile && !tile.querySelector('#mfh')) build(tile);
      else if (tile && tile.nextElementSibling && !tile.nextElementSibling.querySelector('#mfh-mq')) marquee(tile);
      else if (tile && tile.nextElementSibling && tile.nextElementSibling.querySelector('#mfh-mq') && !document.getElementById('mfh-ql')) quick(tile.nextElementSibling);
    }, 120);
  });
  function go() { boot(); mo.observe(document.body, { childList: true, subtree: true }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  window.addEventListener('popstate', function () { setTimeout(boot, 300); });
})();
