/* MadFutShop on-demand pieces: code that only some pages use is kept out of the main bundle and fetched on those pages.
   mfcodes.js: codes-page and SBC-page stats, code votes, the deal card  (/MadFutCodes, /sbcsolutions)
   mfpages.js: dark design for the policy and About pages              (/products/pages/...)
   The files are built next to mf.js and served from the same pinned commit. */
(function () {
  if (window.__mfLazy) return; window.__mfLazy = 1;
  var me = [].filter.call(document.scripts, function (x) { return /\/mf(\.min)?\.js(\?|$)/.test(x.src); })[0];
  var min = !!(me && /\.min\.js/.test(me.src));
  var base = me ? me.src.replace(/mf(\.min)?\.js.*$/, '') : 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@main/';
  /* Christmas giveaway switch. live:false = only the owner's preview link (?preview=mfg-oscar-7h2k) shows it. */
  var GV = window.__mfGV = { live: true, pv: false, end: Date.parse('2026-12-25T00:00:00Z') };
  if (GV.live && /^\/mfminigames\/?$/i.test(location.pathname)) location.replace('/giveaways' + location.hash);   // the page's old address
  try { if (/[?&]preview=mfg-oscar-7h2k(&|$)/.test(location.search)) sessionStorage.setItem('mfg_pv', '1'); GV.pv = sessionStorage.getItem('mfg_pv') === '1'; } catch (e) {}
  GV.on = GV.live || GV.pv;
  /* hidden order field: links an order to the player on this phone, so £10s count as giveaway entries by themselves */
  function tagOrder() {
    var p = ''; try { p = localStorage.getItem('mfp_pid') || ''; } catch (e) {}
    if (!p || !window.ec || !ec.order) return;
    var x = ec.order.extraFields = ec.order.extraFields || {};
    if (x.mfp_pid && x.mfp_pid.value === p) return;
    x.mfp_pid = { value: p };
    if (window.Ecwid && Ecwid.refreshConfig) try { Ecwid.refreshConfig(); } catch (e) {}
  }
  /* home page: giveaway banner right under the Pack Opener strip (goes inside that block, never between Ecwid's sections) */
  function gvLeft() {
    var x = Math.floor((GV.end - Date.now()) / 1000); if (x <= 0) return 'Winners picked on Christmas Day';
    var d = Math.floor(x / 86400), h = Math.floor(x / 3600) % 24, m = Math.floor(x / 60) % 60;
    return 'Ends in ' + (d ? d + 'd ' + h + 'h' : h ? h + 'h ' + m + 'm' : m + 'm ' + (x % 60) + 's');
  }
  function gvHome() {
    var b = document.getElementById('mfgv-h'), pk = document.getElementById('mfpk-h');
    if (!GV.on || !pk || Date.now() > GV.end + 3 * 864e5) { if (b) b.remove(); return; }
    if (!b) {
      if (!document.getElementById('mfgv-hc')) { var c = document.createElement('style'); c.id = 'mfgv-hc'; c.textContent =
        '#mfh-ql #mfgv-h{position:relative;opacity:1;display:flex!important;flex-direction:row!important;align-items:center;gap:14px;margin-top:12px;padding:14px 16px 14px 12px!important;text-align:left!important;text-decoration:none!important;border-radius:22px;overflow:hidden;color:#1d1400!important;-webkit-text-fill-color:#1d1400;background:linear-gradient(115deg,#ffe28f,#ffc24d 45%,#ff9440)!important;border:0!important;box-shadow:0 14px 34px -14px rgba(255,160,60,.75)!important;animation:gvhIn .6s cubic-bezier(.2,.9,.3,1.1) .5s both}@keyframes gvhIn{from{opacity:0;transform:translateY(-12px)}}' +
        '#mfh-ql #mfgv-h::after{content:"";position:absolute;top:0;bottom:0;left:0;width:30%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.7),transparent);transform:translateX(-130%) skewX(-14deg);animation:gvhSw 4s ease-in-out 1.4s infinite}@keyframes gvhSw{45%,100%{transform:translateX(460%) skewX(-14deg)}}' +
        '#mfh-ql #mfgv-h .a{position:relative;flex:none;width:96px;height:84px}#mfh-ql #mfgv-h .a img{position:absolute;left:50%;top:50%;width:auto;border-radius:4px;filter:drop-shadow(0 5px 8px rgba(70,30,0,.5))}#mfh-ql #mfgv-h .a .l{height:62px;transform:translate(-98%,-46%) rotate(-15deg)}#mfh-ql #mfgv-h .a .r{height:62px;transform:translate(-2%,-46%) rotate(15deg)}#mfh-ql #mfgv-h .a .m{height:70px;border-radius:0;transform:translate(-50%,-50%);animation:gvhG 2.4s ease-in-out infinite}@keyframes gvhG{0%,60%,100%{transform:translate(-50%,-50%)}68%{transform:translate(-50%,-58%) rotate(-9deg)}76%{transform:translate(-50%,-58%) rotate(9deg)}84%{transform:translate(-50%,-52%) rotate(-5deg)}}' +
        '#mfh-ql #mfgv-h .t{flex:1;min-width:0;display:block}#mfh-ql #mfgv-h b{display:block;font-size:19px!important;line-height:1.12;font-weight:700;color:#1d1400}#mfh-ql #mfgv-h small{display:block!important;margin-top:4px;font-size:14px;line-height:1.3;font-weight:500;opacity:1;color:#4a3000;-webkit-text-fill-color:#4a3000}#mfh-ql #mfgv-h .c{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin-top:9px}#mfh-ql #mfgv-h .c span{font-size:14px;font-weight:600;font-variant-numeric:tabular-nums}#mfh-ql #mfgv-h .c em{font-style:normal;font-size:14px;font-weight:700;line-height:1;padding:9px 13px;border-radius:99px;background:#1d1400;color:#ffe08a;-webkit-text-fill-color:#ffe08a}' +
        '@media(min-width:760px){#mfh-ql #mfgv-h{justify-content:center;gap:24px;padding:16px 26px!important}#mfh-ql #mfgv-h .t{flex:0 1 auto}#mfh-ql #mfgv-h b{font-size:25px!important}#mfh-ql #mfgv-h small{font-size:16px}}@media(prefers-reduced-motion:reduce){#mfh-ql #mfgv-h,#mfh-ql #mfgv-h *,#mfh-ql #mfgv-h::after{animation:none!important}}'; document.head.appendChild(c); }
      var A = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@3fa891e/';
      b = document.createElement('a'); b.id = 'mfgv-h'; b.href = '/giveaways';
      b.innerHTML = '<span class="a" aria-hidden="true"><img class="l" alt="" src="' + A + 'pack-85.jpg"><img class="r" alt="" src="' + A + 'hero/pack.webp"><img class="m" alt="" src="https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@0ed5ae1adddca4587456202cf4a7aeea62ba7e4e/give/gift.png"></span><span class="t"><b>Free Christmas Giveaway</b><small>Win x500 Bot Trades or x500 Packs</small><span class="c"><em>Enter free</em><span data-e></span></span></span>';
    }
    if (pk.nextElementSibling !== b) pk.insertAdjacentElement('afterend', b);
    var e = b.querySelector('[data-e]'), t = gvLeft(); if (e.textContent !== t) e.textContent = t;
  }
  var CH = [
    { f: 'mfgive', t: /^\/(mfminigames|giveaways)\/?$/i, off: !GV.on },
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
