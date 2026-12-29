/* MadFutShop codes page deal card v1 (/MadFutCodes)
   A store discount code shown like one of the pack codes, second in the codes grid: copy NEWYEAR10 and paste it at checkout
   (10% off orders over £30, created in Ecwid > Discount coupons). Change DEAL to swap the offer. */
(function () {
  if (window.__mfDeal) return; window.__mfDeal = 1;
  var DEAL = { code: 'NEWYEAR10', name: '10% off over £30', pic: 'ut/deal10.webp', note: 'Paste it at checkout' };
  var ME = (document.currentScript && document.currentScript.src) || '', BASE = /mfcodes/.test(ME) ? ME.replace(/[^\/]*$/, '') : 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@main/';
  var CSS = [
    '#mfc .mfc-card.mfdeal{background:linear-gradient(160deg,#ffd76a,#ff8a3c 45%,#8b5cf6)!important}',
    '#mfc .mfdeal .mfdeal-art{display:block;aspect-ratio:9/10;overflow:hidden;border-radius:20px 20px 0 0;background:#1b0a42}#mfc .mfdeal .mfdeal-art img{display:block;width:100%;height:100%;object-fit:cover}',
    '#mfc .mfdeal .mfdeal-code{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;box-sizing:border-box;padding:12px 14px;border-radius:14px;border:1.5px dashed rgba(255,215,106,.75);background:rgba(255,215,106,.08);cursor:pointer;color:#fff;font:800 20px/1 "Clash Display",system-ui,sans-serif;letter-spacing:.14em;transition:background .2s,transform .15s}',
    '#mfc .mfdeal .mfdeal-code:active{transform:scale(.98)}',
    '#mfc .mfdeal .mfdeal-code i{font-style:normal;flex:none;padding:10px 14px;border-radius:9px;text-transform:uppercase;background:linear-gradient(135deg,#ffd76a,#ff8a3c);color:#1a1300;font:700 12px/1 "Clash Display",system-ui,sans-serif;letter-spacing:.02em}',
    '#mfc .mfdeal .mfdeal-code.ok{background:rgba(74,222,128,.12);border-color:rgba(74,222,128,.8)}',
    '#mfc .mfdeal .mfdeal-code.ok i{background:#4ade80}',
    '#mfc .mfdeal .mfdeal-note{margin:10px 0 0;font-size:12px;color:rgba(255,255,255,.55);text-align:center}',
    '#mfc .mfdeal .mfdeal-shop{display:block;margin:12px 0 0;padding:11px 12px;border-radius:999px;text-align:center;text-decoration:none!important;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);color:#fff!important;font:700 13px/1 "Clash Display",system-ui,sans-serif}',
    '@media (max-width:600px){#mfc .mfdeal .mfdeal-code{flex-direction:column;align-items:stretch;gap:12px;padding:14px 10px 10px;text-align:center;font-size:17px;letter-spacing:.05em}#mfc .mfdeal .mfdeal-code i{padding:9px 8px;font-size:11.5px}#mfc .mfdeal .mfdeal-shop{font-size:12px;padding:12px 8px}}'
  ].join('');
  function copy(t, b) {
    var done = function () { b.classList.add('ok'); b.querySelector('i').textContent = 'Copied ✓'; setTimeout(function () { b.classList.remove('ok'); b.querySelector('i').textContent = 'Copy'; }, 2200); };
    try { navigator.clipboard.writeText(t).then(done, fallback); } catch (e) { fallback(); }
    function fallback() { var x = document.createElement('textarea'); x.value = t; x.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(x); x.select(); try { document.execCommand('copy'); } catch (e) {} x.remove(); done(); }
    try { fetch('https://countapi.mileshilliard.com/api/v1/hit/madfutshop_st_deal_copy_' + DEAL.code, { keepalive: true }); } catch (e) {}
  }
  function card() {
    var c = document.createElement('div'); c.className = 'mfc-card mfdeal';
    c.innerHTML = '<div class="mfc-ci"><div class="mfdeal-art"><img alt="10% off your order over £30" src="' + BASE + DEAL.pic + '"></div>' +
      '<div class="mfc-body"><div class="mfc-pn">' + DEAL.name + '</div>' +
      '<button type="button" class="mfdeal-code" aria-label="Copy discount code ' + DEAL.code + '">' + DEAL.code + '<i>Copy</i></button>' +
      '<p class="mfdeal-note">' + DEAL.note + '</p><a class="mfdeal-shop" href="/products">Shop the store →</a></div></div>';
    c.querySelector('.mfdeal-code').addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); copy(DEAL.code, this); });
    return c;
  }
  /* codes people can use right now come first: "Coming Soon" cards go to the end of the grid,
     and the all-time stats box moves from the top of the page to below all the codes */
  function soon(c) { var b = c.querySelector('[data-c]'); return !!b && /^\s*coming soon\s*$/i.test(b.getAttribute('data-c') || ''); }
  function order(g) {
    var cards = [].filter.call(g.children, function (c) { return c.classList.contains('mfc-card') && !c.classList.contains('mfdeal'); });
    var seenReady = false, needs = false;
    for (var i = cards.length - 1; i >= 0; i--) { if (!soon(cards[i])) seenReady = true; else if (seenReady) { needs = true; break; } }
    if (needs) cards.filter(soon).forEach(function (c) { g.appendChild(c); });
    var st = document.querySelector('#mfc .mfst'), cta = g.parentNode.querySelector('.mfc-cta');
    if (st) {
      if (cta && st.nextElementSibling !== cta) cta.parentNode.insertBefore(st, cta);
      else if (!cta && st.parentNode !== g.parentNode) g.parentNode.appendChild(st);
      if (!st.classList.contains('mfst-below')) st.classList.add('mfst-below');
    }
  }
  function tick() {
    if (!/^\/madfutcodes/i.test(location.pathname)) return;
    var g = document.querySelector('#mfc .mfc-grid'); if (!g || !g.querySelector('.mfc-card:not(.mfdeal)')) return;
    if (!document.getElementById('mfdeal-css')) { var s = document.createElement('style'); s.id = 'mfdeal-css'; s.textContent = CSS; document.head.appendChild(s); }
    order(g);
    var d = g.querySelector('.mfdeal');
    var first = g.querySelector('.mfc-card:not(.mfdeal)');
    if (!d) { d = card(); first.parentNode.insertBefore(d, first.nextSibling); d.classList.add('on'); }
    else if (d.previousElementSibling !== first) first.parentNode.insertBefore(d, first.nextSibling);
  }
  setInterval(tick, 600); tick();
})();
