/* MadFutShop on-demand piece mfpages.js: aboutpg.js (loaded by lazy.js) */
/* ==== aboutpg.js ==== */
try {
(window.__mfRun || function (n, f) { f(); })('aboutpg.js', function () {
(function (setInterval) {
/* MadFutShop info pages v2 (/products/pages/*: About Us, Terms, Privacy, Delivery & Payment, Returns)
   Dark design like the rest of the store: gradient title, compact policy pills, the intro as a hero card,
   each section (between the <hr> lines) as its own card, and the emoji lists as tidy icon rows. */
(function () {
  if (window.__mfAbout) return; window.__mfAbout = 1;
  var D = document.documentElement;
  var CSS = [
    'html.mf-about,html.mf-about body{background:#0f0b24!important}',
    'html.mf-about .ecwid-productBrowser,html.mf-about .ec-store,html.mf-about .ec-store__content-wrapper{background:transparent!important}',
    'html.mf-about .ec-store,html.mf-about .ec-store .ec-page-body{color:rgba(255,255,255,.74)!important}',
    'html.mf-about .ec-store .ec-page-title{text-align:center;margin:8px 0 14px!important}',
    'html.mf-about .ec-store .ec-page-title h1{font:800 clamp(32px,7vw,54px)/1.05 "Clash Display",system-ui,sans-serif!important;letter-spacing:-.01em;background:linear-gradient(90deg,#fff 35%,#ffd76a 70%,#ff8a3c);-webkit-background-clip:text;background-clip:text;color:transparent!important;-webkit-text-fill-color:transparent!important;margin:0!important}',
    'html.mf-about .ec-store .ec-page-links{margin:0 auto 22px!important;max-width:720px}',
    'html.mf-about .ec-store .ec-page-links ul{display:flex!important;flex-wrap:wrap;justify-content:center;gap:6px;padding:0!important;margin:0!important;list-style:none}',
    'html.mf-about .ec-store .ec-page-links li{margin:0!important;padding:0!important}',
    'html.mf-about .ec-store .ec-page-links a{display:inline-block;padding:6px 12px!important;border-radius:999px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);font-size:12px!important;line-height:1.2!important;color:rgba(255,255,255,.72)!important;-webkit-text-fill-color:rgba(255,255,255,.72);text-decoration:none!important}',
    'html.mf-about .ec-store .ec-page-links a.mfab-on,html.mf-about .ec-store .ec-page-links .ec-link--active,html.mf-about .ec-store .ec-page-links a[aria-current]{background:linear-gradient(135deg,#ffd76a,#ff8a3c);border-color:transparent;color:#1a1300!important;-webkit-text-fill-color:#1a1300}',
    'html.mf-about .ec-page-body{max-width:760px;margin:0 auto!important}',
    'html.mf-about .ec-page-body>h1:first-child,html.mf-about .ec-page-body hr{display:none!important}',
    'html.mf-about .ec-store #mfab .mfab-card{position:relative;margin:0 0 14px;padding:22px 20px;border-radius:22px;border:1px solid rgba(255,255,255,.08);background:linear-gradient(165deg,rgba(40,31,96,.55),rgba(17,13,44,.75));box-shadow:0 18px 40px -24px rgba(0,0,0,.8);overflow:hidden}',
    'html.mf-about .ec-store #mfab .mfab-card::before{content:"";position:absolute;left:18%;right:18%;top:0;height:1px;background:linear-gradient(90deg,transparent,#8a5cff,#ffd76a,transparent)}',
    'html.mf-about .ec-store #mfab .mfab-hero{text-align:center;padding:26px 20px 24px}',
    'html.mf-about .ec-store #mfab.mfab-about .mfab-hero p:first-child{font-size:clamp(17px,3.6vw,21px)!important;line-height:1.35!important;color:#fff!important;margin:0 0 10px!important}',
    'html.mf-about .ec-store #mfab h2{margin:0 0 10px!important;font:800 clamp(20px,4.6vw,26px)/1.15 "Clash Display",system-ui,sans-serif!important;background:linear-gradient(90deg,#fff 30%,#ffd76a 80%,#ff8a3c);-webkit-background-clip:text;background-clip:text;color:transparent!important;-webkit-text-fill-color:transparent!important}',
    'html.mf-about .ec-store #mfab p{margin:0 0 10px!important;font-size:14.5px!important;line-height:1.55!important;color:rgba(255,255,255,.72)!important}',
    'html.mf-about .ec-store #mfab p:last-child{margin-bottom:0!important}',
    'html.mf-about .ec-store #mfab h3,html.mf-about .ec-store #mfab h4{margin:16px 0 8px!important;font:700 16px/1.3 "Clash Display",system-ui,sans-serif!important;color:#fff!important;-webkit-text-fill-color:#fff}',
    'html.mf-about .ec-store #mfab a{color:#ffd76a!important;-webkit-text-fill-color:#ffd76a;text-decoration:underline;text-underline-offset:2px}',
    'html.mf-about .ec-store #mfab ol{margin:12px 0!important;padding-left:20px!important;color:rgba(255,255,255,.72)}',
    'html.mf-about .ec-store #mfab ol li{background:none!important;border:0!important;padding:4px 0!important}',
    'html.mf-about .ec-store #mfab strong,#mfab b{color:#fff!important;font-weight:700}',
    'html.mf-about .ec-store #mfab ul{list-style:none!important;margin:12px 0!important;padding:0!important;display:grid;gap:8px}',
    '@media (min-width:700px){html.mf-about .ec-store #mfab ul{grid-template-columns:1fr 1fr}}',
    'html.mf-about .ec-store #mfab li{margin:0!important;padding:11px 13px!important;border-radius:14px;background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.07);font-size:13.5px!important;line-height:1.45!important;color:rgba(255,255,255,.7)!important}',
    'html.mf-about .ec-store #mfab li::marker{content:""}',
    'html.mf-about .ec-store #mfab .mfab-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:16px 0 0}',
    'html.mf-about .ec-store #mfab .mfab-stats span{padding:10px 6px;border-radius:14px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);font-size:11px;line-height:1.25;color:rgba(255,255,255,.6)}',
    'html.mf-about .ec-store #mfab .mfab-stats b{display:block;margin-bottom:3px;font:800 15px/1 "Clash Display",system-ui,sans-serif;background:linear-gradient(90deg,#ffd76a,#ff8a3c);-webkit-background-clip:text;background-clip:text;color:transparent!important;-webkit-text-fill-color:transparent}'
  ].join('');
  function on() { return /^\/products\/pages\//.test(location.pathname); }
  function isAbout() { return /^\/products\/pages\/about/.test(location.pathname); }
  function build() {
    var b = document.querySelector('.ec-store .ec-page-body');
    if (!b || b.querySelector('#mfab')) return;
    var kids = [].slice.call(b.children);
    if (!kids.length) return;
    var wrap = document.createElement('div'); wrap.id = 'mfab'; if (isAbout()) wrap.className = 'mfab-about';
    var card = null, first = true;
    function newCard(cls) { card = document.createElement('div'); card.className = 'mfab-card' + (cls ? ' ' + cls : ''); wrap.appendChild(card); }
    kids.forEach(function (k) {
      if (k.tagName === 'H1' && first && !card) { return; }
      if (k.tagName === 'HR') { card = null; return; }
      if (k.tagName === 'H2' && card && (card.querySelector('h2') || !isAbout())) card = null;
      if (!card) { newCard(first ? 'mfab-hero' : ''); }
      card.appendChild(k);
      if (k.tagName === 'H2' || k.tagName === 'P' || k.tagName === 'UL') {}
      if (first && k.tagName === 'H2') { card.classList.remove('mfab-hero'); first = false; }
    });
    var hero = wrap.querySelector('.mfab-hero');
    if (hero && isAbout()) {
      var st = document.createElement('div'); st.className = 'mfab-stats';
      st.innerHTML = '<span><b>43,500+</b>orders delivered</span><span><b>Automatic</b>delivery</span><span><b>3 socials</b>TikTok · IG · YT</span>';
      hero.appendChild(st);
    }
    b.appendChild(wrap);
  }
  /* outdated wording in the page text */
  function words() {
    var w = document.createTreeWalker(document.querySelector('.ec-store .ec-page-body') || document.body, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) if (/over 500\+ positive reviews from happy customers worldwide/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/over 500\+ positive reviews from happy customers worldwide/, '43,500+ orders delivered to happy customers worldwide');
  }
  function links() {
    [].forEach.call(document.querySelectorAll('.ec-store .ec-page-title h1, .ec-store .ec-page-body h1'), function (h) { if (/Private Policy/.test(h.textContent)) h.textContent = h.textContent.replace('Private Policy', 'Privacy Policy'); });
    [].forEach.call(document.querySelectorAll('.ec-store .ec-page-links a'), function (a) {
      if (/^\s*Private Policy\s*$/.test(a.textContent)) a.textContent = 'Privacy Policy';
      var hp = ''; try { hp = new URL(a.href, location.href).pathname; } catch (e) {} a.classList.toggle('mfab-on', hp.replace(/\/$/, '') === location.pathname.replace(/\/$/, ''));
    });
  }
  function tick() {
    var o = on();
    D.classList.toggle('mf-about', o);
    if (!o) return;
    if (!document.getElementById('mfab-css')) { var s = document.createElement('style'); s.id = 'mfab-css'; s.textContent = CSS; document.head.appendChild(s); }
    D.classList.remove('mf-light');
    try { build(); links(); words(); } catch (e) {}
  }
  setInterval(tick, 250); tick();
})();

})(window.__mfSI || setInterval);
});
} catch (e) { if (window.console) console.error("mf aboutpg.js", e); }
