/* MadFutShop on-demand piece mfgive.js: giveaway.js (loaded by lazy.js) */
/* ==== giveaway.js ==== */
try {
(window.__mfRun || function (n, f) { f(); })('giveaway.js', function () {
(function (setInterval) {
/* Free bot trades page (/giveaways). Loaded by lazy.js only on that page. Everyone can claim 5 Bot Trades once:
   Discord name in, personal MF5- code out (free-code.gs checks one per player and one per Discord name). The code is redeemed in a Discord ticket.
   Before 25 Dec 2026 this was the Christmas giveaway; its winners still show under "Good to know". */
(function () {
  if (window.__mfGive) return;
  var GV = window.__mfGV || {}, TEST = !GV.live;
  var API = 'https://script.google.com/macros/s/AKfycbwW25Fz5r9Ywy0gLT3bxVHr2nO24osyCNZ5t5a-grEmX9FQ9h-SwcohUlLLR1L6gX8a/exec';
  var CDN = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@3fa891e/', DISCORD = 'https://discord.gg/sxtbRPu2Yx';
  var S = { d: null, err: '', busy: '' }, el = null;
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k) || ''; localStorage.setItem(k, v); } catch (e) {} return ''; }
  function pid() { var p = ls('mfp_pid'); if (!p) { p = (Date.now().toString(36) + Math.random().toString(36).slice(2, 10)).slice(0, 20); ls('mfp_pid', p); } return p; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function num(n) { return (+n || 0).toLocaleString('en-GB'); }
  function clean(v) { return String(v || '').trim().replace(/^@+/, '').replace(/#\d{1,4}$/, '').replace(/\s+/g, '').toLowerCase(); }
  var ERR = {
    name: 'Use your Discord username: letters, numbers, full stops and underscores.',
    taken: 'That Discord name has already claimed. Open this page on the phone you claimed with, or tap Need help.',
    busy: 'Lots of people are claiming right now. Try again in a minute.',
    off: 'The free bot trades have finished.',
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
    call('gv=free').then(function (d) { S.ld = 0; S.d = d; S.fail = 0; paint(); }, function () {
      if (n < 3) return setTimeout(function () { load(n + 1); }, 1200 * (n + 1));   // Google drops the odd request: try again quietly first
      S.ld = 0; S.fail = 1; paint();
    });
  }

  var CSS = '#mfgv{--g1:#ffd76a;--g2:#ff8a3c;--mut:rgba(255,255,255,.7);position:relative;overflow:hidden;padding:clamp(76px,9vw,104px) 16px 96px;font-family:"Clash Display",system-ui,sans-serif;color:#fff;-webkit-text-fill-color:currentColor;text-align:left;background:radial-gradient(70% 420px at 50% 0,rgba(196,30,58,.42),transparent 75%),radial-gradient(40% 500px at 100% 60%,rgba(138,92,255,.18),transparent 70%),#0b0820}' +
    '#mfgv *{box-sizing:border-box}#mfgv p,#mfgv h1,#mfgv h2,#mfgv h3{margin:0!important}#mfgv .in{position:relative;max-width:760px;margin:0 auto}' +
    '#mfgv h1{font-size:clamp(38px,8.4vw,72px)!important;line-height:1!important;font-weight:700!important;letter-spacing:-.02em;color:#fff!important;text-align:center;text-wrap:balance}#mfgv h1 span{background:linear-gradient(90deg,var(--g1),var(--g2));-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}' +
    '#mfgv .sub{max-width:460px;margin:14px auto 0!important;text-align:center;font-size:17px!important;line-height:1.45!important;color:var(--mut)!important;text-wrap:balance}' +
    '#mfgv .tk{position:relative;margin-top:26px;color:#1d1400;background:linear-gradient(120deg,#ffe08a,#ffc24d 45%,#ff9f45);border-radius:20px;padding:22px 20px;-webkit-mask:radial-gradient(circle 12px at 0 50%,#0000 98%,#000) left/51% 100% no-repeat,radial-gradient(circle 12px at 100% 50%,#0000 98%,#000) right/51% 100% no-repeat;mask:radial-gradient(circle 12px at 0 50%,#0000 98%,#000) left/51% 100% no-repeat,radial-gradient(circle 12px at 100% 50%,#0000 98%,#000) right/51% 100% no-repeat}' +
    '#mfgv .tk h3{font-size:22px!important;line-height:1.1!important;font-weight:700!important;color:#1d1400!important}#mfgv .tk .t{margin-top:4px!important;font-size:15px!important;line-height:1.4!important;color:#4a3300!important}#mfgv .tk .row{display:flex;align-items:center;gap:18px;padding:0 8px}#mfgv .tk .n{font-size:clamp(58px,15vw,84px);line-height:.9;font-weight:700;letter-spacing:-.03em;font-variant-numeric:tabular-nums;color:#1d1400}#mfgv .tk .who{min-width:0}#mfgv .tk .who b{display:block;font-size:20px;font-weight:700;overflow:hidden;text-overflow:ellipsis}' +
    '#mfgv form{display:flex;gap:8px;margin-top:14px}#mfgv .f{position:relative;flex:1;min-width:0}#mfgv .f i{position:absolute;left:15px;top:50%;transform:translateY(-50%);font-style:normal;font-weight:600;color:#7a5a10;pointer-events:none}#mfgv input{width:100%;height:52px;border:0;border-radius:14px;padding:0 14px;font:500 16px "Clash Display",system-ui,sans-serif;color:#1d1400;-webkit-text-fill-color:#1d1400;background:#fff;outline:0;-webkit-appearance:none}#mfgv .tk input{padding-left:34px}#mfgv input:focus-visible,#mfgv button:focus-visible,#mfgv a:focus-visible,#mfgv summary:focus-visible{outline:3px solid #7ff3ff;outline-offset:2px}' +
    '#mfgv .b{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 20px;border:0;border-radius:14px;font:700 16px "Clash Display",system-ui,sans-serif;cursor:pointer;text-decoration:none!important;white-space:nowrap;transition:transform .15s,opacity .15s}#mfgv .ln .b{flex:none}#mfgv .b:active{transform:scale(.97)}#mfgv .b[disabled]{opacity:.6}#mfgv .b.dk{background:#1d1400;color:#ffe08a;-webkit-text-fill-color:#ffe08a}#mfgv .b.gd{background:linear-gradient(135deg,var(--g1),var(--g2));color:#1a1300!important;-webkit-text-fill-color:#1a1300}#mfgv .b.gh{background:rgba(255,255,255,.09);color:#fff!important;-webkit-text-fill-color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.18)}' +
    '#mfgv .er{margin-top:10px!important;font-size:14px!important;line-height:1.4!important;font-weight:600}#mfgv .tk .er{color:#8a0f1c!important}#mfgv .bx .er{color:#ff9aa5!important}#mfgv .bx .er.ok{color:#5ff0b4!important}' +
    '#mfgv .h{margin:40px 0 14px!important;font-size:26px!important;line-height:1.1!important;font-weight:700!important;color:#fff!important}#mfgv .bx{border-radius:20px;padding:18px;background:rgba(255,255,255,.055);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)}#mfgv .bx+.bx{margin-top:12px}' +
    '#mfgv .ln{display:flex;align-items:center;justify-content:space-between;gap:14px}#mfgv .ln h3{font-size:19px!important;line-height:1.2!important;font-weight:600!important;color:#fff!important}#mfgv .ln p{margin-top:4px!important;font-size:15px!important;line-height:1.35!important;color:var(--mut)!important}#mfgv .bar{height:10px;margin-top:15px;border-radius:9px;background:rgba(255,255,255,.1);overflow:hidden}#mfgv .bar i{display:block;height:100%;width:100%;border-radius:9px;transform-origin:0 50%;transform:scaleX(var(--v,0));transition:transform .8s cubic-bezier(.2,.8,.2,1);background:linear-gradient(90deg,var(--g1),var(--g2))}' +
    '#mfgv details summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:17px;font-weight:600;min-height:28px}#mfgv details summary::-webkit-details-marker{display:none}#mfgv details summary::after{content:"";width:9px;height:9px;flex:none;margin-right:4px;border-right:2px solid;border-bottom:2px solid;transform:rotate(45deg) translate(-2px,-2px);transition:transform .2s}#mfgv details[open] summary::after{transform:rotate(225deg)}#mfgv details p,#mfgv details li{font-size:15px!important;line-height:1.5!important;color:var(--mut)!important}#mfgv details ul{margin:12px 0 0;padding:0 0 0 18px}#mfgv details li{margin:0 0 7px}#mfgv .of{flex-wrap:wrap}#mfgv .of input{flex:1 1 230px}#mfgv .of .b{flex:1 1 100%}' +
    '#mfgv .pv{margin:0 auto 20px;width:max-content;max-width:100%;padding:7px 14px;border-radius:10px;font-size:14px;font-weight:600;background:#7ff3ff;color:#06222a}' +
    '' +
    '#mfgv{line-height:1.3;isolation:isolate}#mfgv .who b{line-height:1.2}#mfgv .ps b,#mfgv .ps span,#mfgv .ps em{line-height:1.25}' +
    '#mfgv .lt{position:absolute;left:0;right:0;top:0;height:64px;pointer-events:none}#mfgv .lt svg{position:absolute;inset:0;width:100%;height:100%}#mfgv .lt i{position:absolute;width:11px;height:15px;margin:-1px 0 0 -5px;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;background:var(--c);box-shadow:0 0 12px 3px var(--c);animation:gvTw 1.8s ease-in-out var(--d) infinite alternate}#mfgv .lt i::before{content:"";position:absolute;left:3px;top:-3px;width:5px;height:4px;border-radius:1px;background:#3b3560}@keyframes gvTw{0%,35%{opacity:1}100%{opacity:.28}}' +
    '#mfgv h1,#mfgv .sub,#mfgv .cd,#mfgv .pz,#mfgv .tk,#mfgv .tabs{animation:gvUp .7s cubic-bezier(.2,.9,.25,1.15) var(--in,0s) backwards}@keyframes gvUp{from{opacity:0;transform:translateY(26px) scale(.96)}}#mfgv .sub{--in:.08s}#mfgv .cd{--in:.14s}#mfgv .tabs{--in:.2s}#mfgv .pz{--in:.26s}#mfgv .pz+.pz{--in:.36s}#mfgv .tk{--in:.46s}' +
    '#mfgv h1 span{background-size:220% 100%;background-image:linear-gradient(90deg,#ffd76a,#ff8a3c 35%,#fff2c4 50%,#ff8a3c 65%,#ffd76a);animation:gvSh 4.5s linear infinite}@keyframes gvSh{from{background-position:220% 0}to{background-position:0 0}}' +
    '#mfgv .swap svg{animation:gvRot 5s cubic-bezier(.6,0,.3,1) infinite}@keyframes gvRot{0%,34%{transform:none}66%,84%{transform:rotate(180deg)}100%{transform:rotate(360deg)}}' +
    '#mfgv .glow{position:absolute;inset:4% 6%;border-radius:50%;background:radial-gradient(closest-side,var(--gl),transparent);animation:gvGl 2.5s ease-in-out infinite alternate}@keyframes gvGl{from{opacity:.35;transform:scale(.9)}to{opacity:.85;transform:scale(1.1)}}' +
    '#mfgv .lv{position:relative;z-index:2;display:inline-flex;align-items:center;gap:8px;margin-top:11px;padding:8px 13px;border-radius:99px;font-size:15px;font-weight:600;white-space:nowrap;background:rgba(0,0,0,.38);font-variant-numeric:tabular-nums}#mfgv .lv i,#mfgv .hd i{position:relative;width:8px;height:8px;flex:none;border-radius:50%;background:#3dffa2}#mfgv .lv i::after,#mfgv .hd i::after{content:"";position:absolute;inset:0;border-radius:50%;background:#3dffa2;animation:gvPi 1.7s ease-out infinite}@keyframes gvPi{to{transform:scale(3.4);opacity:0}}#mfgv .lv.up1{animation:gvPop .5s cubic-bezier(.2,.9,.3,1.5)}@keyframes gvPop{40%{transform:scale(1.16);background:rgba(61,255,162,.35)}}' +
    '#mfgv .tk::after{content:"";position:absolute;top:0;bottom:0;left:0;width:34%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.65),transparent);transform:translateX(-120%) skewX(-14deg);animation:gvSw 4.2s ease-in-out 1.2s infinite;pointer-events:none}@keyframes gvSw{45%,100%{transform:translateX(420%) skewX(-14deg)}}#mfgv .bar i{position:relative;overflow:hidden}' +
    '#mfgv .b.gd,#mfgv .b.dk{animation:gvBt 2.6s ease-in-out infinite}@keyframes gvBt{0%,72%,100%{transform:none}80%{transform:scale(1.045)}88%{transform:scale(.99)}}#mfgv .b:active{animation:none}' +
    '#mfgv .hd{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:40px 0 14px}#mfgv .hd .h{display:flex;align-items:center;gap:11px;margin:0!important}#mfgv .hd a{font-size:15px;font-weight:600;color:var(--g1)!important;-webkit-text-fill-color:var(--g1);padding:8px 0}' +
    '#mfgv .rc{list-style:none;margin:0;padding:0;border-radius:20px;overflow:hidden;background:rgba(255,255,255,.055);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)}#mfgv .rc li{display:flex;align-items:center;gap:12px;margin:0;padding:12px 16px;border-top:1px solid rgba(255,255,255,.07)}#mfgv .rc li:first-child{border-top:0}#mfgv .rc .av{width:40px;height:40px;flex:none;border-radius:50%;display:grid;place-items:center;font-size:17px;font-weight:700;background:var(--c);color:#120b2a;-webkit-text-fill-color:#120b2a;text-transform:uppercase}#mfgv .rc .nm{flex:1;min-width:0}#mfgv .rc b{display:block;font-size:16px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#mfgv .rc small{display:block;margin-top:1px;font-size:14px;color:var(--mut)}#mfgv .rc em{flex:none;font-style:normal;font-size:15px;font-weight:600;color:var(--g1);-webkit-text-fill-color:var(--g1)}#mfgv .rc li.nw{animation:gvNw 1.6s cubic-bezier(.2,.9,.3,1.1)}@keyframes gvNw{from{opacity:0;transform:translateY(-34px);background:rgba(61,255,162,.4)}35%{opacity:1;transform:none;background:rgba(61,255,162,.28)}}#mfgv .rc li.me{background:rgba(255,215,106,.13)}#mfgv .rc .no{display:block;padding:26px 18px;text-align:center;color:var(--mut)}' +
    '#mfgv-snow{position:fixed;left:0;top:0;width:100vw;height:100vh;height:100lvh;z-index:4;pointer-events:none;display:none}' +
    '' +
    '#mfgv .eb{position:relative;padding:0 18px 18px;text-align:center;overflow:hidden;background:radial-gradient(75% 190px at 50% 60px,color-mix(in srgb,var(--gl) 38%,transparent),transparent),rgba(255,255,255,.055)}#mfgv .bx h3{font-size:22px!important;line-height:1.2!important;font-weight:700!important;color:#fff!important}#mfgv .bx>p{margin-top:5px!important;font-size:15px!important;line-height:1.35!important;color:var(--mut)!important}#mfgv .eb .b{width:100%;margin-top:30px}' +
    '#mfgv .fan{position:relative;height:172px;margin-bottom:12px}#mfgv .fan img{position:absolute;left:50%;bottom:4px;width:auto;border-radius:7px;filter:drop-shadow(0 12px 16px rgba(0,0,0,.55));transform-origin:50% 120%;animation:gvFan 4.4s ease-in-out var(--dl,0s) infinite,gvOut .9s cubic-bezier(.2,.9,.25,1.25) backwards}@keyframes gvFan{0%,100%{transform:translateX(calc(-50% + var(--x))) rotate(var(--r))}50%{transform:translateX(calc(-50% + var(--x))) translateY(-9px) rotate(calc(var(--r)*1.12))}}@keyframes gvOut{from{transform:translateX(-50%) translateY(70px) scale(.6);opacity:0}}' +
    '@media(min-width:700px){#mfgv .fan{height:200px}#mfgv .fan img{zoom:1.15}}@media(max-width:480px){#mfgv .hl .ps em{font-size:13px;padding:4px 7px}#mfgv .ln .b{padding:0 15px}#mfgv .ln h3{font-size:18px!important}#mfgv .cd div{width:64px}}@media(prefers-reduced-motion:reduce){#mfgv *,#mfgv *::after{transition:none!important;animation:none!important}#mfgv .fan img{transform:translateX(calc(-50% + var(--x))) rotate(var(--r))}}' +
    '#mfgv .sub{max-width:520px}#mfgv h1{font-size:clamp(46px,11.5vw,88px)!important}' +
    '#mfgv .hero{position:relative;height:clamp(200px,52vw,290px);margin:20px auto 0;max-width:560px;animation:gvUp .7s cubic-bezier(.2,.9,.25,1.15) .15s backwards}#mfgv .hero .glow{inset:0 8%;--gl:rgba(61,255,162,.5)}#mfgv .hero img{position:absolute;left:50%;bottom:8%;width:auto;filter:drop-shadow(0 14px 18px rgba(0,0,0,.55));transform-origin:50% 130%;transform:translateX(calc(-50% + var(--x))) rotate(var(--r));animation:gvFan 4.4s ease-in-out var(--dl,0s) infinite,gvOut .9s cubic-bezier(.2,.9,.25,1.25) backwards}#mfgv .h0{height:60%;--x:-114%;--r:-19deg;--dl:-.7s}#mfgv .h1{height:60%;--x:114%;--r:19deg;--dl:-2.1s}#mfgv .h2{height:73%;--x:-56%;--r:-10deg;--dl:-1.5s}#mfgv .h3{height:73%;--x:56%;--r:10deg;--dl:-3s}#mfgv .h4{height:88%;--x:0%;--r:0deg}#mfgv .hero .swap{position:absolute;left:50%;bottom:0;width:60px;height:60px;margin-left:-30px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,var(--g1),var(--g2));color:#1a1300;box-shadow:0 0 0 5px #0b0820,0 8px 22px rgba(0,0,0,.5)}#mfgv .swap svg{width:30px;height:30px}' +
    '#mfgv .cn{text-align:center;margin-top:18px}#mfgv .cn .lv{margin:0;background:rgba(255,255,255,.08)}#mfgv .tk .row{justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:14px;padding:12px 12px 12px 18px;border-radius:14px;background:#fff}#mfgv .tk .cd1{font-size:clamp(19px,5.4vw,26px);font-weight:700;letter-spacing:.02em;color:#1d1400;user-select:all;-webkit-user-select:all;overflow-wrap:anywhere}#mfgv .tk .row .b{min-height:46px;animation:none;flex:1 0 140px;max-width:100%}#mfgv .tk .cd1{flex:0 1 auto}#mfgv .tk .dc{width:100%;margin-top:10px;background:#5865f2;color:#fff!important;-webkit-text-fill-color:#fff}' +
    '#mfgv .st{list-style:none;margin:0;padding:0;display:grid;gap:10px}#mfgv .st li{display:flex;gap:14px;align-items:center;margin:0;padding:15px 16px;border-radius:18px;background:rgba(255,255,255,.055);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)}#mfgv .st i{flex:none;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:18px;font-weight:700;background:linear-gradient(135deg,var(--g1),var(--g2));color:#1d1400;-webkit-text-fill-color:#1d1400}#mfgv .st b{display:block;font-size:17px;font-weight:600;line-height:1.25}#mfgv .st span{display:block;margin-top:2px;font-size:15px;line-height:1.35;color:var(--mut)}#mfgv .st li.ok i{background:#3dffa2}' +
    '#mfgv .up{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-top:40px}@media(max-width:480px){#mfgv .up{flex-direction:column;align-items:stretch;text-align:center}}@media(prefers-reduced-motion:reduce){#mfgv .hero img{transform:translateX(calc(-50% + var(--x))) rotate(var(--r))!important}}';
  CSS += '#mfgv{padding-bottom:250px;background:radial-gradient(80% 560px at 50% 0,rgba(224,28,58,.75),transparent 78%),radial-gradient(70% 520px at 0 900px,rgba(16,130,72,.5),transparent 72%),radial-gradient(70% 560px at 100% 1300px,rgba(214,28,56,.42),transparent 72%),linear-gradient(#2a0716,#0a1626 60%,#0d2338)}' +
    '#mfgv .mc{display:table;margin:0 auto 14px!important;padding:8px 18px;border-radius:99px;font-size:15px!important;font-weight:700!important;line-height:1.2!important;color:#fff!important;border:4px solid transparent;background:linear-gradient(#0f7a45,#0a5b33) padding-box,repeating-linear-gradient(135deg,#fff 0 7px,#e01f3d 7px 14px) border-box;box-shadow:0 8px 20px rgba(0,0,0,.35)}#mfgv h1{text-shadow:0 4px 0 rgba(70,0,14,.55)}#mfgv h1 span{text-shadow:none;filter:drop-shadow(0 4px 0 rgba(70,0,14,.55))}#mfgv .sub{color:#ffe6e9!important;font-size:18px!important}' +
    '#mfgv .hero .glow{--gl:rgba(255,196,80,.75)}#mfgv .hero .ray{position:absolute;left:50%;top:50%;width:150%;aspect-ratio:1;margin:-75% 0 0 -75%;background:repeating-conic-gradient(rgba(255,214,120,.2) 0 8deg,transparent 8deg 18deg);-webkit-mask:radial-gradient(closest-side,#000 15%,transparent 72%);mask:radial-gradient(closest-side,#000 15%,transparent 72%);animation:gvRy 60s linear infinite}@keyframes gvRy{to{transform:rotate(360deg)}}#mfgv .hero .hat{height:36%;bottom:auto;top:-8%;--x:16%;--r:9deg;z-index:3;animation:gvHt 4.4s ease-in-out infinite,gvOut .7s cubic-bezier(.2,.9,.25,1.3) .7s backwards}@keyframes gvHt{0%,100%{transform:translateX(calc(-50% + var(--x))) rotate(9deg)}50%{transform:translateX(calc(-50% + var(--x))) translateY(-9px) rotate(13deg)}}#mfgv .hero .swap{z-index:4;background:linear-gradient(135deg,#ff4a5c,#b30f2c);color:#fff;box-shadow:0 0 0 5px #ffd76a,0 8px 22px rgba(0,0,0,.5)}' +
    '#mfgv .tkw{position:relative;margin-top:34px}#mfgv .cap{position:absolute;left:-5px;top:-9px;width:calc(100% + 10px);height:34px;z-index:3;filter:drop-shadow(0 4px 3px rgba(60,0,10,.35));pointer-events:none}#mfgv .tk{margin-top:0;padding:38px 16px 20px;border-radius:26px;border:9px solid transparent;color:#fff;-webkit-mask:none;mask:none;background:radial-gradient(80% 120% at 50% 0,rgba(255,120,120,.4),transparent) padding-box,linear-gradient(140deg,#dc1c3a,#9c0c27) padding-box,repeating-linear-gradient(135deg,#fff 0 13px,#e01f3d 13px 26px) border-box;box-shadow:0 18px 50px -14px rgba(255,50,80,.75);overflow:hidden}#mfgv .tk h3{font-size:25px!important;color:#fff!important}#mfgv .tk .t,#mfgv .tk .t a{color:#ffe3e6!important;-webkit-text-fill-color:#ffe3e6!important}#mfgv .tk .er{color:#ffe08a!important}#mfgv .tk::after{background:linear-gradient(100deg,transparent,rgba(255,255,255,.3),transparent)}#mfgv .tk .b.dk{background:linear-gradient(135deg,#ffe58f,#ffb52e);color:#3a0510!important;-webkit-text-fill-color:#3a0510;box-shadow:0 4px 0 #a8640a}#mfgv .cn .lv{background:linear-gradient(#0f7a45,#0a5b33);box-shadow:0 6px 18px rgba(0,0,0,.35);padding:10px 18px 10px 16px;gap:13px}' +
    '#mfgv .h{display:flex;align-items:center;gap:10px;margin:48px 0 18px!important;font-size:28px!important}#mfgv .h svg{width:34px;height:34px;flex:none}' +
    '#mfgv .st{gap:22px}#mfgv .st li{position:relative;padding:24px 16px 17px;border-radius:20px;color:#fff;background:linear-gradient(140deg,#d61d3a,#8f0b24);box-shadow:0 12px 26px -10px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,255,255,.16)}#mfgv .st li:nth-child(2){background:linear-gradient(140deg,#128a4e,#08522d)}#mfgv .st .cap,#mfgv .jw .cap{top:-7px;height:22px;left:-3px;width:calc(100% + 6px)}#mfgv .st span{color:rgba(255,255,255,.88);font-size:16px}#mfgv .st b{font-size:19px;font-weight:700}#mfgv .st i,#mfgv .rc .av{position:relative;width:46px;height:46px;font-size:21px;background:radial-gradient(circle at 32% 26%,#fffbe6 0 9%,transparent 24%),radial-gradient(circle at 40% 35%,#ffe48c,#f0a52a 62%,#a8640a);color:#3a0510;-webkit-text-fill-color:#3a0510;box-shadow:0 5px 10px rgba(0,0,0,.4)}#mfgv .st i::before,#mfgv .rc .av::before{content:"";position:absolute;left:50%;top:-6px;width:13px;height:8px;margin-left:-6.5px;border-radius:3px 3px 0 0;background:linear-gradient(#fff,#b9c2d4)}#mfgv .st li.ok i{background:radial-gradient(circle at 32% 26%,#fff 0 9%,transparent 24%),radial-gradient(circle at 40% 35%,#8dffc8,#1fbf74 62%,#08522d)}' +
    '#mfgv .jw{position:relative}#mfgv .rc{background:linear-gradient(150deg,#0f6b3d,#073c22);padding-top:14px}#mfgv .rc li{padding:14px 16px}#mfgv .rc .av{width:42px;height:42px;font-size:18px;background:radial-gradient(circle at 32% 26%,rgba(255,255,255,.95) 0 9%,transparent 26%),radial-gradient(circle at 40% 35%,transparent 45%,rgba(0,0,0,.4)),var(--c)}#mfgv .rc small{color:rgba(255,255,255,.8)}' +
    '#mfgv .up{position:relative;margin-top:92px;padding:44px 18px 22px;background:linear-gradient(140deg,#dc1c3a,#8f0b24);box-shadow:0 16px 40px -12px rgba(255,50,80,.6),inset 0 0 0 1px rgba(255,255,255,.16)}#mfgv .up .bow{position:absolute;left:50%;top:-58px;width:128px;margin-left:-64px;filter:drop-shadow(0 6px 6px rgba(0,0,0,.4));transform-origin:50% 60%;animation:gvBw 3.2s ease-in-out infinite}@keyframes gvBw{0%,70%,100%{transform:none}78%{transform:rotate(-6deg) scale(1.06)}86%{transform:rotate(6deg) scale(1.06)}}#mfgv .up p{color:#ffe3e6!important}#mfgv .up .b.gd{color:#3a0510!important;-webkit-text-fill-color:#3a0510;box-shadow:0 4px 0 #a8640a}#mfgv details.bx{background:rgba(255,255,255,.1)}' +
    '#mfgv .land{position:absolute;left:0;bottom:0;width:100%;height:210px;display:block;pointer-events:none}' +
    '@media(min-width:700px){#mfgv .tk{padding:42px 26px 26px}}@media(prefers-reduced-motion:reduce){#mfgv .hero .hat{transform:translateX(calc(-50% + var(--x))) rotate(9deg)!important}}';
  CSS += '#mfgv .sw{position:relative;margin:0 -16px;padding:12px 16px 20px;display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x proximity;scroll-padding:0 16px;-webkit-overflow-scrolling:touch;scrollbar-width:none}#mfgv .sw::-webkit-scrollbar{display:none}#mfgv .sw a{flex:0 0 min(62vw,236px);scroll-snap-align:start;display:flex;flex-direction:column;border-radius:20px;overflow:hidden;text-decoration:none!important;color:#fff!important;-webkit-text-fill-color:#fff;background:linear-gradient(160deg,#c4183a,#7c0a20);box-shadow:0 12px 26px -8px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,255,255,.18);transition:transform .2s}#mfgv .sw a:active{transform:scale(.97)}@media(hover:hover){#mfgv .sw a:hover{transform:translateY(-5px)}}#mfgv .sw img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;object-position:50% 50%;margin:0}#mfgv .sw.hl a{background:linear-gradient(160deg,#5a2bd0,#2a1070)}#mfgv .sw.hl img{aspect-ratio:3/4}#mfgv .sw .i{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 12px 13px 14px;margin-top:auto}#mfgv .sw .i b{display:block;font-size:16px;font-weight:700;line-height:1.2}#mfgv .sw .i small{display:block;margin-top:2px;font-size:15px;font-weight:700;color:#ffd76a;-webkit-text-fill-color:#ffd76a}#mfgv .sw .i em{flex:none;font-style:normal;font-size:14px;font-weight:700;line-height:1;padding:12px 14px;border-radius:99px;background:linear-gradient(135deg,#ffe58f,#ffb52e);color:#3a0510;-webkit-text-fill-color:#3a0510}#mfgv .hs{margin:-8px 0 6px!important;font-size:16px!important;line-height:1.4!important;color:rgba(255,255,255,.88)!important}#mfgv .al{display:inline-block;padding:10px 0;font-size:16px;font-weight:700;color:#ffd76a!important;-webkit-text-fill-color:#ffd76a;text-decoration:underline!important;text-underline-offset:4px}';
  /* shop rows: [price, name, link, photo]. Christmas Day Deals hide themselves after Boxing Day */
  var IMG = 'https://d2j6dbq0eux0bg.cloudfront.net/images/71178600/products/', DAY_END = Date.UTC(2026, 11, 27);
  var DEALS = [['£170', 'PS170', 884738652, 6562378909], ['£100', 'PS100', 884792270, 6562375495], ['£80', 'PS80', 884738651, 6562375483], ['£60', 'PS60', 884738650, 6562378897], ['£45', 'PS45', 884792268, 6562381661], ['£30', 'PS30', 884792267, 6562375465]].map(function (d) { return [d[0], 'Day Deal', '/products/' + d[1] + '-Christmas-Day-Deal-p' + d[2], IMG + d[2] + '/' + d[3] + '.jpg']; });
  var HLP = [['£50', 'Unlimited', 884395424, 6558295413], ['£35', '1 Month', 884395423, 6558307816], ['£20', '1 Week', 884395422, 6558295337], ['£7.50', '1 Day', 884388662, 6558307808]].map(function (d) { return [d[0], d[1] + ' Pass', '/products/H&L-Helper-App-' + d[1].replace(' ', '-') + '-Pass-Unlimited-LTM-Points-p' + d[2], IMG + d[2] + '/' + d[3] + '.jpg']; });
  function shopRow(t, sub, list, cls, all, allT) {
    return '<h2 class="h">' + HOLLY + t + '</h2><p class="hs">' + sub + '</p><div class="sw' + cls + '">' + list.map(function (p) {
      return '<a href="' + esc(p[2]) + '" data-name="' + esc(p[1]) + '"><img alt="' + esc(p[1] + ' ' + p[0]) + '" loading="lazy" decoding="async" src="' + p[3] + '"><span class="i"><span><b>' + esc(p[1]) + '</b><small>' + p[0] + '</small></span><em>View</em></span></a>';
    }).join('') + '</div><a class="al" href="' + esc(all) + '">' + allT + '</a>';
  }
  var CAP = '<svg class="cap" viewBox="0 0 300 26" preserveAspectRatio="none" aria-hidden="true"><path fill="#fff" d="M9 3H291Q299 3 300 11q-9 8 -18 0q-10.5 16 -21 0q-9 13 -18 0q-14 4 -28 0q-11.5 12 -23 0q-12 7 -24 0q-9.5 15 -19 0q-9 6 -18 0q-9 11 -18 0q-8.5 5 -17 0q-11.5 14 -23 0q-12.5 6 -25 0q-11 13 -22 0q-13 6 -26 0Q1 3 9 3z"/></svg>';
  var HOLLY = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M31 36C22 40 10 38 3 26c5 0 7-2 8-6 4 1 7-1 9-5 8 4 12 12 11 21Z" fill="#23b265"/><path d="M33 36c9 4 21 2 28-10-5 0-7-2-8-6-4 1-7-1-9-5-8 4-12 12-11 21Z" fill="#128a4e"/><circle cx="25" cy="42" r="8" fill="#ff3b52"/><circle cx="39" cy="42" r="8" fill="#e01f3d"/><circle cx="32" cy="52" r="8" fill="#ff5a6d"/><path d="M21 39q2-3 5-2M35 39q2-3 5-2M28 49q2-3 5-2" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
  function tree(x, y, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><rect x="-5" y="0" width="10" height="16" fill="#5a3216"/><path d="M0-92L26-52H14L36-24H20L44 2H-44L-20-24H-36L-14-52H-26Z" fill="#0f7a45"/><path d="M0-92L26-52H14L36-24H20L44 2H0Z" fill="#0a5b33"/><path d="M0-92L13-72Q6-66 0-71Q-6-66-13-72ZM-22-46q7 7 14 0q8 7 16 0q7 7 14 0l-6-7H-16ZM-30-16q8 8 16 0q8 8 15 0q8 8 15 0q7 8 14 0l-9-8H-23Z" fill="#fff"/><path d="M0-106l4 9 10 1-8 6 3 10-9-6-9 6 3-10-8-6 10-1Z" fill="#ffd24d"/><circle cx="-10" cy="-32" r="4" fill="#ff3b52"/><circle cx="13" cy="-34" r="4" fill="#ffd24d"/><circle cx="-22" cy="-4" r="4" fill="#ffd24d"/><circle cx="4" cy="-5" r="4" fill="#5fb8ff"/><circle cx="25" cy="-4" r="4" fill="#ff3b52"/></g>'; }
  var LAND = '<svg class="land" viewBox="0 0 400 210" preserveAspectRatio="xMidYMax meet" style="overflow:visible" aria-hidden="true"><path d="M-900 214L-900 111L-880 110L-860 110L-840 111L-820 113L-800 115L-780 118L-760 120L-740 121L-720 122L-700 122L-680 122L-660 123L-640 123L-620 125L-600 126L-580 129L-560 131L-540 133L-520 134L-500 134L-480 132L-460 130L-440 127L-420 124L-400 120L-380 117L-360 115L-340 114L-320 114L-300 115L-280 115L-260 116L-240 117L-220 117L-200 116L-180 116L-160 115L-140 115L-120 116L-100 118L-80 121L-60 124L-40 127L-20 130L0 133L20 134L40 134L60 133L80 131L100 129L120 126L140 124L160 122L180 121L200 121L220 121L240 120L260 120L280 119L300 118L320 116L340 114L360 112L380 111L400 111L420 112L440 114L460 117L480 120L500 124L520 127L540 129L560 130L580 131L600 130L620 129L640 128L660 128L680 127L700 127L720 127L740 128L760 128L780 127L800 126L820 123L840 121L860 117L880 114L900 112L920 110L940 110L960 110L980 112L1000 115L1020 117L1040 120L1060 122L1080 123L1100 124L1120 125L1140 125L1160 125L1180 125L1200 126L1220 128L1240 130L1260 131L1280 132L1300 133L1300 214Z" fill="#b9cbe4"/>' + [[-520, 128, .9], [-330, 124, 1.2], [-190, 122, .8], [-70, 124, 1.1], [46, 124, 1], [98, 128, .66], [318, 116, .74], [362, 122, 1.12], [480, 124, .9], [610, 120, 1.2], [760, 118, .8], [900, 118, 1.1]].map(function (t) { return tree(t[0], t[1], t[2]); }).join('') + '<path d="M-900 214L-900 161L-880 160L-860 158L-840 156L-820 154L-800 153L-780 152L-760 151L-740 150L-720 150L-700 150L-680 150L-660 150L-640 149L-620 149L-600 148L-580 146L-560 145L-540 144L-520 143L-500 142L-480 142L-460 143L-440 144L-420 146L-400 148L-380 151L-360 153L-340 156L-320 158L-300 159L-280 160L-260 160L-240 160L-220 160L-200 159L-180 158L-160 157L-140 157L-120 156L-100 156L-80 156L-60 156L-40 156L-20 156L0 156L20 155L40 154L60 152L80 150L100 148L120 145L140 144L160 142L180 141L200 141L220 141L240 142L260 144L280 146L300 148L320 150L340 152L360 153L380 154L400 155L420 155L440 155L460 155L480 155L500 155L520 156L540 157L560 157L580 159L600 160L620 161L640 161L660 161L680 161L700 160L720 158L740 156L760 153L780 151L800 148L820 146L840 144L860 143L880 143L900 143L920 144L940 145L960 146L980 147L1000 148L1020 148L1040 149L1060 149L1080 149L1100 149L1120 149L1140 149L1160 150L1180 151L1200 152L1220 154L1240 156L1260 158L1280 160L1300 162L1300 214Z" fill="#fff"/></svg>';
  var SWAP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h15l-4-4M20 15H5l4 4"/></svg>';
  function shell() {
    var L = '', C = ['#ff4d5e', '#ffd76a', '#3dffa2', '#5fb8ff', '#ff7ae0'];
    for (var i = 0; i < 13; i++) { var x = (i + .5) / 13, u = (x * 3) % 1; L += '<i style="left:' + (x * 100).toFixed(1) + '%;top:' + (12 + 4 * u * (1 - u) * 26).toFixed(1) + 'px;--c:' + C[i % 5] + ';--d:-' + (i * .53 % 1.8).toFixed(2) + 's"></i>'; }
    return '<div class="lt" aria-hidden="true"><svg viewBox="0 0 300 64" preserveAspectRatio="none"><path d="M0 10Q50 64 100 10Q150 64 200 10Q250 64 300 10" fill="none" stroke="#3b3560" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>' + L + '</div>' +
      '<div class="in">' + (TEST ? '<div class="pv">Preview: only you can see this page</div>' : '') +
      '<p class="mc">Merry Christmas from MadFutShop</p><h1>5 Free <span style="white-space:nowrap">Bot Trades</span></h1><p class="sub">Our gift to you. One claim per person.</p>' +
      '<div class="hero" aria-hidden="true"><span class="ray"></span><span class="glow"></span>' + ['card-heritage.webp', 'card-us.webp', 'card-totw.webp', 'card-potm.webp', 'card-icon.webp'].map(function (f, n) { return '<img alt="" class="h' + n + '" src="' + CDN + f + '">'; }).join('') + '<img alt="" class="hat" src="' + (GV.base || CDN) + 'xmas/hat.svg"><span class="swap">' + SWAP + '</span></div>' +
      '<div class="tkw">' + CAP + '<div class="tk" aria-live="polite"></div></div><div class="cn"><span class="lv"><i></i><span data-c>Loading</span></span></div>' +
      '<h2 class="h">' + HOLLY + 'How it works</h2><ol class="st"></ol>' +
      (Date.now() < DAY_END ? shopRow('Christmas Day Deals', '100% Collection in every deal. Gone after Boxing Day.', DEALS, '', '/products/Christmas-Day-Deals-c210950900', 'See all Christmas Day Deals') : '') +
      shopRow('H&amp;L Helper App', 'Tells you Higher or Lower, so you can stack up LTM points.', HLP, ' hl', '/products/H&L-Helper-App-c210907223', 'See the H&amp;L Helper App') +
      '<div class="jc"></div>' +
      '<div class="bx up"><img alt="" class="bow" src="' + (GV.base || CDN) + 'xmas/bow.svg"><div><h3>Need more than 5?</h3><p>Bigger bot trade bundles are in the shop.</p></div><a class="b gd" href="/products/Madfut-27-Bot-Trades-c162414845">Shop bot trades</a></div>' +
      '<h2 class="h">' + HOLLY + 'Good to know</h2>' +
      '<details class="bx"><summary>Rules</summary><ul><li>Free for everyone, no purchase needed.</li><li>One claim per person. We check the code and the Discord account before trading, and claims from extra accounts are refused.</li><li>Your code only works with the Discord name you typed in, once.</li><li>For MadFut 27 only. It can\'t be swapped for cash or other items.</li><li>We can stop new claims at any time.</li><li>Your Discord name is kept private. Only a shortened version shows on this page.</li><li>Run by MadFutShop: contact@madfutshop.com. Not run or sponsored by Discord, Apple, Google or MADFUT.</li></ul></details>' +
      '<details class="bx old"><summary>Entered the x500 giveaway?</summary><p class="ow" style="margin-top:12px!important"></p></details></div>' + LAND;
  }
  function ticket() {
    var d = S.d, me = d && d.me;
    if (me) {
      if (me.given) return '<h3>Your 5 bot trades are done</h3><p class="t">Claimed by ' + esc(me.name) + '. Enjoy them!</p>';
      return '<h3>Your code is ready</h3><p class="t">Join our Discord as ' + esc(me.name) + ', open a ticket and paste this in.</p>' +
        '<div class="row"><span class="cd1">' + esc(me.code) + '</span><button type="button" class="b dk" data-cp="' + esc(me.code) + '">Copy code</button></div>' +
        '<a class="b dc" href="' + DISCORD + '" target="_blank" rel="noopener">Open Discord</a><p class="t" style="margin-top:10px!important;font-size:14px!important">Your code stays on this page if you come back on this phone.</p>';
    }
    if (d && !d.on) return '<h3>This one has finished</h3><p class="t">All the free bot trades have been claimed. Follow us so you don\'t miss the next one.</p>';
    return '<h3>Claim yours now</h3><p class="t">Type your Discord username. That\'s where we trade with you.</p>' +
      '<form><div class="f"><i>@</i><input name="n" value="" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="32" placeholder="discordname" aria-label="Discord username"></div><button class="b dk"' + (S.busy ? ' disabled' : '') + '>' + (S.busy ? 'Claiming' : 'Claim free') + '</button></form>' + (S.err ? '<p class="er" role="alert">' + S.err + '</p>' : '<p class="t" style="margin-top:10px!important;font-size:14px!important">No Discord yet? <a href="' + DISCORD + '" target="_blank" rel="noopener" style="font-weight:700;text-decoration:underline!important">Make an account first</a>, it\'s free.</p>');
  }
  function steps() {
    var me = S.d && S.d.me, g = me && me.given;
    return [['Add your Discord name', 'So the code is yours only.', me], ['Get your code', 'It shows up here straight away.', me], ['Open a ticket in our Discord', 'Paste the code and we\'ll sort your 5 bot trades.', g]].map(function (x, i) {
      return '<li' + (x[2] ? ' class="ok"' : '') + '>' + CAP + '<i>' + (x[2] ? '✓' : i + 1) + '</i><div><b>' + x[0] + '</b><span>' + x[1] + '</span></div></li>';
    }).join('');
  }
  var AV = ['#ffc83d', '#ff5a6d', '#7fd6ff', '#ffffff', '#ffa24d', '#ff8fb0'];
  function ago(t) { var x = Math.max(0, Date.now() / 1000 - t); return x < 60 ? 'just now' : x < 3600 ? Math.floor(x / 60) + 'm ago' : x < 86400 ? Math.floor(x / 3600) + 'h ago' : Math.floor(x / 86400) + 'd ago'; }
  var seen = null, cnt = -1;
  function feed(f) {
    if (!f || !el) return;
    var rec = (f.recent || []).slice(0, 5), old = seen; seen = {};
    rec.forEach(function (r) { seen[r[0] + r[1]] = 1; });
    put('.jc', rec.length ? '<h2 class="h">' + HOLLY + 'Just claimed</h2><div class="jw">' + CAP + '<ul class="rc">' + rec.map(function (r) {
      var c = r[0].charCodeAt(0) + r[0].charCodeAt(r[0].length - 1);
      return '<li class="' + (old && !old[r[0] + r[1]] ? 'nw' : '') + '"><span class="av" style="--c:' + AV[c % 6] + '">' + esc(r[0].charAt(0)) + '</span><span class="nm"><b>' + esc(r[0]) + '</b><small>' + ago(r[1]) + '</small></span><em>5 Bot Trades</em></li>';
    }).join('') + '</ul></div>' : '');
    var c = el.querySelector('[data-c]'), up = cnt >= 0 && f.claimed > cnt, from = cnt < 0 ? 0 : cnt; cnt = f.claimed;
    roll(c, from, cnt, function (n) { return cnt ? num(n) + (cnt === 1 ? ' person has claimed' : ' people have claimed') : 'Be the first to claim'; });
    if (up) { var p = c.parentNode; p.classList.remove('up1'); void p.offsetWidth; p.classList.add('up1'); }
  }
  var pollT = 0, gap = 25000;
  function poll() {
    clearTimeout(pollT); if (!el || !el.isConnected) return;
    pollT = setTimeout(function () {
      if (document.hidden) return poll();
      call('gv=free&lite=1').then(function (f) { gap = 25000; feed(f); poll(); }, function () { gap = Math.min(120000, gap * 2); poll(); });
    }, gap + Math.random() * 5000);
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
    var i = el.querySelector('.tk input'), v = i ? i.value : clean(ls('mfp_dc')), foc = i && document.activeElement === i;
    put('.tk', ticket()); put('.st', steps());
    i = el.querySelector('.tk input'); if (i) { if (i.value !== v) i.value = v; if (foc) i.focus(); }
    var w = S.d && S.d.winners || {};
    put('.ow', w.bt500 || w.pk500 ? (w.bt500 ? 'x500 Bot Trades: <b>' + esc(w.bt500) + '</b><br>' : '') + (w.pk500 ? 'x500 Packs: <b>' + esc(w.pk500) + '</b><br>' : '') + 'We\'ll message you there. You have 7 days to reply.' : 'Entries closed on Christmas Eve and yours is safe. The winners will be shown right here once they\'re picked.');
    if (S.d) feed(S.d); else if (S.fail) el.querySelector('[data-c]').textContent = 'Free for everyone';
  }
  function roll(n, from, to, fmt) {
    cancelAnimationFrame(n._r || 0); if (from === to || calm) { n.textContent = fmt(to); return; }
    var t0 = 0; n._r = requestAnimationFrame(function f(t) { t0 = t0 || t; var k = Math.min(1, (t - t0) / 900); n.textContent = fmt(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)))); if (k < 1) n._r = requestAnimationFrame(f); });
  }
  function submit(e) {
    var f = e.target.closest('.tk form'); if (!f) return; e.preventDefault();
    if (S.busy) return;
    var n = clean(f.n.value); ls('mfp_dc', n); f.n.value = n;
    if (!/^[a-z0-9._]{2,32}$/.test(n)) { S.err = n ? ERR.name : 'Type your Discord username first.'; paint(); return; }
    S.busy = 1; S.err = ''; paint();
    call('gv=fclaim&name=' + encodeURIComponent(n)).then(function (d) { S.d = d; S.busy = ''; paint(); party(); }, function (x) { S.busy = ''; S.err = ERR[x.err] || ERR.net; if (x.err === 'off' && S.d) S.d.on = false; paint(); });
  }
  function copy(b) {
    var t = b.getAttribute('data-cp'), ok = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy code'; }, 1800); };
    var old = function () { var i = document.createElement('textarea'); i.value = t; i.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(i); i.select(); try { if (document.execCommand('copy')) ok(); } catch (e) {} i.remove(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, old); else old();
  }

  window.__mfGive = function (host) {
    if (el && el.isConnected && host.contains(el)) return;
    if (!document.getElementById('mfgv-css')) { var c = document.createElement('style'); c.id = 'mfgv-css'; c.textContent = CSS + 'html.mfsoon-pg .ins-tile.mfsoon-host>#mfgv{display:block!important}'; document.head.appendChild(c); }
    var ld = document.querySelector('.mfgv-ld'); if (ld) ld.remove();
    if (el) el.remove();
    el = document.createElement('section'); el.id = 'mfgv'; el.innerHTML = shell(); host.appendChild(el);
    el.addEventListener('submit', submit);
    el.addEventListener('click', function (e) { var b = e.target.closest('[data-cp]'); if (b) copy(b); });
    document.title = '5 Free MadFut 27 Bot Trades | MadFutShop';
    cnt = -1; seen = null; paint(); load(); snow(); poll();
  };
  /* mount by itself: on a slow connection this file can arrive after the page has settled, when nothing else would call it */
  function mount() {
    if (!/^\/(mfminigames|giveaways)\/?$/i.test(location.pathname)) return;
    var h = document.querySelector('.ins-tile.mfsoon-host'); if (h) window.__mfGive(h);
  }
  mount(); setInterval(mount, 600);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && el && el.isConnected) load(); });
})();

})(window.__mfSI || setInterval);
});
} catch (e) { if (window.console) console.error("mf giveaway.js", e); }
