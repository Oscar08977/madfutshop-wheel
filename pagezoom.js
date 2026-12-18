/* MadFutShop "app open" page transition v2
   Tapping the header logo, bag, search or account button grows a dark panel out of that button to fill the screen
   (like opening an app on iPhone) with the MF logo and a gold loading line. "Back to opening packs" slides the panel
   in from the left instead. When the next page is a full page load, the old page is held for the animation while the
   next one loads in the background (prefetch), and the new page starts with the same screen already up
   (html.mf-zin, drawn by mfcrit.css from a head script) until it is ready. The loading line fills over the time
   that page usually takes, learned from earlier visits. */
(function () {
  if (window.__mfZoom) return; window.__mfZoom = 1;
  var D = document.documentElement, KEY = 'mf_zin', TK = 'mf_zt_';
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SEL = '.ins-header__logo a, a.ins-header__logo-inner, .ins-header__icon--cart, .ins-header__icon--account, #mf-srch, #mf-bkp';
  var BG = 'radial-gradient(60% 45% at 50% 40%,rgba(138,92,255,.35),transparent 70%),radial-gradient(50% 40% at 80% 90%,rgba(255,138,60,.14),transparent 70%),#0f0b24';
  var CSS = '#mf-zoom{position:fixed;top:0;left:0;right:0;bottom:-50vh;z-index:2147483646;pointer-events:none;background:' + BG + ';' +
    'clip-path:inset(var(--t) var(--r) calc(var(--b) + 50vh) var(--l) round 16px);transition:clip-path .42s cubic-bezier(.3,.9,.25,1),opacity .28s ease;will-change:clip-path}' +
    '#mf-zoom.go{clip-path:inset(0 0 0 0 round 0)}#mf-zoom.out{opacity:0;transition:opacity .3s ease}' +
    '#mf-zoom.sl{clip-path:none;transform:translateX(-100%);box-shadow:30px 0 60px rgba(0,0,0,.5);transition:transform .42s cubic-bezier(.3,.9,.25,1),opacity .28s ease;will-change:transform}' +
    '#mf-zoom.sl.go{transform:none}' +
    '#mf-zoom img{position:absolute;left:50%;top:calc(50% - 25vh);width:92px;height:92px;margin:-46px 0 0 -46px;object-fit:contain;border-radius:50%;opacity:0;transform:scale(.4);' +
    'transition:transform .5s cubic-bezier(.2,1.3,.4,1) .08s,opacity .25s ease .08s}' +
    '#mf-zoom.go img{opacity:1;transform:scale(1)}#mf-zoom.sl img{transform:none}' +
    '#mf-zoom i{position:absolute;left:50%;top:calc(50% - 25vh + 66px);width:120px;height:4px;margin-left:-60px;border-radius:4px;background:rgba(255,255,255,.12);overflow:hidden;opacity:0;transition:opacity .25s ease .15s}' +
    '#mf-zoom.go i{opacity:1}#mf-zoom i b{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:4px;background:linear-gradient(90deg,#ffd76a,#ff8a3c);transition:width .25s ease}';
  var el = null, watch = 0, bar = null, t0 = 0, kind = 'z', dest = '/';

  function css() { if (document.getElementById('mf-zoom-css')) return; var s = document.createElement('style'); s.id = 'mf-zoom-css'; s.textContent = CSS; document.head.appendChild(s); }
  function pkey(p) { p = (p || '/').replace(/\/$/, '') || '/'; if (/\/products\/search/.test(p)) return 'search'; if (/\/products\/(cart|checkout)/.test(p)) return 'cart'; if (/\/packs/.test(p)) return 'packs'; if (p === '/') return 'home'; return 'other'; }
  function expected(p) { var v = 0; try { v = +localStorage.getItem(TK + pkey(p)) || 0; } catch (e) {} return Math.max(700, Math.min(v || 1800, 8000)); }
  function learn(p, ms) { if (ms < 200 || ms > 15000) return; try { var k = TK + pkey(p), o = +localStorage.getItem(k) || 0; localStorage.setItem(k, Math.round(o ? o * .6 + ms * .4 : ms)); } catch (e) {} }
  /* determinate line: eases towards 92% over the expected time, finishes on arrival */
  function runBar(exp) {
    var st = Date.now();
    (function f() { if (!bar || !el) return; var k = (Date.now() - st) / exp; bar.style.width = (92 * (1 - Math.pow(1 - Math.min(k, 1), 2.2)) + (k > 1 ? Math.min(6, (k - 1) * 4) : 0)).toFixed(1) + '%'; requestAnimationFrame(f); })();
  }
  function remove(fade) {
    clearInterval(watch); var z = el; el = null; bar = null; if (!z) return;
    if (!fade) { z.remove(); return; }
    var b = z.querySelector('i b'); if (b) { b.style.transition = 'width .32s cubic-bezier(.3,.8,.3,1)'; b.style.width = '100%'; }
    setTimeout(function () { z.classList.add('out'); setTimeout(function () { z.remove(); }, 320); }, 420);
  }
  function play(from, dest0) {
    css(); remove(false); t0 = Date.now(); dest = dest0; kind = from.id === 'mf-bkp' ? 's' : 'z';
    var z = document.createElement('div'); z.id = 'mf-zoom';
    if (kind === 's') z.className = 'sl';
    else { var r = from.getBoundingClientRect(), W = innerWidth, Hh = innerHeight;
      z.style.setProperty('--t', Math.max(0, r.top) + 'px'); z.style.setProperty('--l', Math.max(0, r.left) + 'px');
      z.style.setProperty('--r', Math.max(0, W - r.right) + 'px'); z.style.setProperty('--b', Math.max(0, Hh - r.bottom) + 'px'); }
    var lg = document.querySelector('.ins-header__logo-inner img, .ins-header__logo img');
    z.innerHTML = (lg ? '<img alt="" src="' + (lg.currentSrc || lg.src) + '">' : '') + '<i><b></b></i>';
    document.body.appendChild(z); el = z; bar = z.querySelector('i b');
    z.getBoundingClientRect();
    requestAnimationFrame(function () { z.classList.add('go'); });
    runBar(expected(dest0));
    /* same-page app navigation (Ecwid store pages): finish once the new page is there */
    var start = location.pathname + location.search + location.hash, changedAt = 0;
    watch = setInterval(function () {
      var now = location.pathname + location.search + location.hash;
      if (now !== start && !changedAt) changedAt = Date.now();
      if (changedAt && Date.now() - changedAt > 450) { learn(location.pathname, Date.now() - t0); remove(true); }
      else if (Date.now() - t0 > 6000) remove(true);
    }, 80);
  }
  function prefetch(u) { try { var l = document.createElement('link'); l.rel = 'prefetch'; l.href = u; document.head.appendChild(l); } catch (e) {} }
  function go(u) { setTimeout(function () { location.assign(u); }, reduced ? 0 : 400); }

  /* window capture runs before every other click handler, so a full-page link can wait for the animation */
  addEventListener('click', function (e) {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var t = e.target.closest && e.target.closest(SEL); if (!t || t.closest('#mfm')) return;
    var a = t.closest('a'), u = null;
    if (t.id === 'mf-srch') {
      if (/\/products\/search/.test(location.pathname)) return;
      e.preventDefault(); e.stopPropagation();
      play(t, '/products/search');
      if (/^\/products/.test(location.pathname) && window.Ecwid && Ecwid.openPage) setTimeout(function () { Ecwid.openPage('search'); }, reduced ? 0 : 300);
      else { prefetch('/products/search'); go('/products/search'); }
      return;
    }
    if (!a) return;
    if (a.target === '_blank') return;
    var href = a.getAttribute('href') || '';
    if (!href || href.charAt(0) === '#') return;
    try { u = new URL(a.href, location.href); } catch (x) { return; }
    if (u.origin !== location.origin) return;
    if (u.pathname.replace(/\/$/, '') === location.pathname.replace(/\/$/, '')) return;
    play(t, u.pathname);
    /* logo and back-to-packs are full page loads: hold this page for the animation, load the next in the background */
    if (t.id === 'mf-bkp' || t.matches('.ins-header__logo a, a.ins-header__logo-inner')) {
      e.preventDefault(); e.stopPropagation(); prefetch(u.href); go(u.href);
    }
  }, true);

  /* leaving for a full page load: hand the screen over to the next page */
  addEventListener('beforeunload', function () {
    clearInterval(watch);
    if (el) try { sessionStorage.setItem(KEY, JSON.stringify({ t: t0, k: kind, e: expected(dest), w: bar ? Math.round(parseFloat(bar.style.width) || 10) : 10 })); } catch (e) {}
  });
  addEventListener('pageshow', function (e) { if (e.persisted) { remove(false); D.classList.add('mf-up'); D.classList.remove('mf-zin', 'mf-zout'); } });
  addEventListener('popstate', function () { setTimeout(function () { remove(true); }, 350); });

  /* first load: mfcrit.css covers the page from the very first paint (html without .mf-up), so the plain Ecwid page
     is never seen. Hand that cover to the arriving screen below, which lifts it once the site code has redrawn the page. */
  if (!D.classList.contains('mf-up')) D.classList.add('mf-zin');
  /* arriving: the head script already put up the screen (html.mf-zin). Finish it once this page is ready. */
  var arr = null; try { arr = JSON.parse(sessionStorage.getItem(KEY) || 'null'); sessionStorage.removeItem(KEY); } catch (e) {}
  if (D.classList.contains('mf-zin') || (arr && Date.now() - arr.t < 8000)) {
    var a0 = Date.now(), p = location.pathname;
    var ready = function () {
      if (D.classList.contains('mf-wait')) return false;
      /* the site code must have run its first pass over the page (and had a moment to draw) */
      var fl = window.__mfFlushAt; if (!fl || Date.now() - fl < 350) return false;
      if (/-p\d+/.test(p) && !document.getElementById('mfg') && !D.classList.contains('mfg-skip') && Date.now() - fl < 1500) return false;
      if (/^\/products/.test(p)) return !!document.querySelector('.ec-store .ec-page-title, .ec-store .ec-cart, .ec-store .ec-store__search-page, .ec-store .grid__products, .ec-store .product-details') || Date.now() - fl > 1500;
      return Date.now() - a0 > 250;
    };
    var iv = setInterval(function () {
      if (!ready() && Date.now() - a0 < 6000) return;
      clearInterval(iv);
      if (arr) learn(p, Date.now() - arr.t);
      /* where the line is now (same curve as the head screen), then fill it to the end before fading */
      var w0 = parseFloat(D.style.getPropertyValue('--mfzw')) || 10, tt = parseFloat(D.style.getPropertyValue('--mfzt')) || 1800,
        kk = Math.min((Date.now() - a0) / tt, 1), now = w0 + (92 - w0) * (1 - Math.pow(1 - kk, 2.2));
      if (!document.getElementById('mf-zend-css')) { var cs = document.createElement('style'); cs.id = 'mf-zend-css';
        cs.textContent = '@keyframes mfzEnd{from{background-size:var(--mfzf,60%) 100%,auto}to{background-size:100% 100%,auto}}html.mf-zdone body::after{animation:mfzEnd .36s cubic-bezier(.3,.8,.3,1) forwards!important}';
        document.head.appendChild(cs); }
      D.style.setProperty('--mfzf', now.toFixed(1) + '%');
      D.classList.add('mf-zdone');
      setTimeout(function () { D.classList.add('mf-zout'); setTimeout(function () { D.classList.add('mf-up'); D.classList.remove('mf-zin', 'mf-zdone', 'mf-zout'); }, 380); }, 460);
      if (pkey(p) === 'search') setTimeout(function () { var i = document.querySelector('#mfsr input') || document.querySelector('.ec-store__search-page input[type=search], .ec-store__search-page input, .ec-search input'); if (i) i.focus(); }, 300);
    }, 60);
  }
})();
