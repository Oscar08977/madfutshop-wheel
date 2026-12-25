/* MadFutShop on-demand pieces: code that only some pages use is kept out of the main bundle and fetched on those pages.
   mfcodes.js: codes-page and SBC-page stats, code votes, the deal card  (/MadFutCodes, /sbcsolutions)
   mfpages.js: dark design for the policy and About pages              (/products/pages/...)
   The files are built next to mf.js and served from the same pinned commit. */
(function () {
  if (window.__mfLazy) return; window.__mfLazy = 1;
  var me = [].filter.call(document.scripts, function (x) { return /\/mf(\.min)?\.js(\?|$)/.test(x.src); })[0];
  var min = !!(me && /\.min\.js/.test(me.src));
  var base = me ? me.src.replace(/mf(\.min)?\.js.*$/, '') : 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@main/';
  /* Free bot trades page switch (was the Christmas giveaway). live:false = only the owner's preview link (?preview=mfg-oscar-7h2k) shows it. */
  var GV = window.__mfGV = { live: true, pv: false };
  if (GV.live && /^\/mfminigames\/?$/i.test(location.pathname)) location.replace('/giveaways' + location.hash);   // the page's old address
  try { if (/[?&]preview=mfg-oscar-7h2k(&|$)/.test(location.search)) sessionStorage.setItem('mfg_pv', '1'); GV.pv = sessionStorage.getItem('mfg_pv') === '1'; } catch (e) {}
  GV.on = GV.live || GV.pv; GV.base = base;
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
        '#mfh-ql #mfgv-h{position:relative;opacity:1;display:flex!important;flex-direction:row!important;align-items:center;gap:14px;margin-top:16px;padding:38px 14px 20px 10px!important;text-align:left!important;text-decoration:none!important;border-radius:24px;overflow:hidden;color:#fff!important;-webkit-text-fill-color:#fff;border:7px solid transparent!important;background:radial-gradient(70% 130% at 18% 60%,rgba(255,196,80,.5),transparent 70%) padding-box,linear-gradient(115deg,#e4203e,#b30f2c 55%,#0d6b3c 130%) padding-box,repeating-linear-gradient(135deg,#fff 0 12px,#e01f3d 12px 24px) border-box!important;box-shadow:0 14px 40px -12px rgba(255,50,80,.8)!important;animation:gvhIn .6s cubic-bezier(.2,.9,.3,1.1) .5s both}@keyframes gvhIn{from{opacity:0;transform:translateY(-12px)}}' +
        '#mfh-ql #mfgv-h::after{content:"";position:absolute;top:0;bottom:0;left:0;width:30%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.22),transparent);transform:translateX(-130%) skewX(-14deg);animation:gvhSw 4s ease-in-out 1.4s infinite}@keyframes gvhSw{45%,100%{transform:translateX(460%) skewX(-14deg)}}' +
        '#mfh-ql #mfgv-h>svg{position:absolute;left:0;width:100%;height:30px;top:0;z-index:2;display:block;margin:0}#mfh-ql #mfgv-h .sf{position:absolute;inset:0;overflow:hidden;pointer-events:none;display:block}#mfh-ql #mfgv-h .sf i{position:absolute;top:-8px;left:var(--x);width:var(--z);height:var(--z);border-radius:50%;background:#fff;opacity:.85;animation:gvhSn var(--d) linear var(--dl) infinite}@keyframes gvhSn{to{transform:translate(14px,230px)}}' +
        '#mfh-ql #mfgv-h .a{position:relative;flex:none;width:112px;height:100px;display:block}#mfh-ql #mfgv-h .a img{position:absolute;left:50%;top:50%;width:auto;height:auto;max-width:none;filter:drop-shadow(0 6px 9px rgba(60,0,10,.55))}#mfh-ql #mfgv-h .a .l{height:74px;transform:translate(-100%,-42%) rotate(-15deg)}#mfh-ql #mfgv-h .a .r{height:74px;transform:translate(0,-42%) rotate(15deg)}#mfh-ql #mfgv-h .a .g{position:absolute;inset:0;display:block;animation:gvhG 2.4s ease-in-out infinite}#mfh-ql #mfgv-h .a .m{height:80px;transform:translate(-50%,-42%)}#mfh-ql #mfgv-h .a .ht{height:46px;transform:translate(-42%,-118%) rotate(-7deg)}@keyframes gvhG{0%,60%,100%{transform:none}68%{transform:translateY(-7px) rotate(-9deg)}76%{transform:translateY(-7px) rotate(9deg)}84%{transform:translateY(-2px) rotate(-5deg)}}' +
        '#mfh-ql #mfgv-h .t{position:relative;z-index:3;flex:1;min-width:0;display:block}#mfh-ql #mfgv-h b{display:block;font-size:22px!important;line-height:1.08;font-weight:700;color:#fff;-webkit-text-fill-color:#fff;text-shadow:0 2px 0 rgba(90,0,15,.55)}#mfh-ql #mfgv-h small{display:block!important;margin-top:5px;font-size:14px;line-height:1.3;font-weight:500;opacity:1;color:#ffe3e6;-webkit-text-fill-color:#ffe3e6}#mfh-ql #mfgv-h .c{display:block;margin-top:10px}#mfh-ql #mfgv-h .c em{display:inline-block;font-style:normal;font-size:15px;font-weight:700;line-height:1;padding:11px 17px;border-radius:99px;background:linear-gradient(135deg,#ffe58f,#ffb52e);color:#3a0510;-webkit-text-fill-color:#3a0510;box-shadow:0 4px 0 #a8640a}' +
        '@media(min-width:760px){#mfh-ql #mfgv-h{justify-content:center;gap:34px;padding:42px 26px 26px!important}#mfh-ql #mfgv-h .t{flex:0 1 auto}#mfh-ql #mfgv-h b{font-size:30px!important}#mfh-ql #mfgv-h small{font-size:16px}#mfh-ql #mfgv-h .a{transform:scale(1.15)}}@media(prefers-reduced-motion:reduce){#mfh-ql #mfgv-h,#mfh-ql #mfgv-h *,#mfh-ql #mfgv-h::after{animation:none!important}}'; document.head.appendChild(c); }
      var A = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@3fa891e/';
      b = document.createElement('a'); b.id = 'mfgv-h'; b.href = '/giveaways';
      var sn = ''; for (var q = 0; q < 16; q++) sn += '<i style="--x:' + (q * 6.3 + Math.random() * 4).toFixed(1) + '%;--z:' + (3 + Math.random() * 4).toFixed(1) + 'px;--d:' + (4 + Math.random() * 4).toFixed(1) + 's;--dl:-' + (Math.random() * 8).toFixed(1) + 's"></i>';
      b.innerHTML = '<svg viewBox="0 0 300 26" preserveAspectRatio="none" aria-hidden="true"><path fill="#fff" d="M0 0H300V11q-9 8 -18 0q-10.5 16 -21 0q-9 13 -18 0q-14 4 -28 0q-11.5 12 -23 0q-12 7 -24 0q-9.5 15 -19 0q-9 6 -18 0q-9 11 -18 0q-8.5 5 -17 0q-11.5 14 -23 0q-12.5 6 -25 0q-11 13 -22 0q-13 6 -26 0z"/></svg><span class="sf" aria-hidden="true">' + sn + '</span><span class="a" aria-hidden="true"><img class="l" alt="" src="' + A + 'card-totw.webp"><img class="r" alt="" src="' + A + 'card-icon.webp"><span class="g"><img class="m" alt="" src="https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@0ed5ae1adddca4587456202cf4a7aeea62ba7e4e/give/gift.png"><img class="ht" alt="" src="' + base + 'xmas/hat.svg"></span></span><span class="t"><b>5 Free Bot Trades</b><small>Our Christmas gift to you, one per person</small><span class="c"><em>Unwrap yours</em></span></span>';
    }
    if (pk.nextElementSibling !== b) pk.insertAdjacentElement('afterend', b);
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
