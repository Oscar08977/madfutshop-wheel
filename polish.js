/* MadFutShop store polish v1
   - Home product rows: show the first 8 products, then a "View all" card that opens the row's category.
   - Home rows: bold "Buy Now" like product pages; no empty star ratings.
   - Contact Us: no floating icons behind it; the three social buttons evenly spaced.
   - Product pages: no repeated name/price card in the description, tidy section headings, room above the sticky Add to Bag bar.
   - 404 page: dark design with links to Home, Packs, Daily Codes and the store. */
(function () {
  if (window.__mfPolish) return; window.__mfPolish = 1;
  var D = document.documentElement, MAX = 8;
  /* home row -> category it shows (matched by its products) */
  var ROWS = { bXWrrN: '/products/Madfut-Bundles-c158077046', U4UHrx: '/products/Madfut-Bundles-c158077046', oASWkL: '/products/Madfut-Bundles-c158077046', EWbHp9: '/products/MadFut-LTM-Points-c207426918', rJZrej: '/products/Madfut-27-Bot-Trades-c162414845', v4ZYzN: '/products/MadFut-Season-Passes-c157174016' };
  var CSS = [
    /* view all tile, drawn after the 8th product */
    "html body [id^=tile-category-products] .ins-tile__product-item.mfva-hide{display:none!important}",
    "html body .mfva-on{cursor:default;scroll-snap-type:x proximity!important}",
    "html body .mfva-on::after{content:'→' '\\A' 'View all' '\\A' attr(data-va);white-space:pre;flex:none;align-self:stretch;display:flex;align-items:center;justify-content:center;text-align:center;box-sizing:border-box;width:var(--va-w,170px);min-height:260px;padding:16px 10px;border-radius:22px;cursor:pointer;" +
      "background:radial-gradient(70% 50% at 50% 30%,rgba(255,215,106,.22),transparent 70%),linear-gradient(165deg,rgba(40,31,96,.75),rgba(17,13,44,.9));border:1px solid rgba(255,215,106,.4);color:#fff;font:800 17px/1.5 'Clash Display',system-ui,sans-serif}",
    /* bold buy now on home rows */
    '[id^=tile-category-products] .ins-tile__product-item .ins-control__button,[id^=tile-category-products] .ins-tile__product-item .ins-control__text{font-family:"Clash Display",system-ui,sans-serif!important;font-weight:700!important}',
    /* empty ratings */
    '.ins-tile__product-review.mfnr,.grid-product__review.mfnr{display:none!important}',
    /* contact us */
    '#tile-location-jduRQw .mfct-bg{display:none!important}',
    '#tile-location-jduRQw .ins-tile__row-inner{display:flex!important;flex-wrap:wrap;justify-content:center!important;gap:14px!important}',
    '#tile-location-jduRQw .social-profile__icon-wrapper{margin:0!important;padding:0!important;width:auto!important}',
    '#tile-location-jduRQw .ins-tile__icon{margin:0!important}',
    /* product page */
    '#ecwid_body .product-details__product-description .mfdz-hero{display:none!important}',
    'html.mf-satc-on body{padding-bottom:96px!important}',
    /* SBC page on phones: the chat keeps the same 'Need help?' pill as every other page, not the old edge tab */
    '@media (max-width:1024px){html.mfsx-pg.mfq-help #mfq{inset:auto 16px var(--mfq-tab-bottom,16px) auto!important}' +
    'html.mfsx-pg.mfq-help #mfq .mfq-launch{width:auto;height:44px;border-radius:999px;padding:2px;animation:mfqGlow 3.2s ease-in-out infinite}' +
    'html.mfsx-pg.mfq-help #mfq .mfq-launch-in{border-radius:999px}html.mfsx-pg.mfq-help #mfq .mfq-launch:hover{transform:translateY(-2px)}}',
    /* info pages (How This Works etc.): no rubber-band over-scroll past the header and footer */
    'html.mfinfo-pg,html.mfinfo-pg body{overscroll-behavior-y:none}',
    /* 404 */
    'html.mf-404 body{background:#0f0b24!important}',
    '#mf404{max-width:560px;margin:40px auto 60px;padding:30px 22px;border-radius:26px;text-align:center;border:1px solid rgba(255,255,255,.08);background:linear-gradient(165deg,rgba(40,31,96,.6),rgba(17,13,44,.85));box-shadow:0 30px 60px -30px rgba(0,0,0,.9);font-family:system-ui,sans-serif}',
    '#mf404 .n{font:800 clamp(64px,18vw,110px)/1 "Clash Display",system-ui,sans-serif;background:linear-gradient(180deg,#fff 30%,#ffd76a 70%,#ff8a3c);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}',
    '#mf404 h1{margin:6px 0 8px;font:800 24px/1.2 "Clash Display",system-ui,sans-serif;color:#fff}',
    '#mf404 p{margin:0 0 20px;font-size:14px;line-height:1.5;color:rgba(255,255,255,.68)}',
    '#mf404 .g{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
    '#mf404 .g a{display:block;padding:13px 10px;border-radius:16px;text-decoration:none!important;font:700 14px/1.2 "Clash Display",system-ui,sans-serif;color:#fff!important;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1)}',
    '#mf404 .g a.p{grid-column:1/-1;background:linear-gradient(135deg,#ffd76a,#ff8a3c);border:0;color:#1a1300!important}'
  ].join('');

  function css() { if (document.getElementById('mfpolish-css')) return; var s = document.createElement('style'); s.id = 'mfpolish-css'; s.textContent = CSS; document.head.appendChild(s); }

  function rows() {
    [].forEach.call(document.querySelectorAll('[id^=tile-category-products]'), function (t) {
      var items = t.querySelectorAll('.ins-tile__product-item');
      var url = ROWS[t.id.replace('tile-category-products-', '')];
      var box = items.length && items[0].parentNode;
      if (!box || items.length < MAX || !url) return;   /* rows now hold exactly 8 hand-picked products, so 8 still gets the tile */
      for (var i = 0; i < items.length; i++) items[i].classList.toggle('mfva-hide', i >= MAX);
      /* the "View all" tile is drawn with CSS after the last product, so Ecwid's row updates cannot overwrite it */
      /* write only when something changed: re-setting the same values every tick re-styles the page for nothing */
      if (!box.classList.contains('mfva-on')) box.classList.add('mfva-on');
      var va = items.length > MAX ? items.length + ' products' : 'Full range'; if (box.getAttribute('data-va') !== va) box.setAttribute('data-va', va);
      var w = Math.round(items[0].getBoundingClientRect().width), ws = w + 'px'; if (w && box.style.getPropertyValue('--va-w') !== ws) box.style.setProperty('--va-w', ws);
      if (!box.__mfva) {
        box.__mfva = url;
        box.addEventListener('click', function (e) {
          if (e.target !== box) return;
          var last = box.querySelectorAll('.ins-tile__product-item:not(.mfva-hide)'); last = last[last.length - 1];
          if (last && e.clientX > last.getBoundingClientRect().right) location.href = box.__mfva;
        });
      }
    });
  }
  function reviews() {
    [].forEach.call(document.querySelectorAll('.ins-tile__product-review:not(.mfnr-ok), .grid-product__review:not(.mfnr-ok)'), function (r) {
      var has = /\d/.test(r.textContent);
      r.classList.toggle('mfnr', !has); if (has) r.classList.add('mfnr-ok');
    });
  }
  function product() {
    if (!document.querySelector('.ec-store__product-page')) return;
    [].forEach.call(document.querySelectorAll('.mfdg details > summary:not([data-mfc])'), function (s) {
      s.setAttribute('data-mfc', '1');
      var w = document.createTreeWalker(s, NodeFilter.SHOW_TEXT), n;
      while ((n = w.nextNode())) n.nodeValue = n.nodeValue.replace(/\s*\|\s*/g, ' ').replace(/:\s*$/, '');
    });
  }
  function notFound() {
    var h = [].filter.call(document.querySelectorAll('h1,h2'), function (e) { return /^\s*404\s*:?\s*Page not found/i.test(e.textContent); })[0];
    var on = !!h; D.classList.toggle('mf-404', on);
    if (!on || document.getElementById('mf404')) return;
    var box = h.parentElement; while (box && box.parentElement && box.parentElement !== document.body && box.parentElement.querySelectorAll('h1,h2').length === 1 && !/ins-tiles|ec-store/.test(box.parentElement.className)) box = box.parentElement;
    var c = document.createElement('div'); c.id = 'mf404';
    c.innerHTML = '<div class="n">404</div><h1>This page has moved</h1><p>The link you followed is old or no longer exists. Pick up where you want to go:</p>' +
      '<div class="g"><a class="p" href="/">Go to the home page</a><a href="/packs">Open free packs</a><a href="/MadFutCodes">Daily codes</a><a href="/products">Shop the store</a><a href="/products/search">Search products</a></div>';
    box.style.display = 'none'; box.parentNode.insertBefore(c, box);
  }
  function tick() {
    css();
    try { rows(); } catch (e) {}
    try { reviews(); } catch (e) {}
    try { product(); } catch (e) {}
    try { notFound(); } catch (e) {}
  }
  setInterval(tick, 800); tick();
})();
