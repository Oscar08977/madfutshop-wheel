/* MadFutShop home self-check v1
   Now and then (rarely, and a reload always fixes it) a home product row shows unstyled: black title, white card,
   squashed layout. This checks the rows a few times after load and while scrolling; if one is broken it first asks
   Ecwid to lay the page out again, and if it is still broken it reloads once (at most once every 10 minutes).
   Each repair is counted (madfutshop_st_heal_*) so we can see how often it happens. */
(function () {
  if (window.__mfHeal) return; window.__mfHeal = 1;
  var KEY = 'mf_heal_t', GAP = 10 * 60 * 1000, API = 'https://countapi.mileshilliard.com/api/v1/hit/madfutshop_st_heal_';
  function home() { return location.pathname === '/' || location.pathname === ''; }
  function count(k) { try { fetch(API + k, { cache: 'no-store', keepalive: true }); } catch (e) {} }
  function lum(c) { var m = String(c).match(/[\d.]+/g); if (!m) return 1; if (/oklch/.test(c)) return +m[0] > 1 ? +m[0] / 100 : +m[0]; if (m.length > 3 && +m[3] < .2) return 1; return (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255; }
  function broken() {
    var bad = null;
    [].forEach.call(document.querySelectorAll('[id^=tile-category-products]'), function (t) {
      if (bad) return;
      var r = t.getBoundingClientRect(); if (!r.height || r.bottom < -200 || r.top > innerHeight + 400) return;
      var ti = t.querySelector('.ins-tile__title'), c = t.querySelector('.ins-tile__product-card');
      var titleDark = ti && ti.offsetHeight && lum(getComputedStyle(ti).color) < 0.35;
      var cardLight = c && c.offsetHeight && getComputedStyle(c).backgroundImage === 'none' && lum(getComputedStyle(c).backgroundColor) > 0.8;
      if (titleDark || cardLight) bad = t;
    });
    return bad;
  }
  var busy = 0;
  function check() {
    if (busy || !home() || document.visibilityState === 'hidden') return;
    var b = broken(); if (!b) return;
    busy = 1;
    try { window.dispatchEvent(new Event('resize')); } catch (e) {}
    setTimeout(function () {
      busy = 0;
      if (!broken()) { count('relayout'); return; }
      var last = 0; try { last = +sessionStorage.getItem(KEY) || 0; } catch (e) {}
      if (Date.now() - last < GAP) { count('stuck'); return; }
      try { sessionStorage.setItem(KEY, Date.now()); } catch (e) {}
      count('reload'); location.reload();
    }, 700);
  }
  var n = 0, iv = setInterval(function () { check(); if (++n > 12) clearInterval(iv); }, 1500);
  var q = 0; addEventListener('scroll', function () { if (q) return; q = setTimeout(function () { q = 0; check(); }, 400); }, { passive: true });
  addEventListener('pageshow', function (e) { if (e.persisted) { n = 0; setTimeout(check, 300); } });
})();
