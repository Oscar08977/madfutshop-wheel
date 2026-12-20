/* MadFutShop Fatal Best Teams Weekly v2 - mounts into <div id="mfs-fatal"></div>.
   Hidden from visitors until RELEASED is true, except for the owner's preview link (?preview=CODE).
   Weekly update: edit fatal/teams.json (the page reads the newest copy), then rebuild this file so the built-in copy matches.
   v2: real card frames and faces, Best/Budget switch (shown when a series has "budget" data), series reward and season
   countdown, save squad as image, missing-card picker with Bot Trades, "Did it win?" votes. */
(function () {
  'use strict';
  if (window.__mfFatal) return; window.__mfFatal = 1;
  var ME = (document.currentScript && document.currentScript.src) || '';
  var CFG = {
    RELEASED: true,                        // flip to true to make the page public
    PREVIEW: 'mff-oscar-4k9x',             // ?preview=mff-oscar-4k9x turns preview on, ?preview=off turns it off
    DATA: 'https://raw.githubusercontent.com/Oscar08977/madfutshop-wheel/main/fatal/teams.json',
    BASE: ME ? ME.replace(/fatalpage(\.min)?\.js.*$/, '') : 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@main/',
    FACES: 'https://trivela.b-cdn.net/27/normalFacesBig/',
    BUY: '/products/Madfut-27-Bot-Trades-c162414845',
    BT: { id: 869044308, name: 'x50 Bot Trades', url: '/products/x50-Bot-Trades-p869044308' },   // smallest Bot Trades pack
    COUNT: 'https://countapi.mileshilliard.com/api/v1/'
  };
  var BUILTIN = /*DATA*/{"season":13,"updated":"2026-12-20","seasonEnds":"2026-12-26T18:00:00Z","source":{"user":"tm4p29","url":"https://www.reddit.com/r/MADFUT/comments/1yowxdo/fatal_my_club_teams_for_season_13_any_help/"},"series":[{"id":"75","formation":"3-4-2-1","pts":15,"players":[["ST","Tiffoney",74,"evo",245404],["CAM","Mantalos",75,"goldr",208224],["CAM","Bakasetas",75,"goldr",208250],["LM","Taylor",72,"silver",226508],["CM","Zafeiris",75,"goldr",264330],["CM","Kangwa",75,"goldr",70729],["RM","Evans",73,"silver",265305],["CB","Deas",67,"silver",277288],["CB","Sergi Domínguez",73,"silver",74544],["CB","McKenna",75,"goldr",225974],["GK","Gibson",75,"goldr",245871]],"budget":{"formation":"3-4-2-1","players":[["ST","Prevljak",67,"silver",223596],["CAM","Mantalos",75,"goldr",208224],["CAM","Bakasetas",75,"goldr",208250],["LM","Taylor",72,"silver",226508],["CM","Zafeiris",75,"goldr",264330],["CM","Kangwa",75,"goldr",70729],["RM","Evans",73,"silver",265305],["CB","Halkett",75,"goldr",222045],["CB","Findlay",75,"goldr",227945],["CB","McKenna",75,"goldr",225974],["GK","Gibson",75,"goldr",245871]]}},{"id":"78","formation":"4-4-1-1","pts":15,"players":[["ST","Uzun",78,"goldr",275328],["CAM","El Mala",78,"goldr",71178],["LM","Almada",78,"goldr",245371],["CM","Zema",78,"evo",80772],["CM","Götze",77,"goldr",192318],["RM","Chandler",77,"evo",202316],["LB","Acuña",76,"goldr",224334],["CB","Otamendi",78,"goldr",192366],["CB","Alexsandro",78,"goldr",269493],["RB","Messali",70,"silver",72099],["GK","Schwäbe",78,"goldr",224041]],"budget":{"formation":"4-4-1-1","players":[["ST","Uzun",78,"goldr",275328],["CAM","El Mala",78,"goldr",71178],["LM","Kaiki",75,"goldr",84630],["CM","Almada",78,"goldr",245371],["CM","Bellingham",77,"goldr",270964],["RM","Götze",77,"goldr",192318],["LB","Acuña",76,"goldr",224334],["CB","Otamendi",78,"goldr",192366],["CB","Kelly",77,"goldr",231512],["RB","Yan Couto",77,"goldr",259075],["GK","Schwäbe",78,"goldr",224041]]}},{"id":"82","formation":"4-5-1","pts":15,"players":[["ST","Esposito",80,"totw",277327],["CAM","Sinayoko",82,"evo",251170],["CAM","Miretti",82,"totw",268802],["LM","Sima",82,"totw",259816],["CM","Danois",81,"evo",272894],["RM","Yassine",80,"totw",70017],["LB","Boattin",82,"goldr",227096],["CB","Ganiou",82,"evo",75320],["CB","Comuzzo",82,"tint:#7a1e2c",278340],["RB","Murillo",74,"silver",237841],["GK","Caprile",82,"totw",255303]],"budget":{"formation":"3-4-1-2","players":[["ST","Esposito",80,"totw",277327],["ST","Sinayoko",82,"evo",251170],["CAM","Amoura",79,"goldr",264697],["LM","Sima",82,"totw",259816],["RM","Yassine",80,"totw",70017],["CM","Miretti",82,"totw",268802],["CM","Kökçü",82,"goldr",243245],["CB","Coppola",80,"totw",269181],["CB","Ganiou",82,"evo",75320],["CB","Monterisi",82,"totw",270064],["GK","Caprile",82,"totw",255303]]}},{"id":"85","formation":"4-4-1-1","pts":16,"players":[["ST","Adeyemi",85,"totw",251852],["CAM","Vargas",83,"totw",238581],["LM","Danjuma",85,"tint:#8a5a44",236276],["CM","Moleiro",85,"tint:#4a3520",264388],["CM","Güler",85,"tint:#e07a1f",264309],["RM","Mollet",85,"evo",209288],["LB","João Cancelo",84,"totw",210514],["CB","Ciss",85,"tint:#c2411f",250858],["CB","Lúcio",85,"icon2",266690],["RB","Soppy",69,"silver",258407],["GK","Musso",82,"goldr",214979]],"budget":{"formation":"4-4-1-1","players":[["ST","Danjuma",85,"tint:#8a5a44",236276],["CAM","Adeyemi",85,"totw",251852],["LM","Vargas",83,"totw",238581],["CM","King",85,"tint:#6a3bb0",0],["CM","Moleiro",85,"tint:#4a3520",264388],["RM","Güler",85,"tint:#e07a1f",264309],["LB","Sessegnon",77,"goldr",235883],["CB","Ciss",85,"tint:#c2411f",250858],["CB","Lúcio",85,"icon2",266690],["RB","João Cancelo",84,"totw",210514],["GK","Musso",82,"goldr",214979]]}},{"id":"88","formation":"5-4-1","pts":21,"players":[["ST","van Persie",88,"icon2",262112],["LM","Ona Batlle",88,"evo",253436],["RM","Kelly",88,"tint:#7a3fd0",257001],["CM","Hein",76,"goldr",234239],["CM","Ødegaard",88,"totw",222665],["LB","Álvaro Carreras",88,"totw",268889],["RB","Clauss",88,"evo",239093],["CB","Jacobo Ramón",87,"tint:#5a3aa0",70966],["CB","Fernando Hierro",88,"icon2",161840],["CB","Hermoso",88,"totw",229668],["GK","David Raya",88,"goldr",220901]],"budget":{"formation":"5-4-1","players":[["ST","van Persie",88,"icon2",262112],["LM","Álvaro Carreras",88,"totw",268889],["RM","Kelly",88,"tint:#7a3fd0",257001],["CM","Güler",88,"totw",264309],["CM","Ødegaard",88,"totw",222665],["LB","Digne",88,"evo",200458],["RB","Ona Batlle",88,"evo",253436],["CB","Saliba",88,"goldr",243715],["CB","Fernando Hierro",88,"icon2",161840],["CB","Chiellini",88,"icon2",138956],["GK","David Raya",88,"goldr",220901]]}},{"id":"90","formation":"3-1-4-2","pts":15,"players":[["ST","Malen",89,"totw",231447],["ST","Giroud",89,"evo",178509],["LM","Grimaldo",90,"totw",210035],["CM","Wirtz",89,"totw",256630],["CM","Gabri Veiga",87,"totw",258729],["RM","Thauvin",90,"totw",204970],["CDM","Reijnders",89,"totw",240638],["CB","Chiellini",90,"icon2",138956],["CB","David Luiz",90,"evo",179944],["CB","Fabinho",87,"tint:#b5532a",209499],["GK","van der Sar",89,"icon2",51539]],"budget":{"formation":"3-1-4-2","players":[["ST","Malen",89,"totw",231447],["ST","Marcos Leonardo",85,"tint:#2a2a2a",277797],["LM","Grimaldo",90,"totw",210035],["CM","Wirtz",89,"totw",256630],["CM","Gabri Veiga",87,"totw",258729],["RM","Thauvin",90,"totw",204970],["CDM","Reijnders",89,"totw",240638],["CB","Chiellini",90,"icon2",138956],["CB","David Luiz",90,"evo",179944],["CB","Blanc",90,"icon2",238443],["GK","van der Sar",89,"icon2",51539]]}},{"id":"X","formation":"3-4-1-2","pts":21,"players":[["ST","Kane",97,"totw",202126],["ST","Esposito",97,"tint:#1c3fa8",277327],["CAM","Rogers",93,"evo",260247],["LM","Ngumoha",96,"tint:#c0182a",80376],["RM","Clauss",88,"evo",239093],["CM","Ethan Mbappe",97,"tint:#b0182f",0],["CM","Schuster",95,"icon2",0],["CB","Comuzzo",96,"tint:#7a1e2c",278340],["CB","Scirea",95,"evo",0],["CB","Konsa",94,"totw",227678],["GK","Özer",79,"goldr",239254]],"budget":{"formation":"3-4-2-1","players":[["ST","Kane",97,"totw",202126],["CAM","Wirtz",94,"totw",256630],["CAM","Rogers",93,"evo",260247],["LM","Ngumoha",96,"tint:#c0182a",80376],["CM","Konstantelias",79,"goldr",259633],["CM","Karetsas",96,"tint:#c9b21a",70497],["RM","Bowen",94,"evo",224371],["CB","Comuzzo",96,"tint:#7a1e2c",278340],["CB","Scirea",95,"evo",0],["CB","Konsa",94,"totw",227678],["GK","Lucas Perri",76,"goldr",230670]]}}]}/*END*/;
  var LS = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} return null; };
  var pv = new URLSearchParams(location.search).get('preview');
  if (pv === CFG.PREVIEW) LS('mff_preview', '1');
  if (pv === 'off') LS('mff_preview', null);
  var PREVIEW = LS('mff_preview') === '1', OPEN = CFG.RELEASED || PREVIEW;

  /* card positions: [x centre %, top %] in the order the players are listed */
  var POS = {
    '4-1-3-2': [[34, 2.5], [66, 2.5], [13, 25], [50, 21.5], [87, 25], [50, 41.5], [12.5, 60], [37.5, 62], [62.5, 62], [87.5, 60], [50, 81.5]],
    '3-5-2': [[34, 2.5], [66, 2.5], [50, 19.5], [13, 30], [87, 30], [35, 42.5], [65, 42.5], [22, 61], [50, 63], [78, 61], [50, 81.5]]
  };
  POS['3-4-1-2'] = POS['3-5-2'];
  POS['3-4-2-1'] = [[50, 2.5], [28, 19], [72, 19], [12, 38], [37, 42], [63, 42], [88, 38], [22, 62], [50, 63.5], [78, 62], [50, 81.5]];
  POS['4-4-1-1'] = [[50, 2.5], [50, 20.5], [12.5, 40], [37.5, 42], [62.5, 42], [87.5, 40], [12.5, 61], [37.5, 63], [62.5, 63], [87.5, 61], [50, 81.5]];
  POS['4-5-1'] = [[50, 2.5], [30, 19.5], [70, 19.5], [12.5, 37], [50, 41], [87.5, 37], [12.5, 61], [37.5, 63], [62.5, 63], [87.5, 61], [50, 81.5]];
  POS['5-4-1'] = [[50, 2.5], [12, 19], [88, 19], [34, 27], [66, 27], [11, 45], [89, 45], [26, 63], [50, 63], [74, 63], [50, 81.5]];
  POS['3-1-4-2'] = [[34, 2.5], [66, 2.5], [12.5, 21], [37.5, 23], [62.5, 23], [87.5, 21], [50, 42], [22, 61], [50, 63], [78, 61], [50, 81.5]];
  var DARK = { goldr: 1, silver: 1, bronze: 1, icon2: 1, futicon: 1, bmi: 1, wwi: 1, tsi: 1 };   // frames that need dark text
  var AR = 0.78;   // every card is drawn in the same box so the pitch stays tidy

  var CSS = [
    '#mffx{--bg:#0f0b24;--gl:rgba(255,255,255,.06);--ln:rgba(255,255,255,.12);--mut:rgba(255,255,255,.62);--fa:#ff8a3c;color:#fff;font-family:"Clash Display",system-ui,sans-serif;position:relative;margin:0;padding:40px 16px 34px;background:var(--bg);box-shadow:0 0 0 100vmax var(--bg);clip-path:inset(0 -100vmax);-webkit-font-smoothing:antialiased}',
    '#mffx *{box-sizing:border-box}#mffx button{font-family:inherit;-webkit-tap-highlight-color:transparent}',
    '#mffx .in{max-width:520px;margin:0 auto}',
    '#mffx .eye{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:0 0 12px}',
    '#mffx .pill{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 12px;border-radius:999px;border:1px solid var(--ln);background:var(--gl);font:600 12px/1 "Clash Display",sans-serif;color:var(--mut);letter-spacing:.02em;white-space:nowrap}',
    '#mffx .pill b{color:#fff;font-weight:700}#mffx .pill.pv{border-color:rgba(255,138,60,.5);color:#ffb37a}',
    '#mffx .pill.cdn{border-color:rgba(255,138,60,.45);background:rgba(255,138,60,.1);color:#ffc9a3}#mffx .pill.cdn i{width:7px;height:7px;border-radius:50%;background:#ff8a3c;animation:mffpu 1.6s ease-in-out infinite}',
    '@keyframes mffpu{50%{opacity:.25}}',
    '#mffx h1{margin:0;text-align:center;font:800 clamp(34px,10vw,54px)/.98 "Clash Display",sans-serif;letter-spacing:-.015em;background:linear-gradient(90deg,#fff 15%,#ffd76a 34%,#ff8a3c 50%,#ffd76a 66%,#fff 85%) 0 0/200% 100%;-webkit-background-clip:text;animation:mffsh 7s linear infinite;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}',
    '#mffx .sub{margin:12px auto 20px;max-width:400px;text-align:center;font:500 14.5px/1.5 "Clash Display",sans-serif;color:var(--mut)}',
    '#mffx .tabs{display:flex;gap:6px;margin:0 0 12px}',
    '#mffx .tab{flex:1 1 0;min-width:0;height:54px;padding:0 2px;border-radius:16px;border:1px solid var(--ln);background:var(--gl);color:rgba(255,255,255,.7);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;transition:transform .2s,background .2s,border-color .2s}',
    '#mffx .tab b{font:800 20px/1 "Clash Display",sans-serif;font-style:italic}#mffx .tab i{font:600 8px/1 "Clash Display",sans-serif;font-style:normal;letter-spacing:.06em;text-transform:uppercase;opacity:.6}',
    '#mffx .tab.on{background:linear-gradient(135deg,#ffd76a,#ff8a3c);border-color:transparent;color:#1a1300;transform:translateY(-2px);box-shadow:0 10px 22px -12px rgba(255,138,60,.9)}',
    '#mffx .seg{display:flex;gap:4px;margin:0 0 12px;padding:4px;border-radius:14px;background:var(--gl);border:1px solid var(--ln)}#mffx .seg button{flex:1;height:36px;border:0;border-radius:10px;background:transparent;color:rgba(255,255,255,.7);font:700 13.5px/1 "Clash Display",sans-serif;cursor:pointer}#mffx .seg button.on{background:#fff;color:#14102e}',
    '#mffx .panel{border-radius:24px;border:1px solid rgba(255,255,255,.08);background:linear-gradient(165deg,rgba(40,31,96,.55),rgba(17,13,44,.8));box-shadow:0 22px 44px -26px rgba(0,0,0,.85);overflow:hidden}',
    '#mffx .hd{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 16px 10px}',
    '#mffx .hd .t{font:800 19px/1.1 "Clash Display",sans-serif}#mffx .hd .t span{color:var(--fa)}',
    '#mffx .hd .m{display:flex;gap:6px}#mffx .hd .m span{height:26px;padding:0 10px;border-radius:999px;background:rgba(255,255,255,.07);font:600 12px/26px "Clash Display",sans-serif;color:rgba(255,255,255,.8);white-space:nowrap}',
    '#mffx .rw{display:flex;align-items:center;gap:10px;margin:0 10px 10px;padding:10px 12px;border-radius:14px;background:linear-gradient(90deg,rgba(255,215,106,.14),rgba(255,138,60,.08));border:1px solid rgba(255,215,106,.22)}',
    '#mffx .rw .ic{flex:none;width:30px;height:30px;border-radius:9px;background:linear-gradient(135deg,#ffd76a,#ff8a3c);display:grid;place-items:center;font-size:16px}',
    '#mffx .rw .tx{min-width:0;font:500 11.5px/1.25 "Clash Display",sans-serif;color:var(--mut)}#mffx .rw .tx b{display:block;font:700 14px/1.2 "Clash Display",sans-serif;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '#mffx .rw .pt{margin-left:auto;flex:none;text-align:right;font:500 10.5px/1.1 "Clash Display",sans-serif;color:var(--mut)}#mffx .rw .pt b{display:block;font:800 18px/1 "Clash Display",sans-serif;color:#ffd76a}',
    '#mffx .pitch{position:relative;margin:0 10px;aspect-ratio:100/160;border-radius:18px;overflow:hidden;container-type:inline-size;background:radial-gradient(120% 70% at 50% 0%,rgba(255,138,60,.16),transparent 60%),linear-gradient(180deg,#1b1640,#120e2e)}',
    '#mffx .pitch::before{content:"";position:absolute;inset:0;background:linear-gradient(rgba(255,255,255,.09),rgba(255,255,255,.09)) 0 39%/100% 1px no-repeat,linear-gradient(rgba(255,255,255,.09),rgba(255,255,255,.09)) 0 80%/100% 1px no-repeat;pointer-events:none}',
    '#mffx .pitch::after{content:"";position:absolute;left:50%;top:39%;width:34%;aspect-ratio:1;border:1px solid rgba(255,255,255,.09);border-radius:50%;transform:translate(-50%,-50%);pointer-events:none}',
    '#mffx .pl{position:absolute;width:22%;padding:0;border:0;background:none;color:inherit;cursor:pointer;transform:translate(-50%,0);opacity:0;animation:mffin .45s cubic-bezier(.2,.8,.2,1) forwards;z-index:1}',
    '@keyframes mffin{from{opacity:0;transform:translate(-50%,10px) scale(.94)}to{opacity:1;transform:translate(-50%,0) scale(1)}}',
    '#mffx .cd{position:relative;display:block;width:100%;aspect-ratio:' + AR + ';background:center/100% 100% no-repeat;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.75);filter:drop-shadow(0 6px 8px rgba(0,0,0,.55));transition:transform .18s,filter .18s,opacity .18s}',
    '#mffx .cd.dk{color:#2b1d00;text-shadow:none}#mffx .cd.s-silver{color:#1f2530}',
    '#mffx .cd.tn{border-radius:11% 11% 14% 14%/8% 8% 12% 12%;background:linear-gradient(160deg,var(--tc),#0d0a1e 135%);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.35),inset 0 1px 0 rgba(255,255,255,.5)}',
    '#mffx .cd .fc{position:absolute;left:25%;width:62%;top:calc(63% - 62% * ' + AR + ');height:auto;pointer-events:none;-webkit-mask-image:linear-gradient(#000 90%,transparent 100%);mask-image:linear-gradient(#000 90%,transparent 100%)}',
    '#mffx .cd .sil{position:absolute;left:31%;width:50%;top:24%;opacity:.35;pointer-events:none}',
    '#mffx .cd .r{position:absolute;left:9%;top:13%;width:24%;text-align:center;font:800 clamp(13px,4.6vw,23px)/.85 "Clash Display",sans-serif;letter-spacing:-.03em}',
    '#mffx .cd .p{position:absolute;left:9%;top:30.5%;width:24%;text-align:center;font:700 clamp(6.5px,2vw,10px)/1 "Clash Display",sans-serif;letter-spacing:.02em}',
    '#mffx .cd .n{position:absolute;left:7%;right:7%;top:66%;text-align:center;font:700 clamp(8px,2.5vw,12.5px)/1.1 "Clash Display",sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '#mffx .cd .n.lo{font-size:clamp(6.5px,1.95vw,10px);letter-spacing:-.02em}',
    '#mffx .cd .wm{position:absolute;left:0;right:0;top:80%;text-align:center;font:600 clamp(5px,1.5vw,7.5px)/1 "Clash Display",sans-serif;letter-spacing:.08em;text-transform:uppercase;opacity:.55}',
    '@supports (font-size:1cqw){#mffx .cd .r{font-size:5.3cqw}#mffx .cd .p{font-size:2.2cqw}#mffx .cd .n{font-size:2.8cqw}#mffx .cd .n.lo{font-size:2.15cqw}#mffx .cd .wm{font-size:1.6cqw}}',
    '#mffx .pl.miss .cd{filter:grayscale(1) brightness(.55);transform:scale(.95)}',
    '#mffx .pl .need{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%) scale(.6);opacity:0;padding:4px 8px;border-radius:999px;background:#ff3b5c;color:#fff;font:800 10px/1 "Clash Display",sans-serif;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;box-shadow:0 6px 14px -4px rgba(255,59,92,.9);transition:transform .18s,opacity .18s;pointer-events:none}',
    '#mffx .pl.miss .need{opacity:1;transform:translate(-50%,-50%) scale(1)}',
    '#mffx .tip{margin:10px 14px 0;text-align:center;font:500 12px/1.4 "Clash Display",sans-serif;color:var(--mut)}',
    '#mffx .cta{padding:10px 14px 4px;display:grid;gap:8px}',
    '#mffx .buy{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:52px;border:0;border-radius:16px;background:linear-gradient(135deg,#ffd76a,#ff8a3c);color:#1a1300;-webkit-text-fill-color:#1a1300;font:800 16px/1 "Clash Display",sans-serif;text-decoration:none;cursor:pointer;box-shadow:0 14px 26px -14px rgba(255,138,60,.95);transition:transform .15s}#mffx .buy:active{transform:scale(.98)}#mffx .buy[disabled]{opacity:.6}',
    '#mffx .needbar{display:none;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:14px;background:rgba(255,59,92,.1);border:1px solid rgba(255,59,92,.3);font:500 12px/1.3 "Clash Display",sans-serif;color:rgba(255,255,255,.75)}#mffx .needbar b{display:block;font:800 15px/1.2 "Clash Display",sans-serif;color:#fff}#mffx .needbar button{flex:none;height:30px;padding:0 10px;border-radius:999px;border:1px solid var(--ln);background:transparent;color:#fff;font:600 12px/1 "Clash Display",sans-serif;cursor:pointer}',
    '#mffx .cta.has .needbar{display:flex}',
    '#mffx .row2{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
    '#mffx .sec{height:44px;border-radius:14px;border:1px solid var(--ln);background:var(--gl);color:#fff;font:600 14px/1 "Clash Display",sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:7px}#mffx .sec[disabled]{opacity:.6}',
    '#mffx .vote{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:8px 14px 14px;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.07)}',
    '#mffx .vote .q{font:600 13.5px/1.2 "Clash Display",sans-serif;color:#fff}#mffx .vote .c{display:block;margin-top:3px;font:500 11.5px/1.2 "Clash Display",sans-serif;color:var(--mut);min-height:14px}',
    '#mffx .vote .b{display:flex;gap:6px;flex:none}#mffx .vote button{height:36px;min-width:44px;padding:0 10px;border-radius:999px;border:1px solid var(--ln);background:var(--gl);color:#fff;font:700 14px/1 "Clash Display",sans-serif;cursor:pointer;display:inline-flex;align-items:center;gap:6px}#mffx .vote button.on{background:#fff;color:#14102e;border-color:#fff}',
    '#mffx .ft{margin:18px auto 0;text-align:center;font:500 12px/1.5 "Clash Display",sans-serif;color:rgba(255,255,255,.45)}#mffx .ft a{color:rgba(255,255,255,.7);-webkit-text-fill-color:rgba(255,255,255,.7);text-decoration:underline;text-underline-offset:2px}',
    '#mffx .soon{margin:10px auto 0;max-width:420px;padding:34px 22px;border-radius:24px;border:1px solid rgba(255,255,255,.08);background:linear-gradient(165deg,rgba(40,31,96,.55),rgba(17,13,44,.8));text-align:center}#mffx .soon p{margin:10px 0 18px;font:500 14.5px/1.5 "Clash Display",sans-serif;color:var(--mut)}#mffx .soon .buy{width:auto;padding:0 22px;display:inline-flex}',
    '@keyframes mffsh{to{background-position:-200% 0}}',
    '#mffx .logo{position:relative;display:block;width:min(300px,78%);margin:2px auto 16px;aspect-ratio:422/146;background:none;filter:drop-shadow(0 10px 26px rgba(255,90,40,.45));animation:mfflg .8s cubic-bezier(.2,.8,.2,1) both,mffgw 3.4s ease-in-out .8s infinite}',
    '#mffx .logo img{display:block;width:100%;height:100%;object-fit:contain}',
    '#mffx .logo::after{display:none;content:"";position:absolute;top:-20%;left:-60%;width:38%;height:140%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);transform:skewX(-18deg);animation:mffsw 4.8s ease-in-out 1.1s infinite;pointer-events:none}',
    '@keyframes mfflg{from{opacity:0;transform:translateY(-8px) scale(.9);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}',
    '@keyframes mffgw{50%{filter:drop-shadow(0 10px 30px rgba(255,90,40,.8))}}',
    '@keyframes mffsw{0%{left:-60%}45%,100%{left:130%}}',
    '#mffx .tab{animation:mfftb .5s cubic-bezier(.2,.8,.2,1) backwards}#mffx .tab:nth-child(2){animation-delay:.04s}#mffx .tab:nth-child(3){animation-delay:.08s}#mffx .tab:nth-child(4){animation-delay:.12s}#mffx .tab:nth-child(5){animation-delay:.16s}#mffx .tab:nth-child(6){animation-delay:.2s}#mffx .tab:nth-child(7){animation-delay:.24s}#mffx .tab:nth-child(n+8){animation-delay:.28s}',
    '@keyframes mfftb{from{opacity:0;transform:translateY(10px) scale(.92)}}',
    '#mffx .tab:not(.on):hover{border-color:rgba(255,138,60,.5);color:#fff}',
    '#mffx .panel.pop{animation:mffpn .45s cubic-bezier(.2,.8,.2,1)}@keyframes mffpn{from{opacity:.4;transform:translateY(8px)}}',
    '#mffx .pl .cd{animation:mfffl .9s ease-out calc(var(--i,0) * 60ms + .35s)}',
    '@keyframes mfffl{45%{filter:drop-shadow(0 6px 14px rgba(255,160,80,.65)) brightness(1.3)}}',
    '@media (hover:hover){#mffx .pl:not(.miss):hover .cd{transform:translateY(-4px) scale(1.05);filter:drop-shadow(0 10px 14px rgba(255,138,60,.5))}}',
    '@media (min-width:700px){#mffx{padding-top:64px}}',
    '@media (min-width:1024px){#mffx{padding:40px 32px 48px}#mffx .in{max-width:1080px;display:grid;grid-template-columns:minmax(360px,440px) auto;grid-template-rows:repeat(10,auto) 1fr;column-gap:64px;justify-content:center;align-items:start}#mffx .in>*{grid-column:1}#mffx .panel{display:contents}#mffx .eye{grid-row:1;justify-content:flex-start}#mffx .logo{grid-row:2;margin:4px 0 18px;width:300px}#mffx h1{grid-row:3;text-align:left;font-size:58px}#mffx .sub{grid-row:4;text-align:left;margin:14px 0 22px;max-width:none}#mffx .tabs{grid-row:5}#mffx .seg{grid-row:6;margin-bottom:18px}#mffx .cta{grid-row:7;padding:0}#mffx .tip{grid-row:8;margin:12px 0 0;text-align:left}#mffx .vote{grid-row:9;margin:14px 0 0}#mffx .ft{grid-row:10;text-align:left;margin:22px 0 0}#mffx .hd{grid-column:2;grid-row:1;padding:0 4px 12px;align-self:end}#mffx .pitch{grid-column:2;grid-row:2/-1;margin:0;width:clamp(360px,calc((100vh - 235px)*.625),520px);border:1px solid rgba(255,255,255,.08);box-shadow:0 30px 60px -30px rgba(0,0,0,.9),0 0 80px -30px rgba(255,120,50,.35)}}',
    '@media (prefers-reduced-motion:reduce){#mffx .pl{animation:none;opacity:1}#mffx .pill.cdn i{animation:none}#mffx h1,#mffx .logo,#mffx .logo::after,#mffx .tab,#mffx .panel.pop,#mffx .pl .cd{animation:none!important}#mffx .logo::after{display:none}}'
  ].join('');

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmtDate(s) { var d = new Date(s + 'T12:00:00Z'); return isNaN(d) ? '' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }); }
  var SIL = '<svg class="sil" viewBox="0 0 40 44" aria-hidden="true"><circle cx="20" cy="13" r="10" fill="currentColor"/><path d="M2 44c0-11 8-17 18-17s18 6 18 17z" fill="currentColor"/></svg>';

  var root, data = BUILTIN, cur = 0, mode = 'best', missing = {}, tick = 0;

  function squad() { var s = data.series[cur]; return (mode === 'budget' && s.budget) ? s.budget : s; }
  function mkey() { return data.season + ':' + data.series[cur].id + ':' + mode; }
  function miss() { return missing[mkey()] || (missing[mkey()] = {}); }
  function frameOf(p) { var f = String(p[3] || 'goldr'); return f.indexOf('tint:') === 0 ? { tint: f.slice(5) } : { key: f, url: CFG.BASE + 'card-' + f + '.webp' }; }

  function cardHTML(p) {
    var f = frameOf(p), long = p[1].length > 10;
    var face = p[4] ? '<img class="fc" src="' + CFG.FACES + p[4] + '.png" alt="" crossorigin="anonymous" referrerpolicy="no-referrer" loading="lazy" decoding="async" onerror="this.outerHTML=this.getAttribute(\'data-f\')" data-f="' + esc(SIL) + '">' : SIL;
    return '<span class="cd' + (f.tint ? ' tn' : ' s-' + esc(f.key) + (DARK[f.key] ? ' dk' : '')) + '" style="' + (f.tint ? '--tc:' + esc(f.tint) : 'background-image:url(' + esc(f.url) + ')') + '">' + face +
      '<span class="r">' + p[2] + '</span><span class="p">' + esc(p[0]) + '</span><span class="n' + (long ? ' lo' : '') + '">' + esc(p[1]) + '</span><span class="wm">madfutshop.com</span></span>';
  }

  /* ---- season countdown ---- */
  function seasonEnd() {
    var t = Date.parse(data.seasonEnds || ''); if (isNaN(t)) return null;
    return t;
  }
  function cdText() {
    var t = seasonEnd(); if (t === null) return '';
    var ms = t - Date.now();
    if (ms <= 0) return '<i></i>New season is live \u00b7 fresh teams soon';
    var m = Math.floor(ms / 6e4), d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60), mi = m % 60;
    return '<i></i>Season ends in <b>' + (d ? d + 'd ' : '') + h + 'h ' + (d ? '' : mi + 'm') + '</b>';
  }
  function cdPaint() { var e = root && root.querySelector('.cdn'); if (e) e.innerHTML = cdText(); }

  /* ---- votes (only real taps are counted) ---- */
  function vkey() { return 'madfutshop_fatal_s' + data.season + '_' + String(data.series[cur].id).replace(/[^A-Za-z0-9]/g, '') + (mode === 'budget' ? '_b' : ''); }
  function count(path, cb) {
    try {
      fetch(CFG.COUNT + path).then(function (r) { return r.status === 404 ? { value: 0 } : (r.ok ? r.json() : null); })
        .then(function (d) { cb(d && typeof d.value === 'number' ? d.value : null); }, function () { cb(null); });
    } catch (e) { cb(null); }
  }
  function votes(box) {
    var k = vkey(), q = box.querySelector('.q'), c = box.querySelector('.c'), up = box.querySelector('.up'), dn = box.querySelector('.dn');
    var n = parseInt(LS('mffn_' + k), 10) || 0;
    function paint() {
      var v = LS('mffv_' + k);
      up.classList.toggle('on', v === 'up'); dn.classList.toggle('on', v === 'dn');
      up.lastChild.textContent = n > 0 ? String(n) : '';
      c.textContent = n > 0 ? n + (n === 1 ? ' player says' : ' players say') + ' it wins' : 'Be the first to rate it';
      q.textContent = v === 'up' ? 'Nice, enjoy the rewards' : (v === 'dn' ? 'Thanks, noted' : 'Did this team win?');
    }
    function seen(x) { if (k !== vkey()) return; if (x !== null && x > n) { n = x; LS('mffn_' + k, String(n)); paint(); } }
    function vote(v) {
      var curv = LS('mffv_' + k), nv = curv === v ? null : v; LS('mffv_' + k, nv);
      if (nv === 'up' && !LS('mffc_' + k)) { LS('mffc_' + k, '1'); n += 1; LS('mffn_' + k, String(n)); count('hit/' + k, seen); }
      paint();
    }
    up.onclick = function () { vote('up'); }; dn.onclick = function () { vote('dn'); };
    paint(); count('get/' + k, seen);
  }

  /* ---- missing cards -> Bot Trades ---- */
  function ctaPaint() {
    var cta = root.querySelector('.cta'), n = Object.keys(miss()).length, buy = cta.querySelector('.buy'), nb = cta.querySelector('.needbar b'), tip = root.querySelector('.tip');
    cta.classList.toggle('has', n > 0);
    buy.dataset.done = '';
    if (n > 0) {
      nb.textContent = 'You need ' + n + (n === 1 ? ' card' : ' cards');
      buy.textContent = 'Add ' + CFG.BT.name + ' to basket';
      tip.textContent = 'One ' + CFG.BT.name + ' pack covers every card you ticked.';
    } else {
      buy.textContent = 'Missing a card? Get Bot Trades';
      tip.textContent = 'Tap any card you don\u2019t own to mark it.';
    }
  }
  function buyClick(e) {
    var b = e.currentTarget, n = Object.keys(miss()).length;
    if (b.dataset.done) { try { window.Ecwid.Cart.gotoCheckout(); } catch (er) { location.href = '/products/cart'; } return; }
    if (!n) { location.href = CFG.BUY; return; }
    var E = window.Ecwid;
    if (!E || !E.Cart || !E.Cart.addProduct) { location.href = CFG.BT.url; return; }
    b.disabled = true; b.textContent = 'Adding\u2026';
    var done = false, fin = function (ok) {
      if (done) return; done = true; b.disabled = false;
      if (ok) { b.dataset.done = '1'; b.textContent = 'Added \u00b7 Go to basket'; } else { location.href = CFG.BT.url; }
    };
    try { E.Cart.addProduct({ id: CFG.BT.id, quantity: 1, callback: function (ok) { fin(ok !== false); } }); } catch (er) { fin(false); }
    setTimeout(function () { fin(false); }, 6000);
  }

  /* ---- save squad as image ---- */
  function loadImg(src) { return new Promise(function (res) { var i = new Image(); i.crossOrigin = 'anonymous'; i.referrerPolicy = 'no-referrer'; i.onload = function () { res(i); }; i.onerror = function () { res(null); }; i.src = src; }); }
  function rr(x, X, Y, W, H, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + W, Y, X + W, Y + H, r); x.arcTo(X + W, Y + H, X, Y + H, r); x.arcTo(X, Y + H, X, Y, r); x.arcTo(X, Y, X + W, Y, r); x.closePath(); }
  function fit(x, text, maxW, size, weight) { var s = size; do { x.font = weight + ' ' + s + 'px "Clash Display",system-ui,sans-serif'; if (x.measureText(text).width <= maxW) break; s -= 1; } while (s > 10); }
  function makeImage() {
    var s = data.series[cur], sq = squad(), pos = POS[sq.formation] || POS['3-5-2'];
    var W = 1080, H = 1830, cv = document.createElement('canvas'); cv.width = W; cv.height = H; var x = cv.getContext('2d');
    var jobs = sq.players.map(function (p) { var f = frameOf(p); return Promise.all([f.url ? loadImg(f.url) : null, p[4] ? loadImg(CFG.FACES + p[4] + '.png') : null]); });
    var fonts = (document.fonts && document.fonts.load) ? Promise.all([document.fonts.load('800 40px "Clash Display"'), document.fonts.load('600 20px "Clash Display"')]).catch(function () {}) : Promise.resolve();
    return Promise.all([Promise.all(jobs), fonts]).then(function (res) {
      var imgs = res[0], F = '"Clash Display",system-ui,sans-serif';
      x.fillStyle = '#0f0b24'; x.fillRect(0, 0, W, H);
      var g = x.createRadialGradient(W / 2, 0, 0, W / 2, 0, 900); g.addColorStop(0, 'rgba(255,138,60,.28)'); g.addColorStop(1, 'rgba(255,138,60,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
      x.textAlign = 'center'; x.textBaseline = 'alphabetic';
      x.fillStyle = 'rgba(255,255,255,.62)'; x.font = '600 26px ' + F; x.fillText('FATAL MY CLUB \u00b7 SEASON ' + data.season + (mode === 'budget' && s.budget ? ' \u00b7 BUDGET' : ''), W / 2, 78);
      var tg = x.createLinearGradient(240, 0, 840, 0); tg.addColorStop(.3, '#fff'); tg.addColorStop(.68, '#ffd76a'); tg.addColorStop(1, '#ff8a3c');
      x.fillStyle = tg; x.font = '800 84px ' + F; x.fillText('Best ' + s.id + ' Series Team', W / 2, 168);
      x.fillStyle = 'rgba(255,255,255,.8)'; x.font = '600 28px ' + F; x.fillText(sq.formation + (s.reward ? '  \u00b7  Reward: ' + s.reward : ''), W / 2, 222);
      var PX = 60, PY = 262, PW = W - 120, PH = Math.round(PW * 1.42);
      rr(x, PX, PY, PW, PH, 36); var pg = x.createLinearGradient(0, PY, 0, PY + PH); pg.addColorStop(0, '#1e1848'); pg.addColorStop(1, '#120e2e'); x.fillStyle = pg; x.fill();
      x.strokeStyle = 'rgba(255,255,255,.1)'; x.lineWidth = 2;
      x.beginPath(); x.moveTo(PX, PY + PH * .39); x.lineTo(PX + PW, PY + PH * .39); x.moveTo(PX, PY + PH * .8); x.lineTo(PX + PW, PY + PH * .8); x.stroke();
      x.beginPath(); x.arc(W / 2, PY + PH * .39, PW * .17, 0, 6.2832); x.stroke();
      var cw = PW * .2, ch = cw / AR, span = PH - ch - 20;   // rows are spread over the image pitch
      sq.players.forEach(function (p, i) {
        var xy = pos[i] || [50, 50], cx = PX + PW * xy[0] / 100, X = cx - cw / 2, Y = PY + 10 + (xy[1] - 2.5) / 79 * span, f = frameOf(p), im = imgs[i], dark = !f.tint && DARK[f.key];
        x.save(); x.shadowColor = 'rgba(0,0,0,.55)'; x.shadowBlur = 18; x.shadowOffsetY = 8;
        if (im[0]) x.drawImage(im[0], X, Y, cw, ch);
        else { rr(x, X, Y, cw, ch, 20); var cg = x.createLinearGradient(X, Y, X + cw, Y + ch * 1.3); cg.addColorStop(0, f.tint || '#3a2a8c'); cg.addColorStop(1, '#0d0a1e'); x.fillStyle = cg; x.fill(); }
        x.restore();
        if (im[1]) { var fw = cw * .62; x.drawImage(im[1], X + cw * .25, Y + ch * .63 - fw, fw, fw); }
        x.fillStyle = dark ? (f.key === 'silver' ? '#1f2530' : '#2b1d00') : '#fff';
        if (!dark) { x.shadowColor = 'rgba(0,0,0,.75)'; x.shadowBlur = 6; }
        x.textAlign = 'center';
        x.font = '800 ' + Math.round(cw * .235) + 'px ' + F; x.fillText(String(p[2]), X + cw * .21, Y + ch * .13 + cw * .2);
        x.font = '700 ' + Math.round(cw * .1) + 'px ' + F; x.fillText(p[0], X + cw * .21, Y + ch * .305 + cw * .1);
        fit(x, p[1], cw * .84, Math.round(cw * .125), 700); x.fillText(p[1], cx, Y + ch * .66 + cw * .12);
        x.shadowColor = 'transparent'; x.shadowBlur = 0;
      });
      var by = PY + PH + 34;
      rr(x, 60, by, W - 120, 120, 30); var bg = x.createLinearGradient(60, 0, W - 60, 0); bg.addColorStop(0, '#ffd76a'); bg.addColorStop(1, '#ff8a3c'); x.fillStyle = bg; x.fill();
      x.fillStyle = '#1a1300'; x.textAlign = 'center'; x.font = '800 46px ' + F; x.fillText('madfutshop.com/fatal', W / 2, by + 62);
      x.font = '600 24px ' + F; x.fillText('Best Fatal teams for every series, updated every season', W / 2, by + 98);
      return new Promise(function (ok, no) { try { cv.toBlob(function (b) { b ? ok(b) : no(new Error('blob')); }, 'image/png'); } catch (e) { no(e); } });
    });
  }
  function saveImage(btn) {
    var s = data.series[cur], label = btn.textContent; btn.disabled = true; btn.textContent = 'Making image\u2026';
    var fin = function (t) { btn.disabled = false; btn.textContent = t || label; if (t) setTimeout(function () { btn.textContent = label; }, 1800); };
    makeImage().then(function (blob) {
      var name = 'madfutshop-fatal-s' + data.season + '-' + String(s.id).toLowerCase() + '-series.png', file = null;
      try { file = new File([blob], name, { type: 'image/png' }); } catch (e) {}
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: 'Best ' + s.id + ' Series Fatal team' }).then(function () { fin('Shared'); }, function () { fin(); });
        return;
      }
      var u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(u); }, 4000); fin('Saved');
    }).catch(function () { fin('Couldn\u2019t make image'); });
  }

  /* ---- page ---- */
  function panel() {
    var s = data.series[cur], sq = squad(), pos = POS[sq.formation] || POS['3-5-2'], m = miss();
    var avg = Math.round(sq.players.reduce(function (a, p) { return a + p[2]; }, 0) / sq.players.length);
    var h = '<div class="hd"><div class="t"><span>' + esc(s.id) + '</span> Series</div><div class="m"><span>' + esc(sq.formation) + '</span><span>Avg ' + avg + '</span></div></div>';
    if (s.reward) h += '<div class="rw"><span class="ic">\ud83c\udf81</span><span class="tx">Series reward<b>' + esc(s.reward) + '</b></span>' + (s.pts ? '<span class="pt"><b>' + esc(s.pts) + '</b>pts to claim</span>' : '') + '</div>';
    h += '<div class="pitch">';
    sq.players.forEach(function (p, i) {
      var xy = pos[i] || [50, 50];
      h += '<button type="button" class="pl' + (m[i] ? ' miss' : '') + '" data-i="' + i + '" aria-pressed="' + (m[i] ? 'true' : 'false') + '" aria-label="' + esc(p[1] + ' ' + p[2] + ' ' + p[0]) + '" style="left:' + xy[0] + '%;top:' + xy[1] + '%;animation-delay:' + (i * 28) + 'ms;--i:' + i + '">' + cardHTML(p) + '<span class="need">Need</span></button>';
    });
    h += '</div><p class="tip"></p>' +
      '<div class="cta"><div class="needbar"><span><b></b>Bot Trades get you any card.</span><button type="button" class="clr">Clear</button></div>' +
      '<button type="button" class="buy"></button>' +
      '<div class="row2"><button type="button" class="sec img">Save as image</button><button type="button" class="sec cp">Copy team</button></div></div>' +
      '<div class="vote"><span><span class="q"></span><span class="c"></span></span><span class="b"><button type="button" class="up" aria-label="It won">\ud83d\udc4d<span></span></button><button type="button" class="dn" aria-label="It lost">\ud83d\udc4e</button></span></div>';
    return h;
  }
  function draw() {
    var s = data.series[cur]; if (mode === 'budget' && !s.budget) mode = 'best';
    var seg = root.querySelector('.seg');
    seg.style.display = s.budget ? '' : 'none';
    [].forEach.call(seg.querySelectorAll('button'), function (b) { b.classList.toggle('on', b.dataset.m === mode); });
    var p = root.querySelector('.panel'); p.innerHTML = panel(); p.classList.remove('pop'); void p.offsetWidth; p.classList.add('pop');
    [].forEach.call(root.querySelectorAll('.tab'), function (t, i) { t.classList.toggle('on', i === cur); t.setAttribute('aria-selected', i === cur); });
    [].forEach.call(p.querySelectorAll('.pl'), function (b) {
      b.onclick = function () { var m = miss(), i = b.dataset.i; if (m[i]) delete m[i]; else m[i] = 1; b.classList.toggle('miss', !!m[i]); b.setAttribute('aria-pressed', m[i] ? 'true' : 'false'); ctaPaint(); };
    });
    p.querySelector('.clr').onclick = function () { missing[mkey()] = {}; [].forEach.call(p.querySelectorAll('.pl.miss'), function (b) { b.classList.remove('miss'); b.setAttribute('aria-pressed', 'false'); }); ctaPaint(); };
    p.querySelector('.buy').onclick = buyClick;
    p.querySelector('.img').onclick = function (e) { saveImage(e.currentTarget); };
    var cp = p.querySelector('.cp');
    cp.onclick = function () {
      var sq = squad(), txt = 'Fatal My Club - ' + s.id + ' Series (' + sq.formation + ')\n' + sq.players.map(function (x) { return x[0] + ': ' + x[1] + ' ' + x[2]; }).join('\n') + '\nmadfutshop.com/fatal';
      var ok = function () { cp.textContent = 'Copied'; setTimeout(function () { cp.textContent = 'Copy team'; }, 1600); };
      try { navigator.clipboard.writeText(txt).then(ok, function () {}); } catch (e) {}
    };
    ctaPaint(); votes(p.querySelector('.vote'));
  }
  function render() {
    var h = '<div class="in"><div class="eye"><span class="pill">Season <b>' + esc(data.season) + '</b></span>' + (seasonEnd() !== null ? '<span class="pill cdn"></span>' : '<span class="pill">Updated <b>' + esc(fmtDate(data.updated)) + '</b></span>') + (PREVIEW && !CFG.RELEASED ? '<span class="pill pv">Preview</span>' : '') + '</div>' +
      '<span class="logo"><img src="' + CFG.BASE + 'fatal/fatal-logo-cut.png" alt="FATAL" width="422" height="146" decoding="async"></span>' +
      '<h1>Fatal Best Teams Weekly</h1><p class="sub">The strongest Fatal My Club squad for every series, refreshed each season.</p>' +
      '<div class="tabs" role="tablist">' + data.series.map(function (s) { return '<button class="tab" role="tab" type="button"><b>' + esc(s.id) + '</b><i>Series</i></button>'; }).join('') + '</div>' +
      '<div class="seg" style="display:none"><button type="button" data-m="best">Best team</button><button type="button" data-m="budget">Budget team</button></div>' +
      '<div class="panel"></div>' +
      '<p class="ft">Squads picked from the r/MADFUT community' + (data.source && data.source.user ? ' \u00b7 credit <a href="' + esc(data.source.url) + '" target="_blank" rel="noopener nofollow">u/' + esc(data.source.user) + '</a>' : '') + '<br>MadFutShop is not affiliated with MADFUT.</p></div>';
    root.innerHTML = h;
    [].forEach.call(root.querySelectorAll('.tab'), function (t, i) { t.onclick = function () { cur = i; draw(); }; });
    [].forEach.call(root.querySelectorAll('.seg button'), function (b) { b.onclick = function () { mode = b.dataset.m; draw(); }; });
    draw(); cdPaint();
    if (!tick) tick = setInterval(cdPaint, 30000);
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
    data.series.forEach(function (s, i) { if (String(s.id) === want) cur = i; });
    render();
    try {
      fetch(CFG.DATA + '?t=' + Math.floor(Date.now() / 3e5)).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
        if (!d || !d.series || !d.series.length) return;
        if (d.season > data.season || (d.season === data.season && d.updated > data.updated)) { data = d; missing = {}; if (cur >= d.series.length) cur = 0; render(); }
      }).catch(function () {});
    } catch (e) {}
    return true;
  }
  if (!mount()) { var n = 0, iv = setInterval(function () { if (mount() || ++n > 80) clearInterval(iv); }, 250); }
})();
