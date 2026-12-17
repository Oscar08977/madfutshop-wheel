/* MadFutShop instant mini-cart.
   Outside the store (home, codes, SBC, info pages) tapping the bag reloads the whole site to show the cart, which takes
   seconds on a phone. Instead a cart panel slides in at once, filled from Ecwid's own cart data (Ecwid.Cart), with the
   items, their options, the total, a remove button and "Checkout". Only Checkout loads the full cart page, and that page
   is prefetched the moment the panel opens. Inside the store (/products/...) the normal cart is already instant. */
(function () {
  if (window.__mfMiniCart) return; window.__mfMiniCart = 1;
  var D = document.documentElement, panel = null, list = null, foot = null, cnt = null, bypass = false;

  var CSS =
    '#mfmc-bd{position:fixed;inset:0;z-index:2147483000;background:rgba(5,3,16,.55);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);opacity:0;pointer-events:none;transition:opacity .3s ease}' +
    'html.mfmc-open #mfmc-bd{opacity:1;pointer-events:auto}' +
    '#mfmc{position:fixed;top:0;right:0;bottom:0;z-index:2147483001;width:min(420px,100vw);display:flex;flex-direction:column;background:linear-gradient(170deg,#1b1546,#0f0b24 55%);border-left:1px solid rgba(255,255,255,.1);' +
    'box-shadow:-30px 0 60px -20px rgba(0,0,0,.7);color:#fff;font-family:"Clash Display",system-ui,sans-serif;transform:translateX(104%);transition:transform .42s cubic-bezier(.2,.85,.25,1);visibility:hidden}' +
    'html.mfmc-open #mfmc{transform:none;visibility:visible}#mfmc.mfmc-shut{transition:transform .32s ease-in,visibility 0s linear .32s}' +
    '#mfmc .hd{display:flex;align-items:center;gap:12px;padding:calc(18px + env(safe-area-inset-top)) 20px 16px;border-bottom:1px solid rgba(255,255,255,.08)}' +
    '#mfmc .hd h2{margin:0;flex:1;font:700 21px/1.1 "Clash Display",system-ui,sans-serif;color:#fff}#mfmc .hd h2 span{color:#ffd76a}' +
    '#mfmc .x{width:40px;height:40px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:#fff;font-size:22px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center}' +
    '#mfmc .ls{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:12px 16px}' +
    '#mfmc .it{display:flex;gap:12px;align-items:center;padding:10px;margin-bottom:10px;border-radius:16px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);' +
    'opacity:0;transform:translateY(14px);animation:mfmcIn .5s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:calc(var(--i,0) * 45ms + 120ms)}' +
    '@keyframes mfmcIn{to{opacity:1;transform:none}}' +
    '#mfmc .it img,#mfmc .it .ph{width:58px;height:58px;border-radius:12px;object-fit:cover;flex-shrink:0;background:#241f53}' +
    '#mfmc .it .tx{flex:1;min-width:0}#mfmc .it a{color:#fff;text-decoration:none;font-weight:600;font-size:14.5px;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
    '#mfmc .it small{display:block;margin-top:3px;font-size:11.5px;color:#b9b3d6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '#mfmc .it .pr{margin-top:4px;font-weight:700;font-size:14px;color:#ffd76a}#mfmc .it .pr i{font-style:normal;color:#b9b3d6;font-weight:500;margin-right:6px}' +
    '#mfmc .it .rm{width:32px;height:32px;border-radius:10px;border:0;background:transparent;color:#8e88b4;font-size:18px;cursor:pointer;flex-shrink:0}#mfmc .it .rm:hover{color:#ff6b7a;background:rgba(255,107,122,.1)}' +
    '#mfmc .it.out{animation:mfmcOut .3s ease forwards}@keyframes mfmcOut{to{opacity:0;transform:translateX(30px)}}' +
    '#mfmc .em{text-align:center;padding:60px 20px;color:#b9b3d6}#mfmc .em b{display:block;font-size:20px;color:#fff;margin-bottom:8px}' +
    '#mfmc .ft{padding:16px 18px calc(16px + env(safe-area-inset-bottom));border-top:1px solid rgba(255,255,255,.08);background:rgba(10,7,28,.85)}' +
    '#mfmc .tt{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:12px;font-size:14px;color:#b9b3d6}#mfmc .tt b{font-size:22px;color:#fff}' +
    '#mfmc .go{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:52px;border:0;border-radius:15px;cursor:pointer;background:linear-gradient(135deg,#ffd76a,#ff8a3c);color:#1a1033;font:700 17px "Clash Display",system-ui,sans-serif;box-shadow:0 12px 28px -12px rgba(255,159,26,.8)}' +
    '#mfmc .ks{display:block;width:100%;margin-top:10px;height:42px;border-radius:13px;border:1px solid rgba(255,255,255,.14);background:transparent;color:#fff;font:600 14.5px "Clash Display",system-ui,sans-serif;cursor:pointer}' +
    'html.mfmc-open{overflow:hidden}html.mfmc-open #mfq,html.mfmc-open .mfc-sticky{opacity:0!important;pointer-events:none!important}' +
    '@media (prefers-reduced-motion:reduce){#mfmc,#mfmc .it,#mfmc-bd{transition:none!important;animation:none!important;opacity:1}}';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function money(v) { try { if (window.Ecwid && Ecwid.formatCurrency) return Ecwid.formatCurrency(v); } catch (e) {} return '£' + (+v || 0).toFixed(2); }
  function inStore() { return /^\/products(\/|$)/.test(location.pathname); }
  function ready() { return !!(window.Ecwid && Ecwid.Cart && Ecwid.Cart.get); }

  function build() {
    if (panel) return;
    var s = document.createElement('style'); s.id = 'mfmc-css'; s.textContent = CSS; document.head.appendChild(s);
    var bd = document.createElement('div'); bd.id = 'mfmc-bd'; bd.addEventListener('click', close);
    panel = document.createElement('aside'); panel.id = 'mfmc'; panel.setAttribute('aria-label', 'Your bag'); panel.setAttribute('role', 'dialog');
    panel.innerHTML = '<div class="hd"><h2>Your bag <span></span></h2><button class="x" type="button" aria-label="Close">\u00d7</button></div><div class="ls"></div><div class="ft"></div>';
    document.body.appendChild(bd); document.body.appendChild(panel);
    list = panel.querySelector('.ls'); foot = panel.querySelector('.ft'); cnt = panel.querySelector('.hd span');
    panel.querySelector('.x').addEventListener('click', close);
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && D.classList.contains('mfmc-open')) close(); });
  }

  function render(cart, total) {
    var items = (cart && cart.items) || [];
    var n = 0; items.forEach(function (it) { n += it.quantity || 0; });
    cnt.textContent = n ? '(' + n + ')' : '';
    if (!items.length) {
      list.innerHTML = '<div class="em"><b>Your bag is empty</b>Find packs, bundles and more in the shop.</div>';
      foot.innerHTML = '<button class="go" type="button" data-go="/products">Shop now</button><button class="ks" type="button">Keep browsing</button>';
    } else {
      list.innerHTML = items.map(function (it, i) {
        var p = it.product || {}, m = p.mediaItem || {}, img = m.image160pxUrl || m.image400pxUrl || '';
        var opts = it.options ? Object.keys(it.options).map(function (k) { return it.options[k]; }).filter(function (v) { return v && !/^no thanks/i.test(v); }).join(' \u00b7 ') : '';
        return '<div class="it" style="--i:' + Math.min(i, 10) + '" data-i="' + i + '">' +
          (img ? '<img src="' + esc(img) + '" alt="" loading="lazy">' : '<div class="ph"></div>') +
          '<div class="tx"><a href="' + esc(p.url || '/products') + '">' + esc(p.name) + '</a>' + (opts ? '<small>' + esc(opts) + '</small>' : '') +
          '<div class="pr"><i>' + (it.quantity || 1) + ' \u00d7</i>' + esc(money(p.price)) + '</div></div>' +
          '<button class="rm" type="button" aria-label="Remove ' + esc(p.name) + '">\u2715</button></div>';
      }).join('');
      foot.innerHTML = '<div class="tt"><span>Total</span><b>' + esc(money(total != null ? total : cart.total)) + '</b></div>' +
        '<button class="go" type="button" data-go="/products/cart">Checkout \u2192</button><button class="ks" type="button">Keep shopping</button>';
    }
    foot.querySelector('.ks').addEventListener('click', close);
    foot.querySelector('.go').addEventListener('click', function () { checkout(this.getAttribute('data-go')); });
    [].forEach.call(list.querySelectorAll('.rm'), function (b) {
      b.addEventListener('click', function () {
        var row = b.closest('.it'), i = +row.getAttribute('data-i');
        row.classList.add('out');
        setTimeout(function () { try { Ecwid.Cart.removeProduct(i, function () { load(); }); } catch (e) { load(); } }, 260);
      });
    });
  }

  function load() {
    try {
      Ecwid.Cart.get(function (cart) {
        render(cart);
        try { Ecwid.Cart.calculateTotal(function (o) { if (o && o.total != null) { var b = foot.querySelector('.tt b'); if (b) b.textContent = money(o.total); } }); } catch (e) {}
      });
    } catch (e) { list.innerHTML = '<div class="em"><b>Could not load your bag</b>Tap Checkout to open it.</div>'; }
  }

  function prefetch() {
    if (document.getElementById('mfmc-pf')) return;
    var l = document.createElement('link'); l.id = 'mfmc-pf'; l.rel = 'prefetch'; l.href = '/products/cart'; document.head.appendChild(l);
  }

  function open() {
    build(); prefetch(); load();
    panel.classList.remove('mfmc-shut');
    panel.getBoundingClientRect();
    D.classList.add('mfmc-open');
    setTimeout(function () { var x = panel.querySelector('.x'); if (x) try { x.focus({ preventScroll: true }); } catch (e) {} }, 350);
  }
  function close() {
    if (!panel) return;
    panel.classList.add('mfmc-shut');
    D.classList.remove('mfmc-open');
  }
  /* go through the real header link, so the page transition and loading line run as usual */
  function checkout(href) {
    close();
    var a = document.querySelector('.ins-header__icon--cart, a[href$="/products/cart"]');
    if (href === '/products/cart' && a) { bypass = true; a.click(); bypass = false; setTimeout(function () { if (location.pathname !== '/products/cart' && !/\/products\/cart/.test(location.href)) location.assign('/products/cart'); }, 1500); }
    else location.assign(href);
  }

  /* window capture: runs before the page-transition handler (this module is bundled ahead of it) and before Instant Site */
  addEventListener('click', function (e) {
    if (bypass || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a'); if (!a || a.closest('#mfmc')) return;
    var href = a.getAttribute('href') || '';
    if (!/\/products\/cart\/?$/.test(href) && !a.classList.contains('ins-header__icon--cart')) return;
    if (inStore() || !ready()) return;
    e.preventDefault(); e.stopImmediatePropagation(); e.stopPropagation();
    open();
  }, true);

  /* keep the panel in step if something else changes the cart while it is open */
  try { var w = setInterval(function () { if (ready()) { clearInterval(w); Ecwid.OnCartChanged.add(function () { if (D.classList.contains('mfmc-open')) load(); }); } }, 500); setTimeout(function () { clearInterval(w); }, 20000); } catch (e) {}
})();
