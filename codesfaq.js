/* MadFutShop codes page for Google (/MadFutCodes): the big title becomes the page's main heading ("MadFut 27 Codes Today"),
   and a short FAQ sits at the bottom of the codes block. Edit FAQ below to change the questions. */
(function () {
  if (window.__mfCfaq) return; window.__mfCfaq = 1;
  var FAQ = [
    ['How do I redeem a MadFut 27 code?', 'Tap a code on this page to copy it, then enter it in MadFut 27 before it runs out.'],
    ['How often are new MadFut 27 codes added?', 'Every day. The date at the top of this page shows the last update.'],
    ['Why isn’t my MadFut code working?', 'It may have expired or run out. Try one of the backup codes under it, or check back later for new ones.'],
    ['Are the codes free?', 'Yes, every code on this page is free.']
  ];
  var CSS = '#mfcfaq{max-width:860px;margin:56px auto 0;text-align:left}#mfcfaq h2{margin:0 0 22px!important;text-align:center!important;font:700 min(30px,7vw)/1.2 "Clash Display",system-ui,sans-serif!important;color:#fff!important;-webkit-text-fill-color:#fff}' +
    '#mfcfaq details{margin:0 0 10px;border:1px solid rgba(255,255,255,.12);border-radius:16px;background:rgba(36,28,86,.55);overflow:hidden}#mfcfaq summary{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:52px;padding:10px 18px;box-sizing:border-box;cursor:pointer;list-style:none}#mfcfaq summary::-webkit-details-marker{display:none}' +
    '#mfcfaq summary h3{margin:0!important;font:600 16px/1.35 "Clash Display",system-ui,sans-serif!important;color:#fff!important;-webkit-text-fill-color:#fff;text-align:left!important}#mfcfaq summary::after{content:"+";flex:none;font:500 24px/1 system-ui,sans-serif;color:#ffd76a}#mfcfaq details[open] summary::after{content:"\\2212"}#mfcfaq summary:focus-visible{outline:2px solid #ffd76a;outline-offset:-3px;border-radius:16px}' +
    '#mfcfaq p{margin:0!important;padding:0 18px 16px!important;font:400 15px/1.55 "Clash Display",system-ui,sans-serif!important;color:#cfc9ea!important;-webkit-text-fill-color:#cfc9ea;text-align:left!important}';
  function tick() {
    if (!/^\/madfutcodes/i.test(location.pathname)) return;
    var r = document.getElementById('mfc'), cta = r && r.querySelector('.mfc-cta'); if (!cta) return;
    if (!r.querySelector('h1')) {
      var t = [].filter.call(r.querySelectorAll('div,h2,p'), function (e) { return !e.querySelector('div,p') && e.textContent.replace(/\s+/g, ' ').trim() === 'MadFut 27 Codes'; })[0];
      if (t) {
        var c = getComputedStyle(t), h = document.createElement('h1'), k = ['font', 'letterSpacing', 'margin', 'textAlign', 'color'];
        [].forEach.call(t.attributes, function (a) { h.setAttribute(a.name, a.value); });
        k.forEach(function (x) { h.style[x] = c[x]; }); h.style.fontSize = '';
        while (t.firstChild) h.appendChild(t.firstChild);
        var fs = c.fontSize; (h.lastElementChild || h).appendChild(document.createTextNode(' Today')); t.replaceWith(h);
        if (Math.abs(parseFloat(getComputedStyle(h).fontSize) - parseFloat(fs)) > 1) h.style.fontSize = fs;
      }
    }
    if (!document.getElementById('mfcfaq')) {
      if (!document.getElementById('mfcfaq-css')) { var s = document.createElement('style'); s.id = 'mfcfaq-css'; s.textContent = CSS; document.head.appendChild(s); }
      var b = document.createElement('section'); b.id = 'mfcfaq'; b.setAttribute('aria-label', 'MadFut 27 codes FAQ');
      b.innerHTML = '<h2>MadFut 27 Codes FAQ</h2>' + FAQ.map(function (q, i) { return '<details' + (i ? '' : ' open') + '><summary><h3>' + q[0] + '</h3></summary><p>' + q[1] + '</p></details>'; }).join('');
      cta.insertAdjacentElement('afterend', b);
    }
  }
  tick(); setInterval(tick, 800);
})();
