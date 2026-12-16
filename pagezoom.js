/* MadFutShop "app open" page transition v1
   Tapping the header logo, bag, search or account button grows a dark panel out of that button to fill the screen
   (like opening an app on iPhone), with the MF logo scaling up in the middle. The next page then appears in its place.
   Never blocks the click: the link or button works exactly as before, the panel only plays on top. */
(function () {
  if (window.__mfZoom) return; window.__mfZoom = 1;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var SEL = '.ins-header__logo a, a.ins-header__logo-inner, .ins-header__icon--cart, .ins-header__icon--account, #mf-srch';
  var CSS = '#mf-zoom{position:fixed;inset:0;z-index:2147483646;pointer-events:none;background:radial-gradient(60% 45% at 50% 40%,rgba(138,92,255,.35),transparent 70%),radial-gradient(50% 40% at 80% 90%,rgba(255,138,60,.14),transparent 70%),#0f0b24;' +
    'clip-path:inset(var(--t) var(--r) var(--b) var(--l) round 16px);transition:clip-path .42s cubic-bezier(.3,.9,.25,1),opacity .28s ease;will-change:clip-path}' +
    '#mf-zoom.go{clip-path:inset(0 0 0 0 round 0)}#mf-zoom.out{opacity:0;transition:opacity .3s ease}' +
    '#mf-zoom img{position:absolute;left:50%;top:50%;width:92px;height:92px;margin:-46px 0 0 -46px;object-fit:contain;border-radius:50%;opacity:0;transform:scale(.4);' +
    'transition:transform .5s cubic-bezier(.2,1.3,.4,1) .08s,opacity .25s ease .08s;filter:drop-shadow(0 0 26px rgba(138,92,255,.75))}' +
    '#mf-zoom.go img{opacity:1;transform:scale(1)}' +
    '#mf-zoom i{position:absolute;left:50%;top:calc(50% + 66px);width:34px;height:4px;margin-left:-17px;border-radius:4px;background:rgba(255,255,255,.12);overflow:hidden;opacity:0;transition:opacity .3s ease .35s}' +
    '#mf-zoom.go i{opacity:1}#mf-zoom i:after{content:"";position:absolute;inset:0;width:40%;border-radius:4px;background:linear-gradient(90deg,#ffd76a,#ff8a3c);animation:mfzBar 1s ease-in-out infinite}' +
    '@keyframes mfzBar{0%{transform:translateX(-100%)}100%{transform:translateX(250%)}}';
  var el = null, watch = 0;
  function css() { if (document.getElementById('mf-zoom-css')) return; var s = document.createElement('style'); s.id = 'mf-zoom-css'; s.textContent = CSS; document.head.appendChild(s); }
  function remove(fade) {
    clearInterval(watch); var z = el; el = null; if (!z) return;
    if (!fade) { z.remove(); return; }
    z.classList.add('out'); setTimeout(function () { z.remove(); }, 320);
  }
  function play(from) {
    css(); remove(false);
    var r = from.getBoundingClientRect(), W = innerWidth, Hh = innerHeight;
    var z = document.createElement('div'); z.id = 'mf-zoom';
    z.style.setProperty('--t', Math.max(0, r.top) + 'px'); z.style.setProperty('--l', Math.max(0, r.left) + 'px');
    z.style.setProperty('--r', Math.max(0, W - r.right) + 'px'); z.style.setProperty('--b', Math.max(0, Hh - r.bottom) + 'px');
    var lg = document.querySelector('.ins-header__logo-inner img, .ins-header__logo img');
    z.innerHTML = (lg ? '<img alt="" src="' + (lg.currentSrc || lg.src) + '">' : '') + '<i></i>';
    document.body.appendChild(z); el = z;
    z.getBoundingClientRect();                     /* start from the button's box */
    requestAnimationFrame(function () { z.classList.add('go'); });
    /* same-page app navigation (Ecwid store pages): fade the panel away once the new page is there */
    var start = location.pathname + location.search + location.hash, t0 = Date.now(), changedAt = 0;
    watch = setInterval(function () {
      var now = location.pathname + location.search + location.hash;
      if (now !== start && !changedAt) changedAt = Date.now();
      if ((changedAt && Date.now() - changedAt > 450) || Date.now() - t0 > 4000) remove(true);
    }, 80);
  }
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented && !e.target.closest('#mf-srch')) return;
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var t = e.target.closest && e.target.closest(SEL); if (!t || t.closest('#mfm')) return;
    var a = t.closest('a');
    if (a) {
      if (a.target === '_blank') return;
      var href = a.getAttribute('href') || '';
      if (!href || href.charAt(0) === '#') return;
      try { var u = new URL(a.href, location.href); if (u.origin !== location.origin) return; if (u.pathname.replace(/\/$/, '') === location.pathname.replace(/\/$/, '')) return; } catch (x) { return; }
    }
    else if (t.id === 'mf-srch' && /\/products\/search/.test(location.pathname)) return;
    play(t);
  }, true);
  /* a full page load: keep the panel up until the new page replaces this one */
  addEventListener('beforeunload', function () { clearInterval(watch); });
  /* coming back with the back button (page restored from memory): never leave the panel showing */
  addEventListener('pageshow', function () { remove(false); });
  addEventListener('popstate', function () { setTimeout(function () { remove(true); }, 350); });
})();
