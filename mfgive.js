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
  var END = Date.parse('2026-12-25T00:00:00Z'), CDN = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@3fa891e/', ART = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@0ed5ae1adddca4587456202cf4a7aeea62ba7e4e/give/';
  var S = { d: null, err: '', busy: '' }, el = null, shown = 0;
  var PASS = [['1 Week', 20, 884395422, 'w'], ['1 Month', 35, 884395423, 'm'], ['Unlimited', 50, 884395424, 'u']];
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

  var CSS = '#mfgv{--g1:#ffd76a;--g2:#ff8a3c;--mut:rgba(255,255,255,.7);position:relative;overflow:hidden;padding:clamp(76px,9vw,104px) 16px 96px;font-family:"Clash Display",system-ui,sans-serif;color:#fff;-webkit-text-fill-color:currentColor;text-align:left;background:radial-gradient(70% 420px at 50% 0,rgba(196,30,58,.42),transparent 75%),radial-gradient(40% 500px at 100% 60%,rgba(138,92,255,.18),transparent 70%),#0b0820}' +
    '#mfgv *{box-sizing:border-box}#mfgv p,#mfgv h1,#mfgv h2,#mfgv h3{margin:0!important}#mfgv .in{position:relative;max-width:760px;margin:0 auto}' +
    '#mfgv h1{font-size:clamp(38px,8.4vw,72px)!important;line-height:1!important;font-weight:700!important;letter-spacing:-.02em;color:#fff!important;text-align:center;text-wrap:balance}#mfgv h1 span{background:linear-gradient(90deg,var(--g1),var(--g2));-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}' +
    '#mfgv .sub{max-width:460px;margin:14px auto 0!important;text-align:center;font-size:17px!important;line-height:1.45!important;color:var(--mut)!important;text-wrap:balance}' +
    '#mfgv .cd{display:flex;justify-content:center;gap:8px;margin:24px 0 0;font-variant-numeric:tabular-nums}#mfgv .cd div{width:68px;padding:10px 0 9px;border-radius:14px;text-align:center;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)}#mfgv .cd b{display:block;font-size:27px;line-height:1;font-weight:700}#mfgv .cd small{display:block;margin-top:5px;font-size:12px;color:var(--mut)}' +
    '#mfgv .prz{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:34px}#mfgv .pz{position:relative;border-radius:22px;padding:0 12px 18px;text-align:center;background:linear-gradient(170deg,var(--c1),#120c2e 78%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}#mfgv .pz .snow{position:absolute;left:-2px;right:-2px;top:-9px;width:calc(100% + 4px);height:26px;display:block}' +
    '#mfgv .art{position:relative;height:clamp(150px,34vw,230px);display:flex;align-items:center;justify-content:center;padding-top:16px}#mfgv .art img{position:absolute;height:72%;width:auto;filter:drop-shadow(0 12px 18px rgba(0,0,0,.5))}#mfgv .art .l{transform:translateX(-34%) rotate(-9deg)}#mfgv .art .r{transform:translateX(34%) rotate(9deg)}#mfgv .art .m{height:82%;z-index:1}#mfgv .art{overflow:visible}#mfgv .swap{position:absolute;left:50%;top:calc(50% + 8px);transform:translate(-50%,-50%);z-index:2;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,var(--g1),var(--g2));color:#1a1300;box-shadow:0 6px 18px rgba(0,0,0,.5)}#mfgv .swap svg{width:24px;height:24px}' +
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
    '' +
    '#mfgv{line-height:1.3;isolation:isolate}#mfgv .who b{line-height:1.2}#mfgv .ps b,#mfgv .ps span,#mfgv .ps em{line-height:1.25}' +
    '#mfgv .lt{position:absolute;left:0;right:0;top:0;height:64px;pointer-events:none}#mfgv .lt svg{position:absolute;inset:0;width:100%;height:100%}#mfgv .lt i{position:absolute;width:11px;height:15px;margin:-1px 0 0 -5px;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;background:var(--c);box-shadow:0 0 12px 3px var(--c);animation:gvTw 1.8s ease-in-out var(--d) infinite alternate}#mfgv .lt i::before{content:"";position:absolute;left:3px;top:-3px;width:5px;height:4px;border-radius:1px;background:#3b3560}@keyframes gvTw{0%,35%{opacity:1}100%{opacity:.28}}' +
    '#mfgv h1,#mfgv .sub,#mfgv .cd,#mfgv .pz,#mfgv .tk,#mfgv .tabs{animation:gvUp .7s cubic-bezier(.2,.9,.25,1.15) var(--in,0s) backwards}@keyframes gvUp{from{opacity:0;transform:translateY(26px) scale(.96)}}#mfgv .sub{--in:.08s}#mfgv .cd{--in:.14s}#mfgv .tabs{--in:.2s}#mfgv .pz{--in:.26s}#mfgv .pz+.pz{--in:.36s}#mfgv .tk{--in:.46s}' +
    '#mfgv h1 span{background-size:220% 100%;background-image:linear-gradient(90deg,#ffd76a,#ff8a3c 35%,#fff2c4 50%,#ff8a3c 65%,#ffd76a);animation:gvSh 4.5s linear infinite}@keyframes gvSh{from{background-position:220% 0}to{background-position:0 0}}' +
    '#mfgv .cd b{display:block;overflow:hidden}#mfgv .cd b.fl{animation:gvFl .45s cubic-bezier(.2,.9,.3,1.3)}@keyframes gvFl{from{transform:translateY(-65%);opacity:0}}' +
    '#mfgv .art .l{animation:gvTrL 5s cubic-bezier(.6,0,.3,1) infinite}#mfgv .art .r{animation:gvTrR 5s cubic-bezier(.6,0,.3,1) infinite}@keyframes gvTrL{0%,34%{transform:translateX(-34%) rotate(-9deg);z-index:0}50%{transform:translate(0,-7%) rotate(0) scale(1.06)}66%,84%{transform:translateX(34%) rotate(9deg)}92%{transform:translate(0,5%) scale(.94)}100%{transform:translateX(-34%) rotate(-9deg)}}@keyframes gvTrR{0%,34%{transform:translateX(34%) rotate(9deg)}50%{transform:translate(0,5%) scale(.94)}66%,84%{transform:translateX(-34%) rotate(-9deg)}92%{transform:translate(0,-7%) scale(1.06)}100%{transform:translateX(34%) rotate(9deg)}}' +
    '#mfgv .swap svg{animation:gvRot 5s cubic-bezier(.6,0,.3,1) infinite}@keyframes gvRot{0%,34%{transform:none}66%,84%{transform:rotate(180deg)}100%{transform:rotate(360deg)}}' +
    '#mfgv .pk .l{animation:gvPl 5s ease-in-out infinite}#mfgv .pk .r{animation:gvPr 5s ease-in-out infinite}#mfgv .pk .m{animation:gvPm 5s ease-in-out infinite}@keyframes gvPl{0%,50%,100%{transform:translateX(-34%) rotate(-9deg)}70%,82%{transform:translate(-52%,4%) rotate(-17deg)}}@keyframes gvPr{0%,50%,100%{transform:translateX(34%) rotate(9deg)}70%,82%{transform:translate(52%,4%) rotate(17deg)}}@keyframes gvPm{0%,50%,100%{transform:none}54%{transform:rotate(-3deg)}58%{transform:rotate(3deg)}62%{transform:rotate(-2deg)}70%,82%{transform:translateY(-6%) scale(1.08)}}' +
    '#mfgv .glow{position:absolute;inset:4% 6%;border-radius:50%;background:radial-gradient(closest-side,var(--gl),transparent);animation:gvGl 2.5s ease-in-out infinite alternate}@keyframes gvGl{from{opacity:.35;transform:scale(.9)}to{opacity:.85;transform:scale(1.1)}}' +
    '#mfgv .lv{position:relative;z-index:2;display:inline-flex;align-items:center;gap:8px;margin-top:11px;padding:8px 13px;border-radius:99px;font-size:15px;font-weight:600;white-space:nowrap;background:rgba(0,0,0,.38);font-variant-numeric:tabular-nums}#mfgv .lv i,#mfgv .hd i{position:relative;width:8px;height:8px;flex:none;border-radius:50%;background:#3dffa2}#mfgv .lv i::after,#mfgv .hd i::after{content:"";position:absolute;inset:0;border-radius:50%;background:#3dffa2;animation:gvPi 1.7s ease-out infinite}@keyframes gvPi{to{transform:scale(3.4);opacity:0}}#mfgv .lv.up{animation:gvPop .5s cubic-bezier(.2,.9,.3,1.5)}@keyframes gvPop{40%{transform:scale(1.16);background:rgba(61,255,162,.35)}}' +
    '#mfgv .tk::after{content:"";position:absolute;top:0;bottom:0;left:0;width:34%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.65),transparent);transform:translateX(-120%) skewX(-14deg);animation:gvSw 4.2s ease-in-out 1.2s infinite;pointer-events:none}@keyframes gvSw{45%,100%{transform:translateX(420%) skewX(-14deg)}}#mfgv .bar i{position:relative;overflow:hidden}' +
    '#mfgv .b.gd,#mfgv .b.dk{animation:gvBt 2.6s ease-in-out infinite}@keyframes gvBt{0%,72%,100%{transform:none}80%{transform:scale(1.045)}88%{transform:scale(.99)}}#mfgv .b:active{animation:none}' +
    '#mfgv .tabs{display:grid;grid-template-columns:1fr 1fr;gap:6px;max-width:400px;margin:26px auto 0;padding:5px;border-radius:17px;background:rgba(255,255,255,.07)}#mfgv .tabs a{display:flex;align-items:center;justify-content:center;min-height:46px;border-radius:13px;font-size:16px;font-weight:600;text-decoration:none!important;color:rgba(255,255,255,.75)!important;-webkit-text-fill-color:currentColor}#mfgv .tabs a[aria-current]{background:#fff;color:#1a1033!important}' +
    '#mfgv .hd{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:40px 0 14px}#mfgv .hd .h{display:flex;align-items:center;gap:11px;margin:0!important}#mfgv .hd a{font-size:15px;font-weight:600;color:var(--g1)!important;-webkit-text-fill-color:var(--g1);padding:8px 0}' +
    '#mfgv .rc{list-style:none;margin:0;padding:0;border-radius:20px;overflow:hidden;background:rgba(255,255,255,.055);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)}#mfgv .rc li{display:flex;align-items:center;gap:12px;margin:0;padding:12px 16px;border-top:1px solid rgba(255,255,255,.07)}#mfgv .rc li:first-child{border-top:0}#mfgv .rc .av{width:40px;height:40px;flex:none;border-radius:50%;display:grid;place-items:center;font-size:17px;font-weight:700;background:var(--c);color:#120b2a;-webkit-text-fill-color:#120b2a;text-transform:uppercase}#mfgv .rc .nm{flex:1;min-width:0}#mfgv .rc b{display:block;font-size:16px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#mfgv .rc small{display:block;margin-top:1px;font-size:14px;color:var(--mut)}#mfgv .rc em{flex:none;font-style:normal;font-size:15px;font-weight:600;color:var(--g1);-webkit-text-fill-color:var(--g1)}#mfgv .rc li.nw{animation:gvNw 1.6s cubic-bezier(.2,.9,.3,1.1)}@keyframes gvNw{from{opacity:0;transform:translateY(-34px);background:rgba(61,255,162,.4)}35%{opacity:1;transform:none;background:rgba(61,255,162,.28)}}#mfgv .rc li.me{background:rgba(255,215,106,.13)}#mfgv .rc .no{display:block;padding:26px 18px;text-align:center;color:var(--mut)}' +
    '#mfgv[data-v=g] .vr,#mfgv[data-v=r] .vg{display:none}#mfgv .vr .rs{margin:26px 0 16px!important;text-align:center;font-size:17px!important;color:var(--mut)!important}#mfgv .vr .rs b{display:block;margin-bottom:2px;font-size:52px;line-height:1.05;font-weight:700;color:#fff;font-variant-numeric:tabular-nums}#mfgv .vr .b{width:100%;margin-top:16px}' +
    '#mfgv-snow{position:fixed;left:0;top:0;width:100vw;height:100vh;height:100lvh;z-index:4;pointer-events:none;display:none}' +
    '' +
    '#mfgv .eb{position:relative;padding:0 18px 18px;text-align:center;overflow:hidden;background:radial-gradient(75% 190px at 50% 60px,color-mix(in srgb,var(--gl) 38%,transparent),transparent),rgba(255,255,255,.055)}#mfgv .bx h3{font-size:22px!important;line-height:1.2!important;font-weight:700!important;color:#fff!important}#mfgv .bx>p{margin-top:5px!important;font-size:15px!important;line-height:1.35!important;color:var(--mut)!important}#mfgv .eb .b{width:100%;margin-top:30px}' +
    '#mfgv .fan{position:relative;height:172px;margin-bottom:12px}#mfgv .fan img{position:absolute;left:50%;bottom:4px;width:auto;border-radius:7px;filter:drop-shadow(0 12px 16px rgba(0,0,0,.55));transform-origin:50% 120%;animation:gvFan 4.4s ease-in-out var(--dl,0s) infinite,gvOut .9s cubic-bezier(.2,.9,.25,1.25) backwards}@keyframes gvFan{0%,100%{transform:translateX(calc(-50% + var(--x))) rotate(var(--r))}50%{transform:translateX(calc(-50% + var(--x))) translateY(-9px) rotate(calc(var(--r)*1.12))}}@keyframes gvOut{from{transform:translateX(-50%) translateY(70px) scale(.6);opacity:0}}' +
    '#mfgv .f0{height:104px;--x:-124px;--r:-20deg;--dl:-.7s;opacity:.92}#mfgv .f1{height:128px;--x:-68px;--r:-11deg;--dl:-1.5s}#mfgv .f3{height:104px;--x:124px;--r:20deg;--dl:-2.2s;opacity:.92}#mfgv .f2{height:128px;--x:68px;--r:11deg;--dl:-3s}#mfgv .f4{height:150px;--x:0px;--r:0deg}#mfgv .mb .f0,#mfgv .mb .f1{filter:drop-shadow(0 10px 14px rgba(0,0,0,.55))}#mfgv .mb .f2,#mfgv .mb .f3{border-radius:50%}#mfgv .mb .f0{height:122px;--x:-104px}#mfgv .mb .f1{height:122px;--x:104px;--r:20deg}#mfgv .mb .f2{height:84px;--x:-60px;--r:-9deg}#mfgv .mb .f3{height:84px;--x:60px;--r:9deg}#mfgv .mb .f4{height:146px;z-index:1}#mfgv .mb .f2,#mfgv .mb .f3{z-index:2;bottom:0}' +
    '#mfgv .bw{position:relative;margin:26px 26px 0 0;height:14px}#mfgv .bw .bar{height:14px;margin:0;text-align:left}#mfgv .bw .bar i{transition:transform 1s cubic-bezier(.2,.8,.2,1)}#mfgv .bw>img{position:absolute;top:50%;left:calc(14px + var(--v)*(100% - 40px));height:38px;width:auto;border-radius:4px;transform:translate(-50%,-50%) rotate(-8deg);filter:drop-shadow(0 3px 6px rgba(0,0,0,.7));transition:left 1s cubic-bezier(.2,.8,.2,1);animation:gvBob 1.6s ease-in-out infinite}#mfgv .mb .bw>img{height:32px;border-radius:50%}@keyframes gvBob{50%{transform:translate(-50%,-58%) rotate(6deg)}}#mfgv .bw>b{position:absolute;right:-26px;top:50%;width:44px;height:44px;margin-top:-22px;border-radius:50%;display:grid;place-items:center;font-size:16px;font-weight:700;color:#1d1400;-webkit-text-fill-color:#1d1400;background:linear-gradient(135deg,#ffe08a,#ff9f45);box-shadow:0 0 0 4px #17122f,0 0 22px rgba(255,190,80,.6)}' +
    '#mfgv .hl{background:linear-gradient(165deg,rgba(124,72,255,.34),rgba(60,30,130,.2))}#mfgv .hl h3{display:flex;align-items:center;gap:9px}#mfgv .hl h3 img{width:32px;height:32px;animation:gvCo 4s ease-in-out infinite}@keyframes gvCo{0%,60%,100%{transform:none}80%{transform:rotateY(360deg)}}#mfgv .hl .ps a{padding:0 0 12px;overflow:hidden;background:rgba(16,9,44,.7);transition:transform .2s}#mfgv .hl .ps a:active{transform:scale(.97)}#mfgv .hl .ps img{display:block;width:100%;height:auto;aspect-ratio:1;margin-bottom:9px}#mfgv .hl .ps em{display:inline-block;padding:4px 9px;border-radius:99px;color:#1d1400;-webkit-text-fill-color:#1d1400;background:linear-gradient(135deg,var(--g1),var(--g2))}' +
    '@media(min-width:700px){#mfgv .fan{height:200px}#mfgv .fan img{zoom:1.15}}@media(max-width:480px){#mfgv .hl .ps em{font-size:13px;padding:4px 7px}#mfgv .ln .b{padding:0 15px}#mfgv .ln h3{font-size:18px!important}#mfgv .cd div{width:64px}}@media(prefers-reduced-motion:reduce){#mfgv *,#mfgv *::after{transition:none!important;animation:none!important}#mfgv .fan img{transform:translateX(calc(-50% + var(--x))) rotate(var(--r))}}';
  var SNOW = '<svg class="snow" viewBox="0 0 300 26" preserveAspectRatio="none" aria-hidden="true"><path fill="#fff" d="M16 7H284Q298 7 299 15q-10 8 -20 0q-10.5 16 -21 0q-9 16 -18 0q-14 4 -28 0q-11.5 6 -23 0q-12 12 -24 0q-9.5 12 -19 0q-9 8 -18 0q-9 8 -18 0q-8.5 16 -17 0q-11.5 6 -23 0q-12.5 16 -25 0q-22 4 -44 0Q2 7 16 7z"/></svg>';
  var SWAP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h15l-4-4M20 15H5l4 4"/></svg>';

  function prize(k, name, c1, gl, cls, art) {
    var w = S.d && S.d.winners && S.d.winners[k];
    return '<div class="pz" style="--c1:' + c1 + ';--gl:' + gl + '">' + SNOW + '<div class="art ' + cls + '"><span class="glow"></span>' + art + '</div><h2>' + name + '</h2>' + (w ? '<p class="win">Won by ' + esc(w) + '</p>' : '<p>1 winner' + (k === 'pk500' ? ', any pack you choose' : '') + '</p><span class="lv"><i></i><span data-c>Loading</span></span>') + '</div>';
  }
  function img(f, c) { return '<img class="' + c + '" alt="" src="' + CDN + f + '">'; }
  function shell() {
    var L = '', C = ['#ff4d5e', '#ffd76a', '#3dffa2', '#5fb8ff', '#ff7ae0'];
    for (var i = 0; i < 13; i++) { var x = (i + .5) / 13, u = (x * 3) % 1; L += '<i style="left:' + (x * 100).toFixed(1) + '%;top:' + (12 + 4 * u * (1 - u) * 26).toFixed(1) + 'px;--c:' + C[i % 5] + ';--d:-' + (i * .53 % 1.8).toFixed(2) + 's"></i>'; }
    return '<div class="lt" aria-hidden="true"><svg viewBox="0 0 300 64" preserveAspectRatio="none"><path d="M0 10Q50 64 100 10Q150 64 200 10Q250 64 300 10" fill="none" stroke="#3b3560" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>' + L + '</div>' +
      '<div class="in">' + (TEST ? '<div class="pv">Preview: only you can see this page</div>' : '') +
      '<h1>Christmas <span>Giveaways</span></h1><p class="sub">Free to enter. Winners picked on Christmas Day.</p>' +
      '<div class="cd" role="timer" aria-label="Time left to enter"><div><b data-u="d">-</b><small data-l>days</small></div><div><b data-u="h">-</b><small>hours</small></div><div><b data-u="m">-</b><small>mins</small></div><div><b data-u="s">-</b><small>secs</small></div></div>' +
      '<nav class="tabs" aria-label="Giveaway pages"><a href="#giveaways" data-go="g">Giveaways</a><a href="#recent-entries" data-go="r">Recent entries</a></nav>' +
      '<div class="vr"><p class="rs"></p><ul class="rc all"></ul><a class="b gd" href="#giveaways" data-go="g">Enter free</a></div><div class="vg">' +
      '<div class="prz"></div><div class="tk" aria-live="polite"></div>' +
      '<div class="hd"><h2 class="h"><i></i>Just entered</h2><a href="#recent-entries" data-go="r">See all</a></div><ul class="rc few"></ul><div class="mt"></div>' +
      '<h2 class="h">Good to know</h2>' +
      '<details class="bx od"><summary>Ordered on a different phone?</summary><p style="margin-top:12px!important">Orders you make on this phone are added by themselves, usually within 10 minutes. For any other order, add it here.</p>' +
        '<form class="of" data-f="order"><input name="o" autocomplete="off" autocapitalize="characters" placeholder="Order number, e.g. A7RW1" aria-label="Order number"><input name="em" type="email" autocomplete="email" placeholder="Email on that order" aria-label="Email on that order"><button class="b gd">Add order</button></form><p class="er oe" role="status" hidden></p></details>' +
      '<details class="bx"><summary>Giveaway rules</summary><ul><li>Free to enter, no purchase needed. An entry from packs is worth exactly the same as an entry from an order.</li><li>You get 1 entry for joining, 1 for every 100 free packs you\'ve opened, and 1 for every £10 you spend from 23 December. Spending adds up across orders.</li><li>Your entries count in both draws. You can win one of them.</li><li>The x500 Packs winner picks which packs they want.</li><li>Entries close at midnight on Christmas Eve, UK and Irish time.</li><li>Winners are picked at random on Christmas Day and shown on this page by username. We\'ll message you there, and you have 7 days to reply before we pick again.</li><li>One account per person. Entries from fake or duplicate accounts are removed, and refunded orders don\'t count.</li><li>Prizes are for MadFut 27 and can\'t be swapped for cash. Run by MadFutShop: contact@madfutshop.com. Not run or sponsored by Instagram, Discord, Apple, Google or MADFUT.</li><li>When you enter, your username and number of entries show in Recent entries. Want it taken off? Tap Need help.</li></ul></details></div></div>';
  }
  function ticket() {
    var d = S.d, me = d && d.me, over = Date.now() >= END;
    if (me && me.joined) {
      return '<div class="row"><div class="n" data-n="' + me.e.total + '">' + num(me.e.total) + '</div><div class="who"><b>' + esc(me.name) + '</b><p class="t">' + (over ? 'You\'re in the draw. Good luck!' : (me.e.total === 1 ? 'entry in each draw' : 'entries in each draw') + '') + '</p></div></div>';
    }
    if (over) return '<h3>Entries have closed</h3><p class="t">Winners are picked on Christmas Day and shown here.</p>';
    var nm = clean(ls('mfp_name')), pk = me ? me.e.packs : 0;
    return '<h3>' + (pk ? 'You already have ' + ent(pk + 1) + ' waiting' : 'Get your first entry free') + '</h3><p class="t">' + (pk ? 'You\'ve opened ' + num(me.packs) + ' packs. Add your name to use them.' : 'Your Instagram or Discord name, so we can reach you if you win.') + '</p>' +
      '<form data-f="join"><div class="f"><i>@</i><input name="n" value="' + esc(nm) + '" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="32" placeholder="yourname" aria-label="Instagram or Discord name"></div><button class="b dk"' + (S.busy === 'join' ? ' disabled' : '') + '>' + (S.busy === 'join' ? 'Entering' : 'Enter free') + '</button></form>' + (S.err ? '<p class="er" role="alert">' + S.err + '</p>' : '<p class="t" style="margin-top:10px!important;font-size:14px!important">Your name will show in Recent entries.</p>');
  }
  function meters() {
    var me = S.d && S.d.me, p = me ? me.packs : 0, sp = me ? me.spent : 0, pl = 100 - p % 100, ps = Math.round((10 - sp % 10) * 100) / 100;
    var wait = !me && !S.fail, sub = function (t) { return wait ? 'Loading your total' : S.fail && !me ? 'Couldn\'t load your total. <a href="#" data-r style="color:#ffd76a!important;-webkit-text-fill-color:#ffd76a;white-space:nowrap">Try again</a>' : t; };
    var fan = function (a) { return '<div class="fan" aria-hidden="true"><span class="glow"></span>' + a.map(function (f, n) { return '<img alt="" class="f' + n + '" src="' + CDN + f + '">'; }).join('') + '</div>'; };
    var bar = function (v, f) { return '<div class="bw" style="--v:' + v + '"><div class="bar"><i></i></div><img alt="" src="' + CDN + f + '"><b>+1</b></div>'; };
    return '<h2 class="h">Get more entries</h2>' +
      '<div class="bx eb pb" style="--gl:rgba(214,80,255,.75)">' + fan(['pack-silver.jpg', 'pack-super.jpg', 'pack-85.jpg', 'pack-x3.jpg', 'hero/pack.webp']) + '<h3>Every 100 free packs</h3><p>' + sub(num(p) + ' opened, ' + s(pl, 'pack') + ' to your next entry') + '</p>' + bar((p % 100) / 100, 'hero/pack.webp') + '<a class="b gd" href="/packs">Open free packs</a></div>' +
      '<div class="bx eb mb" style="--gl:rgba(255,184,60,.7)">' + fan(['card-icon.webp', 'card-potm.webp', 'hero/coin.webp', 'hero/ltm.webp', 'hero/gold.webp']) + '<h3>Every £10 spent</h3><p>' + sub(gbp(sp) + ' so far, ' + gbp(ps) + ' to your next entry') + '</p>' + bar((sp % 10) / 10, 'hero/coin.webp') + '<a class="b gd" href="/products">Shop now</a></div>' +
      '<div class="bx hl"><h3><img alt="" src="' + CDN + 'hero/ltm.webp">H&amp;L Helper App</h3><p>Unlimited LTM points, on iPhone and Android</p><div class="ps">' + PASS.map(function (x) { return '<a href="/products/H-L-Helper-App-p' + x[2] + '"><img alt="' + x[0] + ' pass" loading="lazy" src="' + ART + 'hl-' + x[3] + '.webp"><b>' + x[0] + '</b><span>£' + x[1] + '</span><em>+' + ent(Math.floor(x[1] / 10)) + '</em></a>'; }).join('') + '</div></div>';
  }
  var AV = ['#ffd76a', '#7ff3ff', '#ff9ad5', '#9dffb8', '#c7a8ff', '#ffb27a'];
  function ago(t) { var x = Math.max(0, Date.now() / 1000 - t); return x < 60 ? 'just now' : x < 3600 ? Math.floor(x / 60) + 'm ago' : x < 86400 ? Math.floor(x / 3600) + 'h ago' : Math.floor(x / 86400) + 'd ago'; }
  var seen = null, cnt = -1;
  function feed(f) {
    if (!f || !el) return;
    var rec = f.recent || [], my = S.d && S.d.me && S.d.me.joined ? S.d.me.name : '', old = seen; seen = {};
    rec.forEach(function (r) { seen[r[0]] = 1; });
    [['.few', 5], ['.all', 50]].forEach(function (x) {
      var u = el.querySelector(x[0]), h = rec.slice(0, x[1]).map(function (r) {
        var n = r[0].replace(/^@/, ''), c = 0; for (var i = 0; i < n.length; i++) c += n.charCodeAt(i);
        return '<li class="' + (old && !old[r[0]] ? 'nw' : '') + (r[0] === my ? ' me' : '') + '"><span class="av" style="--c:' + AV[c % 6] + '">' + esc(n.replace(/[._]/g, '').charAt(0) || '@') + '</span><span class="nm"><b>' + esc(r[0]) + '</b><small>' + ago(r[1]) + '</small></span><em>' + ent(r[2]) + '</em></li>';
      }).join('') || '<li class="no">No entries yet. Yours could be the first.</li>';
      if (u._h !== h) { u.innerHTML = h; u._h = h; }
    });
    var up = cnt >= 0 && f.players > cnt, from = cnt < 0 ? 0 : cnt; cnt = f.players;
    [].forEach.call(el.querySelectorAll('[data-c]'), function (c) {
      roll(c, from, cnt, function (n) { return cnt ? num(n) + ' entered' : 'Be the first'; });
      if (up) { var p = c.parentNode; p.classList.remove('up'); void p.offsetWidth; p.classList.add('up'); }
    });
    var b = el.querySelector('.rs'); if (!b.firstChild) b.innerHTML = '<b></b><span></span>';
    roll(b.firstChild, from, cnt, num); b.lastChild.textContent = (cnt === 1 ? 'person has' : 'people have') + ' entered so far';
  }
  var pollT = 0, gap = 20000;
  function poll() {
    clearTimeout(pollT); if (!el || !el.isConnected) return;
    pollT = setTimeout(function () {
      if (document.hidden || Date.now() >= END) return poll();
      call('gv=feed').then(function (f) { gap = 20000; feed(f); poll(); }, function () { gap = Math.min(120000, gap * 2); poll(); });
    }, gap + Math.random() * 4000);
  }
  function view(v, jump) {
    if (!el) return; el.setAttribute('data-v', v);
    [].forEach.call(el.querySelectorAll('.tabs a'), function (a) { if (a.getAttribute('data-go') === v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (jump) { var y = el.querySelector('.tabs').getBoundingClientRect().top; if (y < 60) scrollBy({ top: y - 90, behavior: 'smooth' }); }
  }

  /* snow + confetti: one canvas over the page, only while the giveaway is on screen */
  var cv, cx, fl = [], cf = [], W = 0, H = 0, D = 1, run = 0, lastT = 0, calm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  function size() { if (!cv) return; D = Math.min(2, window.devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * D; cv.height = H * D; var n = Math.min(120, Math.round(W * H / 6200)); while (fl.length < n) fl.push(flake(1)); fl.length = n; }
  function flake(any) { var z = Math.pow(Math.random(), 2.2); return { x: Math.random() * W, y: any ? Math.random() * H : -12, z: z, r: 1 + z * 3.6, v: 26 + z * 62, p: Math.random() * 6.3, w: .5 + Math.random() }; }
  function snow() {
    if (calm) return;
    if (!cv) { cv = document.createElement('canvas'); cv.id = 'mfgv-snow'; cv.setAttribute('aria-hidden', 'true'); document.body.appendChild(cv); cx = cv.getContext('2d'); addEventListener('resize', function () { if (Math.abs(cv.clientWidth - W) > 1 || Math.abs(cv.clientHeight - H) > 120) size(); }); }
    cv.style.display = 'block'; size(); if (!run) { run = 1; lastT = 0; requestAnimationFrame(frame); }
  }
  function frame(t) {
    if (!el || !el.isConnected || !document.documentElement.classList.contains('mfsoon-pg')) { run = 0; cv.style.display = 'none'; return; }
    var dt = Math.min(.05, lastT ? (t - lastT) / 1000 : .016), wind = Math.sin(t / 5200) * 16; lastT = t;
    cx.setTransform(D, 0, 0, D, 0, 0); cx.clearRect(0, 0, W, H); cx.fillStyle = '#fff';
    for (var i = 0; i < fl.length; i++) {
      var f = fl[i]; f.y += f.v * dt; f.x += (wind * (.4 + f.z) + Math.sin(t / 900 * f.w + f.p) * 13) * dt;
      if (f.y > H + 8) fl[i] = f = flake(); if (f.x < -8) f.x = W + 7; else if (f.x > W + 8) f.x = -7;
      cx.globalAlpha = .35 + .5 * f.z; cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.284); cx.fill();
    }
    for (i = cf.length - 1; i >= 0; i--) {
      var c = cf[i]; c.l -= dt; if (c.l <= 0) { cf.splice(i, 1); continue; }
      c.vy += 620 * dt; c.vx *= 1 - dt * 1.4; c.x += c.vx * dt; c.y += c.vy * dt; c.a += c.s * dt;
      cx.save(); cx.globalAlpha = Math.min(1, c.l * 2); cx.translate(c.x, c.y); cx.rotate(c.a); cx.scale(1, Math.cos(c.a * 1.7)); cx.fillStyle = c.c; cx.fillRect(-5, -3, 10, 6); cx.restore();
    }
    cx.globalAlpha = 1; requestAnimationFrame(frame);
  }
  function party() {
    if (calm || !cv) return; var r = el.querySelector('.tk').getBoundingClientRect(), C = ['#ffd76a', '#ff8a3c', '#3dffa2', '#7ff3ff', '#ff5a78', '#fff'];
    for (var i = 0; i < 110; i++) { var a = -Math.PI / 2 + (Math.random() - .5) * 2.1, v = 260 + Math.random() * 520; cf.push({ x: r.left + r.width * (.2 + Math.random() * .6), y: r.top + 30, vx: Math.cos(a) * v, vy: Math.sin(a) * v, a: Math.random() * 6, s: (Math.random() - .5) * 16, l: 1.6 + Math.random() * 1.3, c: C[i % 6] }); }
  }
  function put(q, h) { var e = el && el.querySelector(q); if (e && e._h !== h) { e.innerHTML = h; e._h = h; } }
  function paint() {
    if (!el) return;
    put('.prz', prize('bt500', 'x500 Bot Trades', '#1c5a4c', 'rgba(61,255,162,.5)', '', img('card-totw.webp', 'l') + img('card-icon.webp', 'r') + '<span class="swap">' + SWAP + '</span>') +
      prize('pk500', 'x500 Packs', '#5a1f8f', 'rgba(214,80,255,.6)', 'pk', img('pack-85.jpg', 'l') + img('pack-x3.jpg', 'r') + img('hero/pack.webp', 'm')));
    put('.tk', ticket()); put('.mt', meters());
    var n = el.querySelector('.tk .n'); if (n) { var to = +n.getAttribute('data-n'); roll(n, shown, to, num); shown = to; }
    if (S.d) feed(S.d);
  }
  function roll(n, from, to, fmt) {
    cancelAnimationFrame(n._r || 0); if (from === to || calm) { n.textContent = fmt(to); return; }
    var t0 = 0; n._r = requestAnimationFrame(function f(t) { t0 = t0 || t; var k = Math.min(1, (t - t0) / 900); n.textContent = fmt(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)))); if (k < 1) n._r = requestAnimationFrame(f); });
  }
  function tick() {
    if (!el || !el.isConnected) return;
    var x = Math.max(0, Math.floor((END - Date.now()) / 1000)), v = { d: Math.floor(x / 86400), h: Math.floor(x / 3600) % 24, m: Math.floor(x / 60) % 60, s: x % 60 };
    Object.keys(v).forEach(function (k) { var b = el.querySelector('[data-u=' + k + ']'); if (b && b.textContent !== String(v[k])) { b.textContent = v[k]; b.classList.remove('fl'); void b.offsetWidth; b.classList.add('fl'); } });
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
      call('gv=join&name=' + encodeURIComponent(n)).then(function (d) { S.d = d; S.busy = ''; if (!ls('mfp_name')) ls('mfp_name', '@' + n); paint(); party(); }, function (x) { S.busy = ''; S.err = ERR[x.err] || ERR.net; keep(n); });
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
    var ld = document.querySelector('.mfgv-ld'); if (ld) ld.remove();
    if (el) el.remove();
    el = document.createElement('section'); el.id = 'mfgv'; el.innerHTML = shell(); host.appendChild(el);
    el.addEventListener('submit', submit);
    el.addEventListener('click', function (e) { var g = e.target.closest('[data-go]'); if (g) { e.preventDefault(); var v = g.getAttribute('data-go'); try { history.replaceState(history.state, '', location.pathname + location.search + (v === 'r' ? '#recent-entries' : '')); } catch (x) {} view(v, 1); return; }
      if (e.target.closest('[data-r]')) { e.preventDefault(); S.fail = 0; paint(); load(); } });
    document.title = 'MadFut 27 Christmas Giveaways | MadFutShop';
    shown = 0; cnt = -1; seen = null; view(/^#recent/.test(location.hash) ? 'r' : 'g'); paint(); tick(); load(); snow(); poll();
  };
  /* mount by itself: on a slow connection this file can arrive after the page has settled, when nothing else would call it */
  function mount() {
    if (!/^\/(mfminigames|giveaways)\/?$/i.test(location.pathname)) return;
    var h = document.querySelector('.ins-tile.mfsoon-host'); if (h) window.__mfGive(h);
  }
  mount(); setInterval(mount, 600);
  setInterval(tick, 1000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && el && el.isConnected) load(); });
})();

})(window.__mfSI || setInterval);
});
} catch (e) { if (window.console) console.error("mf giveaway.js", e); }
