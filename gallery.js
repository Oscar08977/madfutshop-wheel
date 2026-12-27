/* MadFutShop animated product galleries (on-demand piece mfgal.js, loaded by lazy.js on product pages).
   Replaces Ecwid's still pictures with 6-7 animated slides built from the product itself: its name, amount,
   price and contents. Each kind of product (coins, bot trades, LTM points, packs, cards of your choice, season
   pass, SBC bundles, deals, unlimited bundles, POTM cards, tools) has its own hero and its own animated scene,
   so no two families look alike. Ecwid's gallery stays in the page, hidden; free prizes and pack pulls keep it. */
(function () {
  if (window.__mfGal) return; window.__mfGal = 1;
  var D = document.documentElement;
  var me = [].filter.call(document.scripts, function (s) { return /\/mfgal(\.min)?\.js/.test(s.src); })[0];
  var ART = me ? me.src.replace(/mfgal(\.min)?\.js.*$/, '') : 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@cf1c05d/';
  if (!document.getElementById('mfg-css')) { var st = document.createElement('style'); st.id = 'mfg-css'; st.textContent = window.__mfGalCss || ''; document.head.appendChild(st); }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function art(f) { return (window.__mfArtMap && window.__mfArtMap[f]) || ART + f; }
  function img(f, cls) { return '<img alt="" decoding="async" src="' + (/^(https?|data):/.test(f) ? esc(f) : art(f)) + '"' + (cls ? ' class="' + cls + '"' : '') + '>'; }
  function fmt(v) { return Math.round(v).toLocaleString('en-GB'); }
  function seed(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return function () { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
  function rgba(hex, a) { var n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; }
  /* the real MF coin and LTM coin artwork (cut from the store's own product pictures) */
  function coin(k, s) { if (k === 'token') return '<i class="cn t"' + (s ? ' style="--s:' + s + '"' : '') + '><b>MF</b></i>'; return '<i class="cn im"' + (s ? ' style="--s:' + s + '"' : '') + '><img alt="" decoding="async" src="' + art(k === 'ltm' ? 'hero/ltm.webp' : 'hero/coin.webp') + '"></i>'; }

  /* ---------- what is this product ---------- */
  var CARDS = ['card-totw.webp', 'card-icon2.webp', 'card-goldr.webp', 'card-fs.webp', 'card-bmh.webp', 'card-tsi.webp', 'card-us.webp', 'card-heritage.webp', 'card-ecl.webp', 'card-futicon.webp', 'card-nominee.webp'];
  var TH = {
    coins: ['#ffd76a', '#f39a3d'], ltm: ['#ff9a3c', '#ff3d71'], bot: ['#3ef0c3', '#2a9dff'], packs: ['#c46bff', '#ff4fd1'],
    coc: ['#7fd3ff', '#5b6bff'], season: ['#63ff9e', '#19c9d6'], sbc: ['#ff6fae', '#8a5cff'], xmas: ['#a06bff', '#2fd6c4'],
    potm: ['#5a8dff', '#ffd76a'], starter: ['#ffb84d', '#ff6a3d'], unl: ['#a07bff', '#3ee8ff'], tool: ['#b6ff5c', '#2fe0b5'], hl: ['#2ce68c', '#ff4fa0'],
    eve: ['#ffd05c', '#ff3b52'], misc: ['#ffd76a', '#8a5cff'], evo: ['#3df5a0', '#ffd76a']
  };
  var UNIT = { coins: 'Coins', ltm: 'LTM Points', bot: 'Bot Trades', coc: 'Cards of your choice', packs: 'Special Packs', season: 'Season Pass' };
  var TIERS = {
    xmas: ['£10', '£25', '£40', '£55', '£70', '£90', '£125', '£170', '£220'],
    eve: ['£30', '£45', '£60', '£80', '£100', '£170'],
    potm: ['£20', '£40', '£55', '£70', '£100', '£125', '£170', '£250'],
    starter: ['£20', '£40', '£55', '£70', '£100', '£125', '£170', '£250'],
    sbund: ['Bronze', 'Silver', 'Gold', 'Icon', 'Diamond', 'Luxury', 'Supreme', 'Ultimate']
  };
  function parse(name) {
    var n = name.replace(/^Evo Deal:\s*/i, '').replace(/^MadFut\s*27\s*/i, '').replace(/^MadFut\s+/i, '').trim();
    var P = { unl: /^Unlimited\s/i.test(n) && !/Bundle/i.test(n), name: name, short: n, kind: 'misc', v: 0, x: false, rating: 0, pct: 0, evo: /^Evo Deal/i.test(name) };
    if (/FREE Spin|Pack Pull/i.test(name)) { P.kind = 'skip'; return P; }
    if (/SBC/i.test(n)) { P.kind = 'sbc'; P.player = n.replace(/\s*SBC.*$/i, '').trim(); return P; }
    var m;
    if ((m = n.match(/^£([\d.]+)\s+(?:MadFut\s+)?(Christmas|New Year|World POTM|Starter) Deal/i))) { P.kind = 'deal'; P.fam = /christ|new year/i.test(m[2]) ? 'xmas' : /potm/i.test(m[2]) ? 'potm' : 'starter'; P.tier = '£' + m[1]; return P; }
    if ((m = n.match(/^£(\d+)\s+Christmas (?:Eve Pack|Day Deal)/i))) { P.kind = 'deal'; P.fam = 'eve'; P.tier = '£' + m[1]; return P; }
    if ((m = n.match(/^(\w+) Starter Bundle/i))) { P.kind = 'deal'; P.fam = 'sbund'; P.tier = m[1]; return P; }
    if (/^(Christmas|New Year) .*Bundle/i.test(n)) { P.kind = 'deal'; P.fam = 'xmasb'; P.tier = n.replace(/^(Christmas|New Year)\s+|\s+Bundle$/gi, ''); return P; }
    if (/^Unlimited .*Bundle/i.test(n)) { P.kind = 'unl'; return P; }
    if ((m = n.match(/^(.+?)\s+(\d{2})\s+World POTM Card/i))) { P.kind = 'potmc'; P.player = m[1]; P.rating = +m[2]; return P; }
    if ((m = n.match(/^(\d+)%\s+World POTM Packs/i))) { P.kind = 'packs'; P.pct = +m[1]; P.potm = true; return P; }
    if (/H&L Helper|Higher (?:or|&) Lower Helper/i.test(n)) { P.kind = 'hl'; P.os = /Android/i.test(n) ? 'Android' : /iPhone|iOS/i.test(n) ? 'iPhone' : 'iPhone or Android'; var pm = n.match(/(1 Day|1 Week|1 Month|Unlimited)\s*Pass/i); P.pass = pm ? pm[1] : ''; return P; }
    if (/Auto-Clicker/i.test(n)) { P.kind = 'tool'; P.tool = 'click'; return P; }
    if (/Ad-Blocker/i.test(n)) { P.kind = 'tool'; P.tool = 'ads'; return P; }
    if ((m = n.match(/^(\d+)%\s+(.+)$/)) && !/Pack/i.test(n)) { P.pct = +m[1]; P.sub = /Collection/i.test(n) ? 'coll' : 'cards'; P.unit = m[2]; return P; }
    var a = n.match(/^(x)?\s?(\d[\d,]*(?:\.\d+)?)\s*([KM])?\b/i);
    if (a) { P.x = !!a[1]; P.v = parseFloat(a[2].replace(/,/g, '')) * (/k/i.test(a[3] || '') ? 1e3 : /m/i.test(a[3] || '') ? 1e6 : 1); }
    if (/Season Pass/i.test(n)) P.kind = 'season';
    else if (/Bot Trades/i.test(n)) P.kind = 'bot';
    else if (/LTM Points/i.test(n)) P.kind = 'ltm';
    else if (/Cards Of Your Choice/i.test(n)) P.kind = 'coc';
    else if (/Coins/i.test(n)) P.kind = 'coins';
    else if (/Pack/i.test(n)) {
      P.kind = 'packs';
      if ((m = n.match(/^(\d{2})\+/))) { P.rating = +m[1]; P.v = 0; }
      P.random = /Random/i.test(n);
      P.creator = /Creator/i.test(n);
    } else if (/Token/i.test(n)) P.sub = 'token';
    else if (/Collection/i.test(n)) P.sub = 'coll';
    else if (/XP/i.test(n)) P.sub = 'xp';
    else if (/Cards/i.test(n)) P.sub = 'cards';
    return P;
  }
  function packArt(P) {
    if (P.rating >= 86 || P.potm || P.random || /Special|OP|TOTW|Rainbow|Creator|100%/i.test(P.short)) return P.rating === 85 ? 'pack-85.jpg' : P.rating === 80 ? 'pack-80.jpg' : P.short === 'X3 Special Packs' ? 'pack-x3.jpg' : 'hero/pack.webp';
    if (/Super Gold/i.test(P.short)) return 'pack-super.jpg';
    if (/^80\+/i.test(P.short)) return 'pack-80.jpg';
    if (/85\+/i.test(P.short)) return 'pack-85.jpg';
    if (/Gold/i.test(P.short)) return 'pack-gold.jpg';
    if (/Silver/i.test(P.short)) return 'pack-silver.jpg';
    if (/Bronze/i.test(P.short)) return 'pack-bronze.jpg';
    return 'hero/pack.webp';
  }
  function packLabel(P) {
    if (P.pct) return P.pct + '%<small>POTM</small>';
    if (P.rating && P.rating !== 80 && P.rating !== 85) return P.rating + '+';
    if (P.random && P.v) return 'x' + fmt(P.v) + '<small>RANDOM</small>';
    var art = packArt(P);
    if (art !== 'hero/pack.webp') return '';
    var w = P.short.replace(/\s*Packs?$/i, '').replace(/^x\d+\s*/i, '');
    return w.length <= 9 ? esc(w) : '';
  }
  /* what's inside: read from the "What's included" tiles the store already draws in the description */
  function itemArt(t, l) {
    l = String(l || '');
    if (t === 'packs' || t === 'xr') return /random/i.test(l) || t === 'xr' ? 'pack-x3.jpg' : 'hero/pack.webp';
    if (t === 'cards') return /Icon/i.test(l) ? 'card-icon2.webp' : /Silver/i.test(l) ? 'card-silver.webp' : /Bronze/i.test(l) ? 'card-bronze.webp' : /OTW/i.test(l) ? 'card-otw.webp' : /Hero/i.test(l) ? 'card-hero.webp' : 'card-goldr.webp';
    return { coc: 'card-icon2.webp', untrade: 'card-fs.webp', potm: 'card-potm.webp', bot: 'card-totw.webp', token: 'menu/mf27.png', coll: 'eve/badge.webp', xp: 'hero/mf.webp' }[t] || 'hero/mf.webp';
  }
  function itemIcon(t, l) {
    if (t === 'coins' || t === 'ltm') return coin(t);
    var b = t === 'bot' ? '<em class="bd">⇄</em>' : t === 'coc' ? '<em class="bd">✓</em>' : t === 'xr' ? '<em class="bd">x15</em>' : '';
    return img(itemArt(t, l)) + b;
  }
  function items(P) {
    var out = [];
    [].forEach.call(document.querySelectorAll('.ec-store__product-page .mfdz-it:not(.mfdz-it-opt)'), function (e) {
      var t = (e.className.match(/mfdz-t-(\w+)/) || [])[1] || 'misc', b = e.querySelector('b'), s = e.querySelector('span');
      out.push({ t: t, a: b ? b.textContent.trim() : '', l: s ? s.textContent.trim() : '' });
    });
    if (out.length) return out.slice(0, 6);
    var t = { coins: 'coins', ltm: 'ltm', bot: 'bot', coc: 'coc', packs: 'packs' }[P.kind];
    if (t && P.v) return [{ t: t, a: (P.x ? 'x' : '') + fmt(P.v), l: UNIT[P.kind] }];
    if (t && P.unl) return [{ t: t, a: 'Unlimited', l: UNIT[P.kind] }];
    return [];
  }
  /* long words like "Unlimited" shrink to fit their tile */
  function fitAmt(a, n) { var w = { 1: 70, 2: 34, 3: 22.5, 4: 34, 5: 22.5, 6: 22.5 }[n] || 22.5, base = { 1: 12, 2: 8.6, 4: 8.6 }[n] || 6.4, len = String(a).length; var fs = Math.min(base, w / (0.64 * Math.max(1, len))); return fs < base ? ' style="font-size:' + fs.toFixed(2) + 'cqw!important"' : ''; }
  function amtNum(a) { var m = String(a).replace(/,/g, '').match(/(\d+(?:\.\d+)?)\s*([KM])?/i); return m ? parseFloat(m[1]) * (/k/i.test(m[2] || '') ? 1e3 : /m/i.test(m[2] || '') ? 1e6 : 1) : 0; }

  /* ---------- slide builders ---------- */
  function slide(k, chip, inner) { return '<div class="s" data-k="' + k + '"><div class="au"></div><div class="dt"></div><div class="fl"></div><span class="ch"><i></i>' + esc(chip) + '</span>' + inner + '</div>'; }
  function head(h, p) { return '<div class="hd"><h3>' + h + '</h3>' + (p ? '<p>' + p + '</p>' : '') + '</div>'; }
  function counter(v, pre, suf, cls) { return '<b class="' + (cls || 'num') + '" data-n="' + v + '" data-pre="' + esc(pre || '') + '" data-suf="' + esc(suf || '') + '">' + esc(pre || '') + '0' + esc(suf || '') + '</b>'; }
  function bigText(txt, len) { var fs = Math.min(17, 88 / (0.6 * Math.max(4, len || String(txt).length))); return 'style="--fs:' + fs.toFixed(2) + 'cqw"'; }
  function rain(R, n, kind) {
    var h = '<div class="rain">';
    for (var i = 0; i < n; i++) h += coin(kind).replace('class="cn im"', 'class="cn im" style="--x:' + (R() * 92).toFixed(1) + '%;--z:' + (4 + R() * 5).toFixed(1) + 'cqw;--d:' + (2.2 + R() * 2).toFixed(2) + 's;--dl:' + (-R() * 4).toFixed(2) + 's"');
    return h + '</div>';
  }

  function hlPhone() {
    return '<div class="ph hlp"><div class="scr"><span class="ans"><b class="a1">HIGHER ▲</b><b class="a2">LOWER ▼</b></span><span class="cds"><i>' + img('card-futicon.webp') + '<em>87</em></i><i>' + img('hero/gold.webp') + '<em>?</em></i></span><span class="btn"><u>LOWER</u><u>HIGHER</u></span></div></div>';
  }
  function hero(P, R) {
    var v = '', x = '', price = P.price ? '<span class="pr">' + esc(P.price) + '</span>' : '', K = P.kind;
    var tier = P.v >= 5e6 || (K === 'bot' && P.v >= 1000) || (K === 'coc' && P.v >= 750) ? 3 : P.v >= 5e5 || P.v >= 300 ? 2 : 1;
    if (K === 'coins' || K === 'ltm') {
      var orb = ''; for (var i = 0; i < 3 + tier; i++) orb += coin(K).replace('class="cn im"', 'class="cn im" style="--a:' + Math.round(i * 360 / (3 + tier)) + 'deg"');
      v = rain(R, 4 + tier * 4, K) + '<div class="hc">' + coin(K).replace('class="cn', 'class="cn big') + '<div class="orb">' + orb + '</div></div>';
    } else if (K === 'bot') {
      var c = CARDS.slice().sort(function () { return R() - .5; });
      v = '<div class="hb"><span class="c c1 sh">' + img(c[0]) + '</span><span class="c c2 sh">' + img(c[1]) + '</span><span class="sw">⇄</span></div>';
    } else if (K === 'packs' && P.creator) {
      v = '<div class="hp"><span class="pk p1">' + img('pack-gold.jpg') + '</span><span class="pk p2">' + img('pack-85.jpg') + '</span><span class="pk sh p0">' + img('hero/pack.webp') + '<span class="lb" style="--pf:6.4cqw">BUILD<small>YOUR OWN</small></span></span></div>';
    } else if (K === 'packs') {
      var a = packArt(P), lb = packLabel(P), one = '<span class="pk sh p0">' + img(a) + (lb ? '<span class="lb">' + lb + '</span>' : '') + '</span>';
      v = '<div class="hp">' + (P.v > 1 || P.rating || P.pct ? '<span class="pk p1">' + img(a) + '</span><span class="pk p2">' + img(a) + '</span>' : '') + one + '</div>';
    } else if (K === 'coc' || (K === 'misc' && P.sub === 'cards')) {
      var cc = K === 'coc' ? CARDS.slice().sort(function () { return R() - .5; }).slice(0, 3) : [itemArt('cards', P.short), itemArt('cards', P.short), itemArt('cards', P.short)];
      v = '<div class="hf"><span class="c">' + img(cc[0]) + '</span><span class="c">' + img(cc[1]) + '</span><span class="c sh">' + img(cc[2]) + (K === 'coc' ? '<b>?</b><span class="tk">✓</span>' : '') + '</span></div>';
    } else if (K === 'season') {
      v = '<div class="hs sh">' + img('menu/mf27.png') + '<strong>SEASON<br>PASS</strong><span>MADFUT 27</span></div>';
    } else if (K === 'sbc' || K === 'potmc') {
      v = '<div class="ha"><i class="glow"></i><span class="art sh" style="--w:' + (P.img ? 40 : 34) + 'cqw">' + img(P.img || (K === 'sbc' ? 'card-sp.webp' : 'card-potm.webp')) + '</span>' + (K === 'sbc' ? '<span class="bdg">' + img('menu/sbc.png') + '</span>' : '') + '</div>';
    } else if (K === 'deal' && /^xmas/.test(P.fam)) {
      v = '<div class="hp"><span class="pk p1">' + img('hero/pack.webp') + '</span><span class="pk p2">' + img('hero/pack.webp') + '</span><span class="pk sh p0">' + img('hero/pack.webp') + '</span></div>';
    } else if (K === 'deal') {
      var its = P.items.slice(0, P.fam === 'eve' ? 6 : 5), gp = '';
      its.forEach(function (it, i) { var ang = (-60 + i * (120 / Math.max(1, its.length - 1))) * Math.PI / 180; gp += '<span style="--dl:' + (i * .08).toFixed(2) + 's;--tx:' + (Math.sin(ang) * 26).toFixed(1) + 'cqw;--ty:' + (-Math.cos(ang) * 22 - 8).toFixed(1) + 'cqw;width:10cqw;height:10cqw;display:grid;place-items:center">' + (it.t === 'coins' || it.t === 'ltm' ? coin(it.t, '10cqw') : img(itemArt(it.t, it.l)).replace('<img', '<img style="height:12cqw;width:auto"')) + '</span>'; });
      v = '<div class="hg"><div class="gp">' + gp + '</div><div class="gb"></div><div class="gl"></div>' + (P.tier && P.tier.charAt(0) === '£' ? '' : '') + '</div>';
    } else if (K === 'unl') {
      var u = P.items.slice(0, 2), d = 'M190 95 C 190 30, 290 30, 290 95 C 290 160, 190 160, 190 95 C 190 30, 90 30, 90 95 C 90 160, 190 160, 190 95';
      var icn = function (it) { return art(it.t === 'coins' ? 'fall/coins.webp' : it.t === 'ltm' ? 'fall/ltm.webp' : itemArt(it.t, it.l)); };
      v = '<div class="hu"><svg viewBox="0 0 380 190"><defs><linearGradient id="mfgGr"><stop offset="0" stop-color="' + P.th[0] + '"/><stop offset="1" stop-color="' + P.th[1] + '"/></linearGradient></defs><path class="p1" d="' + d + '"/><path class="p2" d="' + d + '"/>' +
        u.map(function (it, i) { return '<image href="' + esc(icn(it)) + '" x="-42" y="-42" width="84" height="84"><animateMotion dur="6s" repeatCount="indefinite" begin="' + (-i * 3) + 's" path="' + d + '"/></image>'; }).join('') + '</svg></div>';
    } else if (K === 'hl') {
      v = hlPhone() + '<div class="hlc">' + coin('ltm', '13cqw') + '</div>';
    } else if (K === 'tool') {
      v = '<div class="ph"><div class="scr"><span class="ic">' + (P.tool === 'ads' ? '🛡️' : '👆') + '</span></div></div>';
    } else {
      var af = P.sub === 'token' ? 'menu/mf27.png' : P.sub === 'coll' ? 'eve/badge.webp' : P.sub === 'xp' ? 'hero/mf.webp' : P.img || 'hero/mf.webp';
      v = '<div class="ha"><i class="glow"></i><span class="art sh" style="--w:34cqw">' + img(af) + '</span></div>';
    }
    /* the big line under the art */
    if (K === 'sbc') x = '<b class="num" ' + bigText(P.player) + '>' + esc(P.player) + '</b><span class="u">SBC card bundle</span>';
    else if (K === 'potmc') x = counter(P.rating, '', '', 'num') + '<span class="u">' + esc(P.player) + ' · World POTM</span>';
    else if (K === 'deal') x = '<b class="num" ' + bigText(P.tier) + '>' + esc(P.tier) + '</b><span class="u">' + esc({ xmas: 'New Year deal', potm: 'World POTM deal', starter: 'Starter deal', sbund: 'Starter bundle', xmasb: 'New Year bundle', eve: 'Christmas Day deal' }[P.fam]) + '</span>';
    else if (K === 'unl') x = '<b class="num" style="--fs:24cqw">∞</b><span class="u">Unlimited bundle</span>';
    else if (K === 'hl') x = (P.pass && !/Unlimited/i.test(P.pass) ? '<b class="num" ' + bigText(P.pass + ' pass') + '>' + esc(P.pass) + ' pass</b>' : '<b class="num" style="--fs:24cqw">∞</b>') + '<span class="u">Unlimited LTM Points · app for ' + esc(P.os) + '</span>';
    else if (K === 'tool') x = '<b class="num" ' + bigText(P.short) + '>' + esc(P.short.replace(/^(iOS|Android)\s+/, '')) + '</b><span class="u">' + esc(/^iOS/.test(P.short) ? 'For iPhone & iPad' : 'For Android') + '</span>';
    else if (K === 'misc' && P.pct) x = counter(P.pct, '', '%') + '<span class="u">' + esc(P.unit) + '</span>';
    else if (K === 'packs' && P.creator) x = '<b class="num" ' + bigText('Pack Creator') + '>Pack Creator</b><span class="u">Build your own packs</span>';
    else if (K === 'packs' && P.pct) x = counter(P.pct, '', '%') + '<span class="u">World POTM packs</span>';
    else if (K === 'packs' && P.rating) x = counter(P.rating, '', '+') + '<span class="u">' + esc(P.short.replace(/^\d+\+\s*/, '')) + '</span>';
    else if (P.unl && UNIT[K]) x = '<b class="num" style="--fs:24cqw">∞</b><span class="u">Unlimited ' + esc(UNIT[K]) + '</span>';
    else if (P.v) { var s = (P.x ? 'x' : '') + fmt(P.v); x = '<b class="num" ' + bigText(s) + ' data-n="' + P.v + '" data-pre="' + (P.x ? 'x' : '') + '" data-suf="">' + (P.x ? 'x' : '') + '0</b><span class="u">' + esc(UNIT[K] || P.short.replace(/^[\dx.,KM]+\s*/i, '')) + '</span>'; }
    else x = '<b class="num" ' + bigText(P.short) + '>' + esc(P.short) + '</b><span class="u">MadFut 27</span>';
    var rays = '<div class="rays" style="--r:' + rgba(P.th[0], .14) + '"></div><div class="ring"></div>';
    if (P.fam === 'eve') { var sn = ''; for (var q0 = 0; q0 < 22; q0++) sn += '<i style="--x:' + (R() * 98).toFixed(1) + '%;--z:' + (.5 + R() * 1.1).toFixed(2) + 'cqw;--d:' + (4 + R() * 5).toFixed(2) + 's;--dl:' + (-R() * 9).toFixed(2) + 's"></i>'; rays += '<div class="snw">' + sn + '</div>'; }
    return slide('hero', P.fam === 'eve' ? 'Christmas Day' : P.evo ? 'Evo deal' : 'MadFut 27', rays + price + '<div class="hv">' + v + '</div><div class="hx">' + x + '</div>');
  }

  function feature(P, R) {
    var K = P.kind, c = CARDS.slice().sort(function () { return R() - .5; });
    if (K === 'coins') {
      var q = ''; for (var i = 0; i < 3; i++) q += '<div class="q" style="--dl:' + (i * .35) + 's">' + img(c[i]) + coin('coins') + '<span class="sl">QUICK SELL</span></div>';
      return slide('ft', 'How it works', head('Cards in, <em>coins out</em>', 'We trade you cards, you quick-sell them and the coins land in your club.') + '<div class="bal">' + coin('coins') + counter(P.v || 1e6, '', '', 'n') + '</div><div class="sc"><div class="qs">' + q + '</div></div>');
    }
    if (K === 'bot') {
      var cols = '<div class="col"><small>YOU GIVE</small><div class="row"><i class="hx2">+</i><i class="hx2">+</i><i class="hx2">+</i></div></div><span class="ar">⇄</span><div class="col"><small>YOU GET</small><div class="row">' +
        [0, 1, 2].map(function (i) { return '<span class="cd" style="--dl:' + (i * .25) + 's">' + img(c[i]) + '</span>'; }).join('') + '</div></div>';
      return slide('ft', 'Bot trades', head('Any 3 cards, <em>every trade</em>', 'Ask the bot for any 3 cards you want, on every trade.') + '<div class="sc"><div><div class="tw"><div class="cols">' + cols + '</div><div class="ok"><span class="a">Accept trade</span><span class="b">✓ Trade accepted</span></div></div><div class="left">Trades on your account: <b>' + (P.v ? fmt(P.v) : 'lots') + '</b></div></div></div>');
    }
    if (K === 'ltm') return slide('ft', 'LTM points', head('Unlock the <em>LTM players</em>', 'Your points go straight to your account, ready to spend on limited-time players.') + '<div class="sc"><div class="lu"><div class="c">' + img(c[0]) + '<span class="q">?</span></div><div class="bar"><i></i></div><span class="stamp" style="top:18cqw">UNLOCKED</span></div></div>');
    if (K === 'packs' && P.creator) {
      var opts = [['pack-gold.jpg', 'Gold'], ['pack-85.jpg', '85+'], ['hero/pack.webp', 'Special']];
      return slide('ft', 'Pack Creator', head('Build your <em>own pack</em>', 'Pick the packs you want and how many cards go in each one.') +
        '<div class="sc"><div class="pcb"><small>1 · Choose your pack</small><div class="po3">' + opts.map(function (o, i) { return '<span class="o" style="--dl:' + (i * 1.5) + 's">' + img(o[0]) + '<em>' + o[1] + '</em></span>'; }).join('') + '</div>' +
        '<small>2 · Cards per pack</small><div class="stp"><span class="bt">−</span><span class="nw"><span class="st2"><b>1</b><b>2</b><b>3</b><b>4</b><b>5</b><b>6</b></span></span><span class="bt on">+</span></div></div></div>');
    }
    if (K === 'packs') {
      var r = P.rating || (P.pct ? 90 + Math.round(P.pct / 25) : 86 + Math.floor(R() * 10)), a = packArt(P), lb = packLabel(P);
      var hh = P.rating ? 'Every card <em>' + P.rating + '+ rated</em>' : P.pct ? 'POTM chance: <em>' + P.pct + '%</em>' : 'Open them <em>yourself</em>';
      return slide('ft', 'Pack opening', head(hh, P.v > 1 ? fmt(P.v) + ' packs land in your club, ready to open.' : 'Your packs land in your club, ready to open.') + '<div class="sc"><div class="po"><i class="fx"></i><span class="pk">' + img(a) + (lb ? '<span class="lb">' + lb + '</span>' : '') + '</span><span class="wk">' + img(P.potm ? 'card-potm.webp' : c[0]) + '<b>' + r + '</b></span></div></div>');
    }
    if (K === 'coc') {
      var names = ['Mbappé', 'Yamal', 'Kane', 'Bellingham', 'Vinícius'], nm = names[Math.floor(R() * names.length)];
      var rows = [nm, nm + ' (Icon)', nm + ' (TOTW)'].map(function (x, i) { return '<div class="' + (i === 0 ? 'hit' : '') + '" style="--dl:' + (i * .12) + 's">' + img(c[i]) + esc(x) + '<em>' + (i === 0 ? '✓' : '+') + '</em></div>'; }).join('');
      return slide('ft', 'You choose', head('You pick <em>every card</em>', 'Tell us the players you want and we send them to your club.') + '<div class="sc"><div class="pick"><div class="srch"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg><span class="ty" style="--n:' + nm.length + '">' + esc(nm) + '</span></div><div class="res">' + rows + '</div></div></div>');
    }
    if (K === 'season') {
      var nd = [['coins', 'COINS'], ['packs', 'PACKS'], ['bot', 'BOT TRADES'], ['coc', 'CARDS']];
      var h = nd.map(function (x, i) { return '<span class="nd" style="--x:' + (10 + i * 26.6) + '%;--dl:' + (i * 1.1 + .4) + 's">' + (x[0] === 'coins' ? coin('coins') : img(itemArt(x[0]))) + '<small>' + x[1] + '</small></span>'; }).join('');
      return slide('ft', 'Season pass', head('Every reward, <em>one pass</em>', 'Coins, packs, bot trades and cards of your choice, all together.') + '<div class="sc"><div class="trk"><div class="ln"><i></i></div>' + h + '</div></div>');
    }
    if (K === 'sbc') {
      var pos = [[50, 85], [18, 66], [39, 68], [61, 68], [82, 66], [26, 42], [50, 46], [74, 42], [22, 18], [50, 16], [78, 18]];
      var sl = pos.map(function (p, i) { return '<span class="sl" style="--x:' + p[0] + '%;--y:' + p[1] + '%;--dl:' + (i * .28).toFixed(2) + 's">' + img(c[i % c.length]) + '</span>'; }).join('');
      return slide('ft', 'SBC', head('Every card for the <em>' + esc(P.player) + '</em> SBC', 'Hand it in and the reward is yours.') + '<div class="sc"><div class="sq">' + sl + '<div class="rw"><span class="art">' + img(P.img || 'card-sp.webp') + '</span></div><span class="stamp">SBC DONE</span></div></div>');
    }
    if (K === 'potmc') return slide('ft', 'World POTM', head('Straight into <em>your club</em>', 'Needs a backup &amp; restore of your MadFut account.') + '<div class="sc"><div class="lu"><div class="c" style="width:30cqw">' + img(P.img || 'card-potm.webp') + '</div><div class="bar"><i></i></div><span class="stamp" style="top:20cqw">IN YOUR CLUB</span></div></div>');
    if (K === 'deal') {
      var g = P.items.slice(0, 6).map(function (it, i) { return '<div class="it" style="--dl:' + (i * .12 + .2).toFixed(2) + 's"><div class="ic">' + itemIcon(it.t, it.l) + '</div><b' + fitAmt(it.a, Math.min(6, P.items.length)) + '>' + esc(it.a) + '</b><span>' + esc(P.fam === 'eve' ? it.l.replace(/^Cards Of Your Choice$/i, 'Cards you pick').replace(/^Icon Mystery Boxes$/i, 'Icon boxes') : it.l) + '</span></div>'; }).join('');
      return slide('ft', 'In the box', head('Everything in <em>one box</em>', P.items.length ? P.items.length + ' things for one price.' : 'One price, everything in it.') + '<div class="inc n' + Math.max(1, Math.min(6, P.items.length)) + '">' + g + '</div>');
    }
    if (K === 'unl') {
      var u = P.items.slice(0, 2).map(function (it) { return '<div class="mt"><div class="ic">' + (it.t === 'coins' || it.t === 'ltm' ? coin(it.t) : img(itemArt(it.t, it.l))) + '</div>' + counter(9999999, '', '', 'n') + '<span>' + esc(it.l) + '</span><span class="rf">↻ NEVER RUNS OUT</span></div>'; }).join('');
      return slide('ft', 'Unlimited', head('The <em>maximum</em> amount', 'You get the full cap. The exact number is in the description.') + '<div class="sc"><div class="inf"><div class="meter">' + u + '</div></div></div>');
    }
    if (K === 'hl') return slide('ft', 'How the app works', head('It tells you <em>Higher or Lower</em>', 'Play Higher or Lower in MadFut 27 and the app shows the right answer on top of your screen.') +
      '<div class="sc"><div class="tools">' + hlPhone() + '<div class="tcnt">' + counter(300000, '', '', 'n') + '<span>LTM Points<br>in 20 minutes</span></div></div></div>');
    if (K === 'tool') {
      var scr = P.tool === 'ads' ? [0, 1, 2].map(function (i) { return '<span class="ad" style="--y:' + (14 + i * 13) + 'cqw;--dl:' + (i * .4) + 's">AD</span>'; }).join('') : [0, 1, 2].map(function (i) { return '<i class="tp" style="--dl:' + (i * .17) + 's"></i>'; }).join('');
      return slide('ft', P.tool === 'ads' ? 'Ad-blocker' : 'Auto-clicker', head(P.tool === 'ads' ? 'MadFut, <em>without the ads</em>' : 'Thousands of cards, <em>on autopilot</em>', P.tool === 'ads' ? 'Play and open packs with no ads in the way.' : 'It taps for you, so you can get thousands of cards right away.') +
        '<div class="sc"><div class="tools"><div class="ph"><div class="scr">' + scr + '</div></div><div class="tcnt">' + counter(P.tool === 'ads' ? 999 : 5000, '', '+', 'n') + '<span>' + (P.tool === 'ads' ? 'Ads blocked' : 'Taps done') + '</span></div></div></div>');
    }
    /* tokens, collection, XP, single card types: a collection that fills up */
    var cells = ''; for (var j = 0; j < 10; j++) cells += '<i style="--im:url(' + art(P.sub === 'cards' ? itemArt('cards', P.short) : c[j % c.length]) + ');--dl:' + (j * .3).toFixed(2) + 's"></i>';
    return slide('ft', 'Your club', head(P.sub === 'coll' ? 'Your collection, <em>100% done</em>' : P.sub === 'xp' ? 'Level up <em>instantly</em>' : P.sub === 'token' ? 'Tokens for <em>everything</em>' : 'Fill your <em>club</em>', 'Delivered straight to your MadFut 27 account.') + '<div class="sc"><div><div class="cg">' + cells + '</div>' + (P.sub === 'coll' ? '<div class="pct">' + counter(100, '', '%', 'n') + '</div>' : '') + '</div></div>');
  }

  function included(P) {
    var it = P.items; if (!it.length || P.kind === 'deal') return '';
    var g = it.map(function (x, i) { var n = amtNum(x.a), pre = /^x/i.test(x.a) ? 'x' : ''; var isN = n && /^[x\d]/i.test(x.a) && !/[KM]$/i.test(x.a.trim());
      return '<div class="it" style="--dl:' + (i * .12 + .15).toFixed(2) + 's"><div class="ic">' + itemIcon(x.t, x.l) + '</div>' + (isN ? counter(n, pre, '', '').replace('<b ', '<b' + fitAmt(pre + fmt(n), it.length) + ' ') : '<b' + fitAmt(x.a, it.length) + '>' + esc(x.a) + '</b>') + '<span>' + esc(x.l) + '</span></div>'; }).join('');
    return slide('inc', 'What you get', head('What you <em>get</em>', it.length > 1 ? it.length + ' things in this bundle' : 'Added to your MadFut 27 account') + '<div class="inc n' + Math.min(6, it.length) + '">' + g + '</div>');
  }

  var HLP = [['1 Day', '£7.50'], ['1 Week', '£20'], ['1 Month', '£35'], ['Unlimited', '£50']];
  function value(P) {
    if (P.kind === 'hl') {
      var at = -1; HLP.forEach(function (x, i) { if (P.pass && x[0].toLowerCase() === P.pass.toLowerCase()) at = i; }); if (at < 0) at = 2;
      var b = HLP.map(function (x, i) { return '<div class="b' + (i === at ? ' me' : '') + '" style="--h:' + (22 + i * 24) + '%;--dl:' + (i * .1).toFixed(2) + 's">' + (i === at ? '<em>' + (P.pass ? 'THIS ONE' : 'POPULAR') + '</em>' : '') + '<strong>' + x[1] + '</strong><i></i><span>' + x[0] + '</span></div>'; }).join('');
      return slide('val', 'Pick your pass', head('Pick your <em>pass</em>', 'Four passes: 1 day, 1 week, 1 month or unlimited.') + '<div class="lad hlad">' + b + '</div>');
    }
    if (P.kind === 'deal' && TIERS[P.fam]) {
      var t = TIERS[P.fam], at = t.indexOf(P.tier); if (at < 0) return '';
      var b = t.map(function (x, i) { return '<div class="b' + (i === at ? ' me' : '') + '" style="--h:' + (18 + i * 72 / (t.length - 1)).toFixed(0) + '%;--dl:' + (i * .07).toFixed(2) + 's">' + (i === at ? '<em>THIS ONE</em>' : '') + '<i></i><span>' + esc(P.fam === 'sbund' ? x.slice(0, 3) : x) + '</span></div>'; }).join('');
      return slide('val', 'Pick your tier', head('The bigger the tier, <em>the more you get</em>', 'There are ' + t.length + ' tiers. This one is ' + esc(P.tier) + '.') + '<div class="lad">' + b + '</div>');
    }
    var pr = parseFloat(String(P.price).replace(/[^\d.]/g, ''));
    if (!pr || !P.v || !UNIT[P.kind] || P.kind === 'season') return '';
    var cur = (String(P.price).match(/[£€$]/) || ['£'])[0], per = pr / P.v, unit = { coins: 'coin', ltm: 'point', bot: 'trade', coc: 'card', packs: 'pack' }[P.kind], lab = 'each ' + unit;
    if (per < 0.01) { var k = per * 1e6 >= 0.01 && P.v >= 1e6 ? 1e6 : 1e3; per = pr / (P.v / k); lab = 'per ' + (k === 1e6 ? '1M' : '1K') + ' ' + unit + 's'; }
    var dec = per < 0.1 ? 3 : 2;
    return slide('val', 'Value', head('Here\u2019s the <em>maths</em>', 'What you pay for each one.') +
      '<div class="eq"><div class="ln2"><div class="bx" style="--dl:.1s"><b>' + esc(P.price) + '</b><span>You pay</span></div><span class="op" style="--dl:.25s">÷</span><div class="bx" style="--dl:.4s"><b>' + (P.x ? 'x' : '') + fmt(P.v) + '</b><span>' + esc(UNIT[P.kind]) + '</span></div></div>' +
      '<span class="op" style="--dl:.6s">=</span><div class="res2" style="--dl:.75s"><b data-n="' + per.toFixed(dec) + '" data-pre="' + cur + '" data-suf="" data-dec="' + dec + '">' + cur + '0</b><span>' + esc(lab) + '</span></div></div>');
  }

  function checks(P) {
    var plat = /^iOS/.test(P.short) ? 'iPhone & iPad' : 'Android', L, h;
    if (P.kind === 'packs' && P.creator) { h = 'Make it <em>yours</em>'; L = ['Choose which packs you want', 'Pick how many cards go in each pack', 'Packs added straight to your club']; }
    else if (P.kind === 'packs') { h = 'Inside the <em>packs</em>'; L = [P.pct ? P.pct + '% World POTM packs' : P.rating ? 'Every card rated ' + P.rating + '+' : P.short.replace(/\s*Packs?$/i, '') + ' cards inside', 'Packs added straight to your club', 'Open them whenever you like']; }
    else if (P.kind === 'sbc') { h = 'Ready to <em>hand in</em>'; L = ['Every card the ' + P.player + ' SBC asks for', 'Sent straight to your club', 'Hand it in and claim ' + P.player]; }
    else if (P.kind === 'potmc') { h = 'Good to <em>know</em>'; L = [P.player + ' ' + P.rating + ' World POTM card', 'Added with a backup & restore of your account', 'Help on Discord if you get stuck']; }
    else if (P.kind === 'hl') { h = 'It\u2019s an <em>app</em>'; L = ['An app for your phone, not points sent to you', 'Works on iPhone & Android: pick yours below', 'Up to 300K LTM Points in 20 minutes', 'Easy install guide included']; }
    else if (P.kind === 'tool') { h = 'Good to <em>know</em>'; L = P.tool === 'ads' ? ['Blocks the ads in MadFut 27', 'Made for ' + plat, 'Help on Discord if you get stuck'] : ['Taps for you, non-stop', 'Get thousands of cards right away', 'Made for ' + plat]; }
    else { h = 'Good to <em>know</em>'; L = [P.short, 'Delivered to your MadFut 27 account', 'Help on Discord, WhatsApp & Instagram']; }
    return slide('chk', 'Good to know', head(h) + '<div class="ck">' + L.map(function (x, i) { return '<div class="r" style="--dl:' + (i * .35 + .3).toFixed(2) + 's"><i>✓</i><span>' + esc(x) + '</span></div>'; }).join('') + '</div>');
  }
  function photo(P) {
    if (!P.photo) return '';
    return '<div class="s ph0' + (P.fam === 'eve' ? ' eve' : '') + '" data-k="photo"><img class="pf" alt="' + esc(P.name) + '" decoding="async" src="' + esc(P.photo) + '">' +
      '<button type="button" class="hint" aria-label="See more pictures"><span class="tch">Swipe to see more</span><span class="msc">See more</span><i class="cv"><b>›</b><b>›</b><b>›</b></i></button></div>';
  }
  var IC = {
    bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    bolt: '<svg viewBox="0 0 24 24"><path d="M13 3L5 14h6l-1 7 8-11h-6l1-7z"/></svg>'
  };
  function how(P) {
    if (P.kind === 'hl') { var st0 = [['bag', 'Pick your phone', 'Choose iPhone or Android, then check out.'], ['lock', 'Get the app', 'We send you the app and an easy install guide.'], ['bolt', 'Install & farm', 'Open MadFut, play Higher or Lower, farm LTM.']];
      return slide('how', 'How it works', head('Three steps, <em>that\u2019s it</em>') + '<div class="hw">' + st0.map(function (s, i) { return '<div class="st" style="--dl:' + (i * .15 + .1) + 's;--dl2:' + (i * 1.3 + .6) + 's"><span class="ic">' + IC[s[0]] + '<em>' + (i + 1) + '</em></span><div><b>' + esc(s[1]) + '</b><span>' + esc(s[2]) + '</span></div></div>'; }).join('') + '</div>'); }
    var last = P.kind === 'potmc' ? ['Back up & restore', 'The card is added to your account.'] : P.kind === 'coc' ? ['Tell us your players', 'We send the cards you picked to your club.'] : ['Delivered to your club', 'Straight to your MadFut 27 account.'];
    var st = [['bag', 'Add to bag', 'Pick your amount and check out.'], ['lock', 'Pay securely', 'Safe, encrypted checkout.'], ['bolt', last[0], last[1]]];
    return slide('how', 'How it works', head('Three steps, <em>that\u2019s it</em>') + '<div class="hw">' + st.map(function (s, i) { return '<div class="st" style="--dl:' + (i * .15 + .1) + 's;--dl2:' + (i * 1.3 + .6) + 's"><span class="ic">' + IC[s[0]] + '<em>' + (i + 1) + '</em></span><div><b>' + esc(s[1]) + '</b><span>' + esc(s[2]) + '</span></div></div>'; }).join('') + '</div>');
  }
  function speed() {
    return slide('spd', 'Delivery', head('Automatic <em>delivery</em>', 'Every order is delivered automatically.') +
      '<div class="sp"><div class="clk"><svg viewBox="0 0 100 100"><defs><linearGradient id="mfgGr2"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#f3a648"/></linearGradient></defs><circle class="bg2" cx="50" cy="50" r="45"/><circle class="fg" cx="50" cy="50" r="45"/></svg><span class="bolt"><i></i></span></div>' +
      '<div class="pills"><span style="--dl:.2s">🤖 Automatic</span><span style="--dl:.32s">⚡ Instant</span><span style="--dl:.44s">🔒 Secure checkout</span></div></div>');
  }
  function trust() {
    return slide('tr', 'Trusted', '<div class="tr2"><span class="lbl" style="margin-bottom:-1cqw">Trusted by the community</span>' + counter(43500, '', '+', 'big2') + '<span class="lbl">orders delivered</span><div class="stars">' +
      [0, 1, 2, 3, 4].map(function (i) { return '<i style="--dl:' + (1.2 + i * .15).toFixed(2) + 's"></i>'; }).join('') + '</div><div class="pills"><span style="--dl:1.9s">💬 Help on Discord, WhatsApp &amp; Instagram</span></div></div>');
  }

  /* ---------- counters ---------- */
  function runCounters(s) {
    [].forEach.call(s.querySelectorAll('[data-n]'), function (el) {
      var to = parseFloat(el.getAttribute('data-n')), pre = el.getAttribute('data-pre') || '', suf = el.getAttribute('data-suf') || '', dec = +(el.getAttribute('data-dec') || 0);
      var fixed = el.closest('.res2'), dur = to > 1e6 ? 2200 : 1600, from = fixed ? to * 40 : 0, t0 = 0, delay = el.closest('.it') ? 300 : el.closest('.res2') ? 800 : 150;
      if (el.closest('.mt')) { /* unlimited: keeps climbing */ var n = 0; el.__mfI = setInterval(function () { if (!s.classList.contains('on')) return clearInterval(el.__mfI); n += 1 + Math.floor(Math.random() * 97); el.textContent = fmt(n); }, 60); return; }
      function f(ts) {
        if (!s.classList.contains('on')) return;
        if (!t0) t0 = ts + delay; var p = Math.max(0, Math.min(1, (ts - t0) / dur)), e = 1 - Math.pow(1 - p, 4), val = from + (to - from) * e;
        el.textContent = pre + (dec ? val.toFixed(dec) : fmt(val)) + suf;
        if (p < 1) requestAnimationFrame(f);
      }
      requestAnimationFrame(f);
    });
  }

  /* ---------- the gallery ---------- */
  var G = { id: '', el: null, io: null };
  function build(P) {
    var R = seed(P.id), th = TH[P.kind === 'deal' ? (P.fam === 'xmasb' ? 'xmas' : P.fam === 'sbund' ? 'starter' : P.fam) : P.evo ? 'evo' : P.kind === 'potmc' ? 'potm' : P.kind] || TH.misc;
    if (P.kind === 'packs' && P.potm) th = TH.potm;
    P.th = th;
    var sl = [hero(P, R), feature(P, R), included(P), value(P)].filter(Boolean);
    if (P.fam === 'eve') sl.splice(1, 0, feature(Object.assign({}, P, { kind: 'misc', sub: 'coll' }), R));
    if (sl.length < 3 || P.kind === 'hl') sl.push(checks(P));
    sl = sl.concat([how(P), speed(), trust()]);
    var ph = photo(P); if (ph) sl.unshift(ph);
    var el = document.createElement('div'); el.id = 'mfg'; el.setAttribute('data-pid', P.id); el.setAttribute('role', 'region'); el.setAttribute('aria-label', P.name + ' pictures');
    el.style.cssText = '--a1:' + th[0] + ';--a2:' + th[1] + ';--t1:' + rgba(th[0], .32) + ';--t2:' + rgba(th[1], .28) + ';--g:' + rgba(th[0], .22);
    el.innerHTML = '<div class="wrap"><i class="gw"><i></i></i><i class="gr"><i></i></i><div class="tr">' + sl.join('') + '</div><button class="nav l" type="button" aria-label="Previous picture">‹</button><button class="nav r" type="button" aria-label="Next picture">›</button></div><div class="dots">' + sl.map(function (_, i) { return '<button type="button" aria-label="Picture ' + (i + 1) + '"></button>'; }).join('') + '</div>';
    var tr = el.querySelector('.tr'), ss = [].slice.call(tr.children), dots = [].slice.call(el.querySelectorAll('.dots button')), cur = -1;
    function go(i) { tr.scrollTo({ left: i * tr.clientWidth, behavior: 'smooth' }); }
    function act(i) {
      if (i === cur) return; cur = i;
      ss.forEach(function (s, k) { if (k !== i) s.classList.remove('on'); });
      var s = ss[i]; s.classList.remove('on'); void s.offsetWidth; s.classList.add('on'); runCounters(s);
      [].forEach.call(tr.querySelectorAll('svg'), function (g) { if (g.pauseAnimations) { if (s.contains(g)) g.unpauseAnimations(); else g.pauseAnimations(); } });
      dots.forEach(function (d, k) { d.classList.toggle('on', k === i); });
      if (i > 0) el.classList.add('seen');
      el.querySelector('.nav.l').disabled = i === 0; el.querySelector('.nav.r').disabled = i === ss.length - 1;
    }
    var raf = 0; tr.addEventListener('scroll', function () { if (raf) return; raf = requestAnimationFrame(function () { raf = 0; act(Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth))); }); }, { passive: true });
    dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); }); });
    el.querySelector('.nav.l').addEventListener('click', function () { go(Math.max(0, cur - 1)); });
    el.querySelector('.nav.r').addEventListener('click', function () { go(Math.min(ss.length - 1, cur + 1)); });
    tr.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') go(Math.min(ss.length - 1, cur + 1)); if (e.key === 'ArrowLeft') go(Math.max(0, cur - 1)); });
    tr.tabIndex = 0;
    var hb = el.querySelector('.hint'); if (hb) hb.addEventListener('click', function () { go(1); });
    /* one gentle peek at the next picture, so people see there is more */
    var nud = setTimeout(function () { if (cur === 0 && !el.classList.contains('seen') && tr.isConnected) { tr.scrollTo({ left: tr.clientWidth * .16, behavior: 'smooth' }); setTimeout(function () { if (cur === 0) tr.scrollTo({ left: 0, behavior: 'smooth' }); }, 520); } }, 1800);
    ['touchstart', 'pointerdown', 'wheel'].forEach(function (ev) { tr.addEventListener(ev, function () { clearTimeout(nud); }, { passive: true }); });
    /* stop all motion while the gallery is off screen */
    if (window.IntersectionObserver) { if (G.io) G.io.disconnect(); G.io = new IntersectionObserver(function (en) { en.forEach(function (x) { el.classList.toggle('paused', !x.isIntersecting); }); }); G.io.observe(el); }
    setTimeout(function () { act(0); }, 30);
    return el;
  }

  function tick() {
    if (window.__mfGalPreview) return;
    var pg = document.querySelector('.ec-store__product-page'), m = location.pathname.match(/-p(\d+)(?:\/|$)/);
    var cur = document.getElementById('mfg');
    if (!pg || !m) { D.classList.remove('mfg-on'); if (cur) cur.remove(); G.id = ''; return; }
    var gal = pg.querySelector('.details-gallery'), t = pg.querySelector('.product-details__product-title');
    if (!gal || !t) return;
    var id = m[1];
    if (cur && cur.getAttribute('data-pid') === id && gal.contains(cur)) {
      /* contents tiles can arrive a moment after the page: rebuild once when they do */
      if (!G.hadItems && document.querySelector('.ec-store__product-page .mfdz-it') && Date.now() - G.t < 5000) { G.hadItems = 1; cur.remove(); } else return;
    }
    var P = parse(t.textContent.trim()); P.id = id;
    D.classList.toggle('mfg-skip', P.kind === 'skip');
    if (P.kind === 'skip') { D.classList.remove('mfg-on'); if (cur) cur.remove(); return; }
    var pe = pg.querySelector('.details-product-price__value'); P.price = pe ? pe.textContent.trim() : '';
    var gi = pg.querySelector('.details-gallery__image img'); P.img = gi ? (gi.currentSrc || gi.src || '') : '';
    P.photo = '';
    if (gi) { var best = 0; (gi.getAttribute('srcset') || '').split(',').forEach(function (c) { var m2 = c.trim().split(/\s+/), w = parseFloat(m2[1]) || 1; if (m2[0] && w > best && /^https?:/.test(m2[0])) { best = w; P.photo = m2[0]; } }); if (!P.photo && /^https?:/.test(P.img)) P.photo = P.img; }
    if (!P.photo && Date.now() - (G.wait || Date.now()) > 900) { var og = document.querySelector('meta[property="og:image"]'); if (og && /^https?:/.test(og.content || '') && !/logo/i.test(og.content)) P.photo = og.content; }
    if (!P.photo && Date.now() - (G.wait || (G.wait = Date.now())) < 1500) return;
    if (!/^https?:/.test(P.img) || !(P.kind === 'sbc' || P.kind === 'potmc')) P.img = '';
    if ((P.kind === 'sbc' || P.kind === 'potmc') && !P.img && Date.now() - (G.wait || (G.wait = Date.now())) < 1500) return;
    P.items = items(P);
    if (G.id !== id) { G.id = id; G.t = Date.now(); G.hadItems = !!document.querySelector('.ec-store__product-page .mfdz-it'); G.wait = 0; }
    if (cur) cur.remove();
    var el = build(P);
    gal.insertBefore(el, gal.firstChild);
    D.classList.add('mfg-on');
  }
  window.__mfGalTick = tick;
  window.__mfGalApi = { parse: parse, build: build };
  D.classList.add('mfg-ready'); D.classList.remove('mfg-wait');
  tick();
  setInterval(tick, 250);
  /* react straight away when Ecwid opens another product */
  (function hook(n) { if (window.Ecwid && Ecwid.OnPageLoaded) { Ecwid.OnPageLoaded.add(function () { setTimeout(tick, 0); setTimeout(tick, 120); }); } else if (n < 40) setTimeout(function () { hook(n + 1); }, 250); })(0);
})();
