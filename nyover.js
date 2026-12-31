/* MadFutShop New Year look for the normal product photos: lays a "NEW YEAR 2027" tab and gold confetti over the photo.
   The photos in Ecwid stay as they are. Switches itself off after UNTIL; to stop it sooner set ON = false.
   Photos that already have the New Year look (deals, duos, bundles, Unlimited, untradeables) are left alone; bot trades get the gold only. */
(function () {
  var ON = true, UNTIL = Date.parse('2027-01-11T00:00:00Z');
  if (window.__mfNyo || !ON || Date.now() > UNTIL) return; window.__mfNyo = 1;
  var me = [].filter.call(document.scripts, function (s) { return /madfutshop-wheel@[^\/]+\/mf(\.min)?\.js/.test(s.src); })[0];
  var BASE = (me ? me.src.replace(/[^\/]*$/, '') : 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@main/') + 'pk/';
  var NO = /new-?\s?year|unlimited|duo|untradeable|pull|sbc|h&l|helper|christmas|100%?25?-?\s?collection|ultimate-?\s?tokens/i,
    YES = /coins|cards|packs?\b|pack-|season-?\s?pass|starter|potm|xp-?\s?levels/i, BOT = /bot-?\s?trades/i;
  function kind(s) { if (!s || NO.test(s)) return ''; return BOT.test(s) ? 'g' : YES.test(s) ? 't' : ''; }
  var CSS = '[data-mfny]::after{content:""!important;position:absolute!important;inset:0!important;width:auto!important;height:auto!important;z-index:3;pointer-events:none;opacity:1!important;transform:none!important;border-radius:inherit;background:url(' + BASE + 'ny-tab.webp) center/100% 100% no-repeat!important}[data-mfny="g"]::after{background-image:url(' + BASE + 'ny-gold.webp)!important}';
  function set(el, k) { if (!el) return; if (k) { if (el.getAttribute('data-mfny') !== k) el.setAttribute('data-mfny', k); } else if (el.hasAttribute('data-mfny')) el.removeAttribute('data-mfny'); }
  function slug(a) { var h = a && a.getAttribute('href') || ''; try { h = decodeURIComponent(h); } catch (e) {} return (h.match(/\/products\/([^?#]*)-p\d+/) || [])[1] || ''; }
  function tick() {
    var c = document.querySelectorAll('.grid-product__image,.ins-tile__product-item .ins-tile__product-image');
    if (c.length && !document.getElementById('mfny-css')) css();
    [].forEach.call(c, function (el) { set(el, kind(slug(el.closest('a') || el.querySelector('a')))); });
    if (/-p\d+\/?$/.test(location.pathname)) {
      var h = document.querySelector('.product-details__product-title') || document.querySelector('.product-details h1') || document.querySelector('.mfg ~ h1'), im = document.querySelector('.mfg img.pf');
      var n = h ? h.textContent.trim() : (im && im.alt) || slug({ getAttribute: function () { return location.pathname; } });
      if (n && im) { css(); set(im.parentElement, kind(n)); }
    }
  }
  function css() { if (document.getElementById('mfny-css')) return; var s = document.createElement('style'); s.id = 'mfny-css'; s.textContent = CSS; document.head.appendChild(s); }
  setInterval(tick, 800); tick();
})();
