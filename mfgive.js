/* MadFutShop on-demand piece mfgive.js: giveaway.js (loaded by lazy.js) */
/* ==== giveaway.js ==== */
try {
(window.__mfRun || function (n, f) { f(); })('giveaway.js', function () {
(function (setInterval) {
/* Giveaways page (/mfminigames, later /giveaways). Loaded by lazy.js only when the giveaway is on (window.__mfGV).
   Entries are worked out on the server (giveaway-code.gs): 1 for joining, 1 per 100 packs opened, 1 per £10 spent. */
(function () {
  if (window.__mfGive) return;
  var GV = window.__mfGV || {}, TEST = !GV.live;
  var API = 'https://script.google.com/macros/s/AKfycbwW25Fz5r9Ywy0gLT3bxVHr2nO24osyCNZ5t5a-grEmX9FQ9h-SwcohUlLLR1L6gX8a/exec';
  var END = Date.parse('2026-12-25T00:00:00Z'), CDN = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@3fa891e/';
  var S = { d: null, err: '', busy: '' }, el = null, shown = 0;
  var PASS = [['1 Week', 20, 884395422], ['1 Month', 35, 884395423], ['Unlimited', 50, 884395424]];
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k) || ''; localStorage.setItem(k, v); } catch (e) {} return ''; }
  function pid() { var p = ls('mfp_pid'); if (!p) { p = (Date.now().toString(36) + Math.random().toString(36).slice(2, 10)).slice(0, 20); ls('mfp_pid', p); } return p; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function num(n) { return (+n || 0).toLocaleString('en-GB'); }
  function gbp(n) { n = +n || 0; return '£' + (n % 1 ? n.toFixed(2) : n); }
  function s(n, w) { return num(n) + ' ' + w + (n === 1 ? '' : /y$/.test(w) ? '' : 's'); }
  function ent(n) { return num(n) + (n === 1 ? ' entry' : ' entries'); }
  function clean(v) { return String(v || '').trim().replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/[\/?#].*$/, '').replace(/^@+/, '').replace(/\s+/g, '').toLowerCase(); }
  var ERR = {
    name: 'Use your real Instagram or Discord name: letters, numbers, full stops and underscores.',
    taken: 'That name has already entered. Open this page on the phone you entered with, or tap Need help.',
    closed: 'Entries have closed. Winners are picked on Christmas Day.',
    busy: 'Lots of people are entering right now. Tap it again.',
    order: 'We can\'t find that order. Check the order number and the email you used at checkout.',
    unpaid: 'That order isn\'t paid yet. Try again once the payment has gone through.',
    old: 'Only orders from 23 December onwards count.',
    used: 'That order has already been added by someone else.', already: 'That order is already in your total.',
    join: 'Enter the giveaway first, then add your order.', slow: 'Too many tries. Have another go in an hour.',
    net: 'That didn\'t go through. Check your connection and try again.'
  };
  function call(q) {
    var c = window.AbortController ? new AbortController() : null, t = setTimeout(function () { if (c) c.abort(); }, 20000);
    return fetch(API + '?' + q + '&pid=' + encodeURIComponent(pid()) + (TEST ? '&gt=1' : '') + '&_=' + Date.now(), c ? { signal: c.signal } : {})
      .then(function (r) { return r.json(); }).then(function (d) { clearTimeout(t); if (!d || !d.ok) throw { err: (d && d.err) || 'net' }; return d; },
        function () { clearTimeout(t); throw { err: 'net' }; });
  }
  function load(n) {
    n = n || 0; if (!n && S.ld) return; S.ld = 1;
    call('gv=1').then(function (d) { S.ld = 0; S.d = d; S.fail = 0; paint(); }, function () {
      if (n < 3) return setTimeout(function () { load(n + 1); }, 1200 * (n + 1));   // Google drops the odd request: try again quietly first
      S.ld = 0; S.fail = 1; paint();
    });
  }

  var CSS = '#mfgv{--g1:#ffd76a;--g2:#ff8a3c;--mut:rgba(255,255,255,.7);position:relative;overflow:hidden;padding:clamp(36px,6vw,72px) 16px 96px;font-family:"Clash Display",system-ui,sans-serif;color:#fff;-webkit-text-fill-color:currentColor;text-align:left;background:radial-gradient(70% 420px at 50% 0,rgba(196,30,58,.42),transparent 75%),radial-gradient(40% 500px at 100% 60%,rgba(138,92,255,.18),transparent 70%),#0b0820}' +
    '#mfgv *{box-sizing:border-box}#mfgv p,#mfgv h1,#mfgv h2,#mfgv h3{margin:0!important}#mfgv .in{position:relative;max-width:760px;margin:0 auto}' +
    '#mfgv h1{font-size:clamp(38px,8.4vw,72px)!important;line-height:1!important;font-weight:700!important;letter-spacing:-.02em;color:#fff!important;text-align:center;text-wrap:balance}#mfgv h1 span{background:linear-gradient(90deg,var(--g1),var(--g2));-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}' +
    '#mfgv .sub{max-width:460px;margin:14px auto 0!important;text-align:center;font-size:17px!important;line-height:1.45!important;color:var(--mut)!important;text-wrap:balance}' +
    '#mfgv .cd{display:flex;justify-content:center;gap:8px;margin:24px 0 0;font-variant-numeric:tabular-nums}#mfgv .cd div{width:68px;padding:10px 0 9px;border-radius:14px;text-align:center;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)}#mfgv .cd b{display:block;font-size:27px;line-height:1;font-weight:700}#mfgv .cd small{display:block;margin-top:5px;font-size:12px;color:var(--mut)}' +
    '#mfgv .prz{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:34px}#mfgv .pz{position:relative;border-radius:22px;padding:0 12px 18px;text-align:center;background:linear-gradient(170deg,var(--c1),#120c2e 78%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}#mfgv .pz .snow{position:absolute;left:-2px;right:-2px;top:-9px;width:calc(100% + 4px);height:26px;display:block}' +
    '#mfgv .art{position:relative;height:clamp(150px,34vw,230px);display:flex;align-items:center;justify-content:center;padding-top:16px}#mfgv .art img{position:absolute;height:72%;width:auto;filter:drop-shadow(0 12px 18px rgba(0,0,0,.5))}#mfgv .art .l{transform:translateX(-34%) rotate(-9deg)}#mfgv .art .r{transform:translateX(34%) rotate(9deg)}#mfgv .art .m{height:82%;z-index:1}#mfgv .swap{position:absolute;left:50%;top:calc(50% + 8px);transform:translate(-50%,-50%);z-index:2;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,var(--g1),var(--g2));color:#1a1300;box-shadow:0 6px 18px rgba(0,0,0,.5)}#mfgv .swap svg{width:24px;height:24px}' +
    '#mfgv .pz h2,#mfgv .pz p{position:relative;z-index:2}#mfgv .pz h2{font-size:clamp(20px,5vw,30px)!important;line-height:1.05!important;font-weight:700!important;color:#fff!important}#mfgv .pz p{margin-top:6px!important;font-size:14px!important;color:var(--mut)!important}#mfgv .pz p.win{color:var(--g1)!important;font-weight:600}' +
    '#mfgv .tk{position:relative;margin-top:26px;color:#1d1400;background:linear-gradient(120deg,#ffe08a,#ffc24d 45%,#ff9f45);border-radius:20px;padding:22px 20px;-webkit-mask:radial-gradient(circle 12px at 0 50%,#0000 98%,#000) left/51% 100% no-repeat,radial-gradient(circle 12px at 100% 50%,#0000 98%,#000) right/51% 100% no-repeat;mask:radial-gradient(circle 12px at 0 50%,#0000 98%,#000) left/51% 100% no-repeat,radial-gradient(circle 12px at 100% 50%,#0000 98%,#000) right/51% 100% no-repeat}' +
    '#mfgv .tk h3{font-size:22px!important;line-height:1.1!important;font-weight:700!important;color:#1d1400!important}#mfgv .tk .t{margin-top:4px!important;font-size:15px!important;line-height:1.4!important;color:#4a3300!important}#mfgv .tk .row{display:flex;align-items:center;gap:18px;padding:0 8px}#mfgv .tk .n{font-size:clamp(58px,15vw,84px);line-height:.9;font-weight:700;letter-spacing:-.03em;font-variant-numeric:tabular-nums;color:#1d1400}#mfgv .tk .who{min-width:0}#mfgv .tk .who b{display:block;font-size:20px;font-weight:700;overflow:hidden;text-overflow:ellipsis}' +
    '#mfgv form{display:flex;gap:8px;margin-top:14px}#mfgv .f{position:relative;flex:1;min-width:0}#mfgv .f i{position:absolute;left:15px;top:50%;transform:translateY(-50%);font-style:normal;font-weight:600;color:#7a5a10;pointer-events:none}#mfgv input{width:100%;height:52px;border:0;border-radius:14px;padding:0 14px;font:500 16px "Clash Display",system-ui,sans-serif;color:#1d1400;-webkit-text-fill-color:#1d1400;background:#fff;outline:0;-webkit-appearance:none}#mfgv .tk input{padding-left:34px}#mfgv input:focus-visible,#mfgv button:focus-visible,#mfgv a:focus-visible,#mfgv summary:focus-visible{outline:3px solid #7ff3ff;outline-offset:2px}' +
    '#mfgv .b{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 20px;border:0;border-radius:14px;font:700 16px "Clash Display",system-ui,sans-serif;cursor:pointer;text-decoration:none!important;white-space:nowrap;transition:transform .15s,opacity .15s}#mfgv .ln .b{flex:none}#mfgv .b:active{transform:scale(.97)}#mfgv .b[disabled]{opacity:.6}#mfgv .b.dk{background:#1d1400;color:#ffe08a;-webkit-text-fill-color:#ffe08a}#mfgv .b.gd{background:linear-gradient(135deg,var(--g1),var(--g2));color:#1a1300!important;-webkit-text-fill-color:#1a1300}#mfgv .b.gh{background:rgba(255,255,255,.09);color:#fff!important;-webkit-text-fill-color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.18)}' +
    '#mfgv .er{margin-top:10px!important;font-size:14px!important;line-height:1.4!important;font-weight:600}#mfgv .tk .er{color:#8a0f1c!important}#mfgv .bx .er{color:#ff9aa5!important}#mfgv .bx .er.ok{color:#5ff0b4!important}' +
    '#mfgv .h{margin:40px 0 14px!important;font-size:26px!important;line-height:1.1!important;font-weight:700!important;color:#fff!important}#mfgv .bx{border-radius:20px;padding:18px;background:rgba(255,255,255,.055);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)}#mfgv .bx+.bx{margin-top:12px}' +
    '#mfgv .ln{display:flex;align-items:center;justify-content:space-between;gap:14px}#mfgv .ln h3{font-size:19px!important;line-height:1.2!important;font-weight:600!important;color:#fff!important}#mfgv .ln p{margin-top:4px!important;font-size:15px!important;line-height:1.35!important;color:var(--mut)!important}#mfgv .bar{height:10px;margin-top:15px;border-radius:9px;background:rgba(255,255,255,.1);overflow:hidden}#mfgv .bar i{display:block;height:100%;width:100%;border-radius:9px;transform-origin:0 50%;transform:scaleX(var(--v,0));transition:transform .8s cubic-bezier(.2,.8,.2,1);background:linear-gradient(90deg,var(--g1),var(--g2))}' +
    '#mfgv .ps{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:16px}#mfgv .ps a{display:block;padding:13px 6px 12px;border-radius:14px;text-align:center;text-decoration:none!important;color:#fff!important;-webkit-text-fill-color:#fff;background:rgba(138,92,255,.2);box-shadow:inset 0 0 0 1px rgba(160,125,255,.4)}#mfgv .ps b{display:block;font-size:16px;font-weight:600}#mfgv .ps span{display:block;margin-top:2px;font-size:14px;opacity:.75}#mfgv .ps em{display:block;margin-top:7px;font-style:normal;font-weight:700;font-size:14px;color:var(--g1);-webkit-text-fill-color:var(--g1)}' +
    '#mfgv details summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:17px;font-weight:600;min-height:28px}#mfgv details summary::-webkit-details-marker{display:none}#mfgv details summary::after{content:"";width:9px;height:9px;flex:none;margin-right:4px;border-right:2px solid;border-bottom:2px solid;transform:rotate(45deg) translate(-2px,-2px);transition:transform .2s}#mfgv details[open] summary::after{transform:rotate(225deg)}#mfgv details p,#mfgv details li{font-size:15px!important;line-height:1.5!important;color:var(--mut)!important}#mfgv details ul{margin:12px 0 0;padding:0 0 0 18px}#mfgv details li{margin:0 0 7px}#mfgv .of{flex-wrap:wrap}#mfgv .of input{flex:1 1 230px}#mfgv .of .b{flex:1 1 100%}' +
    '#mfgv .pv{margin:0 auto 20px;width:max-content;max-width:100%;padding:7px 14px;border-radius:10px;font-size:14px;font-weight:600;background:#7ff3ff;color:#06222a}' +
    '@media(max-width:480px){#mfgv .ln .b{padding:0 15px}#mfgv .ln h3{font-size:18px!important}#mfgv .cd div{width:64px}}@media(prefers-reduced-motion:reduce){#mfgv *{transition:none!important}}';
  var SNOW = '<svg class="snow" viewBox="0 0 300 26" preserveAspectRatio="none" aria-hidden="true"><path fill="#fff" d="M16 7H284Q298 7 299 15q-10 8 -20 0q-10.5 16 -21 0q-9 16 -18 0q-14 4 -28 0q-11.5 6 -23 0q-12 12 -24 0q-9.5 12 -19 0q-9 8 -18 0q-9 8 -18 0q-8.5 16 -17 0q-11.5 6 -23 0q-12.5 16 -25 0q-22 4 -44 0Q2 7 16 7z"/></svg>';
  var SWAP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h15l-4-4M20 15H5l4 4"/></svg>';

  function prize(k, name, c1, art) {
    var w = S.d && S.d.winners && S.d.winners[k];
    return '<div class="pz" style="--c1:' + c1 + '">' + SNOW + '<div class="art">' + art + '</div><h2>' + name + '</h2>' + (w ? '<p class="win">Won by ' + esc(w) + '</p>' : '<p>1 winner</p>') + '</div>';
  }
  function img(f, c) { return '<img class="' + c + '" alt="" src="' + CDN + f + '">'; }
  function shell() {
    return '<div class="in">' + (TEST ? '<div class="pv">Preview: only you can see this page</div>' : '') +
      '<h1>Christmas <span>Giveaways</span></h1><p class="sub">Free to enter. Winners picked on Christmas Day.</p>' +
      '<div class="cd" role="timer" aria-label="Time left to enter"><div><b data-u="d">-</b><small data-l>days</small></div><div><b data-u="h">-</b><small>hours</small></div><div><b data-u="m">-</b><small>mins</small></div><div><b data-u="s">-</b><small>secs</small></div></div>' +
      '<div class="prz"></div><div class="tk" aria-live="polite"></div><div class="mt"></div>' +
      '<h2 class="h">Good to know</h2>' +
      '<details class="bx od"><summary>Ordered on a different phone?</summary><p style="margin-top:12px!important">Orders you make on this phone are added by themselves, usually within 10 minutes. For any other order, add it here.</p>' +
        '<form class="of" data-f="order"><input name="o" autocomplete="off" autocapitalize="characters" placeholder="Order number, e.g. A7RW1" aria-label="Order number"><input name="em" type="email" autocomplete="email" placeholder="Email on that order" aria-label="Email on that order"><button class="b gd">Add order</button></form><p class="er oe" role="status" hidden></p></details>' +
      '<details class="bx"><summary>Giveaway rules</summary><ul><li>Free to enter, no purchase needed. An entry from packs is worth exactly the same as an entry from an order.</li><li>You get 1 entry for joining, 1 for every 100 free packs you\'ve opened, and 1 for every £10 you spend from 23 December. Spending adds up across orders.</li><li>Your entries count in both draws. You can win one of them.</li><li>Entries close at midnight on Christmas Eve, UK and Irish time.</li><li>Winners are picked at random on Christmas Day and shown on this page by username. We\'ll message you there, and you have 7 days to reply before we pick again.</li><li>One account per person. Entries from fake or duplicate accounts are removed, and refunded orders don\'t count.</li><li>Prizes are for MadFut 27 and can\'t be swapped for cash. Run by MadFutShop: contact@madfutshop.com. Not run or sponsored by Instagram, Discord, Apple, Google or MADFUT.</li></ul></details></div>';
  }
  function ticket() {
    var d = S.d, me = d && d.me, over = Date.now() >= END;
    if (me && me.joined) {
      return '<div class="row"><div class="n" data-n="' + me.e.total + '">' + num(me.e.total) + '</div><div class="who"><b>' + esc(me.name) + '</b><p class="t">' + (over ? 'You\'re in the draw. Good luck!' : (me.e.total === 1 ? 'entry in each draw' : 'entries in each draw') + (d.players > 20 ? '<br>' + num(d.players) + ' players entered' : '')) + '</p></div></div>';
    }
    if (over) return '<h3>Entries have closed</h3><p class="t">Winners are picked on Christmas Day and shown here.</p>';
    var nm = clean(ls('mfp_name')), pk = me ? me.e.packs : 0;
    return '<h3>' + (pk ? 'You already have ' + ent(pk + 1) + ' waiting' : 'Get your first entry free') + '</h3><p class="t">' + (pk ? 'You\'ve opened ' + num(me.packs) + ' packs. Add your name to use them.' : 'Your Instagram or Discord name, so we can reach you if you win.') + '</p>' +
      '<form data-f="join"><div class="f"><i>@</i><input name="n" value="' + esc(nm) + '" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="32" placeholder="yourname" aria-label="Instagram or Discord name"></div><button class="b dk"' + (S.busy === 'join' ? ' disabled' : '') + '>' + (S.busy === 'join' ? 'Entering' : 'Enter free') + '</button></form>' + (S.err ? '<p class="er" role="alert">' + S.err + '</p>' : '');
  }
  function meters() {
    var me = S.d && S.d.me, p = me ? me.packs : 0, sp = me ? me.spent : 0, pl = 100 - p % 100, ps = Math.round((10 - sp % 10) * 100) / 100;
    var wait = !me && !S.fail, sub = function (t) { return wait ? 'Loading your total' : S.fail && !me ? 'Couldn\'t load your total. <a href="#" data-r style="color:#ffd76a!important;-webkit-text-fill-color:#ffd76a;white-space:nowrap">Try again</a>' : t; };
    return '<h2 class="h">Get more entries</h2>' +
      '<div class="bx"><div class="ln"><div><h3>Every 100 free packs</h3><p>' + sub(num(p) + ' opened. ' + s(pl, 'pack') + ' to your next entry') + '</p></div><a class="b gd" href="/packs">Open packs</a></div><div class="bar"><i style="--v:' + (p % 100) / 100 + '"></i></div></div>' +
      '<div class="bx"><div class="ln"><div><h3>Every £10 spent</h3><p>' + sub(gbp(sp) + ' so far. ' + gbp(ps) + ' to your next entry') + '</p></div><a class="b gh" href="/products">Shop</a></div><div class="bar"><i style="--v:' + (sp % 10) / 10 + '"></i></div>' +
      '<p style="margin-top:18px!important;font-size:15px!important;font-weight:600;color:#fff!important">H&amp;L Helper App: unlimited LTM points</p><div class="ps" style="margin-top:9px">' + PASS.map(function (x) { return '<a href="/products/H-L-Helper-App-p' + x[2] + '"><b>' + x[0] + '</b><span>£' + x[1] + '</span><em>+' + ent(Math.floor(x[1] / 10)) + '</em></a>'; }).join('') + '</div></div>';
  }
  function put(q, h) { var e = el && el.querySelector(q); if (e && e._h !== h) { e.innerHTML = h; e._h = h; } }
  function paint() {
    if (!el) return;
    put('.prz', prize('bt500', 'x500 Bot Trades', '#1c5a4c', img('card-totw.webp', 'l') + img('card-icon.webp', 'r') + '<span class="swap">' + SWAP + '</span>') +
      prize('pk500', 'x500 Packs', '#5a1f8f', img('pack-85.jpg', 'l') + img('pack-x3.jpg', 'r') + img('hero/pack.webp', 'm')));
    put('.tk', ticket()); put('.mt', meters());
    var n = el.querySelector('.tk .n'); if (n) count(n, +n.getAttribute('data-n'));
  }
  function count(n, to) {
    var from = shown; shown = to; if (from >= to || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    var t0 = performance.now(); (function f(t) { var k = Math.min(1, Math.max(0, (t - t0) / 700)); n.textContent = num(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(f); })(t0);
  }
  function tick() {
    if (!el || !el.isConnected) return;
    var x = Math.max(0, Math.floor((END - Date.now()) / 1000)), v = { d: Math.floor(x / 86400), h: Math.floor(x / 3600) % 24, m: Math.floor(x / 60) % 60, s: x % 60 };
    Object.keys(v).forEach(function (k) { var b = el.querySelector('[data-u=' + k + ']'); if (b && b.textContent !== String(v[k])) b.textContent = v[k]; });
    var l = el.querySelector('[data-l]'), lt = v.d === 1 ? 'day' : 'days'; if (l.textContent !== lt) l.textContent = lt;
    if (!x && !el._c) { el._c = 1; paint(); }
  }
  function submit(e) {
    var f = e.target.closest('form[data-f]'); if (!f) return; e.preventDefault();
    if (S.busy) return;
    if (f.getAttribute('data-f') === 'join') {
      var n = clean(f.n.value); ls('mfp_draft', n);
      if (!/^[a-z0-9._]{2,32}$/.test(n)) { S.err = n ? ERR.name : 'Type your Instagram or Discord name first.'; keep(n); return; }
      S.busy = 'join'; S.err = ''; keep(n);
      call('gv=join&name=' + encodeURIComponent(n)).then(function (d) { S.d = d; S.busy = ''; if (!ls('mfp_name')) ls('mfp_name', '@' + n); paint(); }, function (x) { S.busy = ''; S.err = ERR[x.err] || ERR.net; keep(n); });
    } else {
      var b = f.querySelector('button'), m = el.querySelector('.oe'), say = function (t, ok) { m.hidden = false; m.textContent = t; m.className = 'er oe' + (ok ? ' ok' : ''); };
      if (!f.o.value.trim() || !f.em.value.trim()) return say('Add both the order number and the email.');
      b.disabled = true; b.textContent = 'Checking'; S.busy = 'order';
      call('gv=order&o=' + encodeURIComponent(f.o.value.trim()) + '&em=' + encodeURIComponent(f.em.value.trim())).then(function (d) { S.d = d; say(gbp(d.added) + ' added to your total.', 1); f.reset(); paint(); }, function (x) { say(ERR[x.err] || ERR.net); })
        .then(function () { S.busy = ''; b.disabled = false; b.textContent = 'Add order'; });
    }
  }
  function keep(n) { paint(); var i = el.querySelector('.tk input'); if (i) i.value = n; }

  window.__mfGive = function (host) {
    if (el && el.isConnected && host.contains(el)) return;
    if (!document.getElementById('mfgv-css')) { var c = document.createElement('style'); c.id = 'mfgv-css'; c.textContent = CSS + 'html.mfsoon-pg .ins-tile.mfsoon-host>#mfgv{display:block!important}'; document.head.appendChild(c); }
    if (el) el.remove();
    el = document.createElement('section'); el.id = 'mfgv'; el.innerHTML = shell(); host.appendChild(el);
    el.addEventListener('submit', submit);
    el.addEventListener('click', function (e) { if (e.target.closest('[data-r]')) { e.preventDefault(); S.fail = 0; paint(); load(); } });
    document.title = 'MadFut 27 Christmas Giveaways | MadFutShop';
    shown = 0; paint(); tick(); load();
  };
  setInterval(tick, 1000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && el && el.isConnected) load(); });
})();

})(window.__mfSI || setInterval);
});
} catch (e) { if (window.console) console.error("mf giveaway.js", e); }
