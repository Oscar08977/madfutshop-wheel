/* MadFutShop store polish v1
   - Home product rows: show the first 8 products, then a "View all" card that opens the row's category.
   - Home rows: bold "Buy Now" like product pages; no empty star ratings.
   - Contact Us: no floating icons behind it; the three social buttons evenly spaced.
   - Product pages: no repeated name/price card in the description, tidy section headings, room above the sticky Add to Bag bar.
   - 404 page: dark design with links to Home, Packs, Daily Codes and the store. */
(function () {
  if (window.__mfPolish) return; window.__mfPolish = 1;
  var D = document.documentElement, MAX = 9;
  /* home row -> category it shows (matched by its products) */
  var ROWS = { xHZiZo: '/products/Christmas-Day-Deals-c210950900', bXWrrN: '/products/Madfut-Bundles-c158077046', U4UHrx: '/products/Madfut-Bundles-c158077046', oASWkL: '/products/Madfut-Bundles-c158077046', EWbHp9: '/products/MadFut-LTM-Points-c207426918', rJZrej: '/products/Madfut-27-Bot-Trades-c162414845', v4ZYzN: '/products/MadFut-Season-Passes-c157174016' };
  /* Christmas Day Deals row (were the Christmas Eve Packs): on sale until the end of Boxing Day (UK time), then the row hides itself */
  var EVE_END = Date.UTC(2026, 11, 27);
  (function eve() { var on = Date.now() < EVE_END; D.classList.toggle('mf-eve-off', !on); if (on) setTimeout(eve, Math.min(EVE_END - Date.now() + 500, 600000)); })();
  var CSS = [
    'html.mf-eve-off #tile-category-products-xHZiZo{display:none!important}',
    /* £20.27 New Year deal first in its row */
    '#tile-category-products-bXWrrN .ins-tile__product-item:has(a[href*="-p884994591"]){order:-1!important}',
    /* view all tile, drawn after the 8th product */
    "html body [id^=tile-category-products] .ins-tile__product-item.mfva-hide{display:none!important}",
    "html body .mfva-on{cursor:default;scroll-snap-type:x proximity!important}",
    "html body .mfva-on::after{content:'→' '\\A' 'View all' '\\A' attr(data-va);white-space:pre;flex:none;align-self:stretch;display:flex;align-items:center;justify-content:center;text-align:center;box-sizing:border-box;width:var(--va-w,170px);min-height:260px;padding:16px 10px;border-radius:22px;cursor:pointer;" +
      "background:radial-gradient(70% 50% at 50% 30%,rgba(255,215,106,.22),transparent 70%),linear-gradient(165deg,rgba(40,31,96,.75),rgba(17,13,44,.9));border:1px solid rgba(255,215,106,.4);color:#fff;font:800 17px/1.5 'Clash Display',system-ui,sans-serif}",
    /* two product rows in a row: keep the swipe bar's glow above the next row, so its edge doesn't cut the glow off */
    'html body [id^=tile-category-products]:has(+[id^=tile-category-products]){z-index:7!important}',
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
    '#mf404 .g a.p{grid-column:1/-1;background:linear-gradient(135deg,#ffd76a,#ff8a3c);border:0;color:#1a1300!important}',
    /* phone search: our own search bar at the top of the results (Ecwid's only search field is inside its filter pop-up) */
    '#mfsr{display:none;max-width:1200px;margin:0 auto;padding:6px 20px 0;box-sizing:border-box}html.mfst-search #mfsr{display:block}',
    '#mfsr form{position:relative;display:flex;align-items:center;height:52px;border-radius:16px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);box-shadow:0 10px 30px -18px rgba(0,0,0,.8)}',
    '#mfsr form:focus-within{border-color:#ffd76a;box-shadow:0 0 0 3px rgba(255,215,106,.18)}',
    '#mfsr svg{position:absolute;left:16px;width:20px;height:20px;stroke:#ffd76a;fill:none;stroke-width:2.2;stroke-linecap:round;pointer-events:none}',
    '#mfsr input{flex:1;min-width:0;height:100%;border:0;background:transparent;padding:0 44px 0 48px;color:#fff;font:500 16px "Clash Display",system-ui,sans-serif;outline:none;-webkit-appearance:none;appearance:none}',
    '#mfsr input::placeholder{color:rgba(255,255,255,.5)}#mfsr input::-webkit-search-cancel-button{display:none}',
    '#mfsr .x{position:absolute;right:8px;width:34px;height:34px;border:0;border-radius:10px;background:rgba(255,255,255,.08);color:#fff;font-size:18px;line-height:1;cursor:pointer;display:none}#mfsr.has .x{display:block}',
    /* pack-opener pull cards and spin-wheel prizes are not sold on their own: keep them out of search and category grids */
    'html.mfst-pg .grid-product.mfsr-hide{display:none!important}',
    /* iPad / tablets: 3 product cards per row on the home rows instead of 2 huge ones */
    '@media (min-width:640px) and (max-width:1023px){html body [id^=tile-category-products] .ins-tile__product-item{max-width:32.19%!important}}',
    /* readability: nothing under 12px */
    '#mfsh .nw{font-size:12px!important}#mfsh .mt{font-size:12.5px!important}#mfwy small{font-size:12px!important}',
    'html body .ins-tile--footer .ins-tile__link{font-size:12.5px!important}html body #tile-call-to-action-AufYQz .ins-control__text,html body #tile-call-to-action-CVnYZx .ins-control__text{font-size:13px!important}',
    '#mfq .mfq-livetxt,#mfq .mfq-foot{font-size:12px!important}#mfq .mfq-sl,#mfq .mfq-tag{font-size:12px!important}#mfm .mfm-h{font-size:12.5px!important}#mfm .mfm-tag{font-size:12px!important}',
    /* a main heading for search engines and screen readers (the home page had none); visually hidden */
    '.mf-sr-only{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;white-space:nowrap!important;border:0!important}',
    /* real product ratings were drawn near-black on the dark cards (looked like empty stars): gold stars, readable count */
    'html body .ins-tile__product-review,html body .grid-product__review,html body .ins-tile__product-review [class*=star-rating__item],html body .grid-product__review [class*=star-rating__item]{color:#ffd76a!important}html body .ins-tile__product-review .star-rating__item--background,html body .grid-product__review .star-rating__item--background{opacity:.25!important}',
    'html body .ins-tile__product-review *:not(svg):not(path):not([class*=star-rating]),html body .grid-product__review *:not(svg):not(path):not([class*=star-rating]){color:rgba(255,255,255,.72)!important}',
  ].join('');

  /* cookie banner in the store's dark style; Accept and Decline stay equally visible */
  var CK = '#tile-gdpr-banner .ins-cookie-banner__wrap{background:#17113a!important;border:1px solid rgba(255,255,255,.16)!important;border-radius:20px!important;box-shadow:0 24px 60px -20px rgba(0,0,0,.85)!important;color:#fff!important}' +
    '#tile-gdpr-banner .ins-cookie-banner__wrap *{color:#fff!important}' +
    '#tile-gdpr-banner a:not(.ins-control){color:#ffd76a!important}' +
    '#tile-gdpr-banner .ins-control--outline{background:rgba(255,255,255,.1)!important;border:1px solid rgba(255,255,255,.55)!important;border-radius:12px!important}' +
    '@media (max-width:600px){#tile-gdpr-banner .ins-cookie-banner__wrap{font-size:13px!important;line-height:1.4!important;max-height:70vh;overflow:auto}}';
  function css() { if (document.getElementById('mfpolish-css')) return; var s = document.createElement('style'); s.id = 'mfpolish-css'; s.textContent = CSS + CK; document.head.appendChild(s); }

  /* rows further down use content-visibility:auto (drawn only when needed), which also clips the swipe bar's glow at the row's edge.
     Once a row is about to be seen it is drawn anyway, so let the glow spill over from then on. */
  var seen = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { seen.unobserve(e.target); e.target.style.setProperty('content-visibility', 'visible', 'important'); } });
  }, { rootMargin: '250px 0px' }) : null;
  function rows() {
    [].forEach.call(document.querySelectorAll('[id^=tile-category-products]'), function (t) {
      if (seen && !t.__mfsee) { t.__mfsee = 1; seen.observe(t); }
      var items = t.querySelectorAll('.ins-tile__product-item');
      var url = ROWS[t.id.replace('tile-category-products-', '')];
      var box = items.length && items[0].parentNode;
      if (!box || items.length < 8 || !url) return;   /* rows now hold exactly 8 hand-picked products, so 8 still gets the tile */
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

  /* ---------- phone search: results first, filters behind "Refine by" ----------
     Ecwid opens its filter pop-up by itself when the search page loads on phones, hiding the results.
     Close it once on arrival (only in the first moments, so a visitor who opens "Refine by" keeps it open),
     put a real search bar above the results, and hide items that are not for sale on their own. */
  var SR = { path: '', t0: 0, closed: false, timer: 0 };
  function srQuery() { try { return new URLSearchParams(location.search).get('keyword') || ''; } catch (e) { return ''; } }
  function srGo(v) { try { if (window.Ecwid && Ecwid.openPage) Ecwid.openPage('search', v ? { keyword: v } : {}); } catch (e) {} }
  function srBar() {
    var bar = document.getElementById('mfsr');
    var pb = document.querySelector('.ecwid-productBrowser'); if (!pb) return;
    /* place it inside the store section, just above Ecwid's own product browser (outside the part Ecwid redraws) */
    var host = pb; while (host.parentElement && !/ins-tile|ec-instantsite/.test(host.parentElement.className) && host.parentElement !== document.body) host = host.parentElement;
    if (!bar) {
      bar = document.createElement('div'); bar.id = 'mfsr';
      bar.innerHTML = '<form role="search" action="/products/search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>' +
        '<input type="search" name="keyword" enterkeyhint="search" autocomplete="off" placeholder="Search coins, packs, bot trades…" aria-label="Search products"><button type="button" class="x" aria-label="Clear search">\u00d7</button></form>';
      var inp = bar.querySelector('input'), f = bar.querySelector('form');
      inp.addEventListener('input', function () {
        bar.classList.toggle('has', !!inp.value);
        clearTimeout(SR.timer); var v = inp.value.trim();
        SR.timer = setTimeout(function () { if (v !== srQuery()) srGo(v); }, 450);
      });
      f.addEventListener('submit', function (e) { e.preventDefault(); clearTimeout(SR.timer); srGo(inp.value.trim()); inp.blur(); });
      bar.querySelector('.x').addEventListener('click', function () { inp.value = ''; bar.classList.remove('has'); srGo(''); inp.focus(); });
    }
    if (bar.nextElementSibling !== host || bar.parentNode !== host.parentNode) host.parentNode.insertBefore(bar, host);
    var q = srQuery(), inp2 = bar.querySelector('input');
    if (document.activeElement !== inp2 && inp2.value !== q) { inp2.value = q; bar.classList.toggle('has', !!q); }
  }
  function search() {
    if (!document.documentElement.classList.contains('mfst-search') && !/^\/products\/search/.test(location.pathname)) { SR.path = ''; return; }
    if (SR.path !== location.pathname) { SR.path = location.pathname; SR.t0 = Date.now(); SR.closed = false; }
    srBar();
    /* close the filter pop-up that opened by itself on arrival */
    if (!SR.closed && Date.now() - SR.t0 < 4000) {
      var open = document.querySelector('.ec-filters--opened');
      if (open) {
        var b = [].filter.call(open.querySelectorAll('button'), function (x) { return /show items/i.test(x.textContent) && x.offsetHeight; })[0];
        if (b) { b.click(); SR.closed = true; }
      }
    }
    [].forEach.call(document.querySelectorAll('.grid-product:not(.mfsr-ok)'), function (g) {
      var t = g.querySelector('.grid-product__title-inner, .grid-product__title'); if (!t) return;
      g.classList.add('mfsr-ok');
      if (/^\s*(Pack Pull Card|FREE Spin Prize)/i.test(t.textContent)) g.classList.add('mfsr-hide');
    });
  }

  /* ---------- accessibility + SEO: one main heading on the home page, and every image described ----------
     Product images get the product's name; decorative images (icons, falling items, art) get an empty
     description so screen readers skip them. */
  function a11y() {
    var home = location.pathname === '/' || location.pathname === '';
    if (home && !document.querySelector('h1')) {
      var cover = document.querySelector('.ins-tile--cover');
      if (cover && !document.getElementById('mf-h1')) {
        var h = document.createElement('h1'); h.id = 'mf-h1'; h.className = 'mf-sr-only';
        h.textContent = 'MadFutShop \u2013 MadFut 27 coins, packs, bot trades and LTM points, delivered automatically';
        cover.insertBefore(h, cover.firstChild);
      }
    }
    [].forEach.call(document.querySelectorAll('img:not([data-mfalt])'), function (i) {
      if (i.hasAttribute('alt') && i.getAttribute('alt').trim()) { i.setAttribute('data-mfalt', ''); return; }
      var card = i.closest('.ins-tile__product-item, .grid-product, .ins-tile__product-card');
      var name = '';
      if (card) { var t = card.querySelector('.ins-tile__product-name, .grid-product__title-inner, .grid-product__title, [class*=product-card-title]'); name = t ? t.textContent.trim() : ''; }
      else if (i.closest('.ins-tile--cover')) name = i.closest('#mfh') ? '' : 'MadFutShop';
      else { var cat = i.closest('[id^=tile-category-collection] a, .grid-category'); if (cat) name = (cat.textContent || '').trim().split('\n')[0]; }
      if (!card && !name) { i.setAttribute('alt', ''); i.setAttribute('aria-hidden', 'true'); i.setAttribute('data-mfalt', ''); return; }
      if (card && !name) return;   /* card not filled in yet: try again on the next pass */
      i.setAttribute('alt', name.replace(/\s+/g, ' ').slice(0, 120)); i.setAttribute('data-mfalt', '');
    });
  }

  /* cart: Ecwid's "8 items" counts product lines, the bag badge counts quantity (9). Show the quantity in both places. */
  function cartCount() {
    var el = document.querySelector('.ec-cart-item-sum--items .form-control__select-text'); if (!el || !window.Ecwid || !Ecwid.Cart) return;
    Ecwid.Cart.get(function (c) {
      var n = (c && c.productsQuantity) || 0; if (!n) return;
      var t = n + (n === 1 ? ' item' : ' items');
      if (el.textContent.trim() !== t) el.textContent = t;
    });
  }
  function tick() {
    css();
    try { rows(); } catch (e) {}
    try { reviews(); } catch (e) {}
    try { product(); } catch (e) {}
    try { notFound(); } catch (e) {}
    try { search(); } catch (e) {}
    try { a11y(); } catch (e) {}
    try { cartCount(); } catch (e) {}
  }
  setInterval(tick, 800); tick();
  /* react quickly when the visitor arrives on the search page, so the pop-up never really shows */
  var srFast = setInterval(function () { if (SR.path && Date.now() - SR.t0 < 4000) { try { search(); } catch (e) {} } }, 120);
  addEventListener('popstate', function () { setTimeout(tick, 60); });
})();
