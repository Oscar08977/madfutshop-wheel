/* MadFutShop codes page pack art (/MadFutCodes): every pack code shows the real MADFUT 27 pack cover, chosen from the pack's
   name, on the store's purple New Year background. New codes added later get the right cover by themselves.
   Covers live in pk/. "20% World POTM Nominee Pack" = the promo pack (pk/c-<card>.webp) + the % label (pk/pct20.webp). */
(function () {
  if (window.__mfPkArt) return; window.__mfPkArt = 1;
  var ME = (document.currentScript && document.currentScript.src) || '', BASE = (/mfcodes/.test(ME) ? ME.replace(/[^\/]*$/, '') : 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@main/') + 'pk/';
  var PROMO = [[/pro live/, 'fcpro'], [/nominee/, 'nominee'], [/potm/, 'potm'], [/wildcard.*icon/, 'wwi'], [/wildcard/, 'ww'], [/thunderstruck.*icon/, 'tsi'], [/thunder/, 'ts'], [/barclays/, 'bmh'], [/hero/, 'hero'], [/madfut icon/, 'icon'], [/icon/, 'icon2'],
    [/totw|team of the week/, 'totw'], [/future star/, 'fs'], [/ones to watch|otw/, 'otw'], [/ultimate scream|halloween/, 'us'], [/destined|glory/, 'dfg'], [/showdown/, 'sd']];
  function pick(n) {
    n = String(n || '').toLowerCase().replace(/\s+/g, ' '); var m, i;
    if (/random/.test(n)) return (m = n.match(/x\s?([1-9])\b|\b([1-9])\s?x/)) ? ['x' + (m[1] || m[2])] : ['random'];
    if ((m = n.match(/\b(8[5-9]|9[0-6]|80)\s?\+/))) return [m[1]];
    if ((m = n.match(/x\s?([1-9])\b|\b([1-9])\s?x/)) && /special/.test(n)) { i = m[1] || m[2]; return [i === '1' ? 'special' : i === '2' ? 'double' : i === '3' ? 'triple' : 'x' + i]; }
    for (i = 0; i < PROMO.length; i++) if (PROMO[i][0].test(n)) { m = n.match(/(\d+)\s?%/); if (PROMO[i][1] === 'totw' && !m) return ['totw']; return ['c-' + PROMO[i][1], m && /^(10|20|30|40|50|100)$/.test(m[1]) ? 'pct' + m[1] : '']; }
    if (/rainbow/.test(n)) return ['rainbow'];
    if (/\bop\b/.test(n)) return ['op'];
    if (/double/.test(n)) return ['double'];
    if (/triple/.test(n)) return ['triple'];
    if (/special/.test(n)) return ['special'];
    if (/super/.test(n)) return ['super'];
    if (/silver/.test(n)) return ['silver'];
    if (/bronze/.test(n)) return ['bronze'];
    if (/gold/.test(n)) return ['gold'];
    return ['color'];
  }
  var CSS = '#mfc#mfc .mfc-art.mfpk{background:#1a0a40 url(' + BASE + 'bg.webp) center/cover no-repeat!important}#mfc#mfc .mfc-art.mfpk>img{display:none!important}' +
    '#mfc#mfc .mfc-art .mfpk-i{position:absolute;left:50%;top:48%;height:78%;aspect-ratio:540/772;transform:translate(-50%,-50%);background:center/100% 100% no-repeat;filter:drop-shadow(0 10px 16px rgba(0,0,0,.55));transition:transform .35s}' +
    '#mfc#mfc .mfc-art.mfpk .mfc-new{left:10px!important;right:auto!important;top:10px!important;z-index:3;padding:5px 9px!important;border-radius:7px!important;background:linear-gradient(135deg,#ffd76a,#ff9f1a)!important;color:#1a1033!important;-webkit-text-fill-color:#1a1033;font-size:11px!important;line-height:1!important;letter-spacing:.08em!important;box-shadow:0 4px 10px rgba(0,0,0,.35)!important;animation:none!important}' +
    '@media(hover:hover){#mfc#mfc .mfc-card:hover .mfpk-i{transform:translate(-50%,-52%) scale(1.03)}}';
  function tick() {
    if (!/^\/madfutcodes/i.test(location.pathname)) return;
    var cs = document.querySelectorAll('#mfc .mfc-card:not(.mfdeal)'); if (!cs.length) return;
    if (!document.getElementById('mfpkart-css')) { var s = document.createElement('style'); s.id = 'mfpkart-css'; s.textContent = CSS; document.head.appendChild(s); }
    [].forEach.call(cs, function (c) {
      var a = c.querySelector('.mfc-art'), t = c.querySelector('.mfc-pn'); if (!a || !t) return;
      var k = pick(t.textContent), key = k.join('|'), d = a.querySelector('.mfpk-i');
      if (!d) { d = document.createElement('span'); d.className = 'mfpk-i'; d.setAttribute('aria-hidden', 'true'); a.appendChild(d); if (getComputedStyle(a).position === 'static') a.style.position = 'relative'; }
      if (d.getAttribute('data-k') !== key) { d.setAttribute('data-k', key); d.style.backgroundImage = (k[1] ? 'url(' + BASE + k[1] + '.webp),' : '') + 'url(' + BASE + k[0] + '.webp)'; }
      a.classList.add('mfpk');
    });
  }
  window.__mfPkPick = pick;
  setInterval(tick, 700); tick();
})();
