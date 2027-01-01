/* MadFutShop on-demand pieces: code that only some pages use is kept out of the main bundle and fetched on those pages.
   mfcodes.js: codes-page and SBC-page stats, code votes, the deal card  (/MadFutCodes, /sbcsolutions)
   mfpages.js: dark design for the policy and About pages              (/products/pages/...)
   The files are built next to mf.js and served from the same pinned commit. */
(function () {
  if (window.__mfLazy) return; window.__mfLazy = 1;
  var me = [].filter.call(document.scripts, function (x) { return /\/mf(\.min)?\.js(\?|$)/.test(x.src); })[0];
  var min = !!(me && /\.min\.js/.test(me.src));
  var base = me ? me.src.replace(/mf(\.min)?\.js.*$/, '') : 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@main/';
  /* Untradeable card shop, £7 a card (was the free bot trades page, before that the Christmas giveaway). live:false = only the owner's preview link (?preview=mfg-oscar-7h2k) shows it. */
  var GV = window.__mfGV = { live: true, pv: false };
  
  try { if (/[?&]preview=mfg-oscar-7h2k(&|$)/.test(location.search)) sessionStorage.setItem('mfg_pv', '1'); GV.pv = sessionStorage.getItem('mfg_pv') === '1'; } catch (e) {}
  GV.on = GV.live || GV.pv; GV.base = base;
  var UTP = '/untradeables';
  if (GV.live && /^\/(mfminigames|giveaways)\/?$/i.test(location.pathname)) location.replace(UTP);   // the page's old addresses
  if (/^\/loyaltysystem\/?$/i.test(location.pathname)) location.replace('/FreePacks');   // the loyalty page is gone
  /* the £19.99 Unlimited Packs offer is only sold on the 5 Free Packs page: hide it in lists and search, and send its product page there */
  (function () {
    var c = document.createElement('style'); c.textContent = '.grid-product:has(a[href*="-p885542805"]),.ec-related-products .grid-product:has(a[href*="885542805"]){display:none!important}'; (document.head || document.documentElement).appendChild(c);
    setInterval(function go() { if (/-p885542805\b/.test(location.pathname)) location.replace('/FreePacks'); return go; }(), 700);
  })();
  /* hidden order field: links an order to the player on this phone, so its cards and packs link up */
  function tagOrder() {
    var p = ''; try { p = localStorage.getItem('mfp_pid') || ''; } catch (e) {}
    if (!p || !window.ec || !ec.order) return;
    var x = ec.order.extraFields = ec.order.extraFields || {};
    if (x.mfp_pid && x.mfp_pid.value === p) return;
    x.mfp_pid = { value: p };
    if (window.Ecwid && Ecwid.refreshConfig) try { Ecwid.refreshConfig(); } catch (e) {}
  }
  /* home page: untradeable cards as a swipe row like the H&L and deals rows, under the Pack Opener strip (inside that
     block, never between Ecwid's sections). A card opens the untradeables page with that card already picked. */
  var UTR = [['nani', 'Nani 95', 'Nani 95 LW (MadFut Icon)'], ['kane', 'Kane 97', 'Kane 97 ST (World POTM)'], ['any3', 'Any 3 Untradeables', '', 17], ['ethan', 'Ethan Mbappe 97', 'Ethan Mbappe 97 RM (LTM Card)'],
    ['espart', 'Xavi Espart 96', 'Xavi Espart 96 RB (LTM Card)'], ['schuster', 'Schuster 95', 'Schuster 95 CM (MadFut Icon)'], ['comuzzo', 'Comuzzo 96', 'Comuzzo 96 CB (LTM Card)'], ['giroud', 'Giroud 94', 'Giroud 94 ST (Elite Evolution)'],
    ['scirea', 'Scirea 95', 'Scirea 95 CB (Draft League Past)'], ['malen', 'Malen 94', 'Malen 94 ST (World POTM)'], ['all', 'All 133 Cards', '', 7, 1]];
  /* New Year Sale row: every Unlimited product £35, above the untradeables row. Takes itself off at midnight (Irish/UK time) on 31 Dec 2026. */
  var US_END = Date.parse('2027-01-01T00:00:00Z'), USR = [['packs', 'Unlimited Packs', 'Unlimited-MadFut-27-Packs-p869044300'], ['cards', 'Unlimited Cards', 'Unlimited-MadFut-27-Cards-p869029409'], ['bots', 'Unlimited Bot Trades', 'Unlimited-MadFut-27-Bot-Trades-p869029426'],
    ['coins', 'Unlimited Coins', 'Unlimited-MadFut-27-Coins-p869044297'], ['untrade', 'Unlimited Untradeables', 'Unlimited-MadFut-27-Untradeable-Cards-p869029425'], ['c100', '100% Collection', 'MadFut-27-100-Collection-p869029424'], ['tokens', 'Unlimited Tokens', 'MadFut-27-Ultimate-Tokens-p869044307']];
  function saleHome(pk) {
    var b = document.getElementById('mfus-h');
    if (!pk || Date.now() >= US_END) { if (b) b.remove(); return null; }
    if (!b) {
      var c = document.getElementById('mfut-hc'); if (!c) return null;
      if (!document.getElementById('mfus-hc')) { var d = document.createElement('style'); d.id = 'mfus-hc'; d.textContent = c.textContent.replace(/mfut-h/g, 'mfus-h') + '#mfus-h#mfus-h h2{margin-bottom:8px!important}#mfus-h#mfus-h p{margin:0 0 28px!important;text-align:center!important;font:600 17px/1.4 "Clash Display",system-ui,sans-serif!important;color:#ffd76a!important;-webkit-text-fill-color:#ffd76a}#mfus-h#mfus-h s u{text-decoration:line-through;color:#a9a3c9;-webkit-text-fill-color:#a9a3c9;font-weight:500;margin-left:7px}'; document.head.appendChild(d); }
      b = document.createElement('section'); b.id = 'mfus-h'; b.setAttribute('aria-label', 'New Year Sale');
      b.innerHTML = '<h2>All Unlimiteds, £35!</h2><p>New Year Sale, ends midnight tonight</p><div class="rl">' + USR.map(function (r) { return '<a href="/products/' + r[2] + '"><img alt="' + r[1] + ', £35" width="600" height="600" loading="lazy" decoding="async" src="' + base + 'us/' + r[0] + '.webp"><span class="bx"><b>' + r[1] + '</b><s>£35.00<u>£180.00</u></s><em>Buy Now</em></span></a>'; }).join('') + '</div><div class="pb"><i></i></div>';
      var rl = b.querySelector('.rl'), bar = b.querySelector('.pb i');
      var mv = function () { bar.style.width = Math.min(100, (rl.scrollLeft + rl.clientWidth) / rl.scrollWidth * 100) + '%'; };
      rl.addEventListener('scroll', mv, { passive: true }); setTimeout(mv, 60);
    }
    if (pk.nextElementSibling !== b) pk.insertAdjacentElement('afterend', b);
    return b;
  }
  /* 5 Free Packs strip, right under the Pack Opener */
  function fpHome(pk) {
    var a = document.getElementById('mffp-h');
    if (!a) {
      if (!document.getElementById('mffp-hc')) { var c = document.createElement('style'); c.id = 'mffp-hc'; var A = '#mfh-ql#mfh-ql #mffp-h'; c.textContent =
        A + '{position:relative;display:flex!important;flex-direction:row!important;align-items:center;justify-content:center;gap:16px;margin:12px 0 0!important;padding:14px 16px!important;border:0!important;border-radius:22px!important;overflow:hidden;text-align:left!important;text-decoration:none!important;background:linear-gradient(115deg,#5b21d6,#a21caf 55%,#5b21d6)!important;background-size:220% 100%!important;box-shadow:0 14px 30px -16px rgba(190,60,255,.8)!important;color:#fff!important;opacity:1!important;animation:fphB 5s linear infinite!important}@keyframes fphB{to{background-position:-220% 0}}' + A + '::before{display:none!important}' +
        A + ' .f{position:relative;flex:none;width:118px;height:84px}' + A + ' .f i{position:absolute;left:50%;bottom:0;width:56px;margin-left:-28px;transform:translateX(var(--x)) rotate(var(--r));transform-origin:50% 100%}' + A + ' .f img{display:block;width:100%;height:auto;aspect-ratio:540/772;filter:drop-shadow(0 6px 8px rgba(20,0,50,.5));animation:fphJ 1.8s cubic-bezier(.3,1.5,.5,1) var(--d) infinite}@keyframes fphJ{0%,50%,100%{transform:none}64%{transform:translateY(-9px) rotate(-5deg) scale(1.06)}78%{transform:translateY(0) rotate(4deg)}}' +
        A + ' .x{flex:0 1 auto;min-width:0}' + A + ' b{display:block;font:700 21px/1.1 "Clash Display",system-ui,sans-serif!important;letter-spacing:-.01em;white-space:nowrap}' + A + ' .x span{display:block;margin-top:4px;font:500 14px/1.3 "Clash Display",system-ui,sans-serif;color:#f1e2ff}' + A + ' em{display:inline-flex;align-items:center;height:36px;margin-top:9px;padding:0 18px;border-radius:12px;font:700 15px/1 "Clash Display",system-ui,sans-serif;background:#ffcf5c;color:#1a1300;-webkit-text-fill-color:#1a1300}' +
        '@media(min-width:760px){' + A + '{gap:30px;margin-top:14px!important;padding:16px 24px!important}' + A + ' .f{width:150px;height:104px}' + A + ' .f i{width:70px;margin-left:-35px}' + A + ' b{font-size:28px!important}' + A + ' .x span{font-size:16px}}@media(prefers-reduced-motion:reduce){' + A + ',' + A + ' img{animation:none!important}}'; document.head.appendChild(c); }
      a = document.createElement('a'); a.id = 'mffp-h'; a.href = '/FreePacks';
      a.innerHTML = '<span class="f" aria-hidden="true">' + [['g-icon2', '-32px', '-13deg', '.2s'], ['95', '32px', '13deg', '.4s'], ['90', '0px', '0deg', '0s']].map(function (p) { return '<i style="--x:' + p[1] + ';--r:' + p[2] + ';--d:' + p[3] + '"><img alt="" width="540" height="772" src="' + base + 'pk/' + p[0] + '.webp"></i>'; }).join('') + '</span><span class="x"><b>5 Free Packs</b><span>Pick any 5 you want</span><em>Claim free</em></span>';
    }
    if (pk.nextElementSibling !== a) pk.insertAdjacentElement('afterend', a);
    return a;
  }
  function gvHome() {
    var b = document.getElementById('mfut-h'), pk = document.getElementById('mfpk-h');
    if (!GV.on || !pk) { if (b) b.remove(); return; }
    if (!b) {
      if (!document.getElementById('mfut-hc')) { var c = document.createElement('style'); c.id = 'mfut-hc'; c.textContent =
        '#mfut-h#mfut-h{display:block;max-width:1200px;margin:52px auto 0;padding:0 4px;font-family:"Clash Display",system-ui,sans-serif;color:#fff}#mfut-h#mfut-h h2{margin:0 0 34px!important;padding:0!important;text-align:center!important;font:700 min(32px,7.6vw)/1.15 "Clash Display",system-ui,sans-serif!important;letter-spacing:-.02em;color:#fff!important;-webkit-text-fill-color:#fff}' +
        '#mfut-h#mfut-h .rl{display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 12px)/2);gap:12px;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x proximity;scrollbar-width:none;padding:2px 0}#mfut-h#mfut-h .rl::-webkit-scrollbar{display:none}' +
        '#mfut-h#mfut-h a{position:relative;display:flex!important;flex-direction:column!important;align-items:stretch;min-width:0;margin:0!important;padding:0!important;scroll-snap-align:start;border-radius:20px!important;overflow:hidden;text-decoration:none!important;text-align:center!important;background:linear-gradient(170deg,rgba(36,28,86,.92),rgba(17,13,44,.96))!important;border:1px solid rgba(255,255,255,.1)!important;box-shadow:none!important;color:#fff!important;-webkit-text-fill-color:#fff;opacity:1!important;animation:none!important}#mfut-h#mfut-h a::before,#mfut-h#mfut-h a::after{display:none!important}' +
        '#mfut-h#mfut-h img{display:block;width:100%!important;height:auto!important;aspect-ratio:1;max-width:none;margin:0!important;transition:transform .35s}#mfut-h#mfut-h .bx{display:flex;flex-direction:column;flex:1;gap:6px;padding:12px 14px 15px}#mfut-h#mfut-h b{font:600 16px/1.35 "Clash Display",system-ui,sans-serif!important;color:#fff}#mfut-h#mfut-h s{text-decoration:none;font:700 16px/1.3 "Clash Display",system-ui,sans-serif;color:#ffd76a;-webkit-text-fill-color:#ffd76a;margin-bottom:auto}' +
        '#mfut-h#mfut-h em{display:flex;align-items:center;justify-content:center;height:40px;margin-top:8px;border-radius:99px;font:700 16px/1 "Clash Display",system-ui,sans-serif;font-style:normal;background:linear-gradient(135deg,#ffd76a,#ff8a3c);color:#1a1300;-webkit-text-fill-color:#1a1300}' +
        '#mfut-h#mfut-h .pb{height:6px;margin:32px 0 0;border-radius:9px;background:rgba(255,255,255,.1);overflow:hidden}#mfut-h#mfut-h .pb i{display:block;height:100%;width:25%;border-radius:9px;background:linear-gradient(90deg,#8b5cf6,#ffd76a 60%,#ff8a3c)}' +
        '@media(min-width:760px){#mfut-h#mfut-h{margin-top:64px}#mfut-h#mfut-h h2{font-size:36px!important}#mfut-h#mfut-h .rl{grid-auto-columns:calc((100% - 32px)/3);gap:16px}#mfut-h#mfut-h em{height:48px}}@media(min-width:1100px){#mfut-h#mfut-h .rl{grid-auto-columns:calc((100% - 48px)/4)}}@media(hover:hover){#mfut-h#mfut-h a:hover img{transform:scale(1.03)}}'; document.head.appendChild(c); }
      b = document.createElement('section'); b.id = 'mfut-h'; b.setAttribute('aria-label', 'Untradeable cards');
      b.innerHTML = '<h2>Untradeables, £7 Each!</h2><div class="rl">' + UTR.map(function (r, i) { return '<a href="' + UTP + '" data-u="' + i + '"><img alt="' + r[1] + '" width="600" height="600" loading="lazy" decoding="async" src="' + base + 'ut/' + r[0] + '.webp"><span class="bx"><b>' + r[1] + '</b><s>' + (r[4] ? 'From ' : '') + '£' + (r[3] || 7) + '.00</s><em>' + (r[4] ? 'See All' : r[2] ? 'Buy Now' : 'Pick 3') + '</em></span></a>'; }).join('') + '</div><div class="pb"><i></i></div>';
      var rl = b.querySelector('.rl'), bar = b.querySelector('.pb i');
      var mv = function () { bar.style.width = Math.min(100, (rl.scrollLeft + rl.clientWidth) / rl.scrollWidth * 100) + '%'; };
      rl.addEventListener('scroll', mv, { passive: true }); setTimeout(mv, 60);
      b.addEventListener('click', function (e) {
        var a = e.target.closest('[data-u]'), l = a && UTR[a.getAttribute('data-u')][2]; if (!l) return;
        try { var p = JSON.parse(sessionStorage.getItem('mfut_pick')) || []; if (p.indexOf(l) < 0) p.push(l); sessionStorage.setItem('mfut_pick', JSON.stringify(p)); } catch (x) {}
      });
    }
    var fh = fpHome(pk), at = saleHome(fh) || fh;
    if (at.nextElementSibling !== b) at.insertAdjacentElement('afterend', b);
  }
  var CH = [
    { f: 'mfgive', t: /^\/(mfminigames|giveaways|untradeables)\/?$/i, off: !GV.on },
    { f: 'mffree', t: /^\/freepacks\/?$/i },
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
      if (c.off || c.s || !(c.t.test(location.pathname) || (c.any && c.go))) return;
      c.s = 1;
      var s = document.createElement('script'); s.src = base + c.f + (min ? '.min.js' : '.js'); s.async = true;
      s.onerror = function () { c.s = 0; };
      document.head.appendChild(s);
    });
  }
  check(); tagOrder(); gvHome();
  setInterval(function () { check(); tagOrder(); gvHome(); }, 700);
  /* on store pages, fetch the gallery ahead of time once the page is quiet, so opening a product is instant */
  if (/^\/(products|$)/i.test(location.pathname) || location.pathname === '/') setTimeout(function () { CH.forEach(function (c) { if (c.any) c.go = 1; }); check(); }, 2500);
})();
