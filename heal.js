/* MadFutShop home self-check v2
   Now and then a home product row shows unstyled: black title, white card, squashed layout. v1 only looked for 18 s after
   load and then reloaded, and a reload did not always fix it. v2 watches every product row whenever it comes into view,
   repairs it in place (page classes, the row's own Ecwid styling, our styling, layout), and only reloads as the last step,
   behind the loading screen, keeping the scroll position.
   Each time it records which part was missing (madfutshop_st_hd_*) so the cause can be pinned down. */
(function () {
  if (window.__mfHeal) return; window.__mfHeal = 1;
  var D = document.documentElement, KEY = 'mf_heal_t', GAP = 90 * 1000, API = 'https://countapi.mileshilliard.com/api/v1/hit/madfutshop_st_';
  var ROW = '.ins-tile--category-products';
  function home() { return location.pathname === '/' || location.pathname === ''; }
  /* countapi drops requests sent at the same time, so hits go one after another */
  var q = [], qBusy = 0;
  function count(k) { q.push(k); pump(); }
  function pump() { if (qBusy || !q.length) return; qBusy = 1; var k = q.shift(); var done = function () { qBusy = 0; setTimeout(pump, 120); }; try { fetch(API + k, { cache: 'no-store', keepalive: true }).then(done, done); } catch (e) { done(); } }
  function lum(c) { var m = String(c).match(/[\d.]+/g); if (!m) return 1; if (/oklch/.test(c)) return +m[0] > 1 ? +m[0] / 100 : +m[0]; if (m.length > 3 && +m[3] < .2) return 1; return (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255; }
  function bad(t) {
    if (!t || !t.isConnected) return false;
    var r = t.getBoundingClientRect(); if (!r.height || r.bottom < -100 || r.top > innerHeight + 300) return false;
    var ti = t.querySelector('.ins-tile__title'), c = t.querySelector('.ins-tile__product-item a, .ins-tile__product-card');
    var titleDark = ti && ti.offsetHeight && lum(getComputedStyle(ti).color) < 0.35;
    var cardLight = c && c.offsetHeight && getComputedStyle(c).backgroundImage === 'none' && lum(getComputedStyle(c).backgroundColor) > 0.8;
    return !!(titleDark || cardLight);
  }
  function scoped(t) { return t.id && [].some.call(t.querySelectorAll('style'), function (s) { return s.textContent.indexOf('#' + t.id) >= 0; }); }
  /* what is different about the broken row: one counter per finding */
  function report(t) {
    if (window.__mfHdRep) return; window.__mfHdRep = 1;
    var c = t.querySelector('.ins-tile__product-item a'), f = {
      id: /^tile-category-products/.test(t.id || ''), cardcls: !!t.querySelector('.ins-tile__product-card'), tilestyle: scoped(t),
      home: D.classList.contains('mf-home'), wait: D.classList.contains('mf-wait'), zin: D.classList.contains('mf-zin'),
      p2: !!document.getElementById('mfp2-css'), fg: !!getComputedStyle(t).getPropertyValue('--fg-color').trim(),
      wide: t.offsetWidth > innerWidth + 4, ready: document.readyState === 'complete', link: !!(c && c.classList.contains('ins-tile__product-card'))
    };
    /* is our card style loaded at all? a hidden test row answers it */
    try {
      var pr = document.createElement('section'); pr.id = 'tile-category-products-mfprobe'; pr.className = 'ins-tile ins-tile--category-products';
      pr.style.cssText = 'position:absolute;left:-9999px;top:0;width:200px;height:50px;visibility:hidden';
      pr.innerHTML = '<a class="ins-tile__product-link ins-tile__product-card">x</a>'; document.body.appendChild(pr);
      f.ourcss = getComputedStyle(pr.firstChild).backgroundImage !== 'none';
      f.tilebg = getComputedStyle(t).backgroundColor !== 'rgba(0, 0, 0, 0)';
      f.inmain = !!t.closest('.ins-tiles--main');
      f.afterheal = (function () { try { return Date.now() - (+sessionStorage.getItem(KEY) || 0) < 120000; } catch (e) { return false; } })();
      pr.remove();
    } catch (e) {}
    count('hd_seen'); Object.keys(f).forEach(function (k) { count('hd_' + k + '_' + (f[k] ? 1 : 0)); });
  }
  /* the row's own Ecwid styles live in a <style> inside it; if that went missing, take it from the page's original HTML */
  var html = null;
  function getHtml() { if (!html) html = fetch('/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).catch(function () { return ''; }); return html; }
  function restoreTileStyle(t) {
    if (!t.id || scoped(t)) return Promise.resolve(false);
    return getHtml().then(function (h) {
      var i = h.indexOf('id="' + t.id + '"'); if (i < 0) return false;
      var a = h.indexOf('<style', i), b = h.indexOf('</style>', a); if (a < 0 || b < 0 || a - i > 4000) return false;
      var css = h.slice(h.indexOf('>', a) + 1, b); if (css.indexOf('#' + t.id) < 0) return false;
      var s = document.getElementById('mf-heal-' + t.id) || document.createElement('style'); s.id = 'mf-heal-' + t.id; s.textContent = css; document.head.appendChild(s);
      return true;
    });
  }
  /* put our own style sheets back at the end of <head>, so nothing that loaded later can sit on top of them */
  function restackOurs() { [].forEach.call(document.querySelectorAll('head > style[id^=mf], head > link[href*="madfutshop-wheel"]'), function (s) { document.head.appendChild(s); }); }
  var busy = 0;
  function repair(t) {
    if (busy) return; busy = 1;
    report(t);
    var steps = [
      function () { if (home()) { D.classList.add('mf-home'); D.classList.remove('mf-wait'); } return 'cls'; },
      function () { return restoreTileStyle(t).then(function (ok) { return ok ? 'style' : null; }); },
      function () { restackOurs(); return 'restack'; },
      function () { try { dispatchEvent(new Event('resize')); } catch (e) {} return 'relayout'; }
    ];
    var i = 0;
    (function next() {
      if (i >= steps.length) return reload(t);
      Promise.resolve(steps[i++]()).then(function (name) {
        setTimeout(function () {
          if (!bad(t)) { busy = 0; count('heal_fixed_' + (name || 'none')); return; }
          next();
        }, name ? 350 : 0);
      });
    })();
  }
  function reload(t) {
    var last = 0; try { last = +sessionStorage.getItem(KEY) || 0; } catch (e) {}
    if (Date.now() - last < GAP) { count('heal_stuck'); busy = 0; return; }
    try {
      sessionStorage.setItem(KEY, Date.now()); sessionStorage.setItem('mf_heal_y', String(scrollY));
      sessionStorage.setItem('mf_zin', JSON.stringify({ t: Date.now(), k: 'z', e: 1800, w: 10 })); D.classList.add('mf-zin');
    } catch (e) {}
    count('heal_reload'); setTimeout(function () { location.reload(); }, 250);
  }
  /* after a repair reload, go back to where the visitor was */
  try { var y = sessionStorage.getItem('mf_heal_y'); if (y != null) { sessionStorage.removeItem('mf_heal_y'); var go = function () { scrollTo(0, +y); }; addEventListener('load', function () { setTimeout(go, 50); }); setTimeout(go, 1500); } } catch (e) {}

  /* watch every product row while the visitor is on the home page */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) setTimeout(function () { if (home() && bad(e.target)) repair(e.target); }, 600); });
  }, { threshold: 0.05 }) : null;
  function scan() {
    if (!home() || document.visibilityState === 'hidden') return;
    [].forEach.call(document.querySelectorAll(ROW), function (t) {
      if (io && !t.__mfh) { t.__mfh = 1; io.observe(t); }
      if (!busy && bad(t)) repair(t);
    });
  }
  setInterval(scan, 2000); setTimeout(scan, 800);
  addEventListener('pageshow', function (e) { if (e.persisted) setTimeout(scan, 300); });
})();
