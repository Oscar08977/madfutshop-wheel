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
#mfh .row { position: relative; z-index: 3; width: min(1320px, 94%); display: flex; align-items: center; justify-content: center; padding: 34px 0 10px; }
#mfh .midw { position: relative; flex: 0 0 min(470px, 38%); display: flex; flex-direction: column; align-items: center; }
#mfh .pill { position: relative; z-index: 5; display: inline-flex; align-items: center; gap: 10px; margin-bottom: 14px; padding: 8px 16px 8px 14px; border-radius: 999px; background: rgba(20,14,48,.72); border: 1px solid rgba(255,204,77,.35); -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); box-shadow: 0 0 22px -4px rgba(255,184,0,.45), inset 0 1px 0 rgba(255,255,255,.08); color: #fff; white-space: nowrap; opacity: 0; transform: translateY(-34px); transition: opacity .6s ease .15s, transform .8s cubic-bezier(.34,1.45,.64,1) .15s; }
#mfh.go .pill { opacity: 1; transform: none; }
#mfh .pill b { font-size: clamp(13px, 1.15vw, 16px); font-weight: 800; letter-spacing: .01em; }
#mfh .pill .mfh-stars { font-size: clamp(12px, 1.05vw, 15px); letter-spacing: 2px; color: #ffcc4d; text-shadow: 0 0 10px rgba(255,184,0,.8); display: inline; }
#mfh .bx { position: relative; width: 100%; padding: 5px; border-radius: 28px; background: linear-gradient(135deg, #f2b23a 0%, #e0573a 45%, #d21f3c 100%); box-shadow: 0 18px 50px -18px rgba(0,0,0,.8), 0 0 46px -10px rgba(210,32,58,.6); }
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
/* falling MF items behind the box */
#mfh .fall { position: absolute; top: -90px; z-index: 2; pointer-events: none; will-change: transform; filter: drop-shadow(0 6px 10px rgba(0,0,0,.45)); opacity: .9; }
@keyframes mfhFall { from { transform: translate3d(0, 0, 0) rotate(var(--r0)); } to { transform: translate3d(var(--dx), var(--dy), 0) rotate(var(--r1)); } }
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
#mfh-mq .tr { display: flex; flex-shrink: 0; align-items: center; animation: mfhMq 26s linear infinite; will-change: transform; }
#mfh-mq:hover .tr { animation-play-state: paused; }
#mfh-mq .it { display: inline-flex; align-items: center; gap: 10px; padding: 0 26px; white-space: nowrap; font-size: 15px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: #fff; text-shadow: 0 0 12px rgba(255,204,77,.55), 0 0 2px rgba(255,255,255,.6); }
#mfh-mq .it svg { width: 20px; height: 20px; color: #ffcc4d; filter: drop-shadow(0 0 6px rgba(255,184,0,.8)); flex-shrink: 0; }
#mfh-mq .sep { color: #ffcc4d; font-size: 12px; opacity: .85; text-shadow: 0 0 10px rgba(255,184,0,.9); }
@keyframes mfhMq { to { transform: translateX(-50%); } }
/* phone */
@media (max-width: 700px) {
  .ins-tile--cover.mfh-on { min-height: var(--mfh-h, 480px) !important; height: var(--mfh-h, 480px) !important; }
  #mfh .row { width: 92%; padding: 30px 0 30px; }
  #mfh .midw { flex: 0 0 86%; }
  #mfh .stage { height: 200px; }
  #mfh-mq .it { font-size: 12.5px; padding: 0 18px; letter-spacing: .12em; }
  #mfh-mq .tr { animation-duration: 20s; }
  .mfh-mq-on { height: 48px !important; }
}
@media (prefers-reduced-motion: reduce) { #mfh *, #mfh { animation: none !important; transition: none !important; } #mfh .pill, #mfh .mid { opacity: 1 !important; transform: none !important; } #mfh .stage .pk { opacity: 1; transform: translateX(-68%) rotate(-9deg); } #mfh .stage .gd { opacity: 1; transform: translateX(68%) rotate(9deg); } #mfh .fall { display: none; } #mfh-mq .tr { animation: none !important; } }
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


  /* occasional MF card / pack / coin falling behind the box */
  var COIN = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><radialGradient id="g" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#ffcc4d"/><stop offset="1" stop-color="#c77d00"/></radialGradient></defs><circle cx="32" cy="32" r="29" fill="#8a5200"/><circle cx="32" cy="32" r="26" fill="url(#g)"/><circle cx="32" cy="32" r="19" fill="none" stroke="#a86400" stroke-width="2.5" opacity=".7"/><text x="32" y="40" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="20" fill="#8a5200">MF</text></svg>');
  function faller(host) {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var items = [IMG + 'mf.webp', IMG + 'gold.webp', IMG + 'pack.webp', COIN, COIN];
    var live = 0, visible = true;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(host);
    function drop() {
      if (!host.isConnected) return;
      if (visible && !document.hidden && live < 2) {
        var W = host.clientWidth, H = host.clientHeight, phone = W < 700;
        var src = items[Math.floor(Math.random() * items.length)], coin = src === COIN;
        var h = coin ? (phone ? 26 : 34) : (phone ? 44 : 64) + Math.random() * (phone ? 10 : 18);
        var im = document.createElement('img'); im.className = 'fall'; im.alt = ''; im.src = src;
        im.style.height = h + 'px'; im.style.width = 'auto';
        // keep them mostly at the sides so they pass behind/around the box
        var side = Math.random() < 0.5 ? Math.random() * 0.32 : 0.68 + Math.random() * 0.3;
        im.style.left = Math.round(side * W) + 'px';
        var dur = 9 + Math.random() * 5, r0 = (Math.random() * 60 - 30) | 0, r1 = r0 + ((Math.random() < .5 ? -1 : 1) * (90 + Math.random() * 160) | 0);
        im.style.setProperty('--r0', r0 + 'deg'); im.style.setProperty('--r1', r1 + 'deg');
        im.style.setProperty('--dx', ((Math.random() * 80 - 40) | 0) + 'px'); im.style.setProperty('--dy', (H + 180) + 'px');
        im.style.animation = 'mfhFall ' + dur.toFixed(1) + 's linear forwards';
        host.appendChild(im); live++;
        setTimeout(function () { im.remove(); live--; }, dur * 1000 + 200);
      }
      setTimeout(drop, 3500 + Math.random() * 4500);
    }
    setTimeout(drop, 2200);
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
      '<div class="row"><div class="midw">' +
        '<div class="pill"><b>Over 43,500 Orders</b>' + STARS + '</div>' +
        '<div class="bx mid"><div class="in">' +
          '<div class="stage"><img class="pk" alt="" src="' + IMG + 'pack.webp"><img class="gd" alt="" src="' + IMG + 'gold.webp"><img class="mf" alt="MadFutShop card" src="' + IMG + 'mf.webp"></div>' +
          '<div class="cap"><i>▼</i>Christmas Is Here!<i>▼</i></div></div></div>' +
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
    snow(el.querySelector('canvas'), el);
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
      if (!(location.pathname === '/' || location.pathname === '' || window.MFH_FORCE)) return;
      var tile = document.querySelector('.ins-tile--cover');
      if (tile && !tile.querySelector('#mfh')) build(tile);
      else if (tile && tile.nextElementSibling && !tile.nextElementSibling.querySelector('#mfh-mq')) marquee(tile);
    }, 120);
  });
  function go() { boot(); mo.observe(document.body, { childList: true, subtree: true }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  window.addEventListener('popstate', function () { setTimeout(boot, 300); });
})();
