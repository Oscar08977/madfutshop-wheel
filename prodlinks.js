/* MadFutShop product page shortcuts v1
   At the bottom of every product page, above the store shortcuts, the same three glowing links as the home page:
   Daily Codes, SBC Solutions, Spin the Wheel (built by hero.js, window.__mfQuick). */
(function () {
  if (window.__mfPl) return; window.__mfPl = 1;
  var CSS = '#mfh-ql.pl{background:none!important;box-shadow:none!important;clip-path:none!important;max-width:1128px;padding:8px 16px 26px!important;margin:0 auto}' +
    '@media (max-width:640px){#mfh-ql.pl{padding:8px 12px 22px!important}#mfh-ql.pl b{color:#fff!important;-webkit-text-fill-color:#fff;font-size:11.5px!important;white-space:normal!important;line-height:1.15!important}#mfh-ql.pl a{padding:13px 4px 12px!important}}' +
    '#mfh-ql.pl b,#mfh-ql.pl small{-webkit-text-fill-color:currentColor}#mfh-ql.pl b{color:#fff!important}#mfh-ql.pl small{color:rgba(255,255,255,.62)!important}' +
    '#mfh-ql.pl::before{content:"Keep exploring";display:block;margin:0 0 12px;font:700 12px/1 "Clash Display",system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#ffd76a;text-align:center}';
  function onProd() { return !!document.querySelector('.ec-store__product-page'); }
  function tick() {
    var ex = document.getElementById('mfh-ql');
    if (!onProd()) { if (ex && ex.classList.contains('pl')) ex.remove(); return; }
    var ft = document.querySelector('.ec-store .ec-footer, .ec-footer');
    if (!ft || !window.__mfQuick) return;
    if (ex && ex.classList.contains('pl') && ex.nextElementSibling === ft) return;
    if (ex && !ex.classList.contains('pl')) return;
    if (ex) ex.remove();
    if (!document.getElementById('mfpl-css')) { var s = document.createElement('style'); s.id = 'mfpl-css'; s.textContent = CSS; document.head.appendChild(s); }
    var m = document.createElement('span'); ft.parentNode.insertBefore(m, ft);
    try { window.__mfQuick(m); } catch (e) {}
    var q = document.getElementById('mfh-ql'); m.remove();
    if (q) q.classList.add('pl');
  }
  setInterval(tick, 700); setTimeout(tick, 200);
})();
