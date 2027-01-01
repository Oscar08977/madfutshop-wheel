/* MadFutShop on-demand piece mffree.js: freepacks.js (loaded by lazy.js) */
/* ==== freepacks.js ==== */
try {
(window.__mfRun || function (n, f) { f(); })('freepacks.js', function () {
(function (setInterval) {
/* 5 Free Packs page (/FreePacks, in the old Loyalty page's slot). Everyone can claim once: Discord name in, personal MFP5- code out
   (free-packs.gs checks one per player and one per Discord name). The code is redeemed in a Discord ticket. Loaded by lazy.js only on that page. */
(function () {
  if (window.__mfFree) return;
  var GV = window.__mfGV || {}, TEST = !!GV.fpTest;
  var API = 'https://script.google.com/macros/s/AKfycbwW25Fz5r9Ywy0gLT3bxVHr2nO24osyCNZ5t5a-grEmX9FQ9h-SwcohUlLLR1L6gX8a/exec';
  var PK = (GV.base || 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@main/') + 'pk/', DISCORD = 'https://discord.gg/sxtbRPu2Yx';
  var S = { d: null, err: '', busy: 0, p: [] }, el = null,
    PL = [['96', '96+ Pack'], ['95', '95+ Pack'], ['94', '94+ Pack'], ['93', '93+ Pack'], ['92', '92+ Pack'], ['91', '91+ Pack'], ['90', '90+ Pack'], ['89', '89+ Pack'],
      ['g-icon2', '100% Icon Pack'], ['g-hero', '100% Hero Pack'], ['g-ww', '100% Winter Wildcards Pack'], ['triple', 'x3 Special Pack'], ['totw', 'TOTW Pack'], ['rainbow', 'Rainbow Pack'], ['super', 'Super Gold Pack'], ['random', 'Random Pack']], calm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k) || ''; localStorage.setItem(k, v); } catch (e) {} return ''; }
  function pid() { var p = ls('mfp_pid'); if (!p) { p = (Date.now().toString(36) + Math.random().toString(36).slice(2, 10)).slice(0, 20); ls('mfp_pid', p); } return p; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function clean(v) { return String(v || '').trim().replace(/^@+/, '').replace(/#\d{1,4}$/, '').replace(/\s+/g, '').toLowerCase(); }
  var ERR = {
    name: 'Use your Discord username: letters, numbers, full stops and underscores.',
    taken: 'That Discord name has already claimed. Your code is on the phone you claimed with.',
    busy: 'Lots of people are claiming right now. Try again in a minute.',
    off: 'The free packs have finished.',
    net: 'That didn’t go through. Check your connection and try again.'
  };
  function call(q) {
    var c = window.AbortController ? new AbortController() : null, t = setTimeout(function () { if (c) c.abort(); }, 20000);
    return fetch(API + '?' + q + '&pid=' + encodeURIComponent(pid()) + (TEST ? '&gt=1' : '') + '&_=' + Date.now(), c ? { signal: c.signal } : {})
      .then(function (r) { return r.json(); }).then(function (d) { clearTimeout(t); if (!d || !d.ok) throw { err: (d && d.err) || 'net' }; return d; }, function () { clearTimeout(t); throw { err: 'net' }; });
  }
  function load(n) {
    n = n || 0;
    call('gv=fpk').then(function (d) { S.d = d; paint(); }, function () { if (n < 3) setTimeout(function () { load(n + 1); }, 1200 * (n + 1)); });
  }
  var CSS = '#mffp{--gold:#ffcf5c;--ink:#1a1300;--mut:#c3c9ee;position:relative;overflow:hidden;overflow:clip;padding:0 16px 96px;font:500 16px/1.4 "Clash Display",system-ui,sans-serif;color:#fff;-webkit-text-fill-color:currentColor;background:linear-gradient(#2a0f6b,#150a3c 560px,#0b0820 1100px)}#mffp *{box-sizing:border-box}#mffp p,#mffp h1,#mffp h2,#mffp h3{margin:0!important}#mffp .in{position:relative;max-width:620px;margin:0 auto}#mffp :focus-visible{outline:3px solid #7ff3ff!important;outline-offset:2px}' +
    '#mffp .sg{position:relative;padding-top:34px;text-align:center}#mffp .sg::before{content:"";position:absolute;left:50%;top:-40px;width:min(1100px,190vw);height:460px;transform:translateX(-50%);background:conic-gradient(from 142deg at 50% 0,transparent 0deg,rgba(165,120,255,.3) 24deg,rgba(226,205,255,.42) 38deg,rgba(165,120,255,.3) 52deg,transparent 76deg);-webkit-mask:linear-gradient(#000 45%,transparent);mask:linear-gradient(#000 45%,transparent);pointer-events:none}' +
    '#mffp canvas{position:absolute;left:0;top:0;width:100%;height:620px;pointer-events:none}#mffp .ray{position:absolute;left:50%;top:150px;width:900px;height:900px;margin:-450px 0 0 -450px;background:repeating-conic-gradient(rgba(190,140,255,.17) 0 9deg,transparent 9deg 20deg);-webkit-mask:radial-gradient(closest-side,#000 10%,transparent 68%);mask:radial-gradient(closest-side,#000 10%,transparent 68%);animation:fpRay 40s linear infinite}@keyframes fpRay{to{transform:rotate(360deg)}}' +
    '#mffp .fan{position:relative;height:calc(var(--w)*1.52);--w:clamp(132px,37vw,190px)}#mffp .fan>i{position:absolute;left:50%;top:0;width:var(--w);margin-left:calc(var(--w)/-2);transform:translate(var(--x),var(--y)) rotate(var(--r)) scale(var(--s));animation:fpIn .75s cubic-bezier(.2,1.3,.35,1) var(--d) backwards}#mffp .fan img{display:block;width:100%;height:auto;aspect-ratio:540/772;filter:drop-shadow(0 14px 18px rgba(6,0,24,.6));animation:fpFl 2.6s ease-in-out calc(var(--d)*-7) infinite}#mffp .fan>i:last-child img{animation:fpBig 2.4s ease-in-out infinite}#mffp .fan>i:last-child::before{content:"";position:absolute;inset:-22%;border-radius:50%;background:radial-gradient(closest-side,rgba(255,80,190,.75),transparent);animation:fpGl 1.2s ease-in-out infinite alternate}#mffp .fan>i:last-child img{position:relative}' +
    '@keyframes fpIn{from{opacity:0;transform:translate(0,-240px) rotate(0) scale(1.25)}}@keyframes fpFl{50%{transform:translateY(-12px) rotate(3deg)}}@keyframes fpBig{0%,60%,100%{transform:none}66%{transform:rotate(-4deg) scale(1.05)}72%{transform:rotate(4deg) scale(1.07)}78%{transform:rotate(-3deg) scale(1.05)}84%{transform:rotate(2deg) scale(1.02)}}@keyframes fpGl{from{opacity:.45;transform:scale(.85)}to{opacity:1;transform:scale(1.12)}}' +
    '#mffp h1{position:relative;margin-top:16px!important;font-size:clamp(46px,12.5vw,80px)!important;line-height:1!important;font-weight:700!important;letter-spacing:-.025em;color:#fff!important}#mffp h1 em{display:inline-block;animation:fpFive 1.6s cubic-bezier(.3,1.6,.5,1) infinite;font-style:normal;color:var(--gold);-webkit-text-fill-color:var(--gold)}#mffp .sub{position:relative;margin-top:10px!important;color:var(--mut)!important;font-size:17px!important}' +
    '#mffp .tk{position:relative;margin-top:26px;padding:22px 20px;border-radius:24px;background:rgba(160,130,255,.15);box-shadow:inset 0 0 0 1px rgba(190,170,255,.26)}#mffp h3{font-size:23px!important;line-height:1.15!important;font-weight:700!important;color:#fff!important}#mffp .t{margin-top:5px!important;font-size:15px!important;line-height:1.45!important;color:var(--mut)!important}#mffp .t a{color:#fff!important;-webkit-text-fill-color:#fff;text-decoration:underline!important;text-underline-offset:3px}#mffp .er{margin-top:10px!important;font-size:15px!important;font-weight:600;color:#ffb3bd!important}' +
    '#mffp form{display:flex;gap:10px;margin:16px 0 0}#mffp .f{position:relative;flex:1;min-width:0}#mffp .f i{position:absolute;left:16px;top:50%;transform:translateY(-50%);font-style:normal;font-weight:600;color:#6a5f95}#mffp input{width:100%;height:54px;border:0;border-radius:15px;padding:0 14px 0 36px;font:500 16px "Clash Display",system-ui,sans-serif;color:#150a3c;-webkit-text-fill-color:#150a3c;background:#fff;-webkit-appearance:none}#mffp input::placeholder{color:#6a5f95;-webkit-text-fill-color:#6a5f95}' +
    '#mffp .b{display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:0 24px;border:0;border-radius:15px;font:700 16px "Clash Display",system-ui,sans-serif;background:var(--gold);color:var(--ink)!important;-webkit-text-fill-color:var(--ink);cursor:pointer;white-space:nowrap;text-decoration:none!important;transition:transform .15s}#mffp .b:active{transform:scale(.97)}#mffp .b[disabled]{opacity:.6}#mffp .b.dc{width:100%;margin-top:10px;background:#5865f2;color:#fff!important;-webkit-text-fill-color:#fff}' +
    '#mffp .row{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:16px;padding:10px 10px 10px 18px;border-radius:17px;background:#fff}#mffp .cd{font-size:clamp(19px,5.4vw,25px);font-weight:700;color:#150a3c;-webkit-text-fill-color:#150a3c;user-select:all;-webkit-user-select:all;overflow-wrap:anywhere}#mffp .row .b{min-height:48px;flex:1 0 130px}' +
    '#mffp .ct{position:relative;display:flex;align-items:center;justify-content:center;gap:9px;min-height:34px;margin-top:14px!important;font-size:17px!important;font-weight:600;color:#fff!important}#mffp .ct b{font-size:28px;line-height:1;font-weight:700;color:var(--gold);-webkit-text-fill-color:var(--gold);font-variant-numeric:tabular-nums}#mffp .ct i{position:relative;width:9px;height:9px;border-radius:50%;background:#3dffa2;margin-right:2px}#mffp .ct i::after{content:"";position:absolute;inset:0;border-radius:50%;background:#3dffa2;animation:fpPi 1.7s ease-out infinite}@keyframes fpPi{to{transform:scale(3.4);opacity:0}}#mffp .ct.up b{animation:fpCt .6s cubic-bezier(.2,1.6,.4,1)}@keyframes fpCt{40%{transform:scale(1.45)}}#mffp .ct:not(.on){visibility:hidden}' +
    '#mffp .of{position:relative;display:flex;align-items:center;gap:18px;margin-top:26px;padding:22px 20px;border-radius:24px;overflow:hidden;background:linear-gradient(115deg,#5b21d6,#a21caf 55%,#5b21d6);background-size:220% 100%;animation:fpOf 6s linear infinite}@keyframes fpOf{to{background-position:-220% 0}}#mffp .ofi{position:relative;flex:none;width:126px;height:150px}#mffp .ofi i{position:absolute;left:50%;top:8px;width:84px;margin-left:-42px}#mffp .ofi img{display:block;width:100%;height:auto;aspect-ratio:540/772;filter:drop-shadow(0 9px 11px rgba(20,0,50,.5));animation:fpFl 2.6s ease-in-out infinite}#mffp .ofi .o0{transform:translateX(-30px) rotate(-13deg) scale(.9)}#mffp .ofi .o2{transform:translateX(30px) rotate(13deg) scale(.9)}#mffp .ofi .o1{z-index:1}#mffp .ofi .o0 img{animation-delay:-.9s}#mffp .ofi .o2 img{animation-delay:-1.7s}#mffp .oft{flex:1;min-width:0}#mffp .oft p{margin-top:5px!important;font-size:15px!important;line-height:1.4!important;color:#f1e2ff!important}#mffp .oft p b{color:#fff;font-weight:700}#mffp .oft .er:empty{display:none}#mffp .oft .er{color:#ffe08a!important}#mffp .ofp{display:flex;align-items:baseline;gap:10px;margin:10px 0 12px}#mffp .ofp strong{font-size:34px;line-height:1;font-weight:700;color:var(--gold);-webkit-text-fill-color:var(--gold)}#mffp .ofp s{font-size:18px;color:#dcc3f5;text-decoration:line-through}#mffp .of .b{width:100%;min-height:50px}' +
    '#mffp h2{margin:46px 0 16px!important;font-size:27px!important;line-height:1.1!important;font-weight:700!important;color:#fff!important;text-align:left}#mffp ol{list-style:none;margin:0;padding:0}#mffp ol li{display:flex;gap:16px;margin:0;padding:15px 0;border-top:1px solid rgba(190,170,255,.18)}#mffp ol li:first-child{border-top:0;padding-top:0}#mffp ol i{flex:none;width:34px;font-style:normal;font-size:30px;line-height:1;font-weight:700;color:var(--gold);-webkit-text-fill-color:var(--gold)}#mffp ol b{display:block;font-size:18px;font-weight:600;line-height:1.25}#mffp ol span{display:block;margin-top:3px;font-size:15px;color:var(--mut)}' +
    '' +
    '#mffp details{margin-top:34px;border-top:1px solid rgba(190,170,255,.18);border-bottom:1px solid rgba(190,170,255,.18)}#mffp summary{display:flex;align-items:center;justify-content:space-between;min-height:58px;cursor:pointer;list-style:none;font-size:17px;font-weight:600}#mffp summary::-webkit-details-marker{display:none}#mffp summary::after{content:"+";font-size:26px;font-weight:500;color:var(--gold)}#mffp details[open] summary::after{content:"\\2212"}#mffp ul{margin:0 0 18px;padding:0 0 0 18px}#mffp ul li{margin:0 0 7px;font-size:15px;color:var(--mut)}' +
    '@keyframes fpFive{0%,55%,100%{transform:none}68%{transform:scale(1.28) rotate(-9deg)}82%{transform:scale(1.08) rotate(5deg)}}' +
    '#mffp .pk{position:relative;margin-top:30px}#mffp .pk h3{text-align:center;font-size:25px!important}#mffp .sl{display:grid;grid-template-columns:repeat(5,1fr);gap:9px;max-width:440px;margin:16px auto 22px}#mffp .sl button{position:relative;display:block;width:100%;aspect-ratio:540/772;margin:0;padding:0;border:0;border-radius:9px;background:rgba(150,110,255,.16);box-shadow:inset 0 0 0 2px rgba(190,160,255,.42);color:#c9b8ff;-webkit-text-fill-color:#c9b8ff;font:700 22px/1 "Clash Display",system-ui,sans-serif;-webkit-appearance:none;touch-action:manipulation}#mffp .sl .nx{animation:fpNx 1s ease-in-out infinite alternate}@keyframes fpNx{to{box-shadow:inset 0 0 0 3px #ffcf5c,0 0 22px rgba(255,207,92,.55);color:#ffcf5c;-webkit-text-fill-color:#ffcf5c}}#mffp .sl .on{background:none;box-shadow:none;cursor:pointer}#mffp .sl img,#mffp .gr img,#mffp .got img{display:block;width:100%;height:auto;aspect-ratio:540/772}#mffp .sl .in2 img{animation:fpPop .42s cubic-bezier(.2,1.7,.4,1)}@keyframes fpPop{from{transform:scale(1.7) rotate(-14deg);opacity:0}}#mffp .sl.full img{animation:fpFl .5s ease-in-out 3}' +
    '#mffp .gr{display:grid;grid-template-columns:repeat(4,1fr);gap:12px 10px}#mffp .gr button{display:block;width:100%;margin:0;padding:0;border:0;background:none;cursor:pointer;-webkit-appearance:none;touch-action:manipulation;transition:transform .18s cubic-bezier(.2,1.5,.4,1),opacity .2s;animation:fpUp .5s cubic-bezier(.2,1.3,.4,1) calc(var(--i)*.035s + .35s) backwards}@keyframes fpUp{from{opacity:0;transform:translateY(40px) scale(.7)}}#mffp .gr button:active{transform:scale(.88)}#mffp .gr img{filter:drop-shadow(0 7px 9px rgba(6,0,24,.5))}#mffp .pk.full .gr button{opacity:.4}@media(hover:hover){#mffp .gr button:hover{transform:translateY(-7px) rotate(-3deg) scale(1.05)}}' +
    '.mffp-fly{position:fixed;z-index:2147483000;pointer-events:none;margin:0;transition:transform .38s cubic-bezier(.35,.1,.3,1)}#mffp .got{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:16px 0 0}#mffp .got img{animation:fpIn .6s cubic-bezier(.2,1.3,.35,1) calc(var(--i)*.1s) backwards,fpFl 2.4s ease-in-out calc(var(--i)*-.4s) infinite}#mffp .tk .b:not([disabled]):not(.dc){animation:fpBt 1.9s ease-in-out infinite}@keyframes fpBt{0%,60%,100%{transform:none;box-shadow:0 0 0 0 rgba(255,207,92,.55)}72%{transform:scale(1.04)}90%{box-shadow:0 0 0 16px rgba(255,207,92,0)}}' +
    '@media(min-width:700px){#mffp .in{max-width:760px}#mffp .tk,#mffp h2,#mffp ol,#mffp .of,#mffp details{max-width:620px;margin-left:auto;margin-right:auto}#mffp h2{margin-left:auto!important;margin-right:auto!important}#mffp .gr{grid-template-columns:repeat(8,1fr)}}' +
    '@media(max-width:430px){#mffp form{flex-direction:column}#mffp form .b{width:100%}}@media(prefers-reduced-motion:reduce){#mffp *{animation:none!important;transition:none!important}}html.mfsoon-pg .ins-tile.mfsoon-host>#mffp{display:block!important}';
  function shell() {
    return '<span class="ray" aria-hidden="true"></span><canvas aria-hidden="true"></canvas><div class="in">' + '<div class="sg"><div class="fan" aria-hidden="true">' +
      [['x5', '-92%', '12%', '-15deg', .74, .42], ['totw', '92%', '12%', '15deg', .74, .34], ['g-icon2', '-50%', '5%', '-8deg', .88, .12], ['triple', '50%', '5%', '8deg', .88, .12], ['90', '0', '0', '0deg', 1, 0]].map(function (p) { return '<i style="--x:' + p[1] + ';--y:' + p[2] + ';--r:' + p[3] + ';--s:' + p[4] + ';--d:' + p[5] + 's"><img alt="" width="540" height="772" src="' + PK + p[0] + '.webp"></i>'; }).join('') +
      '</div><h1><em>5</em> Free Packs</h1><p class="sub">Happy New Year! Pick any 5 you want.</p><p class="ct" aria-live="polite"><i></i><b></b><span></span></p></div>' +
      '<div class="pk"><h3></h3><div class="sl"></div><div class="gr">' + PL.map(function (x, n) { return '<button type="button" data-p="' + n + '" style="--i:' + n + '" aria-label="Add ' + x[1] + '"><img alt="" width="540" height="772" src="' + PK + x[0] + '.webp"></button>'; }).join('') + '</div></div>' +
      '<div class="tk" aria-live="polite"></div>' +
      '<section class="of" aria-label="Unlimited Packs offer"><div class="ofi" aria-hidden="true">' + ['x9', '95', 'rainbow'].map(function (k, n) { return '<i class="o' + n + '"><img alt="" loading="lazy" width="540" height="772" src="' + PK + k + '.webp"></i>'; }).join('') + '</div><div class="oft"><h3>Want more than 5?</h3><p><b>Unlimited Packs</b> for MadFut 27. This price is only on this page.</p><div class="ofp"><strong>£19.99</strong><s>£180</s></div><button type="button" class="b" data-of>Add to bag</button><p class="er" role="alert"></p></div></section>' +
      '<h2>How it works</h2><ol><li><i>1</i><div><b>Pick your 5 packs</b><span>Any mix you like, even 5 of the same.</span></div></li><li><i>2</i><div><b>Add your Discord name</b><span>Your code shows up straight away.</span></div></li><li><i>3</i><div><b>Open a ticket in our Discord</b><span>Paste the code and we’ll send your 5 packs.</span></div></li></ol>' +
      '<details><summary>Rules</summary><ul><li>Free for everyone, no purchase needed.</li><li>One claim per person. Claims from extra accounts are refused.</li><li>Your code only works once, with the Discord name you typed in.</li><li>For MadFut 27 only. It can’t be swapped for cash or other items.</li><li>We can stop new claims at any time.</li><li>Run by MadFutShop: contact@madfutshop.com. Not run or sponsored by Discord, Apple, Google or MADFUT.</li></ul></details></div>';
  }
  function ticket() {
    var d = S.d, me = d && d.me;
    if (me && me.given) return '<h3>Your 5 packs are done</h3><p class="t">Claimed by ' + esc(me.name) + '. Enjoy them!</p>';
    if (me) return '<h3>Your code is ready</h3><p class="t">Join our Discord as ' + esc(me.name) + ', open a ticket and paste this in.</p>' + (S.p.length === 5 ? '<div class="got">' + S.p.map(function (n, i) { return '<img alt="' + PL[n][1] + '" style="--i:' + i + '" src="' + PK + PL[n][0] + '.webp">'; }).join('') + '</div>' : '') + '<div class="row"><span class="cd">' + esc(me.code) + '</span><button type="button" class="b" data-cp="' + esc(me.code + (me.packs ? '\n' + me.packs : '')) + '">Copy code</button></div><a class="b dc" href="' + DISCORD + '" target="_blank" rel="noopener">Open Discord</a><p class="t">Your code stays here if you come back on this phone.</p>';
    if (d && !d.on) return '<h3>The free packs have finished</h3><p class="t">Follow us so you don’t miss the next one.</p>';
    return '<h3>Claim yours now</h3><p class="t">Type your Discord username so we know who to send them to. One claim per person.</p><form><div class="f"><i>@</i><input name="n" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="32" placeholder="discordname" aria-label="Discord username"></div><button class="b"' + (S.busy ? ' disabled' : '') + '>' + (S.busy ? 'Claiming' : 'Claim free') + '</button></form>' +
      (S.err ? '<p class="er" role="alert">' + S.err + '</p>' : '<p class="t" style="margin-top:12px!important">No Discord yet? <a href="' + DISCORD + '" target="_blank" rel="noopener">Make an account first</a>, it’s free.</p>');
  }
  function paint() {
    if (!el) return;
    var i = el.querySelector('.tk input'), v = i ? i.value : clean(ls('mfp_dc')), foc = i && document.activeElement === i, h = ticket(), t = el.querySelector('.tk');
    if (t._h !== h) { t.innerHTML = h; t._h = h; }
    var n5 = S.p.length, k = el.querySelector('.pk'), open = !(S.d && (S.d.me || !S.d.on)); k.style.display = open ? '' : 'none'; k.classList.toggle('full', n5 === 5);
    k.firstChild.textContent = n5 === 5 ? 'Your 5 are ready!' : n5 ? (5 - n5) + ' more to pick' : 'Tap to pick your 5';
    var sh = [0, 1, 2, 3, 4].map(function (q) { var x = PL[S.p[q]]; return x ? '<button type="button" class="on' + (q === S.nw ? ' in2' : '') + '" data-r="' + q + '" aria-label="Remove ' + x[1] + '"><img alt="" src="' + PK + x[0] + '.webp"></button>' : '<button type="button" tabindex="-1" aria-hidden="true"' + (q === n5 ? ' class="nx"' : '') + '>' + (q + 1) + '</button>'; }).join(''), sl = el.querySelector('.sl');
    if (sl._h !== sh) { sl.innerHTML = sh; sl._h = sh; } sl.classList.toggle('full', n5 === 5);
    i = el.querySelector('.tk input'); if (i) { if (i.value !== v) i.value = v; if (foc) i.focus(); }
count(S.d);
  }
  /* live counter: the real number of claims, checked again every 20 seconds while the page is open */
  var cnt = -1, raf = 0;
  function count(d) {
    if (!d || !el || d.claimed === undefined) return; var n = +d.claimed || 0, c = el.querySelector('.ct'), b = c.querySelector('b'), w = c.querySelector('span'), from = cnt < 0 ? 0 : cnt;
    c.classList.add('on'); w.textContent = n === 0 ? 'Be the first to claim' : n === 1 ? 'player has claimed' : 'players have claimed'; if (!n) { b.textContent = ''; cnt = 0; return; }
    if (n === cnt) { if (!b.textContent) b.textContent = n.toLocaleString('en-GB'); return; }
    if (cnt >= 0) { c.classList.remove('up'); void c.offsetWidth; c.classList.add('up'); } cnt = n; cancelAnimationFrame(raf);
    if (calm || document.hidden) { b.textContent = n.toLocaleString('en-GB'); return; }
    var t0 = 0; raf = requestAnimationFrame(function f(t) { t0 = t0 || t; var k = Math.min(1, (t - t0) / 900); b.textContent = Math.round(from + (n - from) * (1 - Math.pow(1 - k, 3))).toLocaleString('en-GB'); if (k < 1) raf = requestAnimationFrame(f); });
  }
  var pt = 0, gap = 20000;
  function poll() { clearTimeout(pt); pt = setTimeout(function () { if (!el || !el.isConnected) return; if (document.hidden) return poll(); call('gv=fpk&lite=1').then(function (d) { gap = 20000; if (S.d) S.d.claimed = d.claimed; count(d); poll(); }, function () { gap = Math.min(120000, gap * 2); poll(); }); }, gap + Math.random() * 4000); }
  /* Unlimited Packs at £19.99: its own product, sold from this page only (lazy.js sends its product page here) */
  var OFF = 885542805, added = 0;
  function offer(b) {
    if (added) { location.href = '/products/cart'; return; } var er = el.querySelector('.oft .er'), done = 0; er.textContent = '';
    var end = function (ok) { if (done) return; done = 1; b.disabled = false; if (ok) { added = 1; b.textContent = 'Added. View bag'; } else { b.textContent = 'Add to bag'; er.textContent = 'That didn’t go through. Try again.'; } };
    if (!window.Ecwid || !Ecwid.Cart || !Ecwid.Cart.addProduct) { er.textContent = 'The shop is still loading. Try again in a few seconds.'; return; }
    b.disabled = true; b.textContent = 'Adding'; setTimeout(function () { end(false); }, 15000);
    Ecwid.Cart.addProduct({ id: OFF, quantity: 1, callback: function (ok) { end(ok !== false); } });
  }
  function submit(e) {
    var f = e.target.closest('form'); if (!f) return; e.preventDefault(); if (S.busy) return;
    var n = clean(f.n.value); ls('mfp_dc', n); f.n.value = n;
    if (!/^[a-z0-9._]{2,32}$/.test(n)) { S.err = n ? ERR.name : 'Type your Discord username first.'; return paint(); }
    if (S.p.length < 5) { S.err = 'Pick ' + (5 - S.p.length) + ' more pack' + (S.p.length === 4 ? '' : 's') + ' first.'; paint(); el.querySelector('.pk').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }); return; }
    S.busy = 1; S.err = ''; paint();
    call('gv=fpclaim&name=' + encodeURIComponent(n) + '&pk=' + encodeURIComponent(S.p.map(function (x) { return PL[x][1]; }).join(', '))).then(function (d) { S.d = d; S.busy = 0; paint(); var t = el.querySelector('.tk'); t.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }); party(); }, function (x) { S.busy = 0; S.err = ERR[x.err] || ERR.net; if (x.err === 'off' && S.d) S.d.on = false; paint(); });
  }
  /* tap a pack: it flies into the next empty slot. Tap a slot to take it out again. */
  function add(b) {
    if (S.p.length >= 5) return; var n = +b.getAttribute('data-p'), q = S.p.length, im = b.firstChild, a = im.getBoundingClientRect(), t = el.querySelectorAll('.sl button')[q].getBoundingClientRect();
    S.p.push(n); S.nw = q; S.err = ''; ls('mffp_pk', JSON.stringify(S.p));
    var end = function () { paint(); if (S.p.length === 5 && q === 4) { boom(innerWidth / 2, 190, 60); setTimeout(function () { if (S.p.length === 5) el.querySelector('.tk').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }); }, 750); } };
    if (calm || t.bottom < 0) return end();
    var f = im.cloneNode(); f.className = 'mffp-fly'; f.style.cssText = 'left:' + a.left + 'px;top:' + a.top + 'px;width:' + a.width + 'px;height:' + a.height + 'px'; document.body.appendChild(f); void f.offsetWidth;
    f.style.transform = 'translate(' + (t.left + t.width / 2 - a.left - a.width / 2) + 'px,' + (t.top + t.height / 2 - a.top - a.height / 2) + 'px) rotate(360deg) scale(' + t.width / a.width + ')';
    setTimeout(function () { f.remove(); end(); }, 380);
  }
  /* New Year fireworks behind the packs, one canvas, only while it is on screen */
  var cv, cx, sp = [], W = 0, last = 0, nxt = 0, COL = ['#ffcf5c', '#ff4fd8', '#8b5cff', '#5fe3ff', '#ffffff'];
  function boom(x, y, n) { if (calm) return; var c = COL[Math.random() * 5 | 0]; for (var i = 0; i < n; i++) { var a = Math.random() * 6.283, v = 60 + Math.random() * 190; sp.push({ x: x, y: y, u: Math.cos(a) * v, v: Math.sin(a) * v, l: 1, k: .6 + Math.random() * .7, c: i % 4 ? c : '#fff' }); } }
  function party() { [0, 260, 520, 800, 1100].forEach(function (t) { setTimeout(function () { boom(W * (.15 + Math.random() * .7), 80 + Math.random() * 300, 70); }, t); });
    if (calm) return; var h = ''; for (var i = 0; i < 70; i++) h += '<i style="position:absolute;left:' + Math.random() * 100 + '%;top:-20px;width:9px;height:14px;background:' + COL[i % 5] + '"></i>';
    var d = document.createElement('div'); d.style.cssText = 'position:fixed;inset:0;z-index:2147483000;pointer-events:none;overflow:hidden'; d.innerHTML = h; document.body.appendChild(d);
    [].forEach.call(d.children, function (c) { if (c.animate) c.animate([{ transform: 'none' }, { transform: 'translate(' + (Math.random() * 160 - 80) + 'px,' + (innerHeight + 60) + 'px) rotate(' + (Math.random() * 1400 - 700) + 'deg)' }], { duration: 1500 + Math.random() * 1700, delay: Math.random() * 500, easing: 'cubic-bezier(.2,.4,.6,1)', fill: 'forwards' }); }); setTimeout(function () { d.remove(); }, 3900); }
  function fire() {
    if (calm || cv && cv.isConnected) return; cv = el.querySelector('canvas'); var me = cv; cx = cv.getContext('2d'); sp = []; last = 0;
    requestAnimationFrame(function f(t) {
      if (!me.isConnected || me !== cv) return; requestAnimationFrame(f); if (me.getBoundingClientRect().bottom < 0) { last = 0; return; }
      var w = me.clientWidth, dt = Math.min(.04, last ? (t - last) / 1000 : .016), i; last = t;
      if (w !== W || me.width !== w) { W = w; me.width = w; me.height = 620; }
      if (t > nxt) { nxt = t + 650 + Math.random() * 700; boom(W * (Math.random() < .5 ? .04 + Math.random() * .24 : .72 + Math.random() * .24), 50 + Math.random() * 300, 36); }
      cx.clearRect(0, 0, W, 620);
      for (i = sp.length - 1; i >= 0; i--) { var q = sp[i]; q.l -= dt * q.k; if (q.l <= 0) { sp.splice(i, 1); continue; } q.u *= 1 - 1.6 * dt; q.v = q.v * (1 - 1.6 * dt) + 70 * dt; q.x += q.u * dt; q.y += q.v * dt; cx.globalAlpha = q.l; cx.strokeStyle = q.c; cx.lineWidth = 2.4; cx.beginPath(); cx.moveTo(q.x, q.y); cx.lineTo(q.x - q.u * .07, q.y - q.v * .07); cx.stroke(); }
      cx.globalAlpha = 1;
    });
  }
  function copy(b) {
    var t = b.getAttribute('data-cp'), ok = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy code'; }, 1800); };
    var old = function () { var i = document.createElement('textarea'); i.value = t; i.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(i); i.select(); try { if (document.execCommand('copy')) ok(); } catch (e) {} i.remove(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, old); else old();
  }
  window.__mfFree = function (host) {
    if (el && el.isConnected && host.contains(el)) return;
    if (!document.getElementById('mffp-css')) { var c = document.createElement('style'); c.id = 'mffp-css'; c.textContent = CSS; document.head.appendChild(c); }
    var ld = document.querySelector('.mfgv-ld'); if (ld) ld.remove(); if (el) el.remove();
    el = document.createElement('section'); el.id = 'mffp'; el.innerHTML = shell(); host.appendChild(el);
    el.addEventListener('submit', submit); el.addEventListener('click', function (e) { var b = e.target.closest('[data-cp]'); if (b) return copy(b); if ((b = e.target.closest('[data-of]'))) return offer(b);
      if ((b = e.target.closest('[data-p]'))) return add(b); if ((b = e.target.closest('[data-r]'))) { S.p.splice(+b.getAttribute('data-r'), 1); S.nw = -1; ls('mffp_pk', JSON.stringify(S.p)); paint(); } });
    try { var o = JSON.parse(ls('mffp_pk') || '[]'); if (Array.isArray(o)) S.p = o.filter(function (x) { return PL[x]; }).slice(0, 5); } catch (e) {}
    cnt = -1; added = 0; paint(); load(); fire(); poll(); document.title = '5 Free MadFut 27 Packs | MadFutShop';
  };
  function mount() { if (!/^\/freepacks\/?$/i.test(location.pathname)) return; var h = document.querySelector('.ins-tile.mfsoon-host'); if (h) window.__mfFree(h); }
  mount(); setInterval(mount, 600);
})();

})(window.__mfSI || setInterval);
});
} catch (e) { if (window.console) console.error("mf freepacks.js", e); }
