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
  /* hidden order field: links an order to the player on this phone, so its cards and packs link up */
  function tagOrder() {
    var p = ''; try { p = localStorage.getItem('mfp_pid') || ''; } catch (e) {}
    if (!p || !window.ec || !ec.order) return;
    var x = ec.order.extraFields = ec.order.extraFields || {};
    if (x.mfp_pid && x.mfp_pid.value === p) return;
    x.mfp_pid = { value: p };
    if (window.Ecwid && Ecwid.refreshConfig) try { Ecwid.refreshConfig(); } catch (e) {}
  }
  /* home page: giveaway banner right under the Pack Opener strip (goes inside that block, never between Ecwid's sections) */
  function gvHome() {
    var b = document.getElementById('mfgv-h'), pk = document.getElementById('mfpk-h');
    if (!GV.on || !pk) { if (b) b.remove(); return; }
    if (!b) {
      if (!document.getElementById('mfgv-hc')) { var c = document.createElement('style'); c.id = 'mfgv-hc'; c.textContent =
        '#mfh-ql #mfgv-h{position:relative;opacity:1;display:flex!important;flex-direction:row!important;align-items:center;gap:14px;margin-top:16px;padding:18px 14px 18px 8px!important;text-align:left!important;text-decoration:none!important;border-radius:24px;overflow:hidden;color:#fff!important;-webkit-text-fill-color:#fff;border:2px solid transparent!important;background:radial-gradient(60% 150% at 16% 50%,rgba(86,110,255,.75),transparent 72%) padding-box,linear-gradient(110deg,#141d6e,#0a1040 70%) padding-box,linear-gradient(120deg,#fff0b4,#e2a12c 35%,#ffe9a8 60%,#b8791a) border-box!important;box-shadow:0 14px 40px -14px rgba(90,110,255,.9)!important;animation:gvhIn .6s cubic-bezier(.2,.9,.3,1.1) .5s both}@keyframes gvhIn{from{opacity:0;transform:translateY(-12px)}}' +
        '#mfh-ql #mfgv-h::before{display:none}#mfh-ql #mfgv-h::after{content:"";position:absolute;top:0;bottom:0;left:0;width:30%;height:auto;background:linear-gradient(100deg,transparent,rgba(255,255,255,.16),transparent);transform:translateX(-130%) skewX(-14deg);animation:gvhSw 5s ease-in-out 1.4s infinite}@keyframes gvhSw{45%,100%{transform:translateX(460%) skewX(-14deg)}}' +
        '#mfh-ql #mfgv-h>svg{position:absolute;right:-20px;top:-46px;width:220px;height:220px;opacity:.8;transform-origin:50% 50%;animation:gvhB 4.6s cubic-bezier(.1,.7,.3,1) infinite}@keyframes gvhB{0%{transform:scale(.15);opacity:0}14%{opacity:.9}55%{transform:scale(1);opacity:.7}100%{transform:scale(1.05) translateY(14px);opacity:0}}' +
        '#mfh-ql #mfgv-h .a{position:relative;flex:none;width:124px;height:104px;display:block}#mfh-ql #mfgv-h .a img{position:absolute;left:50%;top:50%;width:auto;max-width:none;filter:drop-shadow(0 8px 10px rgba(0,0,20,.6))}#mfh-ql #mfgv-h .a .l{height:80px;transform:translate(-104%,-48%) rotate(-13deg)}#mfh-ql #mfgv-h .a .r{height:80px;transform:translate(4%,-48%) rotate(13deg)}#mfh-ql #mfgv-h .a .m{height:100px;transform:translate(-50%,-50%)}' +
        '#mfh-ql #mfgv-h .t{position:relative;z-index:3;flex:1;min-width:0;display:block}#mfh-ql #mfgv-h b{display:block;font-size:21px!important;line-height:1.08;font-weight:700;color:#fff;-webkit-text-fill-color:#fff}#mfh-ql #mfgv-h small{display:block!important;margin-top:5px;font-size:14px;line-height:1.3;font-weight:500;opacity:1;color:#dfe5ff;-webkit-text-fill-color:#dfe5ff}#mfh-ql #mfgv-h .c{display:block;margin-top:10px}#mfh-ql #mfgv-h .c em{display:inline-block;font-style:normal;font-size:15px;font-weight:700;line-height:1;padding:11px 17px;border-radius:99px;background:linear-gradient(135deg,#ffe58f,#f2a530);color:#1d1400;-webkit-text-fill-color:#1d1400}' +
        '@media(min-width:760px){#mfh-ql #mfgv-h{justify-content:center;gap:40px;padding:24px 26px!important}#mfh-ql #mfgv-h .t{flex:0 1 auto}#mfh-ql #mfgv-h b{font-size:31px!important}#mfh-ql #mfgv-h small{font-size:16px}#mfh-ql #mfgv-h .a{transform:scale(1.2)}#mfh-ql #mfgv-h>svg{right:6%}}@media(prefers-reduced-motion:reduce){#mfh-ql #mfgv-h,#mfh-ql #mfgv-h *,#mfh-ql #mfgv-h::after{animation:none!important}}'; document.head.appendChild(c); }
      var A = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@3fa891e/';
      b = document.createElement('a'); b.id = 'mfgv-h'; b.href = UTP;
      var ry = ''; for (var q = 0; q < 24; q++) { var an = q / 24 * 6.283, rr = q % 2 ? 78 : 104; ry += '<path d="M' + (110 + Math.cos(an) * 24).toFixed(0) + ' ' + (110 + Math.sin(an) * 24).toFixed(0) + 'L' + (110 + Math.cos(an) * rr).toFixed(0) + ' ' + (110 + Math.sin(an) * rr).toFixed(0) + '"/>'; }
      b.innerHTML = '<svg viewBox="0 0 220 220" fill="none" stroke="#ffd76a" stroke-width="2.6" stroke-linecap="round" aria-hidden="true">' + ry + '</svg><span class="a" aria-hidden="true"><img class="l" alt="" src="' + A + 'card-totw.webp"><img class="r" alt="" src="' + A + 'card-ww.webp"><img class="m" alt="" src="' + A + 'card-potm.webp"></span><span class="t"><b>Any Untradeable, £7</b><small>Pick any 3 for £17. All 133 cards in MadFut 27</small><span class="c"><em>Pick your cards</em></span></span>';
    }
    if (pk.nextElementSibling !== b) pk.insertAdjacentElement('afterend', b);
  }
  var CH = [
    { f: 'mfgive', t: /^\/(mfminigames|giveaways|untradeables)\/?$/i, off: !GV.on },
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
