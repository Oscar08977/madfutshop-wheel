/* MadFutShop Fatal Best Teams Weekly v1 - mounts into <div id="mfs-fatal"></div>.
   Hidden from visitors until RELEASED is true, except for the owner's preview link (?preview=CODE).
   Weekly update: edit fatal/teams.json (the page reads the newest copy), then rebuild this file so the built-in copy matches. */
(function () {
  'use strict';
  if (window.__mfFatal) return; window.__mfFatal = 1;
  var CFG = {
    RELEASED: false,                       // flip to true to make the page public
    PREVIEW: 'mff-oscar-4k9x',             // ?preview=mff-oscar-4k9x turns preview on, ?preview=off turns it off
    DATA: 'https://raw.githubusercontent.com/Oscar08977/madfutshop-wheel/main/fatal/teams.json',
    BUY: '/products/Madfut-27-Bot-Trades-c162414845'
  };
  var BUILTIN = {"season":12,"updated":"2026-12-12","source":{"user":"NOSxGAR","url":"https://www.reddit.com/r/MADFUT/comments/1yjpbvv/fatal_my_club_season_12/"},"series":[{"id":"73","formation":"4-1-3-2","players":[["ST","Poulsen",73,"sp"],["ST","Echeverri",73,"s"],["LM","Gr\u00f8nb\u00e6k",73,"s"],["CM","Skov",72,"s"],["RM","Trezza",73,"s"],["CDM","Tiago Esgaio",72,"s"],["LB","Juranovic",73,"s"],["CB","Bari\u0161ic",71,"s"],["CB","Sergio Barcia",73,"s"],["RB","Malatini",69,"s"],["GK","Cl\u00e1udio Ramos",73,"s"]]},{"id":"79","formation":"4-1-3-2","players":[["ST","Gabriel Jesus",79,"g"],["ST","Amoura",79,"g"],["LM","Sergio G\u00f3mez",78,"g"],["CM","Boudaoui",75,"g"],["RM","Yeremy Pino",79,"g"],["CDM","Ruiz de Galarreta",79,"g"],["LB","Angeli\u00f1o",78,"g"],["CB","Ot\u00e1vio",73,"s"],["CB","Marcos Alonso",79,"g"],["RB","Green",69,"s"],["GK","Sergio Herrera",79,"g"]]},{"id":"83","formation":"3-5-2","players":[["ST","Gnabry",83,"g"],["ST","Fudalla",83,"g"],["CAM","Adeyemi",83,"sp"],["LM","B\u00fclter",82,"sp"],["RM","Jo\u00e3o Cancelo",83,"g"],["CDM","Stiller",83,"g"],["CDM","D\u00e4britz",83,"g"],["CB","Ginter",83,"g"],["CB","R\u00fcdiger",83,"g"],["CB","Andreia Jacinto",82,"g"],["GK","Frohms",82,"g"]]},{"id":"86","formation":"3-4-1-2","players":[["ST","Toney",85,"sp"],["ST","Akinfenwa",86,"sp"],["CAM","Maddison",86,"sp"],["LM","Oxlade-Chamberlain",86,"sp"],["RM","Bronze",86,"sp"],["CM","Scott",86,"sp"],["CM","Bischof",86,"sp"],["CB","Tomori",86,"sp"],["CB","Carragher",86,"sp"],["CB","Varane",86,"ic"],["GK","Mahmutovic",82,"g"]]},{"id":"89","formation":"3-4-1-2","players":[["ST","Giroud",89,"sp"],["ST","Malen",89,"sp"],["CAM","Reijnders",89,"sp"],["LM","Nuno Mendes",89,"sp"],["RM","Clauss",88,"sp"],["CM","Sneijder",88,"sp"],["CM","Veerman",88,"sp"],["CB","Ricardo Carvalho",88,"sp"],["CB","Pepe",89,"ic"],["CB","Vidic",89,"ic"],["GK","van der Sar",89,"ic"]]},{"id":"91","formation":"3-4-1-2","players":[["ST","van Basten",91,"ic"],["ST","Kane",91,"sp"],["CAM","Sawa",91,"ic"],["LM","Rummenigge",90,"ic"],["RM","Diomande",91,"sp"],["CM","Vanaken",91,"sp"],["CM","Xavi",91,"ic"],["CB","Konsa",90,"sp"],["CB","Gabriel",91,"sp"],["CB","Andreia Jacinto",86,"sp"],["GK","Pierce Charles",91,"sp"]]},{"id":"X","formation":"3-5-2","players":[["ST","Kane",97,"sp"],["ST","Ronaldo",95,"ic"],["CAM","Nico Paz",94,"sp"],["LM","Ngumoha",96,"sp"],["RM","Olise",92,"sp"],["CDM","Can",92,"sp"],["CDM","Karetsas",96,"sp"],["CB","Konsa",94,"sp"],["CB","Scirea",95,"sp"],["CB","Comuzzo",96,"sp"],["GK","Alisson",87,"g"]]}]};
  var LS = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} return null; };
  var pv = new URLSearchParams(location.search).get('preview');
  if (pv === CFG.PREVIEW) LS('mff_preview', '1');
  if (pv === 'off') LS('mff_preview', null);
  var PREVIEW = LS('mff_preview') === '1', OPEN = CFG.RELEASED || PREVIEW;

  var POS = {
    '4-1-3-2': [[34, 3], [66, 3], [13, 25], [50, 22], [87, 25], [50, 42], [12.5, 60], [37.5, 62], [62.5, 62], [87.5, 60], [50, 82]],
    '3-5-2': [[34, 3], [66, 3], [50, 20], [13, 30], [87, 30], [35, 43], [65, 43], [22, 62], [50, 64], [78, 62], [50, 82]]
  };
  POS['3-4-1-2'] = POS['3-5-2'];
  var TYPE = { g: 'Gold', s: 'Silver', sp: 'Special', ic: 'Icon' };

  var CSS = [
    '#mffx{--bg:#0f0b24;--gl:rgba(255,255,255,.06);--ln:rgba(255,255,255,.12);--mut:rgba(255,255,255,.62);--fa:#ff8a3c;color:#fff;font-family:"Clash Display",system-ui,sans-serif;position:relative;margin:-56px -20px -64px;padding:96px 16px 70px;background:var(--bg);box-shadow:0 0 0 100vmax var(--bg);clip-path:inset(0 -100vmax);-webkit-font-smoothing:antialiased}',
    '#mffx *{box-sizing:border-box}',
    '#mffx .in{max-width:520px;margin:0 auto}',
    '#mffx .eye{display:flex;justify-content:center;gap:8px;margin:0 0 12px}',
    '#mffx .pill{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 12px;border-radius:999px;border:1px solid var(--ln);background:var(--gl);font:600 12px/1 "Clash Display",sans-serif;color:var(--mut);letter-spacing:.02em}',
    '#mffx .pill b{color:#fff;font-weight:700}#mffx .pill.pv{border-color:rgba(255,138,60,.5);color:#ffb37a}',
    '#mffx h1{margin:0;text-align:center;font:800 clamp(34px,10vw,54px)/.98 "Clash Display",sans-serif;letter-spacing:-.015em;background:linear-gradient(90deg,#fff 30%,#ffd76a 68%,#ff8a3c);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}',
    '#mffx .sub{margin:12px auto 22px;max-width:400px;text-align:center;font:500 14.5px/1.5 "Clash Display",sans-serif;color:var(--mut)}',
    '#mffx .tabs{display:flex;gap:6px;margin:0 -16px 14px;padding:2px 16px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}#mffx .tabs::-webkit-scrollbar{display:none}',
    '#mffx .tab{flex:1 1 0;min-width:44px;height:54px;padding:0 2px;border-radius:16px;border:1px solid var(--ln);background:var(--gl);color:rgba(255,255,255,.7);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;transition:transform .2s,background .2s,border-color .2s;-webkit-tap-highlight-color:transparent}',
    '#mffx .tab b{font:800 20px/1 "Clash Display",sans-serif;font-style:italic}#mffx .tab i{font:600 8px/1 "Clash Display",sans-serif;font-style:normal;letter-spacing:.06em;text-transform:uppercase;opacity:.6}',
    '#mffx .tab.on{background:linear-gradient(135deg,#ffd76a,#ff8a3c);border-color:transparent;color:#1a1300;transform:translateY(-2px);box-shadow:0 10px 22px -12px rgba(255,138,60,.9)}',
    '#mffx .panel{border-radius:24px;border:1px solid rgba(255,255,255,.08);background:linear-gradient(165deg,rgba(40,31,96,.55),rgba(17,13,44,.8));box-shadow:0 22px 44px -26px rgba(0,0,0,.85);overflow:hidden}',
    '#mffx .hd{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 16px 12px}',
    '#mffx .hd .t{font:800 19px/1.1 "Clash Display",sans-serif}#mffx .hd .t span{color:var(--fa)}',
    '#mffx .hd .m{display:flex;gap:6px}#mffx .hd .m span{height:26px;padding:0 10px;border-radius:999px;background:rgba(255,255,255,.07);font:600 12px/26px "Clash Display",sans-serif;color:rgba(255,255,255,.8);white-space:nowrap}',
    '#mffx .pitch{position:relative;margin:0 10px;aspect-ratio:100/150;border-radius:18px;overflow:hidden;background:radial-gradient(120% 70% at 50% 0%,rgba(255,138,60,.16),transparent 60%),linear-gradient(180deg,#1b1640,#120e2e)}',
    '#mffx .pitch::before{content:"";position:absolute;inset:0;background:linear-gradient(rgba(255,255,255,.09),rgba(255,255,255,.09)) 0 37%/100% 1px no-repeat,linear-gradient(rgba(255,255,255,.09),rgba(255,255,255,.09)) 0 79%/100% 1px no-repeat;pointer-events:none}',
    '#mffx .pitch::after{content:"";position:absolute;left:50%;top:37%;width:34%;aspect-ratio:1;border:1px solid rgba(255,255,255,.09);border-radius:50%;transform:translate(-50%,-50%);pointer-events:none}',
    '#mffx .pl{position:absolute;width:19.5%;transform:translate(-50%,0);display:flex;flex-direction:column;align-items:center;opacity:0;animation:mffin .45s cubic-bezier(.2,.8,.2,1) forwards}',
    '@keyframes mffin{from{opacity:0;transform:translate(-50%,10px) scale(.94)}to{opacity:1;transform:translate(-50%,0) scale(1)}}',
    '#mffx .cd{position:relative;width:100%;aspect-ratio:100/118;border-radius:12px 12px 16px 16px;padding:9% 6% 0;display:flex;flex-direction:column;align-items:center;text-align:center;overflow:hidden;box-shadow:0 8px 16px -8px rgba(0,0,0,.8),inset 0 1px 0 rgba(255,255,255,.35)}',
    '#mffx .cd::after{content:"";position:absolute;inset:0;background:linear-gradient(125deg,rgba(255,255,255,.28),transparent 38%);pointer-events:none}',
    '#mffx .cd.g{background:linear-gradient(160deg,#f6dc8b,#d9ae45 60%,#b98a2a);color:#3a2600}',
    '#mffx .cd.s{background:linear-gradient(160deg,#eef1f5,#bfc6d0 60%,#9aa3b0);color:#1f2530}',
    '#mffx .cd.sp{background:linear-gradient(160deg,#7b4dff,#3a1f9c 55%,#150b45);color:#fff}',
    '#mffx .cd.ic{background:linear-gradient(160deg,#fffaf0,#e9dcc0 60%,#cdb98c);color:#3b2f17}',
    '#mffx .cd .r{font:800 clamp(17px,6.2vw,30px)/.9 "Clash Display",sans-serif}',
    '#mffx .cd .p{margin-top:3%;font:700 clamp(8px,2.5vw,12px)/1 "Clash Display",sans-serif;letter-spacing:.06em;opacity:.8}',
    '#mffx .cd .n{position:absolute;left:0;right:0;bottom:0;padding:7% 5% 9%;font:700 clamp(8.5px,2.55vw,12.5px)/1.1 "Clash Display",sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:rgba(0,0,0,.14)}',
    '#mffx .cd.sp .n{background:rgba(0,0,0,.3)}','#mffx .cd .n.lo{font-size:clamp(7px,2.05vw,10.5px);letter-spacing:-.02em;padding-left:2%;padding-right:2%}',
    '#mffx .sl{margin-top:4px;height:17px;padding:0 8px;border-radius:999px;background:rgba(10,8,30,.75);border:1px solid rgba(92,225,255,.35);font:700 9.5px/15px "Clash Display",sans-serif;letter-spacing:.08em;color:#7fe6ff}',
    '#mffx .lg{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;padding:12px 14px 4px;font:500 11.5px/1 "Clash Display",sans-serif;color:var(--mut)}#mffx .lg span{display:inline-flex;align-items:center;gap:5px}#mffx .lg i{width:10px;height:10px;border-radius:3px;display:inline-block}',
    '#mffx .cta{padding:12px 14px 16px;display:grid;gap:8px}',
    '#mffx .buy{display:flex;align-items:center;justify-content:center;gap:8px;height:52px;border-radius:16px;background:linear-gradient(135deg,#ffd76a,#ff8a3c);color:#1a1300;-webkit-text-fill-color:#1a1300;font:800 16px/1 "Clash Display",sans-serif;text-decoration:none;box-shadow:0 14px 26px -14px rgba(255,138,60,.95);transition:transform .15s}#mffx .buy:active{transform:scale(.98)}',
    '#mffx .cp{height:44px;border-radius:14px;border:1px solid var(--ln);background:var(--gl);color:#fff;font:600 14px/1 "Clash Display",sans-serif;cursor:pointer}',
    '#mffx .hint{text-align:center;font:500 12px/1.45 "Clash Display",sans-serif;color:var(--mut);margin:0}',
    '#mffx .ft{margin:18px auto 0;text-align:center;font:500 12px/1.5 "Clash Display",sans-serif;color:rgba(255,255,255,.45)}#mffx .ft a{color:rgba(255,255,255,.7);-webkit-text-fill-color:rgba(255,255,255,.7);text-decoration:underline;text-underline-offset:2px}',
    '#mffx .soon{margin:10px auto 0;max-width:420px;padding:34px 22px;border-radius:24px;border:1px solid rgba(255,255,255,.08);background:linear-gradient(165deg,rgba(40,31,96,.55),rgba(17,13,44,.8));text-align:center}#mffx .soon p{margin:10px 0 18px;font:500 14.5px/1.5 "Clash Display",sans-serif;color:var(--mut)}#mffx .soon .buy{padding:0 22px;display:inline-flex}',
    '@media (min-width:700px){#mffx{padding-top:120px}#mffx .cd .r{font-size:30px}#mffx .cd .p{font-size:12px}#mffx .cd .n{font-size:12.5px}}',
    '@media (prefers-reduced-motion:reduce){#mffx .pl{animation:none;opacity:1}}'
  ].join('');

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmtDate(s) { var d = new Date(s + 'T12:00:00Z'); return isNaN(d) ? '' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }); }

  var root, data = BUILTIN, cur = 0;

  function panel() {
    var s = data.series[cur], pos = POS[s.formation] || POS['3-5-2'];
    var avg = Math.round(s.players.reduce(function (a, p) { return a + p[2]; }, 0) / s.players.length);
    var h = '<div class="hd"><div class="t"><span>' + esc(s.id) + '</span> Series</div><div class="m"><span>' + esc(s.formation) + '</span><span>Avg ' + avg + '</span></div></div><div class="pitch">';
    s.players.forEach(function (p, i) {
      var xy = pos[i] || [50, 50];
      h += '<div class="pl" style="left:' + xy[0] + '%;top:' + xy[1] + '%;animation-delay:' + (i * 28) + 'ms"><div class="cd ' + esc(p[3]) + '"><span class="r">' + p[2] + '</span><span class="p">' + esc(p[0]) + '</span><span class="n' + (p[1].length > 10 ? ' lo' : '') + '">' + esc(p[1]) + '</span></div></div>';
    });
    h += '</div><div class="lg"><span><i style="background:#d9ae45"></i>Gold</span><span><i style="background:#bfc6d0"></i>Silver</span><span><i style="background:#6a3ff0"></i>Special</span><span><i style="background:#e9dcc0"></i>Icon</span></div>';
    h += '<div class="cta"><a class="buy" href="' + CFG.BUY + '">Missing a card? Get Bot Trades</a><button class="cp" type="button">Copy this team</button><p class="hint">Bot Trades let you trade for any card you need to finish this squad.</p></div>';
    return h;
  }
  function draw() {
    var p = root.querySelector('.panel'); p.innerHTML = panel();
    [].forEach.call(root.querySelectorAll('.tab'), function (t, i) { t.classList.toggle('on', i === cur); t.setAttribute('aria-selected', i === cur); });
    var b = p.querySelector('.cp');
    b.onclick = function () {
      var s = data.series[cur], txt = 'Fatal My Club - ' + s.id + ' Series (' + s.formation + ')\n' + s.players.map(function (x) { return x[0] + ': ' + x[1] + ' ' + x[2]; }).join('\n') + '\nmadfutshop.com/fatal';
      var ok = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy this team'; }, 1600); };
      try { navigator.clipboard.writeText(txt).then(ok, function () {}); } catch (e) {}
    };
  }
  function render() {
    var h = '<div class="in"><div class="eye"><span class="pill">Season <b>' + data.season + '</b></span><span class="pill">Updated <b>' + esc(fmtDate(data.updated)) + '</b></span>' + (PREVIEW && !CFG.RELEASED ? '<span class="pill pv">Preview</span>' : '') + '</div>' +
      '<h1>Fatal Best Teams Weekly</h1><p class="sub">The strongest Fatal My Club squad for every series, refreshed each season.</p>' +
      '<div class="tabs" role="tablist">' + data.series.map(function (s) { return '<button class="tab" role="tab" type="button"><b>' + esc(s.id) + '</b><i>Series</i></button>'; }).join('') + '</div>' +
      '<div class="panel"></div>' +
      '<p class="ft">Squads picked from the r/MADFUT community' + (data.source && data.source.user ? ' \u00b7 credit <a href="' + esc(data.source.url) + '" target="_blank" rel="noopener nofollow">u/' + esc(data.source.user) + '</a>' : '') + '<br>MadFutShop is not affiliated with MADFUT.</p></div>';
    root.innerHTML = h;
    [].forEach.call(root.querySelectorAll('.tab'), function (t, i) { t.onclick = function () { cur = i; draw(); try { t.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); } catch (e) {} }; });
    draw();
  }
  function soon() {
    root.innerHTML = '<div class="in"><h1>Fatal Best Teams Weekly</h1><div class="soon"><span class="pill">Coming soon</span><p>The best Fatal My Club squad for every series, updated every season. Dropping soon.</p><a class="buy" href="/products">Browse the store</a></div></div>';
  }
  function mount() {
    var host = document.getElementById('mfs-fatal');
    if (!host || host.__mff) return !!host;
    host.__mff = 1;
    if (!document.getElementById('mffx-css')) { var st = document.createElement('style'); st.id = 'mffx-css'; st.textContent = CSS; document.head.appendChild(st); }
    root = document.createElement('div'); root.id = 'mffx'; host.appendChild(root);
    if (!OPEN) {
      var m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex'; document.head.appendChild(m);
      soon(); return true;
    }
    var want = (location.hash || '').replace('#', '').toUpperCase();
    data.series.forEach(function (s, i) { if (s.id === want) cur = i; });
    render();
    try {
      fetch(CFG.DATA + '?t=' + Math.floor(Date.now() / 3e5)).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
        if (!d || !d.series || !d.series.length) return;
        if (d.season > data.season || (d.season === data.season && d.updated > data.updated)) { data = d; if (cur >= d.series.length) cur = 0; render(); }
      }).catch(function () {});
    } catch (e) {}
    return true;
  }
  if (!mount()) { var n = 0, iv = setInterval(function () { if (mount() || ++n > 80) clearInterval(iv); }, 250); }
})();
