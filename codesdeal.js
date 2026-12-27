/* MadFutShop codes page deal card v1 (/MadFutCodes)
   A store discount code shown like one of the pack codes, second in the codes grid: copy NEWYEAR10 and paste it at checkout
   (10% off orders over £30, created in Ecwid > Discount coupons). Change DEAL to swap the offer. */
(function () {
  if (window.__mfDeal) return; window.__mfDeal = 1;
  var DEAL = { code: 'NEWYEAR10', big: '10% OFF', tag: 'New Year deal', line: 'Your whole order over £30', note: 'Paste it at checkout' };
  var CSS = [
    '#mfc .mfc-card.mfdeal{background:linear-gradient(160deg,#ffd76a,#ff8a3c 45%,#8b5cf6)!important}',
    '#mfc .mfdeal .mfdeal-art{position:relative;height:297px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;overflow:hidden;border-radius:20px 20px 0 0;',
    'background:radial-gradient(70% 55% at 50% 35%,rgba(255,215,106,.35),transparent 70%),radial-gradient(60% 50% at 80% 100%,rgba(139,92,246,.45),transparent 70%),#160f33}',
    '#mfc .mfdeal .mfdeal-art::after{content:"";position:absolute;inset:-40%;background:conic-gradient(from 0deg,transparent 0 80%,rgba(255,215,106,.18) 88%,transparent 96%);animation:mfdealSpin 6s linear infinite}',
    '@keyframes mfdealSpin{to{transform:rotate(1turn)}}',
    '#mfc .mfdeal .mfdeal-tag{position:relative;z-index:1;padding:6px 12px;border-radius:999px;background:rgba(255,215,106,.14);border:1px solid rgba(255,215,106,.5);color:#ffd76a;font:700 11px/1 "Clash Display",system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase}',
    '#mfc .mfdeal .mfdeal-big{position:relative;z-index:1;font:800 clamp(44px,5vw,58px)/.95 "Clash Display",system-ui,sans-serif;text-align:center;background:linear-gradient(180deg,#fff 30%,#ffd76a 75%,#ff8a3c);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;filter:drop-shadow(0 6px 18px rgba(255,138,60,.45))}',
    '#mfc .mfdeal .mfdeal-line{position:relative;z-index:1;color:rgba(255,255,255,.8);font-size:13px;text-align:center;padding:0 14px}',
    '#mfc .mfdeal .mfdeal-code{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;box-sizing:border-box;padding:12px 14px;border-radius:14px;border:1.5px dashed rgba(255,215,106,.75);background:rgba(255,215,106,.08);cursor:pointer;color:#fff;font:800 20px/1 "Clash Display",system-ui,sans-serif;letter-spacing:.14em;transition:background .2s,transform .15s}',
    '#mfc .mfdeal .mfdeal-code:active{transform:scale(.98)}',
    '#mfc .mfdeal .mfdeal-code i{font-style:normal;flex:none;padding:7px 11px;border-radius:999px;background:linear-gradient(135deg,#ffd76a,#ff8a3c);color:#1a1300;font:700 12px/1 "Clash Display",system-ui,sans-serif;letter-spacing:.02em}',
    '#mfc .mfdeal .mfdeal-code.ok{background:rgba(74,222,128,.12);border-color:rgba(74,222,128,.8)}',
    '#mfc .mfdeal .mfdeal-code.ok i{background:#4ade80}',
    '#mfc .mfdeal .mfdeal-note{margin:10px 0 0;font-size:12px;color:rgba(255,255,255,.55);text-align:center}',
    '@media (max-width:600px){#mfc .mfdeal .mfdeal-tag{font-size:9.5px;letter-spacing:.1em;padding:5px 9px;white-space:nowrap}#mfc .mfdeal .mfdeal-big{font-size:38px}#mfc .mfdeal .mfdeal-line{font-size:12px}#mfc .mfdeal .mfdeal-code{padding:9px 8px;gap:6px;font-size:15px;letter-spacing:.06em}#mfc .mfdeal .mfdeal-code i{padding:6px 8px;font-size:10.5px}#mfc .mfdeal .mfdeal-shop{font-size:11.5px;padding:10px 8px}}',
    '#mfc .mfdeal .mfdeal-shop{display:block;margin:12px 0 0;padding:11px 12px;border-radius:999px;text-align:center;text-decoration:none!important;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);color:#fff!important;font:700 13px/1 "Clash Display",system-ui,sans-serif}'
  ].join('');
  function copy(t, b) {
    var done = function () { b.classList.add('ok'); b.querySelector('i').textContent = 'Copied ✓'; setTimeout(function () { b.classList.remove('ok'); b.querySelector('i').textContent = 'Copy'; }, 2200); };
    try { navigator.clipboard.writeText(t).then(done, fallback); } catch (e) { fallback(); }
    function fallback() { var x = document.createElement('textarea'); x.value = t; x.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(x); x.select(); try { document.execCommand('copy'); } catch (e) {} x.remove(); done(); }
    try { fetch('https://countapi.mileshilliard.com/api/v1/hit/madfutshop_st_deal_copy_' + DEAL.code, { keepalive: true }); } catch (e) {}
  }
  function card() {
    var c = document.createElement('div'); c.className = 'mfc-card mfdeal';
    c.innerHTML = '<div class="mfc-ci"><div class="mfdeal-art"><span class="mfdeal-tag">🎆 ' + DEAL.tag + '</span><div class="mfdeal-big">' + DEAL.big + '</div><div class="mfdeal-line">' + DEAL.line + '</div></div>' +
      '<div class="mfc-body"><div class="mfc-pn">Store discount code</div>' +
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
