/* MadFutShop homepage hero v1 (PREVIEW)
   Preview on: madfutshop.com/?heropreview=1   off: ?heropreview=0
   Replaces the flat Christmas cover picture with an animated version:
   cards slide out from behind the MF card, snow falls, background blends into the header. */
(function () {
  if (window.__mfhLoaded) return; window.__mfhLoaded = 1;
  var PREVIEW_ONLY = true;
  try {
    var qp = location.search.match(/[?&]heropreview=([01])/);
    if (qp) localStorage.setItem('mfh_preview', qp[1]);
    if (PREVIEW_ONLY && localStorage.getItem('mfh_preview') !== '1') return;
  } catch (e) { if (PREVIEW_ONLY) return; }

  var IMG = window.MFH_IMG || 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@2ead21a/hero/';
  var SHOP = '/products';

  var SHIELD = '<svg viewBox="0 0 120 140" aria-hidden="true"><path d="M60 6 L110 24 V64 C110 100 88 124 60 134 C32 124 10 100 10 64 V24 Z" fill="#111"/><path d="M60 24 L94 36 V64 C94 90 79 108 60 116 C41 108 26 90 26 64 V36 Z" fill="none" stroke="#fff" stroke-width="7"/><path d="M40 70 L55 85 L82 54" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var CLOCK = '<svg viewBox="0 0 156 140" aria-hidden="true"><path d="M114 70 A44 44 0 1 1 92 32" fill="none" stroke="#111" stroke-width="12" stroke-linecap="round"/><path d="M84 12 L118 28 L92 52 Z" fill="#111"/><text x="64" y="86" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="46" fill="#111">24</text><text x="138" y="66" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="20" fill="#111">hr</text></svg>';
  var STARS = '<span class="mfh-stars" aria-label="5 stars">★★★★★</span>';

  var css = `
.ins-tile--cover.mfh-on { position: relative; }
.ins-tile--cover.mfh-on > *:not(#mfh) { visibility: hidden !important; }
#mfh { position: absolute; inset: 0; z-index: 2; overflow: hidden; display: flex; align-items: center; justify-content: center; font-family: inherit; -webkit-font-smoothing: antialiased;
  background:
    radial-gradient(38% 55% at 10% 70%, rgba(210,32,58,.30), transparent 70%),
    radial-gradient(38% 55% at 90% 35%, rgba(46,98,230,.30), transparent 70%),
    radial-gradient(26% 40% at 52% 95%, rgba(210,32,58,.16), transparent 70%),
    radial-gradient(60% 30% at 50% 0%, rgba(139,92,246,.22), transparent 70%),
    linear-gradient(180deg, #0f0b24 0%, #0d0a1f 30%, #08071a 70%, #07060f 100%); }
#mfh * { box-sizing: border-box; }
#mfh canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; }
#mfh .bk { position: absolute; border-radius: 50%; filter: blur(28px); opacity: .45; z-index: 0; animation: mfhDrift 14s ease-in-out infinite alternate; }
#mfh .drift { position: absolute; left: 0; right: 0; bottom: -1px; height: 34px; z-index: 3; pointer-events: none; }
#mfh .row { position: relative; z-index: 2; width: min(1320px, 94%); display: flex; align-items: center; justify-content: space-between; gap: 3%; padding-bottom: 18px; }
#mfh .bx { position: relative; flex: 0 0 26%; padding: 5px; border-radius: 28px; background: linear-gradient(135deg, #f2b23a 0%, #e0573a 45%, #d21f3c 100%); box-shadow: 0 18px 50px -18px rgba(0,0,0,.8), 0 0 40px -12px rgba(210,32,58,.55); }
#mfh .in { background: radial-gradient(120% 100% at 50% 0%, #ffffff 40%, #f1f1f4 100%); border-radius: 24px; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 26px 18px 22px; text-align: center; }
#mfh .side { aspect-ratio: 1.22; opacity: 0; transition: opacity .7s ease, transform .8s cubic-bezier(.22,1,.36,1); }
#mfh .side.l { transform: translateX(-40px); }
#mfh .side.r { transform: translateX(40px); }
#mfh.go .side { opacity: 1; transform: none; }
#mfh .side svg { width: 46%; max-width: 140px; height: auto; }
#mfh .side .ln { width: 64%; height: 3px; background: #111; border-radius: 2px; margin: 8% 0 6%; }
#mfh .side b { font-size: clamp(15px, 1.9vw, 28px); font-weight: 800; color: #111; letter-spacing: -.01em; line-height: 1.1; }
#mfh .mid { flex: 0 0 30%; z-index: 3; transform: scale(.94); opacity: 0; transition: opacity .6s ease, transform .7s cubic-bezier(.34,1.4,.64,1); }
#mfh.go .mid { opacity: 1; transform: none; }
#mfh .mid .in { padding: 34px 14px 14px; overflow: visible; }
#mfh .tab { position: absolute; top: -22px; left: 50%; transform: translateX(-50%); background: #fff; border-radius: 16px 16px 0 0; padding: 8px 26px 6px; text-align: center; white-space: nowrap; z-index: 6; }
#mfh .tab b { display: block; font-size: clamp(12px, 1.25vw, 18px); font-weight: 800; color: #111; }
#mfh .mfh-stars { display: block; font-size: clamp(11px, 1.1vw, 16px); letter-spacing: 3px; color: #111; line-height: 1.1; }
#mfh .stage { position: relative; width: 100%; height: clamp(150px, 17vw, 250px); display: flex; align-items: center; justify-content: center; }
#mfh .stage img { position: absolute; height: 100%; width: auto; user-select: none; -webkit-user-drag: none; }
#mfh .stage .mf { z-index: 3; filter: drop-shadow(0 10px 18px rgba(0,0,0,.35)); animation: mfhFloat 5s ease-in-out 1.6s infinite; }
#mfh .stage .pk, #mfh .stage .gd { height: 80%; z-index: 2; opacity: 0; transform: translateX(0) rotate(0) scale(.85); transition: transform 1s cubic-bezier(.22,1.2,.36,1), opacity .5s ease; filter: drop-shadow(0 8px 14px rgba(0,0,0,.35)); }
#mfh.go2 .stage .pk { opacity: 1; transform: translateX(-68%) rotate(-9deg) scale(1); }
#mfh.go2 .stage .gd { opacity: 1; transform: translateX(68%) rotate(9deg) scale(1); }
#mfh.go3 .stage .pk { animation: mfhSwayL 6s ease-in-out infinite; }
#mfh.go3 .stage .gd { animation: mfhSwayR 6s ease-in-out .6s infinite; }
#mfh .cap { margin-top: 10px; font-size: clamp(13px, 1.35vw, 20px); font-weight: 800; color: #111; display: flex; align-items: center; gap: 12px; }
#mfh .cap i { font-style: normal; font-size: .7em; }
#mfh .cta { position: absolute; left: 50%; bottom: -46px; transform: translateX(-50%); display: inline-flex; align-items: center; gap: 6px; padding: 9px 22px; border-radius: 999px; background: #fff; color: #111 !important; font-weight: 800; font-size: clamp(13px, 1.2vw, 17px); text-decoration: none !important; box-shadow: 0 8px 22px -8px rgba(0,0,0,.6), 0 0 0 0 rgba(255,255,255,.5); white-space: nowrap; animation: mfhPulse 2.6s ease-in-out 2s infinite; }
#mfh .cta:hover { background: linear-gradient(135deg, #ffcc4d, #ff9f1a); }
@keyframes mfhFloat { 50% { transform: translateY(-6px); } }
@keyframes mfhSwayL { 0%,100% { transform: translateX(-68%) rotate(-9deg); } 50% { transform: translateX(-71%) rotate(-11deg) translateY(-4px); } }
@keyframes mfhSwayR { 0%,100% { transform: translateX(68%) rotate(9deg); } 50% { transform: translateX(71%) rotate(11deg) translateY(-4px); } }
@keyframes mfhShine { 0% { left: -40%; } 45%,100% { left: 130%; } }
@keyframes mfhPulse { 0%,100% { box-shadow: 0 8px 22px -8px rgba(0,0,0,.6), 0 0 0 0 rgba(255,255,255,.45); } 50% { box-shadow: 0 8px 22px -8px rgba(0,0,0,.6), 0 0 0 10px rgba(255,255,255,0); } }
@keyframes mfhDrift { to { transform: translate(30px, -20px) scale(1.15); } }
/* tablet */
@media (max-width: 1000px) { #mfh .bx.side { flex-basis: 27%; } #mfh .mid { flex-basis: 36%; } #mfh .row { gap: 2%; } #mfh .in { padding: 18px 10px 16px; } }
/* phone: centre card first, the two promises underneath */
@media (max-width: 700px) {
  .ins-tile--cover.mfh-on { min-height: var(--mfh-h, 560px) !important; height: var(--mfh-h, 560px) !important; }
  #mfh .row { flex-wrap: wrap; justify-content: center; gap: 14px 3%; width: 92%; padding: 36px 0 26px; }
  #mfh .mid { order: 1; flex: 0 0 82%; margin-bottom: 52px; }
  #mfh .bx.side { order: 2; flex: 0 0 48.5%; aspect-ratio: auto; border-radius: 20px; padding: 4px; }
  #mfh .side .in { flex-direction: row; gap: 8px; padding: 10px 10px; border-radius: 16px; justify-content: flex-start; text-align: left; }
  #mfh .side svg { width: 34px; flex-shrink: 0; }
  #mfh .side .ln { display: none; }
  #mfh .side b { font-size: 13px; }
  #mfh .stage { height: 190px; }
  #mfh .tab { top: -20px; padding: 7px 18px 5px; }
  #mfh .cta { bottom: -44px; }
}
@media (prefers-reduced-motion: reduce) { #mfh *, #mfh { animation: none !important; transition: none !important; } #mfh .side, #mfh .mid { opacity: 1 !important; transform: none !important; } #mfh .stage .pk { opacity: 1; transform: translateX(-68%) rotate(-9deg); } #mfh .stage .gd { opacity: 1; transform: translateX(68%) rotate(9deg); } }
`;

  function snow(cv, host) {
    var ctx = cv.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1), W = 0, H = 0, flakes = [], run = true, last = 0;
    function size() { W = host.clientWidth; H = host.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(160, W * H / 9000)); flakes = []; for (var i = 0; i < n; i++) flakes.push(mk(true)); }
    function mk(any) { var r = Math.random(); return { x: Math.random() * W, y: any ? Math.random() * H : -6, r: 0.6 + r * 2.4, s: 0.25 + r * 0.75, w: Math.random() * 6.28, a: 0.35 + r * 0.55 }; }
    function tick(t) {
      if (!run) return; var dt = Math.min(50, t - (last || t)) / 16.7; last = t;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) { var f = flakes[i]; f.y += f.s * dt; f.w += 0.012 * dt; f.x += Math.sin(f.w) * 0.3 * dt;
        if (f.y > H + 6) { flakes[i] = mk(false); continue; }
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fillStyle = 'rgba(255,255,255,' + f.a + ')'; ctx.fill(); }
      requestAnimationFrame(tick);
    }
    size(); window.addEventListener('resize', size);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { var v = es[0].isIntersecting; if (v && !run) { run = true; last = 0; requestAnimationFrame(tick); } else if (!v) run = false; }).observe(host);
    if (!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) requestAnimationFrame(tick); else { run = false; tick(0); }
  }

  function build(tile) {
    if (tile.querySelector('#mfh')) return;
    if (!document.getElementById('mfh-css')) { var st = document.createElement('style'); st.id = 'mfh-css'; st.textContent = css; document.head.appendChild(st); }
    var el = document.createElement('div'); el.id = 'mfh';
    el.innerHTML =
      '<span class="bk" style="width:240px;height:240px;left:4%;top:40%;background:#d21f3c"></span>' +
      '<span class="bk" style="width:200px;height:200px;right:6%;top:12%;background:#2e62e6;animation-delay:-5s"></span>' +
      '<span class="bk" style="width:140px;height:140px;left:44%;bottom:6%;background:#d21f3c;opacity:.25;animation-delay:-9s"></span>' +
      '<span class="bk" style="width:120px;height:120px;left:28%;top:8%;background:#1f9d55;opacity:.18;animation-delay:-3s"></span>' +
      '<canvas aria-hidden="true"></canvas>' +
      '<div class="row">' +
        '<div class="bx side l"><div class="in">' + SHIELD + '<span class="ln"></span><b>100% Safe &amp; Secure.</b></div></div>' +
        '<div class="bx mid"><div class="tab"><b>Over 43,500 Orders</b>' + STARS + '</div><div class="in">' +
          '<div class="stage"><img class="pk" alt="" src="' + IMG + 'pack.webp"><img class="gd" alt="" src="' + IMG + 'gold.webp"><img class="mf" alt="MadFutShop card" src="' + IMG + 'mf.webp"></div>' +
          '<div class="cap"><i>▼</i>Christmas Is Here!<i>▼</i></div></div>' +
          '<a class="cta" href="' + SHOP + '">Check Now!</a></div>' +
        '<div class="bx side r"><div class="in">' + CLOCK + '<span class="ln"></span><b>Same-Day Delivery!</b></div></div>' +
      '</div>' +
      '<svg class="drift" viewBox="0 0 1440 34" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22 C60 10 120 26 190 18 S330 6 420 20 S560 30 650 16 S800 4 900 18 S1060 30 1150 16 S1320 6 1440 20 V34 H0Z" fill="#fff"/><path d="M0 26 C80 18 150 30 240 24 S420 14 520 26 S700 32 800 22 S1000 14 1100 26 S1300 30 1440 24 V34 H0Z" fill="#eef1f6"/></svg>';
    tile.classList.add('mfh-on'); tile.appendChild(el);
    var mf = el.querySelector('.mf');
    var setH = function () { if (innerWidth <= 700) tile.style.setProperty('--mfh-h', (el.querySelector('.row').scrollHeight + 10) + 'px'); };
    var start = function () {
      setH();
      requestAnimationFrame(function () { el.classList.add('go'); setTimeout(function () { el.classList.add('go2'); }, 550); setTimeout(function () { el.classList.add('go3'); }, 1700); });
    };
    var imgs = el.querySelectorAll('.stage img'), left = imgs.length, done = false;
    var fire = function () { if (done) return; done = true; start(); };
    [].forEach.call(imgs, function (im) { if (im.complete) { if (--left === 0) fire(); } else im.addEventListener('load', function () { if (--left === 0) fire(); }, { once: true }); });
    setTimeout(fire, 2500);
    window.addEventListener('resize', setH);
    snow(el.querySelector('canvas'), el);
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
      if (!(location.pathname === '/' || location.pathname === '' || window.MFH_FORCE)) return;
      var tile = document.querySelector('.ins-tile--cover');
      if (tile && !tile.querySelector('#mfh')) build(tile);
    }, 120);
  });
  function go() { boot(); mo.observe(document.body, { childList: true, subtree: true }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  window.addEventListener('popstate', function () { setTimeout(boot, 300); });
})();
