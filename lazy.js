/* MadFutShop on-demand pieces: code that only some pages use is kept out of the main bundle and fetched on those pages.
   mfcodes.js: codes-page and SBC-page stats, code votes, the deal card  (/MadFutCodes, /sbcsolutions)
   mfpages.js: dark design for the policy and About pages              (/products/pages/...)
   The files are built next to mf.js and served from the same pinned commit. */
(function () {
  if (window.__mfLazy) return; window.__mfLazy = 1;
  var me = [].filter.call(document.scripts, function (x) { return /\/mf(\.min)?\.js(\?|$)/.test(x.src); })[0];
  var min = !!(me && /\.min\.js/.test(me.src));
  var base = me ? me.src.replace(/mf(\.min)?\.js.*$/, '') : 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@main/';
  var CH = [
    { f: 'mfcodes', t: /^\/(madfutcodes|sbcsolutions)/i },
    { f: 'mfpages', t: /^\/products\/pages\//i },
    { f: 'mfgal', t: /^\/products\/.+-p\d+/i, any: 1 }
  ];
  /* animated product pictures (mfgal.js): Ecwid's still pictures stay hidden until it is in (at most 2.5 s) */
  var isProd = /^\/products\/.+-p\d+/i.test(location.pathname), D = document.documentElement;
  if (isProd) {
    var st = document.createElement('style'); st.textContent = 'html.mfg-wait .ec-store__product-page .details-gallery__wrap{opacity:0}'; document.head.appendChild(st);
    D.classList.add('mfg-wait'); setTimeout(function () { D.classList.remove('mfg-wait'); }, 2500);
  }
  function check() {
    CH.forEach(function (c) {
      if (c.s || !(c.t.test(location.pathname) || (c.any && c.go))) return;
      c.s = 1;
      var s = document.createElement('script'); s.src = base + c.f + (min ? '.min.js' : '.js'); s.async = true;
      s.onerror = function () { c.s = 0; };
      document.head.appendChild(s);
    });
  }
  check();
  setInterval(check, 700);
  /* on store pages, fetch the gallery ahead of time once the page is quiet, so opening a product is instant */
  if (/^\/(products|$)/i.test(location.pathname) || location.pathname === '/') setTimeout(function () { CH.forEach(function (c) { if (c.any) c.go = 1; }); check(); }, 2500);
})();
