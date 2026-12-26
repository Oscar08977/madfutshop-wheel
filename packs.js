/* MadFutShop Packs v3.4 — free pack opener. Mounts into <div id="mfs-packs"></div>.
   Hidden until LAUNCH except for the owner's preview link (?preview=CODE). */
(function(){
'use strict';
var CFG={
  LAUNCH:'2026-12-20T00:20:00Z',          // goes public at this moment (10:00 UK)
  PREVIEW:'mfp-oscar-r8x4',               // ?preview=mfp-oscar-r8x4 turns preview on, ?preview=off turns it off
  DATA:(document.currentScript&&document.currentScript.src||'').replace(/packs(\.min)?\.js.*$/,'cards.json'),
  PRODUCTS:{ '0.2':0, '0.35':0, '7':0 }    // Ecwid product id per shop price (filled in below)
};
// Ecwid "Pack pull" products, one per price. Each has a text option called "Player".
CFG.STATS='https://script.google.com/macros/s/AKfycbwW25Fz5r9Ywy0gLT3bxVHr2nO24osyCNZ5t5a-grEmX9FQ9h-SwcohUlLLR1L6gX8a/exec';
CFG.STATSC='https://madfut-stats.oconnoroscar414.workers.dev/';   // Cloudflare cache for stats/leaderboard/list reads (falls back to CFG.STATS)   // Google Apps Script web app URL (MadFutShop Pack Stats sheet)
CFG.PRODUCTS={ '0.05':883647060, '0.075':883610726, '0.2':883585928, '0.35':883593665, '7':883587678, '1':883618566, '2':883612277 };

var LS=function(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){}return null};
var q=new URLSearchParams(location.search),pv=q.get('preview');
if(pv===CFG.PREVIEW)LS('mfp_pv2','1');
if(pv==='off')LS('mfp_pv2',null);LS('mfp_preview',null);
if(q.get('s2')==='mfp-s2-k7w3')LS('mfp_s2','1');if(q.get('s2')==='off')LS('mfp_s2',null);
CFG.S2AT='2026-12-26T12:00:00Z';   // Season 2 (new packs, streak, Power Hour) goes public at this moment
var S2T=LS('mfp_s2')==='1'&&Date.now()<Date.parse(CFG.S2AT),S2=S2T||Date.now()>=Date.parse(CFG.S2AT);
var PREVIEW=LS('mfp_pv2')==='1', LIVE=Date.now()>=Date.parse(CFG.LAUNCH);
if(S2T){CFG.STATS='https://script.google.com/macros/s/AKfycbzPuHFmsLYbvR-6fuel_M1c7bO2u42rzkdxuVj_QjzjgB9Y0R0XIO13ucfRq38_C2Z9/exec';CFG.STATSC=''}
var TESTQ=!LIVE||S2T;   // Season 2 preview uses the separate test counters
if(!LIVE&&!PREVIEW){(function(){
 var T=Date.parse(CFG.LAUNCH),B=CFG.DATA.replace(/cards\.json.*$/,''),n=0;
 var css='#mfw{--g:#f5c542;--g2:#ca8a04;font:16px/1.5 Outfit,system-ui,sans-serif;color:#fff;max-width:1100px;margin:0 auto;padding:clamp(28px,6vw,64px) 18px 56px;text-align:center;position:relative;overflow:hidden}'+
 '#mfw *{box-sizing:border-box}#mfw .k{display:inline-flex;align-items:center;gap:8px;background:rgba(245,197,66,.1);border:1px solid rgba(245,197,66,.35);color:var(--g);border-radius:99px;padding:7px 14px;font:700 13px/1 Outfit,sans-serif;letter-spacing:.08em;text-transform:uppercase}'+
 '#mfw .k i{width:8px;height:8px;border-radius:50%;background:var(--g);box-shadow:0 0 0 0 rgba(245,197,66,.7);animation:mfwP 1.6s infinite}@keyframes mfwP{70%{box-shadow:0 0 0 10px rgba(245,197,66,0)}100%{box-shadow:0 0 0 0 rgba(245,197,66,0)}}'+
 '#mfw h1{font:800 clamp(40px,9vw,84px)/.95 "Barlow Condensed",Outfit,sans-serif;text-transform:uppercase;margin:18px 0 10px;letter-spacing:.01em;color:#fff!important}#mfw h1 span{color:var(--g)}'+
 '#mfw .s{color:#c9c3ea;max-width:52ch;margin:0 auto 26px;font-size:clamp(15px,2.2vw,18px)}'+
 '#mfw .fan{position:relative;height:clamp(170px,30vw,250px);margin:6px auto 26px;max-width:460px}'+
 '#mfw .fan img{position:absolute;left:50%;top:50%;width:clamp(96px,17vw,140px);border-radius:12px;box-shadow:0 18px 40px -12px rgba(0,0,0,.8),0 0 30px -6px rgba(245,197,66,.45);animation:mfwF 5s ease-in-out infinite}'+
 '#mfw .fan img:nth-child(1){transform:translate(-125%,-46%) rotate(-12deg);animation-delay:-1s}#mfw .fan img:nth-child(3){transform:translate(25%,-46%) rotate(12deg);animation-delay:-2.5s}#mfw .fan img:nth-child(2){transform:translate(-50%,-54%) scale(1.12);z-index:2}'+
 '@keyframes mfwF{50%{margin-top:-8px}}'+
 '#mfw .cd{display:flex;justify-content:center;gap:clamp(8px,2vw,16px);margin:0 auto 12px}'+
 '#mfw .u{min-width:clamp(70px,17vw,110px);background:linear-gradient(180deg,#2a2350,#1a1534);border:1px solid #3a3363;border-radius:16px;padding:14px 6px 10px;box-shadow:inset 0 1px 0 rgba(255,255,255,.06)}'+
 '#mfw .u b{display:block;font:800 clamp(38px,9vw,64px)/1 "Barlow Condensed",sans-serif;color:var(--g)!important;font-variant-numeric:tabular-nums}'+
 '#mfw .u small{display:block;margin-top:6px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#9d97c4}'+
 '#mfw .wh{color:#c9c3ea;font-size:15px;margin:0 0 28px}#mfw .wh b{color:#fff!important}'+
 '#mfw .ft{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;max-width:960px;margin:0 auto 28px;text-align:left}'+
 '#mfw .f{background:#1c1738;border:1px solid #2f2a4a;border-radius:14px;padding:14px 16px}#mfw .f b{display:block;color:#fff!important;font-size:15px}#mfw .f span{color:#a9a3cf;font-size:14px}'+
 '#mfw .bt{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}'+
 '#mfw .bt a{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 24px;border-radius:12px;font-weight:800;text-decoration:none!important;font-size:16px}'+
 '#mfw .bt .p{background:linear-gradient(180deg,#f9d25a,#ca8a04);color:#1b1300!important;box-shadow:0 10px 28px -10px #ca8a04}#mfw .bt .g{border:1px solid #3a3363;color:#fff!important;background:#1c1738}'+
 '@media (max-width:760px){#mfw .ft{grid-template-columns:1fr 1fr;gap:10px}#mfw .f{padding:12px 13px}#mfw .f b{font-size:14px}#mfw .f span{font-size:13px}#mfw .bt a{flex:1 1 100%}}'+
 '@media (prefers-reduced-motion:reduce){#mfw *{animation:none!important}}';
 function pad(x){return (x<10?'0':'')+x}
 function draw(r){if(r.dataset.mfw)return;r.dataset.mfw='1';
  if(!document.getElementById('mfw-css')){var st=document.createElement('style');st.id='mfw-css';st.textContent=css;document.head.appendChild(st);var lk=document.createElement('link');lk.rel='stylesheet';lk.href='https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=Outfit:wght@400;600;700;800&display=swap';document.head.appendChild(lk)}
  var loc=new Date(T).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}),uk=new Date(T).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/London'});
  r.innerHTML='<div id="mfw"><span class="k"><i></i>Free packs · Opening soon</span><h1>MadFut 27 <span>Packs</span></h1>'+
  '<p class="s">Open free packs as many times as you like and keep only the cards you want, every one 20% under the shop price.</p>'+
  '<div class="fan" aria-hidden="true"><img src="'+B+'pack-silver.jpg" alt=""><img src="'+B+'pack-gold.jpg" alt=""><img src="'+B+'pack-85.jpg" alt=""></div>'+
  '<div class="cd" role="timer" aria-live="off"><div class="u"><b data-u="h">--</b><small>Hours</small></div><div class="u"><b data-u="m">--</b><small>Mins</small></div><div class="u"><b data-u="s">--</b><small>Secs</small></div></div>'+
  '<p class="wh">Opens <b>Sunday 20 December at '+uk+' UK</b>'+(loc!==uk?' ('+loc+' your time)':'')+'</p>'+
  '<div class="ft"><div class="f"><b>Free, unlimited packs</b><span>Open as many as you like.</span></div><div class="f"><b>20% under shop price</b><span>Only pay for the cards you keep.</span></div><div class="f"><b>Store Exclusives</b><span>'+(S2?'MadFut tokens, or the whole shop free for a year.':'Free bot trades, discounts and more.')+'</span></div><div class="f"><b>Weekly shout-out</b><span>Top the leaderboard, get shouted out to 150K+.</span></div></div>'+
  '<div class="bt"><a class="p" href="https://discord.gg/sxtbRPu2Yx" target="_blank" rel="noopener">Get notified on Discord</a><a class="g" href="/">Shop while you wait</a></div></div>';
  var el={h:r.querySelector('[data-u=h]'),m:r.querySelector('[data-u=m]'),s:r.querySelector('[data-u=s]')};
  (function tk(){var d=T-Date.now();if(d<=0){location.reload();return}var x=Math.floor(d/1000);el.h.textContent=pad(Math.floor(x/3600));el.m.textContent=pad(Math.floor(x/60)%60);el.s.textContent=pad(x%60);setTimeout(tk,1000-(Date.now()%1000)+5)})();
 }
 (function f(){var r=document.getElementById('mfs-packs');if(r)return draw(r);if(++n<80)setTimeout(f,250)})();
})();return}

var TIERS=[
 {min:91,max:99,price:7,odds:.01,cls:'legend'},
 {min:89,max:90,price:.35,odds:.03,cls:'elite'},
 {min:87,max:88,price:.35,odds:.08,cls:'elite'},
 {min:85,max:86,price:.35,odds:.10,cls:'rare'},
 {min:83,max:84,price:.2,odds:.12,cls:'rare'},
 {min:82,max:82,price:.2,odds:.10,cls:'rare'},
 {min:80,max:81,price:.2,odds:.17,cls:'gold'},
 {min:78,max:79,price:.2,odds:.19,cls:'gold'},
 {min:75,max:77,price:.2,odds:.20,cls:'gold'}];
var DISC=.2, FACE=82, WALK=91, FLARE=87, SIZE=9;
var SP={pack:.01,price:7};
var PR={pack:.05};var WK={gold:.01,gold80:.015,super:.025,x3:.01,rb:.01,xp:.01};var PRO={gold:.07,gold80:.12,super:.35,p85:1,x3:0,rb:1,xp:.07};var SPO={xp:.008,gold:.008,gold80:.015,super:.03,p85:.07,x3:.03,rb:.2,silver:.03,bronze:0};
function spPool(pk){return SPC.filter(function(c){return pk.low?(pk.low==='s'&&c.set.id==='fcpro'):(c.set.id!=='fcpro'&&(pk.min<=75||c.p[1]>=pk.min))})}
function prPool(pk){return PRC.filter(function(c){return c.p[1]>=pk.min&&(pk.k!=='gold'||c.p[1]<85)})} // promo cards (TOTW, OTW, Heroes, Icons): chance per pack, Icons/FUT Icons £2, Heroes/OTW/88+ TOTW £1, other TOTW 35p (see priceOf)
var PRC=[]; // untradeable MadFut cards: chance per pack, shop price
var SPC=[];
var SHOP=[ // MadFut Store Exclusives: chance per pack (any pack), global limit, rarest first
 {id:'year',t:'Whole Shop For A Year',big:'1 YEAR',sub:'WHOLE SHOP FREE',d:'Free access to the whole shop for a year',p:1/100000,lim:1,ic:'crown',lv:6,rar:'MYTHIC',col:'#ffd76a',th:'year'},
 {id:'pick91',t:'Free 91+ Of Your Choice',big:'91+',sub:'ANY CARD FREE',d:'Pick any 91+ card in the shop, free',p:1/8000,lim:10,ic:'star',lv:4,rar:'LEGENDARY',col:'#7ff3ff',th:'ice'},
 {id:'ubt',t:'Unlimited Bot Trades',big:'\u221e',sub:'BOT TRADES',d:'Unlimited bot trades',p:1/5000,lim:12,ic:'inf',lv:4,rar:'LEGENDARY',col:'#c98bff',th:'violet'},
 {id:'upk',t:'Unlimited Packs',big:'\u221e',sub:'PACKS',d:'Unlimited packs',p:1/5000,lim:12,ic:'packs',lv:4,rar:'LEGENDARY',col:'#ff6fb0',th:'pink'},
 {id:'cr10',t:'\u00a310 Store Credit',big:'\u00a310',sub:'STORE CREDIT',d:'\u00a310 to spend on anything in the shop',p:1/2500,lim:25,ic:'coin',lv:3,rar:'EPIC',col:'#ffb89c',th:'rose'},
 {id:'bt25',t:'25 Free Bot Trades',big:'\u00d725',sub:'BOT TRADES',d:'25 free bot trades',p:1/1500,lim:80,ic:'trade',lv:3,rar:'EPIC',col:'#8fb3ff',th:'blue'},
 {id:'bt5',t:'5 Free Bot Trades',big:'\u00d75',sub:'BOT TRADES',d:'5 free bot trades',p:1/600,lim:100,ic:'trade',lv:3,rar:'RARE',col:'#5fe6cc',th:'teal'},
 {id:'d25',t:'25% Discount',big:'25%',sub:'OFF YOUR ORDER',d:'25% off your next order',p:1/1200,lim:20,ic:'pct',lv:3,rar:'RARE',col:'#3dffa8',th:'emerald'},
 {id:'d10',t:'10% Discount',big:'10%',sub:'OFF YOUR ORDER',d:'10% off your next order',p:1/400,lim:50,ic:'pct',lv:3,rar:'COMMON',col:'#a6f5bd',th:'mint'}];
// Season 2: every MadFut token plus the Whole Shop. Must match EXL2 in the Apps Script.
var SHOP2=[
 {id:'year2',t:'Whole Shop For A Year',big:'1 YEAR',sub:'WHOLE SHOP FREE',d:'Free access to the whole shop for a year',p:1/100000,lim:1,ic:'crown',lv:6,rar:'MYTHIC',col:'#ffd76a',dk:'#3a2a08',th:'s2 xc-s2y',s2:1},
 {id:'tultimate',t:'MF Ultimate Tokens \u00d725',big:'\u00d725',sub:'MF ULTIMATE TOKENS',d:'25 MF Ultimate tokens added to your MadFut account',p:1/10000,lim:5,tk:'ultimate',lv:5,rar:'MYTHIC',col:'#37e0ff',dk:'#063a48',th:'s2',s2:1},
 {id:'ticon',t:'MF Icon Tokens \u00d725',big:'\u00d725',sub:'MF ICON TOKENS',d:'25 MF Icon tokens added to your MadFut account',p:1/7500,lim:10,tk:'icon',lv:4,rar:'LEGENDARY',col:'#ffd21f',dk:'#3d3300',th:'s2',s2:1},
 {id:'tpotm',t:'World POTM Tokens \u00d725',big:'\u00d725',sub:'WORLD POTM TOKENS',d:'25 World POTM tokens added to your MadFut account',p:1/6000,lim:12,tk:'potm',lv:4,rar:'LEGENDARY',col:'#e8b65a',dk:'#3a2408',th:'s2',s2:1},
 {id:'t95',t:'95 Rated Tokens \u00d710',big:'\u00d710',sub:'95 RATED TOKENS',d:'10 95 Rated tokens added to your MadFut account',p:1/4500,lim:15,tk:'95',lv:4,rar:'LEGENDARY',col:'#ff4f7a',dk:'#4a0a22',th:'s2',s2:1},
 {id:'t93',t:'93 Rated Tokens \u00d710',big:'\u00d710',sub:'93 RATED TOKENS',d:'10 93 Rated tokens added to your MadFut account',p:1/3500,lim:18,tk:'93',lv:4,rar:'LEGENDARY',col:'#2ff0dc',dk:'#053f3d',th:'s2',s2:1},
 {id:'t92',t:'92 Rated Tokens \u00d710',big:'\u00d710',sub:'92 RATED TOKENS',d:'10 92 Rated tokens added to your MadFut account',p:1/2800,lim:20,tk:'92',lv:3,rar:'EPIC',col:'#c8f04a',dk:'#0a3f46',th:'s2',s2:1},
 {id:'t90',t:'90 Rated Tokens \u00d710',big:'\u00d710',sub:'90 RATED TOKENS',d:'10 90 Rated tokens added to your MadFut account',p:1/2200,lim:25,tk:'90',lv:3,rar:'EPIC',col:'#4ad6ee',dk:'#083a47',th:'s2',s2:1},
 {id:'t89',t:'89 Rated Tokens \u00d710',big:'\u00d710',sub:'89 RATED TOKENS',d:'10 89 Rated tokens added to your MadFut account',p:1/1800,lim:30,tk:'89',lv:3,rar:'EPIC',col:'#4d8dff',dk:'#0a1f63',th:'s2',s2:1},
 {id:'t87',t:'87 Rated Tokens \u00d710',big:'\u00d710',sub:'87 RATED TOKENS',d:'10 87 Rated tokens added to your MadFut account',p:1/1500,lim:35,tk:'87',lv:3,rar:'RARE',col:'#3df08a',dk:'#0b2560',th:'s2',s2:1},
 {id:'t85',t:'85 Rated Tokens \u00d710',big:'\u00d710',sub:'85 RATED TOKENS',d:'10 85 Rated tokens added to your MadFut account',p:1/1200,lim:40,tk:'85',lv:3,rar:'RARE',col:'#e4ebf5',dk:'#2a313d',th:'s2',s2:1},
 {id:'t84',t:'84 Rated Tokens \u00d710',big:'\u00d710',sub:'84 RATED TOKENS',d:'10 84 Rated tokens added to your MadFut account',p:1/1000,lim:45,tk:'84',lv:3,rar:'RARE',col:'#b9c9dc',dk:'#232c38',th:'s2',s2:1},
 {id:'t82',t:'82 Rated Tokens \u00d710',big:'\u00d710',sub:'82 RATED TOKENS',d:'10 82 Rated tokens added to your MadFut account',p:1/900,lim:50,tk:'82',lv:3,rar:'COMMON',col:'#8fd9e6',dk:'#1c2b33',th:'s2',s2:1},
 {id:'t80',t:'80 Rated Tokens \u00d710',big:'\u00d710',sub:'80 RATED TOKENS',d:'10 80 Rated tokens added to your MadFut account',p:1/800,lim:60,tk:'80',lv:3,rar:'COMMON',col:'#a9b4c2',dk:'#1d222b',th:'s2',s2:1}];
if(S2)SHOP=SHOP2;
SHOP.sort(function(a,b){return a.p-b.p});
var STAMP='<svg viewBox="0 0 120 120" aria-hidden="true"><defs><path id="mfxr" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/></defs><circle cx="60" cy="60" r="57" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="60" cy="60" r="36" fill="none" stroke="currentColor" stroke-width="2"/><text font-size="11.5" font-weight="800" letter-spacing="2.4" fill="currentColor"><textPath href="#mfxr">OFFICIAL \u2605 MADFUT STORE \u2605 VERIFIED \u2605</textPath></text><image href="https://d2gt4h1eeousrn.cloudfront.net/71178600/header-fcHJMd/FZ7qI6m-600x600.webp" x="30" y="31" width="60" height="58" preserveAspectRatio="xMidYMid meet"/></svg>';
function exCount(id){return STATS&&STATS.ex&&+STATS.ex[id]||0}
function exLeft(x){return Math.max(0,x.lim-exCount(x.id))}
// Store Exclusives are decided by the server: each pack uses one signed ticket (see getTK). Nothing here can create one.
var CURTK=null;
function curEx(){var t=CURTK;if(!t||!t.id)return null;return SHOP.filter(function(x){return x.id===t.id})[0]||null}
function fmtN(n){return Math.round(n).toLocaleString('en-GB')}
var PACKS=[
 {k:'gold',name:'Gold Pack',min:75,art:'GOLD',cls:'',img:'pack-gold.jpg',a:'#ffcc4d',b:'#8b5cf6',sub:'9 players · 75+ rated'},
 {k:'gold80',name:'80+ Gold Pack',min:80,art:'80+',cls:'g80',img:'pack-80.jpg',a:'#fff1b3',b:'#ff9f1a',sub:'9 players · all 80+'},
 {k:'super',name:'Super Gold Pack',min:83,art:'SUPER',cls:'prem',img:'pack-super.jpg',a:'#ff9f1a',b:'#ff2d87',tag:'Popular',sub:'9 players · all 83+'},
 {k:'p85',name:'85+ Pack',min:85,max:90,art:'85+',cls:'prem',img:'pack-85.jpg',a:'#22e4ff',b:'#2bff88',tag:'Special guaranteed',sub:'9 players · 85–90 + 1 special card'},
 {k:'rb',name:'Rainbow Pack',min:75,mix:1,art:'RAINBOW',cls:'prem',img:'pack-rainbow.jpg',a:'#ff4fd8',b:'#7c3aed',tag:'New',sub:'9 players · gold, silver, bronze + special · 1 in 5 untradeable'},
 {k:'x3',name:'x3 Random Pack',min:75,n:3,art:'X3',cls:'prem',img:'pack-x3.jpg',a:'#ffe14d',b:'#ff9f1a',tag:'3 specials',sub:'9 players · 3 special cards'},
 {k:'silver',name:'Silver Pack',min:65,low:'s',art:'SILVER',cls:'silv',img:'pack-silver.jpg',a:'#eef2f8',b:'#8b97aa',sub:'9 players · 65–74 rated'},
 {k:'bronze',name:'Bronze Pack',min:0,low:'b',art:'BRONZE',cls:'bron',img:'pack-bronze.jpg',a:'#f0b27a',b:'#8a4f22',sub:'9 players · under 65'}];
// Season 2 packs. g: guaranteed cards [how many, card types]; g90: one guaranteed card rated 90+
var PACKS2=[
 {k:'s90',s2:1,name:'90+ Pack',min:83,g90:1,img:'pack-s2-p90.jpg',a:'#6fe7ff',b:'#1450c8',tag:'1 x 90+',sub:'9 players \u00b7 1 guaranteed 90+'},
 {k:'sicon',s2:1,name:'Icon Pack',min:83,g:[1,['icons','futicon','tsi','bmi','wwi']],img:'pack-s2-icon.jpg',a:'#ffe7a0',b:'#b98a3a',tag:'1 Icon',sub:'9 players \u00b7 1 guaranteed Icon'},
 {k:'sx5',s2:1,name:'x5 Random Pack',min:80,g:[5,null],img:'pack-s2-x5.jpg',a:'#ffc42e',b:'#d14a00',tag:'5 specials',sub:'9 players \u00b7 5 special cards'},
 {k:'sww',s2:1,name:'Winter Wildcards Pack',min:82,g:[2,['ww','wwi']],img:'pack-s2-ww.jpg',a:'#8ff5e2',b:'#10a08c',tag:'2 Wildcards',sub:'9 players \u00b7 2 Winter Wildcards'},
 {k:'shero',s2:1,name:'Heroes Pack',min:82,g:[2,['hero','ush','bmh']],img:'pack-s2-hero.jpg',a:'#ff8a7a',b:'#c4142f',tag:'2 Heroes',sub:'9 players \u00b7 2 guaranteed Heroes'},
 {k:'spromo',s2:1,name:'Promo Pack',min:80,g:[3,['ts','dfg','fs','us','sp']],img:'pack-s2-thunder.jpg',a:'#c98bff',b:'#6a2be0',tag:'3 promos',sub:'9 players \u00b7 3 promo cards'},
 {k:'stotw',s2:1,name:'TOTW Pack',min:80,g:[2,['totw']],img:'pack-s2-totw.jpg',a:'#ffe58a',b:'#c2921c',tag:'2 TOTW',sub:'9 players \u00b7 2 Team of the Week'},
 {k:'sun',s2:1,name:'Untradeable Pack',min:82,img:'pack-s2-un.jpg',a:'#dcff7a',b:'#567a12',tag:'1 untradeable',sub:'9 players \u00b7 1 guaranteed untradeable'}];
if(S2){PACKS=PACKS2;PACKS.forEach(function(p){WK[p.k]=.02;PRO[p.k]=0;SPO[p.k]=p.k==='sun'?1:.03})}
// Silver and bronze: own packs, loaded from sb.json when first opened. Shop price 7.5p silver, 5p bronze (6p / 4p pulled).
var LOWT={s:[{min:72,max:74,odds:.15},{min:70,max:71,odds:.25},{min:67,max:69,odds:.30},{min:65,max:66,odds:.30}],b:[{min:60,max:64,odds:.50},{min:55,max:59,odds:.35},{min:0,max:54,odds:.15}]};
var SLV={min:65,max:74,price:.075,cls:'silver'},BRZ={min:0,max:64,price:.05,cls:'bronze'},SB=null,SBP={};
var HPK=[[0,-4,8,1,9,-14],[2,84,6,1.05,10,12],[3,6,56,.8,11,8],[1,88,58,.85,8.5,-10],[1,24,-6,.6,12,6],[0,68,-4,.62,10.5,-8],[3,30,74,.55,9.5,-6],[2,64,76,.58,11.5,10]];
var BASE=(document.currentScript&&document.currentScript.src||'').replace(/[^\/]*$/,'');
if(S2T&&!window.__mfW2){window.__mfW2=BASE;var w2=document.createElement('script');w2.async=true;w2.src=BASE+'wheel2.js';document.head.appendChild(w2)}
var SETS=[
 {id:'gold',name:'Gold Players',tag:'',frame:'card-goldr.webp',ar:.719,col:'#f5c542',desc:'Every EA FC 27 player rated 75 or higher. Drops in every pack.',cards:null},
 {id:'ww',name:'Winter Wildcards',tag:'New',promo:1,frame:'card-ww.webp',ar:.748,col:'#2bd6a0',desc:'Winter Wildcards Team 1 from MadFut 27.',cards:[]},
 {id:'wwi',name:'Winter Wildcards Icons',tag:'New',promo:1,frame:'card-wwi.webp',ar:.771,col:'#bff5e4',desc:'Winter Wildcards Icon cards from MadFut 27.',cards:[]},
 {id:'totw',name:'Team of the Week',tag:'Promo',promo:1,frame:'card-totw.webp',ar:.785,col:'#f5c542',desc:'Every TOTW card released in MadFut 27 so far.',cards:[]},
 {id:'otw',name:'Ones to Watch',tag:'Promo',promo:1,frame:'card-otw.webp',ar:.773,col:'#22e4ff',desc:'Ones to Watch cards from MadFut 27.',cards:[]},
 {id:'hero',name:'FUT Heroes',tag:'Promo',promo:1,frame:'card-hero.webp',ar:0.765,col:'#ff4d6d',desc:'FUT Hero cards from MadFut 27.',cards:[]},
 {id:'icons',name:'Icons',tag:'Promo',promo:1,frame:'card-icon2.webp',ar:0.775,col:'#ffe08a',desc:'Base Icons, the legends of the game.',cards:[]},
 {id:'futicon',name:'FUT Icons',tag:'Promo',promo:1,frame:'card-futicon.webp',ar:0.771,col:'#e8b48a',desc:'FUT Icon cards from MadFut 27.',cards:[]},
 {id:'uel',name:'UEL Road to the Knockouts',tag:'Promo',promo:1,frame:'card-uel.webp',ar:0.754,col:'#ff7a1a',desc:'Europa League Road to the Knockouts cards from MadFut 27.',cards:[]},
 {id:'ecl',name:'UECL Road to the Knockouts',tag:'Promo',promo:1,frame:'card-ecl.webp',ar:0.767,col:'#2bff6a',desc:'Conference League Road to the Knockouts cards from MadFut 27.',cards:[]},
 {id:'sp',name:'Star Performer',tag:'Promo',promo:1,frame:'card-sp.webp',ar:0.769,col:'#ffa31a',desc:'Star Performer cards from MadFut 27.',cards:[]},
 {id:'dfg',name:'Destined for Glory',tag:'Promo',promo:1,frame:'card-dfg.webp',ar:0.792,col:'#2bd4c4',desc:'Destined for Glory cards from MadFut 27.',cards:[]},
 {id:'fs',name:'Future Stars',tag:'Promo',promo:1,frame:'card-fs.webp',ar:0.867,col:'#9b5cff',desc:'Future Stars cards from MadFut 27.',cards:[]},
 {id:'ts',name:'Thunderstruck',tag:'Promo',promo:1,frame:'card-ts.webp',ar:0.827,col:'#f5c542',desc:'Thunderstruck cards from MadFut 27.',cards:[]},
 {id:'tsi',name:'Thunderstruck Icons',tag:'Promo',promo:1,frame:'card-tsi.webp',ar:0.773,col:'#ffe08a',desc:'Thunderstruck Icon cards from MadFut 27.',cards:[]},
 {id:'us',name:'Ultimate Scream',tag:'Promo',promo:1,frame:'card-us.webp',ar:0.81,col:'#ff6a2b',desc:'Ultimate Scream cards from MadFut 27.',cards:[]},
 {id:'ush',name:'Ultimate Scream Heroes',tag:'Promo',promo:1,frame:'card-ush.webp',ar:0.792,col:'#7dff4a',desc:'Ultimate Scream Hero cards from MadFut 27.',cards:[]},
 {id:'bmh',name:'Barclaysmen Heroes',tag:'Promo',promo:1,frame:'card-bmh.webp',ar:0.812,col:'#3d8bff',desc:'Barclaysmen Hero cards from MadFut 27.',cards:[]},
 {id:'bmi',name:'Barclaysmen Icons',tag:'Promo',promo:1,frame:'card-bmi.webp',ar:0.81,col:'#9fe3ff',desc:'Barclaysmen Icon cards from MadFut 27.',cards:[]},
 {id:'heritage',name:'Heritage',tag:'Promo',promo:1,frame:'card-heritage.webp',ar:0.813,col:'#c98a5a',desc:'Heritage cards from MadFut 27.',cards:[]},
 {id:'partners',name:'Partners',tag:'Promo',promo:1,frame:'card-partners.webp',ar:0.781,col:'#b08a6a',desc:'Partner cards from MadFut 27.',cards:[]},
 {id:'rb',name:'Rulebreakers',tag:'Promo',promo:1,frame:'card-rb.webp',ar:.76,col:'#2bd4c4',desc:'Rulebreakers cards, added as soon as they release in MadFut 27.',cards:[]},
 {id:'potm',name:'World POTM Cards',tag:'Untradeable',frame:'card-potm.webp',ar:.867,col:'#f5c542',desc:'Player of the Month cards from leagues around the world. Untradeable MadFut cards.',cards:[]},
 {id:'nominee',name:'World POTM Nominees',tag:'Untradeable',frame:'card-nominee.webp',ar:.712,col:'#e0a82e',desc:'The nominee versions of the World POTM cards. Untradeable MadFut cards.',cards:[]},
 {id:'fcpro',name:'FC Pro Live',tag:'Untradeable',frame:'card-fcpro.webp',ar:0.84,col:'#b56cff',desc:'Cards for the FC Pro Live players. Untradeable MadFut cards.',cards:[]},
 {id:'draft',name:'Draft League',tag:'Untradeable',frame:'card-draft.webp',ar:.771,col:'#2bffb0',desc:'Draft League heroes and legends. Untradeable MadFut cards.',cards:[]},
 {id:'icon',name:'MadFut Icons',tag:'Untradeable',frame:'card-icon.webp',ar:.773,col:'#2bff88',desc:'Legends of the game in MadFut\'s own Icon design. Untradeable MadFut cards.',cards:[]},
 {id:'sd',name:'Festive Showdowns',tag:'Untradeable',frame:'card-sd.webp',ar:.846,col:'#9fd8ff',desc:'Festive Showdown SBC cards. Untradeable MadFut cards.',cards:[]},
 {id:'potmf',name:'Liga F POTM',tag:'Untradeable',frame:'card-potmf.webp',ar:.708,col:'#3aa0ff',desc:'Liga F Player of the Month. Untradeable MadFut cards.',cards:[]}];
var GLOW={silver:'#dfe6f0',bronze:'#e09a5a',gold:'#f5c542',rare:'#ffd84d',elite:'#ffb300',legend:'#b56cff',shop:'#f5c542',whole:'#ffe9a3'};

// ---------- styles (all scoped to .mfp) ----------
var CSS='\
.mfp{--bg:#07061a;--bg2:rgba(255,255,255,.06);--mute:#b9b3d6;--gold:#ff9f1a;--gold2:#ffcc4d;--line:rgba(255,255,255,.12);--glow:#ffcc4d;--fd:"Clash Display","Barlow Condensed",system-ui,sans-serif;font:16px/1.55 var(--fd);color:#fff;text-align:left}\
.mfp *,.mfp *::before,.mfp *::after{box-sizing:border-box;min-width:0}\
.mfp button{font:inherit;cursor:pointer;border:0;color:inherit;background:none;margin:0;text-transform:none;letter-spacing:normal;box-shadow:none;line-height:1.2}\
.mfp button:focus-visible{outline:3px solid var(--gold2);outline-offset:3px}\
.mfp h1,.mfp h2,.mfp h3,.mfp p{margin:0;color:inherit;letter-spacing:normal;font-family:var(--fd)}\
#mfp{position:relative;width:100vw;margin-left:calc(50% - 50vw);overflow:hidden;padding-bottom:70px;background:radial-gradient(1200px 600px at 15% -10%,rgba(124,58,237,.45),transparent 60%),radial-gradient(900px 500px at 95% 10%,rgba(255,45,135,.28),transparent 60%),linear-gradient(#1a0b3d,#07061a 55%)}\
.mfp .in{max-width:1240px;margin:0 auto;padding:0 20px;position:relative}\
.mfp .hero{position:relative;text-align:center;padding:clamp(56px,9vw,110px) 0 clamp(40px,6vw,64px);overflow:hidden}\
.mfp .beams{position:absolute;inset:-40px -20% -40px;background:conic-gradient(from 180deg at 50% 0%,transparent 0deg,rgba(34,228,255,.18) 8deg,transparent 16deg,transparent 30deg,rgba(255,204,77,.16) 38deg,transparent 46deg,transparent 314deg,rgba(255,45,135,.18) 322deg,transparent 330deg,transparent 344deg,rgba(124,58,237,.25) 352deg,transparent 360deg);filter:blur(6px);opacity:.9;animation:mfpSweep2 9s ease-in-out infinite alternate;pointer-events:none}\
@keyframes mfpSweep2{from{transform:translateX(-4%) rotate(-3deg)}to{transform:translateX(4%) rotate(3deg)}}\
.mfp .live{display:inline-flex;align-items:center;gap:10px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.07);border-radius:999px;padding:8px 16px;font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;position:relative}\
.mfp .dot{width:9px;height:9px;border-radius:50%;background:#2bff88;box-shadow:0 0 0 0 rgba(43,255,136,.6);animation:mfpPing 2s infinite}\
@keyframes mfpPing{70%{box-shadow:0 0 0 8px rgba(43,255,136,0)}100%{box-shadow:0 0 0 0 rgba(43,255,136,0)}}\
.mfp .t{font:700 clamp(48px,9vw,86px)/.98 var(--fd);letter-spacing:-.02em;margin:26px 0 18px;position:relative}\
.mfp .hpk{position:absolute;inset:0;overflow:hidden;pointer-events:none}\
.mfp .hpk::after{content:"";position:absolute;inset:0;background:radial-gradient(60% 55% at 50% 50%,rgba(13,8,34,.86),rgba(13,8,34,.35) 70%,rgba(13,8,34,.15)),linear-gradient(transparent 70%,#0b0720)}\
.mfp .hp{position:absolute;width:calc(150px*var(--s));aspect-ratio:2/3.1;animation:mfpFloat var(--t) var(--dl) ease-in-out infinite;will-change:transform}\
.mfp .hp img{width:100%;height:100%;object-fit:cover;border-radius:10px;box-shadow:0 20px 40px -12px rgba(0,0,0,.7),0 0 30px -6px rgba(255,204,77,.35);transform:rotate(var(--r))}\
.mfp .hp::after{content:"";position:absolute;inset:0;border-radius:10px;transform:rotate(var(--r));background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.45) 50%,transparent 65%);background-size:250% 100%;mix-blend-mode:overlay;animation:mfpSheen 4.5s var(--dl) ease-in-out infinite}\
.mfp .hp:nth-child(n+5){filter:blur(1.5px);opacity:.7}\
@keyframes mfpFloat{0%,100%{transform:translate3d(0,0,0) rotate(0)}50%{transform:translate3d(0,-22px,0) rotate(3deg)}}\
@keyframes mfpSheen{0%,55%{background-position:120% 0}100%{background-position:-120% 0}}\
@media(prefers-reduced-motion:reduce){.mfp .hp,.mfp .hp::after{animation:none}}\
@media(max-width:560px){#mfp.mfp .hero{padding:30px 0 26px}#mfp.mfp .hp{width:calc(78px*var(--s));opacity:.75}#mfp.mfp .hpk::after{background:radial-gradient(75% 60% at 50% 48%,rgba(13,8,34,.93),rgba(13,8,34,.55) 75%,rgba(13,8,34,.25)),linear-gradient(transparent 70%,#0b0720)}#mfp.mfp .live{font-size:10.5px;padding:6px 12px;gap:7px;letter-spacing:.1em}#mfp.mfp .t{font-size:clamp(34px,11vw,44px);margin:14px 0 10px}#mfp.mfp .sub{font-size:14px;line-height:1.45;max-width:320px}#mfp.mfp .stats{flex-wrap:nowrap;gap:8px;margin-top:16px}#mfp.mfp .stat{flex:1 1 0;padding:9px 6px;border-radius:12px}#mfp.mfp .stat b{font-size:19px}#mfp.mfp .stat small{font-size:9.5px;margin-top:4px;letter-spacing:.06em}#mfp.mfp .chips{margin-top:12px;gap:6px}#mfp.mfp .chip{min-height:36px;padding:6px 13px;font-size:12px}}\
.mfp .t span{background:linear-gradient(90deg,#ffcc4d,#fff6d6,#ffcc4d,#ff9f1a,#ffcc4d);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;animation:mfpShim 5s linear infinite}\
@keyframes mfpShim{to{background-position:-200% 0}}\
.mfp .sub{color:var(--mute);font-size:17px;max-width:560px;margin:0 auto;position:relative}\
.mfp .stats{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:30px;position:relative}\
.mfp .stat{border:1px solid rgba(255,255,255,.12);background:linear-gradient(rgba(255,255,255,.09),rgba(255,255,255,.03));border-radius:16px;padding:12px 14px;flex:0 1 130px;text-align:center}\
.mfp .stat b{display:block;font:700 26px/1 var(--fd)}\
#mfp.mfp .stat{position:relative;border-color:rgba(255,204,77,.35)!important;box-shadow:0 0 22px -6px rgba(255,159,26,.45),inset 0 0 18px -8px rgba(255,204,77,.35);animation:mfpStatPulse 3s ease-in-out infinite}\
#mfp.mfp .stat:nth-child(2){animation-delay:-1s}#mfp.mfp .stat:nth-child(3){animation-delay:-2s}\
#mfp.mfp .stat b{background:linear-gradient(180deg,#fff7d6,#ffd35a 55%,#ff9f1a);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;filter:drop-shadow(0 0 10px rgba(255,190,60,.65))}\
#mfp.mfp .stat small{color:#ffe7a8!important;text-shadow:0 0 8px rgba(255,190,60,.55)}\
@keyframes mfpStatPulse{0%,100%{box-shadow:0 0 16px -6px rgba(255,159,26,.35),inset 0 0 14px -8px rgba(255,204,77,.3)}50%{box-shadow:0 0 30px -4px rgba(255,159,26,.7),inset 0 0 22px -6px rgba(255,204,77,.45)}}\
@media(prefers-reduced-motion:reduce){#mfp.mfp .stat{animation:none}}\
.mfp .stat small{display:block;margin-top:6px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--mute)}\
.mfp .chips{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:18px;position:relative}\
.mfp .chip{border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.07);border-radius:999px;padding:8px 16px;font-size:13px;font-weight:600;letter-spacing:.06em;min-height:40px;display:inline-flex;align-items:center;gap:6px}\
.mfp .chip:hover{border-color:rgba(255,204,77,.6)}\
.mfp .tick{border-top:1px solid rgba(255,255,255,.1);border-bottom:1px solid rgba(255,255,255,.1);background:rgba(0,0,0,.35);overflow:hidden;white-space:nowrap}\
.mfp .tick-r{display:inline-flex;gap:48px;padding:13px 0;animation:mfpTick 38s linear infinite}\
.mfp .tick-r span{font-size:14px;font-weight:600;letter-spacing:.12em;text-transform:uppercase}\
.mfp .tick-r i{font-style:normal;color:var(--gold2);margin-right:10px}\
@keyframes mfpTick{to{transform:translateX(-50%)}}\
.mfp .h2{display:flex;align-items:center;gap:20px;font:700 clamp(28px,4vw,34px)/1.4 var(--fd);letter-spacing:-.01em;margin:56px 0 24px}\
.mfp .h2::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(255,255,255,.25),transparent)}\
.mfp .packs{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:20px}\
.mfp .pk{--a:#8b5cf6;--b:#f0abfc;position:relative;border-radius:22px;padding:1.5px;background:linear-gradient(160deg,var(--a),rgba(255,255,255,.08) 45%,var(--b));transition:transform .25s}\
.mfp .pk:hover{transform:translateY(-4px)}\
.mfp .pk>div{border-radius:21px;background:linear-gradient(180deg,#1c1240,#0d0a24);padding:22px 18px 20px;display:grid;justify-items:center;gap:10px;text-align:center;height:100%}\
.mfp .pk h3{font:700 22px/1.15 var(--fd);margin-top:6px}\
.mfp .pk small{color:var(--mute);font-size:14px}\
.mfp .pk .tag{position:absolute;top:14px;right:14px;z-index:1;font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;padding:5px 10px;border-radius:999px;background:linear-gradient(135deg,#ffcc4d,#ff9f1a);color:#1a1033}\
.mfp .open{background:linear-gradient(135deg,#ffcc4d,#ff9f1a);color:#1a1033;font-weight:700;letter-spacing:.04em;border-radius:14px;padding:15px 28px;min-height:48px;font-size:16px;box-shadow:0 10px 30px -10px rgba(255,159,26,.6)}\
.mfp .open:hover{filter:brightness(1.07)}\
.mfp .pk .open{width:100%;margin-top:4px}\
.mfp .ghost{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:14px;padding:12px 18px;min-height:46px;font-size:15px;font-weight:600;color:#fff}\
.mfp .ghost:hover{border-color:rgba(255,204,77,.6)}\
.mfp .how{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:14px}.mfp .how>div{position:relative;overflow:hidden;isolation:isolate;border-radius:20px;padding:20px 20px 20px 86px;min-height:104px;background:radial-gradient(120% 140% at 0% 0%,color-mix(in srgb,var(--hc) 22%,transparent),transparent 60%),linear-gradient(160deg,rgba(255,255,255,.07),rgba(255,255,255,.02));border:1px solid color-mix(in srgb,var(--hc) 35%,rgba(255,255,255,.1));box-shadow:0 18px 40px -24px var(--hc);opacity:0;transform:translateY(18px);transition:opacity .6s var(--hd),transform .6s cubic-bezier(.2,1,.3,1) var(--hd)}.mfp .how.in>div{opacity:1;transform:none}.mfp .how>div::before{content:"";position:absolute;inset:-1px;border-radius:inherit;padding:1px;background:conic-gradient(from var(--ha,0deg),transparent 0 70%,var(--hc) 85%,#fff 90%,transparent 100%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:mfpHowSpin 4s linear infinite;animation-delay:calc(var(--hd) * 6);z-index:1;pointer-events:none}.mfp .how>div::after{content:"";position:absolute;top:0;bottom:0;width:40%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.08),transparent);transform:skewX(-20deg);animation:mfpHowSheen 5s ease-in-out infinite;animation-delay:calc(var(--hd) * 8);pointer-events:none}.mfp .how .hi{position:absolute;left:18px;top:20px;width:52px;height:52px;border-radius:15px;display:grid;place-items:center;color:#0b0720;background:linear-gradient(140deg,#fff 0%,var(--hc) 45%,color-mix(in srgb,var(--hc) 60%,#000) 100%);box-shadow:0 0 0 4px color-mix(in srgb,var(--hc) 18%,transparent),0 10px 26px -6px var(--hc);animation:mfpHowBob 3.2s ease-in-out infinite;animation-delay:var(--hd)}.mfp .how .hi svg{width:26px;height:26px}.mfp .how .hn{position:absolute;right:14px;bottom:-14px;font:800 84px/1 var(--fd);letter-spacing:-.04em;color:transparent;-webkit-text-stroke:1.5px color-mix(in srgb,var(--hc) 45%,transparent);opacity:.55;z-index:-1}.mfp .how b{display:block;font:700 18px/1.25 var(--fd);margin:2px 0 6px;color:#fff}.mfp .how p{color:var(--mute);font-size:15px;line-height:1.45;margin:0}.mfp .how em{font-style:normal;color:var(--hc);font-weight:600}@property --ha{syntax:"<angle>";inherits:false;initial-value:0deg}@keyframes mfpHowSpin{to{--ha:360deg}}@keyframes mfpHowSheen{0%,60%{transform:translateX(0) skewX(-20deg)}100%{transform:translateX(500%) skewX(-20deg)}}@keyframes mfpHowBob{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-4px) rotate(3deg)}}@media(max-width:560px){.mfp .how{gap:10px}.mfp .how>div{padding:14px 14px 14px 74px;min-height:0;border-radius:16px}.mfp .how .hi{left:14px;top:14px;width:46px;height:46px;border-radius:13px}.mfp .how .hi svg{width:22px;height:22px}.mfp .how b{font-size:16.5px;margin:0 0 3px}.mfp .how p{font-size:14px}.mfp .how .hn{font-size:64px;bottom:-10px}}@media(prefers-reduced-motion:reduce){.mfp .how>div{opacity:1;transform:none;transition:none}.mfp .how>div::before,.mfp .how>div::after,.mfp .how .hi{animation:none}}\
\
\
\
\
.mfp .sets-sub{color:var(--mute);margin:-6px 0 16px}\
.mfp .rw{position:relative;padding:20px clamp(14px,3vw,24px) 16px;border-radius:22px;background:radial-gradient(120% 90% at 0% 0%,rgba(255,204,77,.14),transparent 60%),radial-gradient(90% 80% at 100% 100%,rgba(124,58,237,.22),transparent 60%),linear-gradient(#170c38,#0d0a24) padding-box,linear-gradient(135deg,rgba(255,204,77,.75),rgba(255,45,135,.45) 50%,rgba(124,58,237,.7)) border-box;border:1.5px solid transparent;box-shadow:0 18px 50px rgba(0,0,0,.35)}\
.mfp .rw-top{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;flex-wrap:wrap}\
.mfp .rw-top>div{display:flex;align-items:baseline;gap:10px}\
.mfp .rw-n{font:700 clamp(36px,6vw,48px)/1 var(--fd);background:linear-gradient(90deg,#fff3c4,#ffd24a 40%,#ff9f1a);-webkit-background-clip:text;background-clip:text;color:transparent}\
.mfp .rw-top span{color:var(--mute);font-weight:600}\
.mfp .rw-top p{margin:0;color:#e9e3ff}.mfp .rw-top p b{color:#ffd24a}\
.mfp .rw-track{position:relative;height:10px;margin:22px 10px 34px;border-radius:99px;background:rgba(255,255,255,.1)}\
.mfp .rw-track>i{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:linear-gradient(90deg,#ff2d87,#ffcc4d);box-shadow:0 0 16px rgba(255,204,77,.6);transition:width .6s cubic-bezier(.2,1,.3,1)}\
.mfp .rw-dot{position:absolute;top:50%;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:#1c1240;border:2px solid rgba(255,255,255,.3)}\
.mfp .rw-dot.on{background:#ffcc4d;border-color:#fff3c4;box-shadow:0 0 12px #ffcc4d}\
.mfp .rw-dot em{position:absolute;top:22px;left:50%;transform:translateX(-50%);font:600 12px var(--fd);font-style:normal;color:var(--mute);white-space:nowrap}\
.mfp .rw-dot.on em{color:#ffd24a}\
.mfp .rw-list{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}\
@media (max-width:760px){.mfp .rw-list{grid-template-columns:repeat(2,minmax(0,1fr))}.mfp .rw-t:last-child{grid-column:1/-1}}\
.mfp .rw-t{display:grid;justify-items:center;align-content:start;gap:4px;padding:14px 10px 12px;border-radius:16px;text-align:center;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1)}\
.mfp .rw-t>b{font:700 15px/1.2 var(--fd)}.mfp .rw-t>small{color:var(--mute);font-size:12px}\
.mfp .rw-ic{display:grid;place-items:center;width:44px;height:44px;border-radius:14px;margin-bottom:4px;background:linear-gradient(135deg,#2a1a5e,#160d36);border:1px solid rgba(255,255,255,.14)}\
.mfp .rw-ic svg{width:24px;height:24px;fill:none;stroke:#cfc6ff;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}\
.mfp .rw-pk .rw-ic svg{stroke:#ffd24a}\
.mfp .rw-lock{opacity:.85}.mfp .rw-lock .rw-ic{filter:grayscale(.6)}\
.mfp .rw-ready{border-color:rgba(255,204,77,.7);background:radial-gradient(120% 100% at 50% 0%,rgba(255,204,77,.22),rgba(255,255,255,.03));animation:mfpRwG 2.4s ease-in-out infinite}\
@keyframes mfpRwG{50%{box-shadow:0 0 22px rgba(255,204,77,.35)}}\
.mfp .rw-got{border-color:rgba(43,224,181,.5);background:rgba(43,224,181,.07)}\
.mfp .rw-p{width:100%;height:6px;margin-top:6px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden}.mfp .rw-p i{display:block;height:100%;background:linear-gradient(90deg,#7c3aed,#ff2d87)}\
.mfp .rw-left{font-variant-numeric:tabular-nums}\
.mfp .rw-go{margin-top:6px;padding:8px 18px;border-radius:99px;font-weight:700;color:#1a1033;background:linear-gradient(90deg,#fff3c4,#ffd24a 40%,#ff9f1a);box-shadow:0 6px 18px rgba(255,170,30,.35)}\
.mfp .rw-go[disabled]{opacity:.7}\
.mfp .rw-code{display:grid;gap:2px;margin-top:6px;padding:7px 10px;border-radius:12px;border:1px dashed rgba(43,224,181,.7);background:rgba(43,224,181,.1);max-width:100%}\
.mfp .rw-code span{font:700 13px ui-monospace,Menlo,monospace;letter-spacing:.03em;word-break:break-all}.mfp .rw-code em{font-style:normal;font-size:11px;color:#2be0b5;font-weight:700}\
.mfp .rw-note{margin:14px 0 0;color:var(--mute);font-size:13px;text-align:center}\
.mfp .rw-ic{width:64px!important;height:64px!important;padding:0!important;overflow:hidden;border-radius:14px;box-shadow:0 6px 18px rgba(0,0,0,.45)}\
.mfp .rw-ic img{width:100%;height:100%;object-fit:cover;display:block}\
.mfp .rw-bt .rw-ic img{transform:scale(1.75);transform-origin:50% 50%}\
.mfp .rw-pk .rw-ic img{transform:scale(1.15)}\
.mfp .rw-lock .rw-ic img{filter:saturate(.75) brightness(.85)}\
.mfp .rw-more{display:block;margin:12px auto 0;padding:8px 16px;border-radius:999px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.05);color:#e9e4ff;font:600 13px/1 var(--fd);cursor:pointer}\
.mfp .rw-note[hidden]{display:none}\
.mfp .rw-code.ok{border-color:#3dffa8!important}.mfp .rw-code.ok em{color:#3dffa8!important}\
.mfp .xhow ol,.mfp .xhow li{font-family:var(--fd)!important;font-size:inherit!important;line-height:1.3!important;letter-spacing:0!important}\
.mfp .xhow ol{font-size:10.5px!important;padding-left:14px!important}\
.mfp .xhow li{margin:2px 0!important;padding:0!important}\
.mfp .xhow b{font-size:10.5px!important}\
.mfp .xw-b{overflow:hidden}\
@media (prefers-reduced-motion:reduce){.mfp .rw-ready{animation:none}}\
.mfp .sets{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px}\
.mfp .set{position:relative;display:grid;justify-items:center;align-content:start;gap:4px;padding:16px 10px 14px;border:1px solid rgba(255,255,255,.12);background:linear-gradient(rgba(255,255,255,.07),rgba(255,255,255,.02));border-radius:18px;text-align:center;transition:transform .2s,border-color .2s,box-shadow .2s}\
.mfp .set:hover,.mfp .set:focus-visible{transform:translateY(-3px);border-color:color-mix(in srgb,var(--sc) 70%,transparent);box-shadow:0 12px 30px -12px var(--sc)}\
.mfp .set-art{width:82px;height:110px;display:grid;place-items:center;margin-bottom:6px}\
.mfp .set-art img{max-width:100%;max-height:100%;width:auto;height:auto;display:block;filter:drop-shadow(0 10px 14px rgba(0,0,0,.5))}\
.mfp .set-art .card{--cw:82px}\
.mfp .set b{font:700 15px/1.2 var(--fd)}\
.mfp .set small{font-size:12px;color:var(--mute);font-weight:600}\
.mfp .set .pill{position:absolute;top:8px;right:8px;font-size:9px;padding:3px 7px;font-style:normal}\
@media(max-width:560px){.mfp .sets{grid-template-columns:repeat(3,1fr);gap:10px}.mfp .set{padding:12px 6px 10px;border-radius:14px}.mfp .set-art{width:62px;height:84px}.mfp .set-art .card{--cw:62px}.mfp .set b{font-size:12.5px}.mfp .set small{font-size:11px}.mfp .set .pill{position:static;margin-top:3px;font-size:8px;padding:2px 6px}}\
#mfp.mfp .os-tap,.mfp .os-tap{cursor:pointer;position:relative;transition:transform .15s,border-color .2s}\
.mfp .os-tap:hover,.mfp .os-tap:focus-visible{border-color:rgba(255,214,90,.55);transform:translateY(-2px)}\
.mfp .os-tap:active{transform:scale(.98)}\
.mfp .os-more{position:absolute;right:16px;bottom:12px;font:600 12px/1 var(--fd);color:#ffd65a;letter-spacing:.02em;opacity:.9}\
.mfp .os.os-tap{padding-bottom:40px}\
.mfp .os.os-tap .os-more{right:14px;bottom:13px;z-index:2}\
@media(max-width:760px){.mfp .os.os-tap{padding-bottom:36px}.mfp .os.os-tap .os-more{right:12px;bottom:12px}}\
#mfp-sm .lgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:18px 12px}\
#mfp-sm .li{position:relative;display:grid;justify-items:center;gap:4px;text-align:center;padding:12px 6px 12px;border-radius:16px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08)}\
#mfp-sm .li1{background:radial-gradient(100% 60% at 50% 0,rgba(255,214,90,.25),transparent 70%),rgba(255,255,255,.05);border-color:rgba(255,214,90,.6);box-shadow:0 0 30px -8px rgba(255,214,90,.6)}\
#mfp-sm .li2{border-color:rgba(220,226,240,.5)}#mfp-sm .li3{border-color:rgba(214,140,80,.55)}\
#mfp-sm .lr{position:absolute;top:8px;left:8px;z-index:3;font:800 13px/1 var(--fd);padding:5px 8px;border-radius:99px;background:rgba(0,0,0,.6);color:#fff;border:1px solid rgba(255,255,255,.15)}\
#mfp-sm .li1 .lr{background:linear-gradient(135deg,#fff3b0,#ffcc4d);color:#1a1033}#mfp-sm .li2 .lr{background:linear-gradient(135deg,#fff,#c9d1e3);color:#1a1033}#mfp-sm .li3 .lr{background:linear-gradient(135deg,#ffd2a8,#c97a3a);color:#1a1033}\
#mfp-sm .ln{font:700 14px/1.2 var(--fd);margin-top:4px}\
#mfp-sm .li small{color:var(--mute);font-size:12px}\
#mfp-sm .lc{font:700 12.5px/1 var(--fd);color:#ffd65a}\
#mfp-sm .lph{aspect-ratio:.72;border-radius:12px;background:linear-gradient(160deg,#2e2266,#0f0b24);display:grid;place-content:center;gap:4px;padding:8px}\
#mfp-sm .lph b{font:800 28px/1 var(--fd)}#mfp-sm .lph span{font-size:12px;color:var(--mute)}\
@media(max-width:560px){#mfp-sm .lgrid{grid-template-columns:repeat(3,1fr);gap:12px 8px}#mfp-sm .li{padding:10px 4px}#mfp-sm .ln{font-size:12.5px}#mfp-sm .lr{font-size:11px;top:6px;left:6px}}\
#mfp-sm{position:fixed;inset:0;z-index:2147483100;display:none;overflow:hidden}\
#mfp-sm.on{display:block}\
#mfp-sm .sm-bg{position:absolute;inset:0;background:radial-gradient(80% 60% at 50% 40%,color-mix(in srgb,var(--sc) 22%,rgba(10,6,30,.82)),rgba(5,4,14,.94));z-index:0}\
#mfp-sm .ss{position:absolute;inset:0;z-index:1;pointer-events:none;overflow:hidden}\
#mfp-sm .ssi{position:absolute;top:0;width:var(--w);opacity:var(--o);animation:mfpFall var(--t) var(--dl) linear infinite}\
#mfp-sm .ssi img{display:block;width:100%;height:auto;filter:drop-shadow(0 0 12px var(--sc))}\
#mfp-sm .ssi span{position:absolute;left:18%;right:18%;bottom:85%;height:calc(var(--w)*3.2);background:linear-gradient(transparent,color-mix(in srgb,var(--sc) 55%,transparent));filter:blur(6px);border-radius:50%}\
@keyframes mfpFall{0%{transform:translateY(-60vh) rotate(-6deg)}100%{transform:translateY(130vh) rotate(6deg)}}\
#mfp-sm .sm-w{position:absolute;inset:0;z-index:2;display:grid;place-items:center;padding:24px}\
#mfp-sm .sm-o{position:relative;width:min(860px,100%);border-radius:32px;animation:mfpPop .35s cubic-bezier(.2,1.2,.3,1) both,smGlow 3s ease-in-out infinite}@keyframes smGlow{0%,100%{box-shadow:0 0 30px -6px color-mix(in srgb,var(--sc) 55%,transparent)}50%{box-shadow:0 0 54px -4px color-mix(in srgb,var(--sc) 80%,transparent)}}\
#mfp-sm .sm-o::before,#mfp-sm .sm-o::after{content:"";position:absolute;inset:-2px;border-radius:34px;pointer-events:none;background:conic-gradient(from var(--ha,0deg),transparent 0 55%,color-mix(in srgb,var(--sc) 70%,transparent) 72%,#fff 80%,var(--sc) 86%,transparent 100%);animation:mfpHowSpin 5s linear infinite}\
#mfp-sm .sm-o::before{inset:-7px;border-radius:39px;padding:7px;opacity:.45;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}\
#mfp-sm .sm-o::after{padding:2px;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;z-index:2}\
#mfp-sm .sm-p{position:relative;z-index:1;width:100%;max-height:min(80vh,820px);overflow-y:auto;background:rgba(14,10,36,.88);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.1);border-radius:32px;padding:24px;box-shadow:0 30px 80px -20px rgba(0,0,0,.8),0 0 50px -18px var(--sc);scrollbar-width:none}#mfp-sm .sm-p::-webkit-scrollbar{display:none}\
@keyframes mfpPop{0%{opacity:0;transform:translateY(30px) scale(.96)}100%{opacity:1;transform:none}}\
#mfp-sm .sm-x{position:fixed;top:16px;right:16px;z-index:3;width:48px;height:48px;border-radius:50%;background:rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.3);color:#fff;font-size:20px;line-height:1;display:grid;place-items:center;backdrop-filter:blur(8px)}\
#mfp-sm .sm-x:hover{border-color:var(--sc)}\
#mfp-sm .sm-h{display:flex;gap:16px;align-items:center;margin-bottom:18px}\
#mfp-sm .sm-h img{width:70px;height:auto;filter:drop-shadow(0 8px 14px rgba(0,0,0,.5))}\
#mfp-sm .sm-h h3{font:700 24px/1.15 var(--fd);margin:0;display:flex;flex-wrap:wrap;gap:8px;align-items:center}\
#mfp-sm .sm-h p{color:var(--mute);font-size:14px;margin:4px 0 2px}\
#mfp-sm .sm-h small{font-weight:700;font-size:13px}\
@media(max-width:560px){#mfp-sm .sm-w{padding:calc(76px + env(safe-area-inset-top,0px)) 16px calc(20px + env(safe-area-inset-bottom,0px));align-items:center}#mfp-sm .sm-o{border-radius:28px}#mfp-sm .sm-o::after{border-radius:30px}#mfp-sm .sm-o::before{border-radius:35px}#mfp-sm .sm-p{max-height:calc(100vh - 120px);max-height:calc(100dvh - 120px);border-radius:28px;padding:18px 14px}#mfp-sm .sm-h img{width:54px}#mfp-sm .sm-h h3{font-size:20px}#mfp-sm .cgrid{grid-template-columns:repeat(3,1fr);gap:14px 8px}#mfp-sm .cgrid .card{--cw:calc((100vw - 92px)/3)!important}}\
@media(prefers-reduced-motion:reduce){#mfp-sm .ssi{animation:none;display:none}}\
.mfp .ldot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#2bff88;box-shadow:0 0 10px #2bff88;margin-right:8px;vertical-align:1px;animation:mfpPulse 1.6s ease-in-out infinite}\
.mfp .ost{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:10px}\
.mfp .os{border:1px solid rgba(255,255,255,.12);background:linear-gradient(rgba(255,255,255,.08),rgba(255,255,255,.02));border-radius:18px;padding:16px 14px;display:grid;gap:4px;align-content:start;position:relative;overflow:hidden}\
.mfp .os::before{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,.07) 50%,transparent 60%);background-size:250% 100%;animation:mfpSheen 6s ease-in-out infinite}\
.mfp .os{grid-template-columns:1fr auto;align-items:center;gap:10px}\
.mfp .os-t{display:grid;gap:4px;min-width:0;position:relative;z-index:1}\
.mfp .os-t>b{font:700 clamp(24px,3vw,34px)/1 var(--fd);background:linear-gradient(90deg,#ffcc4d,#fff3c4);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}\
.mfp .os small{color:var(--mute);font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase}\
.mfp .os.wide{grid-column:span 2}\
.mfp .os-i{--z:64px;width:var(--z);height:var(--z);position:relative;display:grid;place-items:center;z-index:1;flex:none}\
.mfp .os-i::before{content:"";position:absolute;inset:-22%;border-radius:50%;background:radial-gradient(closest-side,var(--gl,rgba(255,204,77,.45)),transparent);animation:mfpGlowP 3s ease-in-out infinite}\
.mfp .os-i svg{width:100%;height:100%;position:relative;filter:drop-shadow(0 6px 10px rgba(0,0,0,.45))}\
.mfp .os-i .fr{position:absolute;width:62%;aspect-ratio:.72;background:center/contain no-repeat;filter:drop-shadow(0 6px 10px rgba(0,0,0,.5))}\
.mfp .os-pk{animation:mfpBob 3.2s ease-in-out infinite}\
.mfp .os-pk span{position:absolute;inset:4% 18%;border-radius:7px;background:center/cover no-repeat;box-shadow:0 0 0 1px rgba(255,255,255,.25),0 10px 22px -6px rgba(0,0,0,.7),0 0 26px rgba(255,204,77,.55);opacity:0;transition:opacity .8s;overflow:hidden}\
.mfp .os-pk span.on{opacity:1}\
.mfp .os-pk span::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.55) 50%,transparent 65%);background-size:300% 100%;animation:mfpSh2 2.8s ease-in-out infinite}\
.mfp .os-fan .fr:nth-child(1){transform:translateX(-26%) rotate(-14deg)}.mfp .os-fan .fr:nth-child(3){transform:translateX(26%) rotate(14deg)}.mfp .os-fan .fr:nth-child(2){z-index:1;animation:mfpBob 3s ease-in-out infinite}\
.mfp .os-wo .fr{width:66%;animation:mfpBob 2.8s ease-in-out infinite}.mfp .os-wo .ray{position:absolute;inset:-10%;background:repeating-conic-gradient(rgba(255,214,90,.5) 0 6deg,transparent 6deg 24deg);-webkit-mask:radial-gradient(closest-side,#000 30%,transparent);mask:radial-gradient(closest-side,#000 30%,transparent);animation:mfpSpin 9s linear infinite}\
.mfp .os-i .fr.bob{animation:mfpBob 3s ease-in-out infinite}\
.mfp .os-coin svg{animation:mfpCoin 4s ease-in-out infinite}\
.mfp .os-face{border-radius:50%;background:radial-gradient(circle at 50% 35%,#3a2a7a,#140d33);box-shadow:0 0 0 2px var(--rc,#ffcc4d),0 0 24px var(--gl,rgba(255,204,77,.5));overflow:hidden}\
.mfp .os-face::before{display:none}\
.mfp .os-face img{position:absolute;left:50%;bottom:-4%;width:96%;transform:translateX(-50%);height:auto}\
.mfp .os-face img.hs{width:118%;bottom:-14%}\
.mfp .os-face svg{position:absolute;inset:12% 12% 0;width:76%;height:88%}\
.mfp .os.wide .os-i{--z:84px}\
.mfp .os.wide .os-t{gap:2px}\
.mfp .os-live{display:flex;justify-content:flex-end;gap:6px;align-items:center;color:var(--mute);font-size:12px;margin:2px 2px 0}\
.mfp .pf{margin:12px 0 4px;border:1px solid rgba(255,255,255,.12);background:linear-gradient(rgba(255,255,255,.07),rgba(255,255,255,.02));border-radius:16px;display:flex;align-items:stretch;overflow:hidden}\
.mfp .pf-h{flex:none;padding:0 14px;font-weight:800;font-size:12px;letter-spacing:.08em;text-transform:uppercase;border-right:1px solid rgba(255,255,255,.12);display:flex;align-items:center;background:rgba(43,255,136,.07);white-space:nowrap}\
.mfp .pf-w{flex:1;min-width:0;overflow:hidden;-webkit-mask:linear-gradient(90deg,transparent,#000 22px,#000 calc(100% - 22px),transparent);mask:linear-gradient(90deg,transparent,#000 22px,#000 calc(100% - 22px),transparent)}\
.mfp .pf-t{display:flex;width:max-content;gap:10px;padding:10px 12px}\
.mfp .pf-t.run{animation:mfpFeed var(--d,30s) linear infinite}\
.mfp .pf:hover .pf-t,.mfp .pf:focus-within .pf-t{animation-play-state:paused}\
@keyframes mfpFeed{to{transform:translateX(-50%)}}\
.mfp .pf-dup{display:contents}\
.mfp .pf-i{display:inline-flex;align-items:center;gap:7px;white-space:nowrap;font-size:13px;padding:5px 12px 5px 5px;border-radius:999px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.09)}\
.mfp .pf-i b{font-weight:800}.mfp .pf-c{color:#ffd65a}.mfp .pf-i small{color:var(--mute);font-size:11px}\
.mfp .pf-f{width:28px;height:28px;border-radius:50%;overflow:hidden;position:relative;background:rgba(167,139,250,.28);flex:none;font-style:normal}\
.mfp .pf-f img{position:absolute;width:118%;left:-9%;bottom:-14%;height:auto}\
.mfp .pf-i.wk{border-color:rgba(255,214,90,.55);box-shadow:0 0 14px rgba(255,214,90,.22)}\
.mfp .pf-i.nw{animation:mfpNew 1.1s ease 3}\
@keyframes mfpNew{50%{background:rgba(43,255,136,.28)}}\
.mfp .pf-e{color:var(--mute);font-size:13px;white-space:nowrap}\
@media(max-width:760px){.mfp .pf{flex-direction:column}.mfp .pf-h{padding:9px 12px;font-size:11px;border-right:0;border-bottom:1px solid rgba(255,255,255,.12)}.mfp .pf-i{font-size:12px}}\
@media(prefers-reduced-motion:reduce){.mfp .pf-t.run{animation:none}.mfp .pf-w{overflow-x:auto}}\
@keyframes mfpSh2{0%,40%{transform:translateX(-100%)}100%{transform:translateX(100%)}}\
@keyframes mfpBob{50%{transform:translateY(-5px)}}\
@keyframes mfpSpin{to{transform:rotate(360deg)}}\
@keyframes mfpGlowP{50%{opacity:.45;transform:scale(.9)}}\
@keyframes mfpCoin{0%,70%,100%{transform:rotateY(0)}85%{transform:rotateY(180deg)}}\
@media(max-width:760px){.mfp .os{gap:6px}.mfp .os-i{--z:38px}.mfp .os.wide .os-i{--z:54px}.mfp .os-pk span{border-radius:4px}}\
@media(max-width:560px){#mfp.mfp .packs{grid-template-columns:repeat(2,1fr);gap:10px}#mfp.mfp .pk{border-radius:16px}#mfp.mfp .pk>div{border-radius:15px;padding:16px 10px 12px;gap:7px}#mfp.mfp .pk .pack{--w:calc((100vw - 92px)/2)}#mfp.mfp .pk h3{font-size:15.5px;margin-top:2px}#mfp.mfp .pk small{font-size:11.5px;line-height:1.3}#mfp.mfp .pk .open{padding:10px 8px;min-height:42px;font-size:14px;border-radius:11px}#mfp.mfp .pk .tag{top:8px;right:8px;font-size:8.5px;padding:3px 7px}}\
.mfp .os.wide [data-k] b{display:block;font:700 20px/1.2 var(--fd);color:#fff;margin-top:4px}\
.mfp .os.wide [data-k] small{text-transform:none;letter-spacing:0;font-size:13px}\
@media(max-width:760px){.mfp .ost{grid-template-columns:repeat(2,1fr);gap:8px}.mfp .os{padding:12px;border-radius:14px}.mfp .os-t>b{font-size:22px}.mfp .os small{font-size:10.5px}.mfp .os.wide [data-k] b{font-size:16px}}\
.mfp .pill{font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;padding:4px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.2);color:#fff;background:rgba(255,255,255,.08)}\
.mfp .pill.u{border-color:rgba(43,255,136,.45);color:#7dffb7;background:rgba(43,255,136,.08)}\
.mfp .flt{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px}\
.mfp .flt input{flex:1 1 220px;min-height:44px;border-radius:12px;border:1px solid rgba(255,255,255,.16);background:rgba(0,0,0,.3);color:#fff;font:16px var(--fd);padding:0 14px}\
.mfp .flt input::placeholder{color:#8f89b3}\
.mfp .flt button{border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);border-radius:999px;padding:8px 14px;min-height:44px;font-size:14px;font-weight:600}\
.mfp .flt button.on{background:linear-gradient(135deg,#ffcc4d,#ff9f1a);color:#1a1033;border-color:transparent}\
.mfp .cgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:16px 12px;justify-items:center}\
.mfp .cgrid .card{--cw:112px}\
.mfp .more{display:block;margin:20px auto 0}\
.mfp .empty{color:var(--mute);text-align:center;padding:24px 10px}\
.mfp .card.fr{clip-path:none;aspect-ratio:var(--ar,.82);background:center/100% 100% no-repeat;color:#fff}\
.mfp .card.fr::after{display:none}\
.mfp .card.fr::before{content:"";position:absolute;left:10%;right:10%;top:54%;bottom:9%;background:radial-gradient(ellipse at center,rgba(0,0,0,.5),transparent 72%);pointer-events:none}\
.mfp .card.fr .c-top,.mfp .card.fr .c-name,.mfp .card.fr .c-st{text-shadow:0 2px 6px rgba(0,0,0,.7)}\
.mfp .card.fr .c-top,.mfp .card.fr .c-name,.mfp .card.fr .c-st{z-index:1}\
.mfp .card.fr .c-st,.mfp .card.fr .c-st span,.mfp .card.fr .c-st b,.mfp .card.fr .c-st i{line-height:1.25}\
.mfp .card.fr .c-wm{position:absolute;left:0;right:0;bottom:7.5%;text-align:center;font:600 calc(var(--cw)*.042*var(--tz,1))/1 var(--fd);letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.75);text-shadow:0 1px 3px rgba(0,0,0,.8);z-index:1;white-space:nowrap;overflow:hidden}\
.mfp .tools{margin-top:40px}\
.mfp .tools>div{border:1px dashed rgba(255,255,255,.2);border-radius:18px;padding:16px 18px}\
.mfp .tools b{display:block;margin-bottom:10px;font-weight:600}\
.mfp .trow{display:flex;flex-wrap:wrap;gap:10px}\
.mfp .note{font-size:13px;color:var(--mute);margin-top:10px}\
.mfp .pack{--w:min(46vw,180px);width:var(--w);aspect-ratio:5/8;border-radius:12px;position:relative;overflow:hidden;background:linear-gradient(155deg,#fff6c2 0%,#f2cd5c 18%,#b98a1c 46%,#f7d877 70%,#a8790f 100%);box-shadow:0 30px 60px -20px rgba(0,0,0,.8),0 0 0 2px rgba(255,255,255,.15) inset}\
.mfp .pack::before{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.65) 48%,transparent 60%);transform:translateX(-120%);animation:mfpSheen 3.2s ease-in-out infinite}\
@keyframes mfpSheen{60%,100%{transform:translateX(120%)}}\
.mfp .crimp{position:absolute;left:0;right:0;height:16px;background:repeating-linear-gradient(90deg,rgba(0,0,0,.18) 0 4px,rgba(255,255,255,.25) 4px 8px)}\
.mfp .crimp.t{top:0}.mfp .crimp.b{bottom:0}\
.mfp .lab{position:absolute;inset:16px 0;display:grid;place-items:center;align-content:center;gap:6px;color:#3a2600}\
.mfp .lab b{font:800 calc(var(--w)*.24)/.9 "Barlow Condensed",sans-serif}\
.mfp .lab i{font:700 calc(var(--w)*.075)/1 "Barlow Condensed",sans-serif;font-style:normal;letter-spacing:.18em}\
.mfp .lab em{font:800 calc(var(--w)*.08)/1 "Barlow Condensed",sans-serif;font-style:normal;background:#3a2600;color:#f7d877;padding:4px 10px;border-radius:4px}\
.mfp .pack.img{--w:min(44vw,170px);aspect-ratio:7/10;background:#0f0b24 center/cover no-repeat;border-radius:10px;box-shadow:0 30px 60px -20px rgba(0,0,0,.85)}\
#mfp.mfp .pk,#mfp.mfp .pk>div{background:none!important;border:0!important;box-shadow:none!important;padding-left:0;padding-right:0}\
#mfp.mfp .pk{padding:0}\
#mfp.mfp .pk>div{position:relative;isolation:isolate}\
#mfp.mfp .pk>div::before{content:"";position:absolute;left:50%;top:6%;width:120%;max-width:300px;aspect-ratio:1;transform:translateX(-50%);z-index:-1;border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--a) 55%,transparent),color-mix(in srgb,var(--b) 22%,transparent) 55%,transparent);filter:blur(14px);animation:mfpPkGlow 3.2s ease-in-out infinite;pointer-events:none}\
#mfp.mfp .pk .pack.img{box-shadow:none;border-radius:10px;filter:drop-shadow(0 0 10px color-mix(in srgb,var(--a) 70%,transparent)) drop-shadow(0 18px 26px rgba(0,0,0,.6));animation:mfpPkFloat 4s ease-in-out infinite}\
#mfp.mfp .pk:nth-child(2n) .pack.img,#mfp.mfp .pk:nth-child(2n)>div::before{animation-delay:-1.6s}\
#mfp.mfp .pk:nth-child(3n) .pack.img,#mfp.mfp .pk:nth-child(3n)>div::before{animation-delay:-2.7s}\
#mfp.mfp .pk:hover .pack.img{filter:drop-shadow(0 0 18px var(--a)) drop-shadow(0 18px 26px rgba(0,0,0,.6))}\
@keyframes mfpPkGlow{0%,100%{opacity:.55;transform:translateX(-50%) scale(.9)}50%{opacity:1;transform:translateX(-50%) scale(1.08)}}\
@keyframes mfpPkFloat{0%,100%{transform:translateY(0) rotate(-.6deg)}50%{transform:translateY(-6px) rotate(.6deg)}}\
@media(prefers-reduced-motion:reduce){#mfp.mfp .pk .pack.img,#mfp.mfp .pk>div::before{animation:none}}\
.mfp .pack.g80{background:linear-gradient(155deg,#fff9d6 0%,#ffd84d 22%,#d19a12 48%,#ffe27a 72%,#b07a05 100%);box-shadow:0 30px 60px -20px rgba(0,0,0,.8),0 0 0 3px #fff3b0 inset}\
.mfp .pack.prem{background:linear-gradient(155deg,#3a3020 0%,#0e0b06 35%,#1d1609 60%,#4a3a14 100%);box-shadow:0 30px 60px -20px rgba(0,0,0,.8),0 0 0 2px #d9a93a inset}\
.mfp .pack.prem .lab{color:#f5c542}.mfp .pack.prem .lab em{background:#f5c542;color:#1a1100}\
.mfp .pack.prem .crimp{background:repeating-linear-gradient(90deg,rgba(245,197,66,.35) 0 4px,rgba(0,0,0,.3) 4px 8px)}\
.mfp .card{--cw:170px;width:var(--cw);aspect-ratio:2/3;position:relative;color:#2b1d00;clip-path:polygon(14% 0,86% 0,100% 6%,100% 88%,50% 100%,0 88%,0 6%);background:linear-gradient(160deg,#fbe7a1,#e7c25a 40%,#c99b2e 75%,#f3d57d);font-family:"Barlow Condensed",Outfit,sans-serif;flex:none}\
.mfp .card::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.55) 45%,transparent 58%);transform:translateX(-130%)}\
.mfp .card.shine::after{animation:mfpSweep 2.6s ease-in-out infinite}\
@keyframes mfpSweep{55%,100%{transform:translateX(130%)}}\
.mfp .c-top{position:absolute;left:11%;top:9%;display:grid;justify-items:center;line-height:.9}\
.mfp .c-rt{font-weight:800;font-size:calc(var(--cw)*.24*var(--tz,1))}\
.mfp .c-pos{font-weight:700;font-size:calc(var(--cw)*.1*var(--tz,1))}\
.mfp .c-fl{font-size:calc(var(--cw)*.11*var(--tz,1));margin-top:4px;font-family:system-ui}\
.mfp .c-face{position:absolute;right:8%;top:8%;width:62%;aspect-ratio:1}\
.mfp .c-face svg{width:100%;height:100%;display:block}\
.mfp .c-name{position:absolute;left:8%;right:8%;top:53%;text-align:center;font-weight:800;font-size:calc(var(--cw)*.12*var(--tz,1));line-height:1.1;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding-bottom:.22em}.mfp .slot.wk .pr b,.mfp .slot.big .pr b{background:linear-gradient(90deg,#fff3c4,#ffd24a 25%,#ff9f1a 50%,#ffd24a 75%,#fff3c4);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:mfpPrG 2.6s linear infinite;filter:drop-shadow(0 0 10px rgba(255,190,60,.45))}@keyframes mfpPrG{to{background-position:-200% 0}}@media (prefers-reduced-motion:reduce){.mfp .slot.wk .pr b,.mfp .slot.big .pr b{animation:none}}\
.mfp .c-st{position:absolute;left:16%;right:16%;top:64.5%;display:grid;grid-template-columns:1fr 1fr;grid-auto-flow:column;grid-template-rows:repeat(3,auto);gap:0 10%;border-top:1px solid color-mix(in srgb,currentColor 45%,transparent);padding-top:3px;font-size:calc(var(--cw)*.085*var(--tz,1));font-weight:700;line-height:1.15}\
.mfp .c-st span{display:flex;gap:5px}\
.mfp .c-st i{font-style:normal;font-weight:500;opacity:.75}\
.mfp .card.rare{background:linear-gradient(160deg,#fff2b8,#f5c542 30%,#d4a017 55%,#fff0a8 75%,#c08a10)}\
.mfp .card.elite{color:#f5c542;background:radial-gradient(120% 90% at 50% 10%,#3a2c0c,#120d04 60%),#120d04;box-shadow:inset 0 0 0 3px #d9a93a}\
.mfp .card.legend{color:#fff;background:conic-gradient(from var(--mfpa,0deg) at 50% 40%,#6c2bd9,#f5c542,#19c3d8,#ff4fa3,#6c2bd9);animation:mfpHolo 6s linear infinite}\
.mfp .card.legend .c-name,.mfp .card.legend .c-top,.mfp .card.legend .c-st{text-shadow:0 2px 6px rgba(0,0,0,.6)}\
@property --mfpa{syntax:"<angle>";inherits:false;initial-value:0deg}\
@keyframes mfpHolo{to{--mfpa:360deg}}\
.mfp .exrain{position:fixed;inset:0;z-index:4;pointer-events:none;overflow:hidden}\
.mfp .exrain i{position:absolute;top:-24px;border-radius:2px;opacity:.9;animation:exFall var(--t) linear var(--d) infinite}\
.mfp .exrain.stop i{animation-iteration-count:1}\
@keyframes exFall{0%{transform:translate(0,0) rotate(0)}100%{transform:translate(var(--x),110vh) rotate(var(--r))}}\
.mfp .excert{position:absolute;inset:0;z-index:7;display:grid;place-content:center;justify-items:center;gap:16px;opacity:0;transition:opacity .35s}\
.mfp .excert.in{opacity:1}.mfp .excert.out{opacity:0;transition:opacity .4s}\
.mfp .exc-bg{position:absolute;inset:0;background:radial-gradient(55% 40% at 50% 46%,color-mix(in srgb,var(--xc) 35%,transparent),transparent 70%),rgba(3,2,10,.86);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}\
.mfp .exc-card{position:relative;width:var(--cw);aspect-ratio:2/3;transform:scale(.35);transition:transform .8s cubic-bezier(.2,1.25,.4,1)}\
.mfp .excert.in .exc-card{transform:scale(1)}\
.mfp .exc-card.t1{animation:xFlipOut .18s cubic-bezier(.5,0,.9,.5) forwards}.mfp .exc-card.t2{animation:xFlipIn .4s cubic-bezier(.2,1.3,.4,1) forwards}\
.mfp .exc-f,.mfp .exc-b{position:absolute;inset:0}\
.mfp .exc-b{visibility:hidden}.mfp .exc-card.back .exc-b{visibility:visible}.mfp .exc-card.back .exc-f{visibility:hidden}\
.mfp .exc-b{clip-path:polygon(50% 0,86% 2.5%,100% 9%,100% 85%,50% 100%,0 85%,0 9%,14% 2.5%);background:linear-gradient(140deg,#fff6c9,var(--xc) 30%,#fff 50%,var(--xc) 70%,#fff6c9)}\
.mfp .exc-in{position:absolute;inset:calc(var(--cw)*.035);clip-path:polygon(50% 0,86% 2.5%,100% 9%,100% 85%,50% 100%,0 85%,0 9%,14% 2.5%);background:repeating-linear-gradient(45deg,rgba(255,255,255,.035) 0 2px,transparent 2px 10px),radial-gradient(90% 60% at 50% 20%,color-mix(in srgb,var(--xc) 25%,#120d2a),#08061a 75%);display:flex;flex-direction:column;align-items:center;text-align:center;padding:calc(var(--cw)*.14) calc(var(--cw)*.1) 0;gap:calc(var(--cw)*.025);color:#fff}\
.mfp .exc-in small{font:700 calc(var(--cw)*.042*var(--tz,1))/1.2 var(--fd);letter-spacing:.18em;color:var(--xc)}\
.mfp .exc-t{font:800 calc(var(--cw)*.085*var(--tz,1))/1.1 var(--fd);text-transform:uppercase}\
.mfp .exc-rar{font:700 calc(var(--cw)*.04*var(--tz,1))/1 var(--fd);letter-spacing:.14em;color:rgba(255,255,255,.7)}\
.mfp .exc-no{font:800 calc(var(--cw)*.16*var(--tz,1))/1 var(--fd);color:var(--xc);text-shadow:0 0 20px var(--xc);margin:calc(var(--cw)*.02) 0}\
.mfp .exc-in dl{display:grid;grid-template-columns:auto 1fr;gap:calc(var(--cw)*.012) calc(var(--cw)*.04);margin:0;font:600 calc(var(--cw)*.042*var(--tz,1))/1.25 var(--fd);text-align:left;width:100%}\
.mfp .exc-in dt{color:rgba(255,255,255,.55)}.mfp .exc-in dd{margin:0;color:#fff}\
.mfp .exc-code{font-family:ui-monospace,Menlo,monospace!important;letter-spacing:.04em;color:var(--xc)!important}\
.mfp .exc-site{margin-top:auto;margin-bottom:calc(var(--cw)*.2);font:700 calc(var(--cw)*.04*var(--tz,1))/1 var(--fd);letter-spacing:.2em;opacity:.6;text-transform:uppercase}\
.mfp .exc-stamp{position:absolute;right:3%;bottom:13%;width:calc(var(--cw)*.36);height:calc(var(--cw)*.36);color:#ff3b4f;opacity:0;transform:scale(3) rotate(-30deg);filter:drop-shadow(0 0 6px rgba(255,59,79,.6))}\
.mfp .excert-gold .exc-stamp{color:#ffd76a;filter:drop-shadow(0 0 10px rgba(255,215,106,.8))}\
.mfp .excert.stamped .exc-stamp{animation:excStamp .42s cubic-bezier(.2,1.5,.4,1) forwards}\
.mfp .exc-stamp svg{width:100%;height:100%}\
@keyframes excStamp{0%{opacity:0;transform:scale(3) rotate(-30deg)}70%{opacity:.95;transform:scale(.9) rotate(-14deg)}100%{opacity:.92;transform:scale(1) rotate(-16deg)}}\
.mfp .exc-cap{position:relative;font:800 clamp(18px,5vw,26px)/1 var(--fd);letter-spacing:.12em;color:var(--xc);text-shadow:0 0 20px var(--xc);opacity:0;transition:opacity .4s 1.9s}\
.mfp .excert.stamped .exc-cap{opacity:1}\
.mfp .exc-tap{position:relative;font:600 12px/1 var(--fd);letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.5)}\
.mfp .exseal{position:absolute;right:-6%;top:-4%;width:34%;aspect-ratio:1;z-index:6;color:#ff3b4f;transform:rotate(-16deg);filter:drop-shadow(0 0 4px rgba(0,0,0,.6));animation:excStamp .4s cubic-bezier(.2,1.5,.4,1) both;pointer-events:none}\
.mfp .exseal svg{width:100%;height:100%;background:radial-gradient(circle,rgba(10,6,30,.85) 60%,transparent 62%);border-radius:50%}\
button.mfp-cpb{position:fixed;right:16px;bottom:calc(26px + env(safe-area-inset-bottom,0px));z-index:2147482990;display:none;align-items:center;gap:8px;padding:0 18px 0 14px;height:48px;border-radius:999px;border:1px solid rgba(120,210,255,.55);background:linear-gradient(135deg,#0f2a5c,#123b8a 55%,#0b6fb8);color:#fff;font:700 15px/1 "Clash Display",system-ui,sans-serif;letter-spacing:.01em;box-shadow:0 0 0 0 rgba(56,182,255,.6),0 10px 28px -8px rgba(0,0,0,.6),0 0 24px rgba(56,182,255,.55);animation:cpbGlow 2.4s ease-in-out infinite;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .2s}\
button.mfp-cpb.show{display:flex}\
html.mfp-open button.mfp-cpb,html.mfp-cpo button.mfp-cpb{display:none!important}\
button.mfp-cpb:active{transform:scale(.95)}\
button.mfp-cpb .cpb-i{font-size:20px;line-height:1;filter:drop-shadow(0 0 6px rgba(120,210,255,.9))}\
@keyframes cpbGlow{0%,100%{box-shadow:0 10px 28px -8px rgba(0,0,0,.6),0 0 18px rgba(56,182,255,.45)}50%{box-shadow:0 10px 28px -8px rgba(0,0,0,.6),0 0 30px 4px rgba(56,182,255,.7)}}\
.mfp-sheet{--sa:#38b6ff;position:fixed;inset:0;z-index:2147483050;display:none}\
.mfp-sheet.on{display:block}\
.mfp-sheet .cp-bg{position:absolute;inset:0;background:rgba(5,4,13,.72);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);animation:cpFade .3s both}\
.mfp-sheet .cp-o{position:absolute;left:50%;bottom:0;width:min(920px,100%);transform:translateX(-50%);border-radius:30px 30px 0 0;animation:cpUp .45s cubic-bezier(.2,1.1,.3,1) both}\
.mfp-sheet .cp-o::before{content:"";position:absolute;inset:-2px -2px 0;border-radius:32px 32px 0 0;padding:2px 2px 0;background:conic-gradient(from var(--ha,0deg),transparent 0 55%,color-mix(in srgb,var(--sa) 70%,transparent) 72%,#fff 80%,var(--sa) 86%,transparent 100%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:mfpHowSpin 5s linear infinite;pointer-events:none;z-index:2}\
.mfp-sheet .cp-p{position:relative;z-index:1;max-height:min(84vh,860px);max-height:min(84dvh,860px);overflow-y:auto;border-radius:30px 30px 0 0;background:radial-gradient(90% 40% at 50% 0,color-mix(in srgb,var(--sa) 16%,transparent),transparent 70%),#0d0a24;border:1px solid color-mix(in srgb,var(--sa) 30%,transparent);border-bottom:0;padding:18px 18px calc(22px + env(safe-area-inset-bottom,0px));box-shadow:0 -20px 60px -10px color-mix(in srgb,var(--sa) 35%,transparent);scrollbar-width:none}\
.mfp-sheet .cp-p::-webkit-scrollbar{display:none}\
.mfp-sheet .cp-p::before{content:"";display:block;width:44px;height:5px;border-radius:99px;background:rgba(255,255,255,.25);margin:-6px auto 12px}\
.mfp-sheet .cp-h{display:flex;gap:12px;align-items:flex-start;justify-content:space-between;margin-bottom:16px}\
.mfp-sheet .cp-h h3{font:800 24px/1.1 var(--fd);margin:0;color:#fff}\
.mfp-sheet .cp-h p{margin:6px 0 0;color:var(--mute);font-size:14px}\
.mfp-sheet .cp-x{flex:none;width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);color:#fff;font-size:16px}\
.mfp-sheet.closing .cp-o{animation:cpDown .26s ease-in forwards}.mfp-sheet.closing .cp-bg{animation:cpFade .26s reverse forwards}\
@keyframes cpUp{from{transform:translate(-50%,100%)}to{transform:translate(-50%,0)}}\
@keyframes cpDown{to{transform:translate(-50%,100%)}}\
@keyframes cpFade{from{opacity:0}to{opacity:1}}\
@media(prefers-reduced-motion:reduce){button.mfp-cpb{animation:none}.mfp-sheet .cp-o,.mfp-sheet .cp-o::before{animation:none}}\
.mfp .lbcta{display:flex;align-items:center;gap:12px;width:100%;margin:40px 0 -16px;animation:lbcBob 3.2s ease-in-out infinite;padding:12px 14px;border-radius:18px;text-align:left;background:linear-gradient(120deg,rgba(255,204,77,.18),rgba(255,45,135,.14) 55%,rgba(124,58,237,.18));border:1px solid rgba(255,204,77,.45);box-shadow:0 0 26px -8px rgba(255,204,77,.6);position:relative;overflow:hidden;cursor:pointer;transition:transform .2s}\
.mfp .lbcta::after{content:"";position:absolute;top:0;bottom:0;width:35%;left:-45%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.2),transparent);transform:skewX(-20deg);animation:mfpHowSheen 3.6s ease-in-out infinite}\
.mfp .lbcta:active{transform:scale(.98);animation-play-state:paused}@keyframes lbcBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}@media(prefers-reduced-motion:reduce){.mfp .lbcta{animation:none}}\
.mfp .lbc-i{flex:none;font-size:30px;filter:drop-shadow(0 0 10px rgba(255,204,77,.8));animation:mfpHowBob 2.6s ease-in-out infinite}\
.mfp .lbc-t{flex:1;min-width:0;display:grid;gap:3px}\
.mfp .lbc-t b{font:800 18px/1.1 var(--fd);color:#fff}\
.mfp .lbc-s{font:600 13px/1.3 var(--fd);color:#ffe9a8;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\
.mfp .lbc-go{flex:none;font:800 13px/1 var(--fd);color:#1a1033;background:linear-gradient(135deg,#ffcc4d,#ff9f1a);padding:9px 13px;border-radius:99px;position:relative;z-index:1}\
.mfp-sheet.on .cp-h,.mfp-sheet.on .lbw>*,.mfp-sheet.on .sets>*{animation:shIn .5s cubic-bezier(.2,1,.3,1) both}\
.mfp-sheet.on .lbw>*:nth-child(1),.mfp-sheet.on .sets>*:nth-child(1){animation-delay:.08s}.mfp-sheet.on .lbw>*:nth-child(2),.mfp-sheet.on .sets>*:nth-child(2){animation-delay:.14s}.mfp-sheet.on .lbw>*:nth-child(3),.mfp-sheet.on .sets>*:nth-child(3){animation-delay:.2s}.mfp-sheet.on .lbw>*:nth-child(4),.mfp-sheet.on .sets>*:nth-child(4){animation-delay:.26s}.mfp-sheet.on .lbw>*:nth-child(5),.mfp-sheet.on .sets>*:nth-child(5){animation-delay:.32s}.mfp-sheet.on .sets>*:nth-child(6){animation-delay:.38s}.mfp-sheet.on .sets>*:nth-child(n+7){animation-delay:.44s}\
.mfp-sheet .lbw{background:none;border:0;padding:0}\
@keyframes shIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}\
#mfp-lbs .cp-p{padding:16px 16px 0;display:flex;flex-direction:column;min-height:min(78vh,760px);min-height:min(78dvh,760px)}#mfp-lbs .lbx{flex:1}\
#mfp-lbs .lb-h{align-items:center;margin-bottom:12px}\
#mfp-lbs .lb-h>div{display:flex;align-items:center;gap:10px}\
#mfp-lbs .lb-h h3{font:800 26px/1 var(--fd);letter-spacing:-.02em}\
#mfp-lbs .lblive{display:inline-flex;align-items:center;gap:6px;font:700 11px/1 var(--fd);letter-spacing:.14em;text-transform:uppercase;color:#4ade80;padding:5px 9px;border-radius:99px;background:rgba(74,222,128,.12)}\
#mfp-lbs .lblive i{width:7px;height:7px;border-radius:50%;background:#4ade80;box-shadow:0 0 8px #4ade80;animation:exFlick 1.4s ease-in-out infinite}\
#mfp-lbs .lbw{display:flex;flex-direction:column;gap:14px;padding:0;background:none;border:0;border-radius:0;flex:1}\
#mfp-lbs .lbprize{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;background:linear-gradient(90deg,rgba(255,204,77,.16),rgba(255,45,135,.1));border:1px solid rgba(255,204,77,.28)}\
#mfp-lbs .lbprize>span{font-size:20px;flex:none}\
#mfp-lbs .lbprize p{margin:0;font:500 13px/1.35 var(--fd);color:#e9e4ff}\
#mfp-lbs .lbprize b{color:#ffcc4d;font-weight:700}\
#mfp-lbs .lbt{display:flex;gap:6px;overflow-x:auto;margin:0 -16px;padding:2px 16px;scrollbar-width:none;-webkit-mask:linear-gradient(90deg,transparent,#000 16px,#000 calc(100% - 28px),transparent);mask:linear-gradient(90deg,transparent,#000 16px,#000 calc(100% - 28px),transparent)}\
#mfp-lbs .lbt button{flex:none;padding:8px 14px;border-radius:99px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);font:600 13.5px/1 var(--fd);color:rgba(255,255,255,.7);box-shadow:none;transition:all .2s}\
#mfp-lbs .lbt button.on{background:#fff;color:#0b0720;border-color:#fff}\
#mfp-lbs .lbd{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0;font:500 13px/1.2 var(--fd);color:var(--mute)}\
#mfp-lbs .lbd-r{flex:none;font:600 12px/1 var(--fd);color:#ffcc4d;padding:5px 9px;border-radius:99px;background:rgba(255,204,77,.1)}\
#mfp-lbs .lbx{display:grid;gap:14px}\
#mfp-lbs .lbpod{display:grid;grid-template-columns:1fr 1.15fr 1fr;align-items:end;gap:8px;padding-top:8px}\
#mfp-lbs .pd{display:grid;justify-items:center;gap:6px;text-align:center;min-width:0;animation:shIn .5s cubic-bezier(.2,1,.3,1) both}\
#mfp-lbs .pd1{animation-delay:.05s}#mfp-lbs .pd2{animation-delay:.12s}#mfp-lbs .pd3{animation-delay:.18s}\
#mfp-lbs .pd-av{--rc:#cfd6e6;position:relative;width:58px;height:58px;border-radius:50%;display:grid;place-items:center;font:800 19px/1 var(--fd);color:#fff;background:linear-gradient(145deg,hsl(var(--h) 70% 55%),hsl(calc(var(--h) + 40) 70% 35%));box-shadow:0 0 0 3px var(--rc),0 8px 20px -6px rgba(0,0,0,.6)}\
#mfp-lbs .pd1 .pd-av{--rc:#ffcc4d;width:74px;height:74px;font-size:24px;box-shadow:0 0 0 3px #ffcc4d,0 0 26px rgba(255,204,77,.6)}\
#mfp-lbs .pd3 .pd-av{--rc:#d68c50}\
#mfp-lbs .pd-av i{position:absolute;bottom:-7px;left:50%;transform:translateX(-50%);width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font:800 12px/1 var(--fd);font-style:normal;color:#0b0720;background:var(--rc)}\
#mfp-lbs .pd1 .pd-av::before{content:"\\1F451";position:absolute;top:-22px;font-size:20px;filter:drop-shadow(0 2px 4px rgba(0,0,0,.5))}\
#mfp-lbs .pd-n{font:700 13.5px/1.2 var(--fd);color:#fff;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:6px}\
#mfp-lbs .pd-v{font:800 15px/1 var(--fd);color:#ffcc4d}\
#mfp-lbs .pd-v small{font:600 11px/1 var(--fd);color:var(--mute)}\
#mfp-lbs .pd-base{width:100%;border-radius:12px 12px 0 0;background:linear-gradient(180deg,rgba(255,255,255,.1),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.08);border-bottom:0;height:34px}\
#mfp-lbs .pd1 .pd-base{height:56px;background:linear-gradient(180deg,rgba(255,204,77,.28),rgba(255,204,77,.03));border-color:rgba(255,204,77,.35)}\
#mfp-lbs .pd3 .pd-base{height:22px}\
#mfp-lbs .pdme .pd-n{color:#22e4ff}\
#mfp-lbs .pdx{visibility:hidden}\
#mfp-lbs .lbempty{grid-column:1/-1;display:grid;gap:4px;justify-items:center;padding:26px 10px;text-align:center}\
#mfp-lbs .lbempty b{font:700 16px/1.2 var(--fd);color:#fff}#mfp-lbs .lbempty span{color:var(--mute);font-size:13.5px}\
#mfp-lbs .lbl{list-style:none;margin:0;padding:0;display:block}\
#mfp-lbs .lbl:empty{display:none}\
#mfp-lbs .lbl li{display:grid;grid-template-columns:26px 34px 1fr auto;align-items:center;gap:10px;padding:11px 4px;border:0;border-top:1px solid rgba(255,255,255,.07);border-radius:0;background:none;box-shadow:none;outline:0;animation:shIn .45s cubic-bezier(.2,1,.3,1) both}\
#mfp-lbs .lbl li.lbmine{background:rgba(34,228,255,.07);border-radius:12px;border-top-color:transparent}\
#mfp-lbs .lbr{font:700 14px/1 var(--fd);color:var(--mute);text-align:center}\
#mfp-lbs .lb-av{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font:800 12px/1 var(--fd);color:#fff;background:linear-gradient(145deg,hsl(var(--h) 65% 52%),hsl(calc(var(--h) + 40) 65% 32%))}\
#mfp-lbs .lbn{font:600 15px/1.2 var(--fd)}\
#mfp-lbs .lbv{font:700 15px/1 var(--fd);color:#fff}\
#mfp-lbs .lbfoot{position:sticky;bottom:0;z-index:3;margin:6px -16px 0;padding:12px 16px calc(12px + env(safe-area-inset-bottom,0px));display:flex;align-items:center;gap:12px;background:rgba(13,10,36,.92);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-top:1px solid rgba(255,255,255,.1)}\
#mfp-lbs .lb-av-me{width:42px;height:42px;font-size:14px;box-shadow:0 0 0 2px #22e4ff}\
#mfp-lbs .lbf-t{flex:1;min-width:0;display:grid;gap:3px}\
#mfp-lbs .lbf-t b{font:700 15px/1.1 var(--fd);color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\
#mfp-lbs .lbch{justify-self:start;font:600 12px/1 var(--fd);color:var(--mute);text-decoration:underline;padding:0}\
#mfp-lbs .lbf-r{display:grid;justify-items:end;gap:3px}\
#mfp-lbs .lbf-r b{font:800 22px/1 var(--fd);color:#22e4ff}\
#mfp-lbs .lbf-r span{font:600 12px/1 var(--fd);color:var(--mute)}\
#mfp-lbs .lbf-r .lbf-n{font-size:12.5px}\
#mfp-lbs .lbf{display:flex;gap:8px;width:100%;margin:0}\
#mfp-lbs .lbf input{flex:1;min-width:0;height:46px;border-radius:12px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);color:#fff;padding:0 14px;font:500 16px/1 var(--fd)}\
#mfp-lbs .lbf .open{padding:0 22px;min-height:46px;font-size:15px}\
#mfp-lbs .lbpod{gap:6px;padding-top:22px}\
#mfp-lbs .pd{gap:4px}\
#mfp-lbs .pd-av{width:48px;height:48px;font-size:16px}\
#mfp-lbs .pd1 .pd-av{width:62px;height:62px;font-size:20px}\
#mfp-lbs .pd1 .pd-av::before{top:-20px;font-size:17px}\
#mfp-lbs .pd-av i{width:19px;height:19px;font-size:11px;bottom:-6px}\
#mfp-lbs .pd-n{font-size:13px;margin-top:5px}\
#mfp-lbs .pd-v{font-size:14px}\
#mfp-lbs .pd-base{height:24px}\
#mfp-lbs .pd1 .pd-base{height:38px}\
#mfp-lbs .pd3 .pd-base{height:14px}\
#mfp-lbs .pdg .pd-av{background:rgba(255,255,255,.05);box-shadow:0 0 0 2px rgba(255,255,255,.18);color:rgba(255,255,255,.35)}\
#mfp-lbs .pdg .pd-av::before{opacity:.35}\
#mfp-lbs .pdg .pd-av b{font:700 18px/1 var(--fd)}\
#mfp-lbs .pdg .pd-av i{background:rgba(255,255,255,.25);color:#fff}\
#mfp-lbs .pdg .pd-n{color:rgba(255,255,255,.4);font-weight:600}\
#mfp-lbs .pdg .pd-base{opacity:.45}\
#mfp-lbs .lbl li{padding:8px 4px;grid-template-columns:24px 30px 1fr auto;gap:10px}\
#mfp-lbs .lb-av{width:30px;height:30px;font-size:11px}\
#mfp-lbs .lbn{font-size:14.5px}\
#mfp-lbs .lbv{font-size:14.5px}\
#mfp-lbs li.lbghost .lb-avg{background:rgba(255,255,255,.05);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.15);color:rgba(255,255,255,.3)}\
#mfp-lbs li.lbghost .lbn{color:rgba(255,255,255,.32);font-weight:500}\
#mfp-lbs li.lbghost .lbv{color:rgba(255,255,255,.2)}\
#mfp-lbs .lbx{gap:10px}\
#mfp-lbs.mfp-sheet.on .lbw>*{animation:shIn .5s cubic-bezier(.2,1,.3,1) both}\
.mfp .lbshout{display:flex;gap:12px;align-items:center;padding:12px 14px;border-radius:16px;background:linear-gradient(120deg,rgba(255,45,135,.22),rgba(124,58,237,.22),rgba(34,228,255,.16));border:1px solid rgba(255,255,255,.14);position:relative;overflow:hidden}\
.mfp .lbshout::after{content:"";position:absolute;top:0;bottom:0;width:40%;left:-50%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.18),transparent);transform:skewX(-20deg);animation:mfpHowSheen 4s ease-in-out infinite}\
.mfp .lbshout>div{flex:1;min-width:0;position:relative;z-index:1}.mfp .lbmeg{flex:none;width:34px;text-align:center;position:relative;z-index:1;font-size:28px;animation:mfpHowBob 2.4s ease-in-out infinite}\
.mfp .lbshout b{font:800 16px/1.2 var(--fd);color:#fff}.mfp .lbshout p{margin:3px 0 0;font-size:13px;color:#e9e4ff;line-height:1.35}\
.mfp .lbw{border-radius:22px;background:radial-gradient(120% 70% at 50% 0,rgba(255,204,77,.12),transparent 60%),rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);padding:14px;display:grid;gap:12px}\
.mfp .lbt{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 -2px;padding:2px}\
.mfp .lbt::-webkit-scrollbar{display:none}\
.mfp .lbt button{flex:none;display:flex;align-items:center;gap:6px;padding:9px 13px;border-radius:99px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);font:600 13.5px/1 var(--fd);color:#e9e4ff;white-space:nowrap;transition:all .2s}\
.mfp .lbt button i{font-style:normal}\
.mfp .lbt button.on{background:linear-gradient(135deg,#ffcc4d,#ff9f1a);color:#1a1033;border-color:transparent;box-shadow:0 6px 18px -6px rgba(255,159,26,.7)}\
.mfp .lbd{margin:0 2px;color:var(--mute);font-size:13px}\
.mfp .lbl{list-style:none;margin:0;padding:0;display:grid;gap:6px}\
.mfp .lbl li{display:grid;grid-template-columns:34px 1fr auto;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.06);animation:mfpDeal .4s cubic-bezier(.2,1,.3,1) both}\
.mfp .lbl li:nth-child(2){animation-delay:.04s}.mfp .lbl li:nth-child(3){animation-delay:.08s}.mfp .lbl li:nth-child(4){animation-delay:.12s}.mfp .lbl li:nth-child(5){animation-delay:.16s}\
.mfp .lbl li.lb1{background:linear-gradient(90deg,rgba(255,204,77,.22),rgba(255,204,77,.04));border-color:rgba(255,204,77,.5);box-shadow:0 0 24px -10px rgba(255,204,77,.7)}\
.mfp .lbl li.lb2{background:linear-gradient(90deg,rgba(220,226,240,.14),transparent);border-color:rgba(220,226,240,.3)}\
.mfp .lbl li.lb3{background:linear-gradient(90deg,rgba(214,140,80,.16),transparent);border-color:rgba(214,140,80,.35)}\
.mfp .lbl li.lbmine{outline:2px solid #22e4ff;outline-offset:-2px}\
.mfp .lbl li.lbe{display:block;text-align:center;color:var(--mute);font-size:14px}\
.mfp .lbr{font:800 15px/1 var(--fd);text-align:center;color:#fff}\
.mfp .lb1 .lbr,.mfp .lb2 .lbr,.mfp .lb3 .lbr{font-size:22px}\
.mfp .lbn{font:700 15px/1.2 var(--fd);color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\
.mfp .lbn em{font-style:normal;font-size:10px;letter-spacing:.1em;padding:3px 6px;border-radius:99px;background:#22e4ff;color:#0b0720;margin-left:4px;vertical-align:middle}\
.mfp .lbv{font:800 15px/1 var(--fd);color:#ffcc4d;text-align:right;white-space:nowrap}\
.mfp .lbv small{font:600 11px/1 var(--fd);color:var(--mute);margin-left:2px}\
.mfp .lbme:empty{display:none}\
.mfp .lbme{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;border:1px dashed rgba(34,228,255,.45);background:rgba(34,228,255,.06);font-size:13.5px;color:#e9e4ff}\
.mfp .lbme b{font:800 18px/1 var(--fd);color:#22e4ff}.mfp .lbme .lbv{margin-left:auto}\
.mfp .lbj{display:grid;gap:6px;justify-items:start;padding:12px;border-radius:16px;background:rgba(0,0,0,.25);border:1px solid rgba(255,255,255,.07)}\
.mfp .lbj>b{font:700 16px/1.2 var(--fd)}.mfp .lbj p{margin:0;color:var(--mute);font-size:13.5px}\
.mfp .lbj>span{font-size:14px;color:#e9e4ff}\
.mfp .lbf{display:flex;gap:8px;width:100%;margin-top:4px}\
.mfp .lbf input{flex:1;min-width:0;height:46px;border-radius:12px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);color:#fff;padding:0 14px;font:500 16px/1 var(--fd)}\
.mfp .lbf .open{padding:0 22px;min-height:46px;font-size:15px}\
.mfp .lbch{font:600 13px/1 var(--fd);color:#ffcc4d;text-decoration:underline;padding:4px 0}\
.mfp .lbj:has(.lbch){grid-template-columns:1fr auto;align-items:center}\
.mfp .in,#mfp-stage .in,#mfp-sm .in{max-width:none!important}\
.mfp .exl{margin:0!important;position:absolute;inset:0;z-index:4;pointer-events:none;overflow:hidden;opacity:0;transition:opacity .3s}\
.mfp .exl.in{opacity:1}.mfp .exl.out{opacity:0;transform:scale(1.08);transition:opacity .3s,transform .32s}\
.mfp .exi{background:#030207;display:grid;place-items:center}\
.mfp .exi-b1,.mfp .exi-b2{position:absolute;left:50%;top:50%;width:220vmax;height:220vmax;margin:-110vmax 0 0 -110vmax;background:conic-gradient(from 0deg,transparent 0 40deg,color-mix(in srgb,var(--xc) 45%,transparent) 55deg,transparent 70deg 220deg,color-mix(in srgb,#ff2d55 40%,transparent) 235deg,transparent 250deg);animation:exSpin 1.1s linear infinite;mix-blend-mode:screen}\
.mfp .exi-b2{animation-duration:1.7s;animation-direction:reverse;opacity:.6}\
.mfp .exi-scan{position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.05) 0 1px,transparent 1px 4px);animation:exScan .5s steps(4) infinite}\
.mfp .exi::after{content:"";position:absolute;inset:0;box-shadow:inset 0 0 120px 30px rgba(255,30,60,.35);animation:exAlarm .45s ease-in-out infinite alternate}\
.mfp .exi-gold::after{box-shadow:inset 0 0 140px 40px rgba(255,200,80,.45)}\
.mfp .exi-c{position:relative;z-index:2;display:grid;justify-items:center;gap:14px;text-align:center;padding:0 18px}\
.mfp .exi-w{white-space:nowrap;font:800 clamp(15px,4.6vw,28px)/1.1 var(--fd);letter-spacing:.08em;color:#fff;text-shadow:0 0 18px #ff2d55,2px 0 #ff2d55,-2px 0 #22e4ff;animation:exGlitch .3s steps(2) infinite}\
.mfp .exi-gold .exi-w{text-shadow:0 0 22px #ffd76a,2px 0 #ffd76a,-2px 0 #fff}\
.mfp .exi-s{font:700 14px/1 var(--fd);letter-spacing:.24em;color:rgba(255,255,255,.75)}\
.mfp .exi-s b{display:inline-block;min-width:5.5ch;color:var(--xc);font-variant-numeric:tabular-nums}\
.mfp .exi-bar{width:min(72vw,320px);height:6px;border-radius:99px;background:rgba(255,255,255,.12);overflow:hidden}\
.mfp .exi-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#ff2d55,var(--xc));box-shadow:0 0 14px var(--xc)}\
.mfp .exi-m{font:800 clamp(30px,9vw,52px)/1 var(--fd);letter-spacing:.04em;color:var(--xc);opacity:0;transform:scale(2.2);text-shadow:0 0 30px var(--xc)}\
.mfp .exi.found .exi-m{animation:exStamp .45s cubic-bezier(.2,1.3,.4,1) forwards}\
.mfp .exi.found .exi-w,.mfp .exi.found .exi-s{opacity:.35}\
@keyframes exSpin{to{transform:rotate(360deg)}}\
@keyframes exScan{to{background-position:0 4px}}\
@keyframes exAlarm{to{opacity:.35}}\
@keyframes exGlitch{0%{transform:translate(0)}50%{transform:translate(-2px,1px) skewX(-4deg)}100%{transform:translate(2px,-1px)}}\
.mfp .exr{background:radial-gradient(60% 45% at 50% 50%,color-mix(in srgb,var(--xc) 22%,transparent),transparent 70%),#05040d;display:grid;place-content:center;justify-items:center;gap:16px;text-align:center}\
.mfp .exr-k{font:700 13px/1 var(--fd);letter-spacing:.36em;color:rgba(255,255,255,.7)}\
.mfp .exr-w{display:flex;font:800 clamp(40px,12.5vw,96px)/1 var(--fd);letter-spacing:.02em;color:#fff}\
.mfp .exr-w span{display:inline-block;opacity:0;transform:translateY(-60px) scale(2);animation:exLetter .38s cubic-bezier(.2,1.4,.4,1) forwards;background:linear-gradient(180deg,#fff 20%,var(--xc));-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 16px var(--xc))}\
.mfp .exr-o{font:700 15px/1 var(--fd);letter-spacing:.18em;color:var(--xc);opacity:0;transition:opacity .4s}\
.mfp .exr.hit .exr-o{opacity:1}\
.mfp .exr.hit .exr-w{animation:exHit .6s cubic-bezier(.2,1.6,.4,1)}\
.mfp .exr-gold .exr-w span{background:linear-gradient(180deg,#fffbe8 10%,#ffd76a 55%,#b07a1c);-webkit-background-clip:text;background-clip:text}\
@keyframes exLetter{to{opacity:1;transform:none}}\
.mfp .exv{background:#05040d}\
.mfp .exv-d{position:absolute;top:0;bottom:0;width:51%;background:linear-gradient(90deg,#141026,#221a44 50%,#141026);border:2px solid color-mix(in srgb,var(--xc) 60%,transparent);box-shadow:inset 0 0 60px rgba(0,0,0,.7),0 0 40px color-mix(in srgb,var(--xc) 40%,transparent);transition:transform .5s cubic-bezier(.7,0,.3,1)}\
.mfp .exv-d i{position:absolute;inset:8% 10%;border-radius:10px;background:repeating-linear-gradient(0deg,rgba(255,255,255,.06) 0 3px,transparent 3px 26px),repeating-linear-gradient(90deg,rgba(255,255,255,.04) 0 3px,transparent 3px 26px);border:1px solid rgba(255,255,255,.1)}\
.mfp .exv-l{left:0;transform:translateX(-102%)}.mfp .exv-r{right:0;transform:translateX(102%)}\
.mfp .exv.in .exv-l,.mfp .exv.in .exv-r{transform:none}\
.mfp .exv.open .exv-l{transform:translateX(-104%);transition-duration:.7s}.mfp .exv.open .exv-r{transform:translateX(104%);transition-duration:.7s}\
.mfp .exv-s{position:absolute;left:50%;top:50%;width:min(46vw,200px);height:min(46vw,200px);margin:calc(min(46vw,200px)/-2) 0 0 calc(min(46vw,200px)/-2);z-index:3;color:var(--xc);border-radius:50%;background:radial-gradient(circle,#0b0720 60%,transparent 61%);filter:drop-shadow(0 0 20px var(--xc));opacity:0;transform:scale(2.4) rotate(-40deg);transition:opacity .3s .35s,transform .45s .35s cubic-bezier(.2,1.4,.4,1)}\
.mfp .exv-s svg{width:100%;height:100%}\
.mfp .exv.shut .exv-s{opacity:1;transform:none;animation:exSeal 1.2s linear .8s infinite}\
.mfp .exv.crack .exv-s{animation:none;transform:scale(1.25);filter:drop-shadow(0 0 40px #fff) brightness(1.8)}\
.mfp .exv.open .exv-s{opacity:0;transform:scale(3);transition:opacity .35s,transform .5s}\
.mfp .exv-t{position:absolute;left:0;right:0;top:calc(50% + min(23vw,100px) + 22px);z-index:3;text-align:center;font:800 clamp(18px,5vw,26px)/1.15 var(--fd);color:#fff;letter-spacing:.06em;text-transform:uppercase;text-shadow:0 0 18px var(--xc);opacity:0;transition:opacity .4s .6s}\
.mfp .exv.shut .exv-t{opacity:1}.mfp .exv.open .exv-t{opacity:0;transition-delay:0s}\
.mfp .exv-light{position:absolute;left:50%;top:-10%;bottom:-10%;width:0;z-index:2;background:linear-gradient(90deg,transparent,#fff,var(--xc),#fff,transparent);box-shadow:0 0 80px 30px var(--xc);opacity:0;transform:translateX(-50%)}\
.mfp .exv.open .exv-light{animation:exLight .8s ease-out forwards}\
.mfp .exv-gold .exv-d{background:linear-gradient(90deg,#1a1205,#3a2a08 50%,#1a1205);border-color:#ffd76a}\
@keyframes exSeal{0%,100%{transform:rotate(0) scale(1)}50%{transform:rotate(8deg) scale(1.05)}}\
@keyframes exLight{0%{opacity:1;width:4px}100%{opacity:0;width:120vw}}\
@media(prefers-reduced-motion:reduce){.mfp .exi-b1,.mfp .exi-b2,.mfp .exi-scan,.mfp .exi-w,.mfp .exv-s{animation:none!important}}\
.mfp .exb{position:absolute;inset:0;z-index:4;display:grid;align-content:center;justify-items:center;gap:18px;padding:calc(20px + env(safe-area-inset-top,0px)) 14px 20px;opacity:0;transition:opacity .35s;pointer-events:none;overflow:hidden}\
.mfp .exb.in{opacity:1}.mfp .exb.out{opacity:0;transform:scale(1.06);transition:opacity .35s,transform .38s}\
.mfp .exb-bg{position:absolute;inset:0;background:radial-gradient(70% 50% at 50% 60%,color-mix(in srgb,var(--xc) 16%,transparent),transparent 70%),#05040d;overflow:hidden}\
.mfp .exb-bg::after{content:"";position:absolute;left:-50%;right:-50%;bottom:-20%;height:60%;background:linear-gradient(color-mix(in srgb,var(--xc) 35%,transparent) 1px,transparent 1px) 0 0/100% 40px,linear-gradient(90deg,color-mix(in srgb,var(--xc) 25%,transparent) 1px,transparent 1px) 0 0/40px 100%;transform:perspective(300px) rotateX(60deg);transform-origin:bottom;animation:exGrid 1s linear infinite;-webkit-mask:linear-gradient(transparent,#000 60%);mask:linear-gradient(transparent,#000 60%)}\
.mfp .exb-bg i{position:absolute;bottom:-30%;width:2px;height:30%;background:linear-gradient(transparent,var(--xc),#fff);opacity:.5;animation:exRise 1.1s linear infinite}\
.mfp .exb-bg i:nth-child(1){left:8%;animation-delay:.1s}.mfp .exb-bg i:nth-child(2){left:22%;animation-delay:.6s}.mfp .exb-bg i:nth-child(3){left:41%;animation-delay:.3s}.mfp .exb-bg i:nth-child(4){left:63%;animation-delay:.8s}.mfp .exb-bg i:nth-child(5){left:79%;animation-delay:.2s}.mfp .exb-bg i:nth-child(6){left:93%;animation-delay:.5s}\
@keyframes exGrid{to{background-position:0 40px,0 0}}\
@keyframes exRise{to{transform:translateY(-420%)}}\
.mfp .exb-top{position:relative;text-align:center;display:grid;gap:6px}\
.mfp .exb-k{font:700 13px/1 var(--fd);letter-spacing:.34em;color:var(--xc);text-shadow:0 0 18px var(--xc);animation:exFlick 1.2s steps(2) infinite}\
@keyframes exFlick{50%{opacity:.55}}\
.mfp .exb-o{--rc:#fff;font:800 clamp(30px,9vw,54px)/1 var(--fd);letter-spacing:-.02em;color:#fff;text-shadow:0 0 26px var(--rc),0 4px 0 rgba(0,0,0,.5);transition:text-shadow .2s}\
.mfp .exb-o b{color:var(--rc);font-variant-numeric:tabular-nums;transition:color .2s}\
.mfp .exb-b{position:relative;width:min(94vw,460px);display:grid;border-radius:18px;padding:0;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.09);overflow:hidden}\
.mfp .exb-r{position:relative;z-index:1;height:var(--rh);display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:10px;padding:0 14px;border-top:1px solid rgba(255,255,255,.05);color:rgba(255,255,255,.45);transition:color .25s,background .25s}\
.mfp .exb-r:first-of-type{border-top:0}\
.mfp .exb-p{font:800 9.5px/1 var(--fd);letter-spacing:.14em;padding:4px 7px;border-radius:99px;background:rgba(255,255,255,.08);color:rgba(255,255,255,.5);min-width:72px;text-align:center;transition:all .25s}\
.mfp .exb-t{font:700 clamp(13px,3.6vw,15.5px)/1.1 var(--fd);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:left}\
.mfp .exb-x{font:700 12.5px/1 var(--fd);font-variant-numeric:tabular-nums}\
.mfp .exb-r.pass{color:#fff}.mfp .exb-r.pass .exb-p{background:var(--rc);color:#0b0720}.mfp .exb-r.pass .exb-x{color:var(--rc)}\
.mfp .exb-sel{--rc:#fff;position:absolute;left:0;right:0;top:0;height:var(--rh);z-index:0;background:linear-gradient(90deg,color-mix(in srgb,var(--rc) 10%,transparent),color-mix(in srgb,var(--rc) 38%,transparent),color-mix(in srgb,var(--rc) 10%,transparent));box-shadow:0 0 0 1.5px var(--rc),0 0 28px var(--rc),0 calc(var(--rh)*.9) 40px -10px var(--rc);transition:transform .16s cubic-bezier(.3,1.4,.5,1),--rc .2s;border-radius:10px}\
.mfp .exb-sel::after{content:"";position:absolute;left:0;right:0;top:100%;height:calc(var(--rh)*2.2);background:linear-gradient(color-mix(in srgb,var(--rc) 30%,transparent),transparent);opacity:.7}\
.mfp .exb-r.hit{color:#fff;animation:exHit .6s cubic-bezier(.2,1.6,.4,1)}\
.mfp .exb-r.hit .exb-t{text-shadow:0 0 14px var(--rc)}\
.mfp .exb.done .exb-r:not(.hit){opacity:.35;transition:opacity .4s}\
.mfp .exb.done .exb-sel{animation:exPulse .9s ease-in-out infinite}\
#mfp.mfp .pk.xp{box-shadow:0 0 0 2px rgba(255,210,74,.75),0 0 34px rgba(255,190,60,.35),0 0 60px rgba(44,230,160,.18);animation:xpPulse 2.6s ease-in-out infinite}\
@keyframes xpPulse{50%{box-shadow:0 0 0 2px rgba(255,210,74,.95),0 0 46px rgba(255,190,60,.55),0 0 80px rgba(44,230,160,.28)}}\
.mfp .pk .tag.xp-l{background:#ff2d55;color:#fff;box-shadow:0 0 16px rgba(255,45,85,.6);animation:mfpkNewX 1.4s ease-in-out infinite}\
.mfp .pk .tag.xp-l.out{background:#3a3550;box-shadow:none;animation:none}\
@keyframes mfpkNewX{50%{transform:scale(1.08)}}\
.mfp .pk .open.xp-b[disabled]{opacity:.55;filter:grayscale(.6);cursor:default}\
@keyframes exHit{0%{transform:scale(1)}40%{transform:scale(1.07)}100%{transform:scale(1)}}\
@keyframes exPulse{50%{box-shadow:0 0 0 2px var(--rc),0 0 60px var(--rc),0 0 120px var(--rc)}}\
.mfp .exb-st{position:relative;text-align:center;opacity:0;transform:scale(2.4) rotate(-6deg);min-height:62px}\
.mfp .exb-st.on{animation:exStamp .55s cubic-bezier(.2,1.3,.4,1) forwards}\
.mfp .exb-st b{display:inline-block;font:800 clamp(30px,8.5vw,46px)/1 var(--fd);letter-spacing:.02em;color:#0b0720;background:linear-gradient(135deg,#fff,var(--xc));padding:8px 18px;border-radius:12px;box-shadow:0 0 40px var(--xc),0 8px 0 rgba(0,0,0,.35)}\
.mfp .exb-st span{display:block;margin-top:9px;font:600 13px/1 var(--fd);letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.8)}\
@keyframes exStamp{0%{opacity:0;transform:scale(2.4) rotate(-6deg)}60%{opacity:1;transform:scale(.94) rotate(-3deg)}100%{opacity:1;transform:scale(1) rotate(-3deg)}}\
.mfp .exb-gold .exb-bg{background:radial-gradient(70% 50% at 50% 40%,rgba(255,215,106,.3),transparent 70%),conic-gradient(from var(--mfpa,0deg) at 50% 30%,rgba(255,215,106,.12) 0 10deg,transparent 10deg 30deg) ,#050402;animation:mfpHolo 10s linear infinite}\
.mfp .exb-gold.done .exb-b{box-shadow:0 0 0 2px #ffd76a,0 0 80px rgba(255,215,106,.6)}\
@media(prefers-reduced-motion:reduce){.mfp .exb-bg::after,.mfp .exb-bg i{animation:none}}\
.mfp .card.xc{--shp:polygon(50% 0,86% 2.5%,100% 9%,100% 85%,50% 100%,0 85%,0 9%,14% 2.5%);clip-path:none;background:none;box-shadow:none;color:#fff;font-family:"Barlow Condensed","Clash Display",system-ui,sans-serif;filter:drop-shadow(0 calc(var(--cw)*.05) calc(var(--cw)*.08) rgba(0,0,0,.55)) drop-shadow(0 0 calc(var(--cw)*.06) color-mix(in srgb,var(--ac) 45%,transparent));text-align:center;isolation:isolate}\
.mfp .card.xc::before,.mfp .card.xc::after{display:none}\
.mfp .xc>i{position:absolute;pointer-events:none;clip-path:var(--shp)}\
.mfp .xc .xr{inset:0;background:linear-gradient(140deg,var(--r1) 0%,var(--r2) 22%,var(--r1) 42%,var(--r3,var(--r2)) 62%,var(--r1) 82%,var(--r2) 100%)}\
.mfp .xc .xf{inset:calc(var(--cw)*.038);background:radial-gradient(85% 55% at 50% 34%,var(--f2),var(--f1) 72%),var(--f1)}\
.mfp .xc .xf::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(125deg,rgba(255,255,255,.055) 0 1px,transparent 1px calc(var(--cw)*.045)),radial-gradient(60% 30% at 50% 100%,color-mix(in srgb,var(--ac) 25%,transparent),transparent)}\
.mfp .xc .xg{inset:calc(var(--cw)*.038);background:radial-gradient(38% 26% at 50% 36%,color-mix(in srgb,var(--ac) 55%,transparent),transparent 70%);animation:xcPulse 2.6s ease-in-out infinite}\
.mfp .xc .xh{inset:calc(var(--cw)*.038);background:linear-gradient(112deg,transparent 30%,rgba(255,255,255,.0) 40%,rgba(255,255,255,.42) 48%,rgba(255,255,255,.0) 56%,transparent 66%) no-repeat;background-size:300% 100%;animation:xcSheen 3.6s cubic-bezier(.45,0,.2,1) infinite;z-index:3}\
.mfp .xc .xsh{inset:0;background:linear-gradient(112deg,transparent 40%,rgba(255,255,255,.55) 50%,transparent 60%) no-repeat;background-size:300% 100%;animation:xcSheen 3.6s cubic-bezier(.45,0,.2,1) infinite;mix-blend-mode:overlay;z-index:3}\
.mfp .xc-holo .xf::before{content:"";position:absolute;inset:0;z-index:1;background:conic-gradient(from var(--mfpa,0deg) at 50% 40%,#ff4fa3,#ffd84d,#4dffc3,#4db8ff,#b04dff,#ff4fa3);opacity:.16;mix-blend-mode:color-dodge;animation:mfpHolo 6s linear infinite}\
.mfp .xc .xrays{inset:calc(var(--cw)*.038);background:repeating-conic-gradient(from var(--mfpa,0deg) at 50% 36%,color-mix(in srgb,var(--ac) 30%,transparent) 0 6deg,transparent 6deg 18deg);-webkit-mask:radial-gradient(circle at 50% 36%,#000 0,transparent 62%);mask:radial-gradient(circle at 50% 36%,#000 0,transparent 62%);animation:mfpHolo 14s linear infinite;opacity:.8}\
.mfp .xc>div,.mfp .xc>svg{position:absolute;left:0;right:0;z-index:2}\
.mfp .xc .xt{top:8.6%;font-weight:700;font-size:calc(var(--cw)*.058*var(--tz,1));letter-spacing:.16em;color:var(--ac);text-shadow:0 0 calc(var(--cw)*.03) color-mix(in srgb,var(--ac) 60%,transparent)}\
.mfp .xc .xrar{top:14.2%;left:50%;right:auto;transform:translateX(-50%);font-weight:800;font-size:calc(var(--cw)*.05*var(--tz,1));letter-spacing:.18em;padding:calc(var(--cw)*.008) calc(var(--cw)*.05);border-radius:99px;color:#0b0720;background:linear-gradient(90deg,var(--r1),var(--ac),var(--r1));white-space:nowrap}\
.mfp .xc .xic{top:21%;left:29%;right:29%;width:42%;aspect-ratio:1;color:var(--ac);filter:drop-shadow(0 0 calc(var(--cw)*.04) var(--ac));animation:xcFloat 3.2s ease-in-out infinite}\
.mfp .xc .xb{top:54%;font-weight:800;font-size:calc(var(--cw)*.23*var(--tz,1));line-height:.9;letter-spacing:-.01em;background:linear-gradient(180deg,#fff 30%,var(--ac) 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 calc(var(--cw)*.012) 0 rgba(0,0,0,.45))}\
.mfp .xc .xb.xinf{font-size:calc(var(--cw)*.4*var(--tz,1));top:47%;line-height:1}.mfp .xc .xs{top:71.5%;font-weight:700;font-size:calc(var(--cw)*.075*var(--tz,1));letter-spacing:.08em;color:#fff}\
.mfp .xc .xl{top:79.5%;font-weight:600;font-size:calc(var(--cw)*.048*var(--tz,1));letter-spacing:.14em;color:var(--ac);opacity:.9}\
.mfp .xc .xl::before,.mfp .xc .xl::after{content:"";display:inline-block;width:calc(var(--cw)*.08);height:1px;background:currentColor;vertical-align:middle;margin:0 calc(var(--cw)*.025);opacity:.6}\
.mfp .xc .xm{bottom:10.5%;font-family:"Clash Display",system-ui,sans-serif;font-weight:600;font-size:calc(var(--cw)*.04*var(--tz,1));letter-spacing:.16em;opacity:.65}\
.mfp .xc-year{--r1:#fff6c9;--r2:#c8922b;--r3:#7a5512;--f1:#060402;--f2:#3a2a08;--ac:#ffd76a}.mfp .xc-year .xf::before{display:none}.mfp .xc-year .xrays{opacity:1;background:repeating-conic-gradient(from var(--mfpa,0deg) at 50% 36%,rgba(255,215,106,.32) 0 5deg,transparent 5deg 15deg)}\
.mfp .xc-year .xr{background:conic-gradient(from var(--mfpa,0deg),#fff6c9,#c8922b,#ffe9a0,#7a5512,#fff,#c8922b,#fff6c9);animation:mfpHolo 5s linear infinite}\
.mfp .xc-year .xb{font-size:calc(var(--cw)*.2*var(--tz,1));background:linear-gradient(180deg,#fffbe8 10%,#ffd76a 55%,#b07a1c 100%);-webkit-background-clip:text;background-clip:text}\
.mfp .xc-year .xf::after{background:radial-gradient(1.5px 1.5px at 20% 30%,#ffe9a0,transparent),radial-gradient(1.5px 1.5px at 75% 22%,#fff,transparent),radial-gradient(1.5px 1.5px at 62% 64%,#ffe9a0,transparent),radial-gradient(1.5px 1.5px at 30% 70%,#fff,transparent),radial-gradient(1.5px 1.5px at 85% 52%,#ffe9a0,transparent),repeating-linear-gradient(125deg,rgba(255,215,106,.07) 0 1px,transparent 1px calc(var(--cw)*.04))}\
.mfp .card.xc-s2{--shp:polygon(12% 0,88% 0,100% 8.5%,100% 78%,93% 83%,93% 91.5%,81% 100%,19% 100%,7% 91.5%,7% 83%,0 78%,0 8.5%);--r1:color-mix(in srgb,var(--ac) 35%,#fff);--r2:var(--ac);--r3:color-mix(in srgb,var(--ac) 45%,#000);--f1:color-mix(in srgb,var(--dk) 45%,#05060a);--f2:var(--dk)}\
.mfp .xc-s2 .xr{background:linear-gradient(150deg,var(--r1),var(--r2) 20%,var(--r3) 46%,var(--r2) 70%,var(--r1) 84%,var(--r3))}\
.mfp .xc-s2 .xf{inset:calc(var(--cw)*.026);background:linear-gradient(180deg,transparent 56%,color-mix(in srgb,var(--f1) 70%,#000) 56.2%),radial-gradient(75% 44% at 50% 33%,color-mix(in srgb,var(--ac) 48%,var(--dk)),var(--f2) 55%,var(--f1))}\
.mfp .xc-s2 .xf::before{display:none}\
.mfp .xc-s2 .xf::after{background:linear-gradient(60deg,transparent 49.7%,rgba(255,255,255,.13) 50%,transparent 50.3%) 0 0/calc(var(--cw)*.26) calc(var(--cw)*.45),linear-gradient(-60deg,transparent 49.7%,rgba(255,255,255,.13) 50%,transparent 50.3%) 0 0/calc(var(--cw)*.26) calc(var(--cw)*.45),linear-gradient(90deg,transparent,var(--ac),transparent) 0 56%/100% calc(var(--cw)*.009) no-repeat}\
.mfp .xc-s2 .xrays{inset:calc(var(--cw)*.026);opacity:.75;-webkit-mask:radial-gradient(circle at 50% 33%,#000 0,transparent 46%);mask:radial-gradient(circle at 50% 33%,#000 0,transparent 46%)}\
.mfp .xc-s2 .xg{inset:calc(var(--cw)*.026);background:radial-gradient(34% 25% at 50% 33%,color-mix(in srgb,var(--ac) 60%,transparent),transparent 72%)}\
.mfp .xc-s2 .xt{top:4.2%;font-size:calc(var(--cw)*.056*var(--tz,1));color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.6)}\
.mfp .xc-s2 .xtk{position:absolute;z-index:2;top:9.5%;left:12%;width:76%;height:auto;aspect-ratio:1;filter:drop-shadow(0 calc(var(--cw)*.03) calc(var(--cw)*.035) rgba(0,0,0,.65));animation:xcFloat 3.2s ease-in-out infinite}\
.mfp .xc-s2 .xic{top:13%;left:20%;right:20%;width:60%}\
.mfp .xc-s2 .xb{top:60%;font-size:calc(var(--cw)*.27*var(--tz,1));line-height:.88;filter:none;background:linear-gradient(180deg,#fff 35%,var(--ac));-webkit-background-clip:text;background-clip:text}\
.mfp .xc-s2y .xb{font-size:calc(var(--cw)*.22*var(--tz,1));top:61.5%}\
.mfp .xc-s2 .xs{top:78.6%;font-size:calc(var(--cw)*.079*var(--tz,1));letter-spacing:.05em;line-height:1.1}\
.mfp .xc-s2 .xs.lg{font-size:calc(var(--cw)*.066*var(--tz,1));letter-spacing:.02em;margin-top:calc(var(--cw)*.008)}\
.mfp .xc-s2 .xl{top:86.6%;font-size:calc(var(--cw)*.052*var(--tz,1));letter-spacing:.08em;opacity:1}.mfp .xc-s2 .xl::before,.mfp .xc-s2 .xl::after{display:none}\
.mfp .xc-s2y .xr{background:conic-gradient(from var(--mfpa,0deg),#fff6c9,#c8922b,#ffe9a0,#7a5512,#fff,#c8922b,#fff6c9);animation:mfpHolo 5s linear infinite;animation-timing-function:steps(90)}\
@media(prefers-reduced-motion:reduce){.mfp .xc-s2 .xtk,.mfp .xc-s2y .xr{animation:none}}\
.mfp .xrow .xw:not(.cf) .xc-s2 .xtk{animation-play-state:paused!important}\
.mfp .xc-ice{--r1:#effdff;--r2:#3cc7dc;--r3:#0d7f93;--f1:#031a22;--f2:#0b4b5c}\
.mfp .xc-violet{--r1:#f6e6ff;--r2:#9b4dff;--r3:#5a1ec2;--f1:#12042a;--f2:#3f1177}\
.mfp .xc-pink{--r1:#ffe6f1;--r2:#ff3d93;--r3:#ff9f1a;--f1:#22030f;--f2:#5e0c35}\
.mfp .xc-rose{--r1:#fff0e8;--r2:#d98a6c;--r3:#9c5038;--f1:#1f0d09;--f2:#4d2219}\
.mfp .xc-blue{--r1:#eef4ff;--r2:#5b8cff;--r3:#a9bfe6;--f1:#060f2a;--f2:#13336f}\
.mfp .xc-teal{--r1:#ffe7cf;--r2:#c47a3a;--r3:#5fe6cc;--f1:#081a1e;--f2:#13403f}\
.mfp .xc-emerald{--r1:#fff3c2;--r2:#1fbf75;--r3:#c9a227;--f1:#02170f;--f2:#06432b}\
.mfp .xc-mint{--r1:#effff2;--r2:#6ccf8a;--r3:#b9c7bd;--f1:#08170e;--f2:#14361f}\
@keyframes xcSheen{0%{background-position:120% 0}60%,100%{background-position:-30% 0}}\
@keyframes xcFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(calc(var(--cw)*-.02))}}\
@keyframes xcPulse{0%,100%{opacity:.7}50%{opacity:1}}\
.mfp .xrow-w{position:relative;margin:0 calc(-1*clamp(16px,4vw,40px));-webkit-mask:linear-gradient(90deg,transparent,#000 4%,#000 96%,transparent);mask:linear-gradient(90deg,transparent,#000 4%,#000 96%,transparent)}\
.mfp .xrow{display:flex;gap:16px;overflow-x:auto;padding:14px clamp(16px,4vw,40px) 18px;scroll-snap-type:x proximity;scrollbar-width:none;-webkit-overflow-scrolling:touch}\
.mfp .xrow::-webkit-scrollbar{display:none}\
.mfp .xw{flex:none;width:200px;align-content:start;scroll-snap-align:center;display:grid;justify-items:center;gap:6px;padding:14px 12px 14px;border-radius:20px;background:radial-gradient(120% 80% at 50% 0%,color-mix(in srgb,var(--ac) 18%,transparent),transparent 70%),rgba(255,255,255,.04);border:1px solid color-mix(in srgb,var(--ac) 35%,rgba(255,255,255,.08));text-align:center}\
.mfp .xw-c{position:relative}\
.mfp .xw-f>b{font:700 15px/1.2 var(--fd);color:#fff;margin-top:4px}\
.mfp .xodd{font:700 13px/1 var(--fd);color:var(--ac);letter-spacing:.02em}\
.mfp .xbar{width:100%;height:6px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden;margin-top:4px}\
.mfp .xbar i{display:block;height:100%;width:0;border-radius:inherit;background:linear-gradient(90deg,color-mix(in srgb,var(--ac) 60%,#fff),var(--ac));box-shadow:0 0 10px var(--ac);transition:width .8s cubic-bezier(.2,1,.3,1)}\
.mfp .xmeta{display:flex;justify-content:space-between;width:100%;font:500 11.5px/1 var(--fd);color:var(--mute)}\
.mfp .xso{display:none;position:absolute;left:50%;top:46%;transform:translate(-50%,-50%) rotate(-14deg);z-index:5;font:800 15px/1 var(--fd);letter-spacing:.12em;color:#fff;background:#e11d48;padding:7px 12px;border-radius:8px;box-shadow:0 6px 18px rgba(0,0,0,.5);white-space:nowrap}\
.mfp .xw.out .xso{display:block}\
.mfp .xw.out .card{filter:grayscale(.85) brightness(.6)}\
.mfp .xw.out .xodd{color:var(--mute);text-decoration:line-through}\
.mfp .xrow{perspective:1200px}\
.mfp .xw{transition:transform .18s ease-out,opacity .18s ease-out;will-change:transform;cursor:pointer;-webkit-tap-highlight-color:transparent;padding:0;background:none;border:0;display:block;position:relative}\
.mfp .xw-in{position:relative}.mfp .xw-in.t1{animation:xFlipOut .16s cubic-bezier(.5,0,.9,.5) forwards}.mfp .xw-in.t2{animation:xFlipIn .34s cubic-bezier(.2,1.3,.4,1) forwards}@keyframes xFlipOut{to{transform:scaleX(0) scaleY(.96)}}@keyframes xFlipIn{from{transform:scaleX(0) scaleY(.96)}to{transform:none}}\
.mfp .xw-b{visibility:hidden}.mfp .xw.flip .xw-b{visibility:visible}.mfp .xw.flip .xw-f{visibility:hidden}\
.mfp .xw-f,.mfp .xw-b{border-radius:20px;background:radial-gradient(120% 80% at 50% 0%,color-mix(in srgb,var(--ac) 18%,transparent),transparent 70%),#100c28;border:1px solid color-mix(in srgb,var(--ac) 35%,rgba(255,255,255,.08));text-align:center}\
.mfp .xw-f{display:grid;justify-items:center;gap:6px;padding:14px 12px 12px;align-content:start}\
.mfp .xw-b{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;gap:5px;padding:14px 12px 12px;overflow:hidden;background:radial-gradient(90% 50% at 50% 0%,color-mix(in srgb,var(--ac) 26%,transparent),transparent 70%),repeating-linear-gradient(135deg,rgba(255,255,255,.025) 0 2px,transparent 2px 9px),#0d0a22}\
.mfp .xtap{font:600 10.5px/1 var(--fd);letter-spacing:.12em;text-transform:uppercase;color:color-mix(in srgb,var(--ac) 70%,#fff);opacity:.75;margin-top:2px}\
.mfp .xw-b .xtap{margin-top:auto}\
.mfp .xbh{align-self:stretch;display:flex;justify-content:space-between;align-items:flex-start;min-height:50px}.mfp .xstamp{position:relative;flex:none;width:58px;height:58px;margin:-4px -2px 0 0;color:color-mix(in srgb,var(--ac) 80%,#fff);transform:rotate(14deg);opacity:.92;filter:drop-shadow(0 0 8px color-mix(in srgb,var(--ac) 50%,transparent))}\
.mfp .xw.flip .xstamp{animation:xStamp .5s .2s cubic-bezier(.2,1.4,.4,1) both}\
@keyframes xStamp{0%{transform:scale(2.2) rotate(30deg);opacity:0}100%{transform:scale(1) rotate(14deg);opacity:.92}}\
.mfp .xstamp svg{width:100%;height:100%}\
.mfp .xbr{align-self:flex-start;font:800 9.5px/1 var(--fd);letter-spacing:.16em;padding:4px 8px;border-radius:99px;color:#0b0720;background:var(--ac)}\
.mfp .xbt{align-self:stretch;text-align:left;font:700 16px/1.15 var(--fd);color:#fff;margin-top:2px}\
.mfp .xbd{align-self:flex-start;text-align:left;font:500 12.5px/1.35 var(--fd);color:var(--mute);margin:0}\
.mfp .xbn{display:flex;align-items:baseline;gap:6px;margin-top:4px}\
.mfp .xbn b{font:800 44px/1 var(--fd);color:var(--ac);text-shadow:0 0 20px color-mix(in srgb,var(--ac) 60%,transparent);font-variant-numeric:tabular-nums}\
.mfp .xbn span{font:700 20px/1 var(--fd);color:#fff;opacity:.8}\
.mfp .xbl{font:600 11.5px/1 var(--fd);color:var(--mute);letter-spacing:.04em}\
.mfp .xbl i{font-style:normal;color:#fff}\
.mfp .xbo{font:700 12px/1 var(--fd);color:#fff;padding:6px 10px;border-radius:99px;background:rgba(255,255,255,.08);margin-top:4px}\
.mfp .xhow{align-self:stretch;text-align:left;margin-top:6px;padding:9px 10px;border-radius:12px;background:rgba(0,0,0,.3);border:1px solid rgba(255,255,255,.07)}\
.mfp .xhow b{display:block;font:700 12px/1 var(--fd);letter-spacing:.08em;text-transform:uppercase;color:var(--ac)}\
.mfp .xhow ol{margin:6px 0 0;padding-left:17px;font:500 12px/1.35 var(--fd);color:#e9e4ff}\
.mfp .xhow li{margin:2px 0}.mfp .xhow em{font-style:normal;color:var(--ac);font-weight:700}\
@media(max-width:560px){.mfp .xw-f,.mfp .xw-b{padding:11px 9px 9px;border-radius:16px}.mfp .xw-b{gap:3px}.mfp .xbt{font-size:13.5px}.mfp .xbn b{font-size:32px}.mfp .xbn span{font-size:16px}.mfp .xbl{font-size:10.5px}.mfp .xbo{font-size:11px;padding:5px 8px}.mfp .xhow{padding:7px 8px;margin-top:4px}.mfp .xhow b{font-size:10.5px}.mfp .xhow ol{font-size:10.5px;padding-left:14px;margin-top:4px}.mfp .xstamp{width:46px;height:46px}.mfp .xbh{min-height:42px}.mfp .xtap{font-size:9.5px}}\
@media(prefers-reduced-motion:reduce){.mfp .xw-in.t1,.mfp .xw-in.t2{animation-duration:.01s}.mfp .xw{transition:none}}\
@media(max-width:560px){.mfp .xw{width:160px;padding:0}.mfp .xw-f>b{font-size:13.5px}.mfp .xrow{gap:10px}}\
@media(prefers-reduced-motion:reduce){.mfp .xc .xh,.mfp .xc .xsh,.mfp .xc .xic,.mfp .xc .xg,.mfp .xc .xrays,.mfp .xc-holo .xf::before,.mfp .xc-year .xr{animation:none}}\
.mfp .card.shop{color:#f5c542;background:radial-gradient(100% 70% at 50% 30%,#2e2266,#0f0b24 70%);box-shadow:inset 0 0 0 3px #f5c542}\
.mfp .card.shop.whole{background:conic-gradient(from var(--mfpa,0deg) at 50% 35%,#0f0b24,#3b2a00,#f5c542,#3b2a00,#0f0b24);animation:mfpHolo 4s linear infinite;color:#fff}\
.mfp .s-lab{position:absolute;top:10%;left:0;right:0;text-align:center;font-weight:800;font-size:calc(var(--cw)*.085*var(--tz,1));letter-spacing:.1em}\
.mfp .s-ic{position:absolute;left:25%;right:25%;top:20%;aspect-ratio:1}\
.mfp .s-t{position:absolute;left:10%;right:10%;top:53%;text-align:center;font-weight:800;font-size:calc(var(--cw)*.11*var(--tz,1));line-height:.95;text-transform:uppercase}\
.mfp .s-d{position:absolute;left:14%;right:14%;top:72%;text-align:center;font:500 calc(var(--cw)*.075*var(--tz,1))/1.15 Outfit,sans-serif;color:#fff}\
.mfp .s-m{position:absolute;bottom:7%;left:0;right:0;text-align:center;font-weight:800;font-size:calc(var(--cw)*.075*var(--tz,1));letter-spacing:.1em}\
#mfp-stage,#mfp-stage *{touch-action:manipulation}html.mfp-zl,html.mfp-zl body{overscroll-behavior:none}#mfp-stage{position:fixed;inset:0;z-index:2147483000;display:none;overflow:visible;box-shadow:0 0 0 220px #05040d;background:#05040d radial-gradient(80% 60% at 50% 55%,#2a1f5c 0%,#0f0b24 55%,#05040d 100%)}html.mfp-open,html.mfp-open body{background-color:#05040d!important}#mfp-stage .sc{overflow:hidden}.mfp .sum{overflow-x:hidden!important;overscroll-behavior:contain;touch-action:pan-y}html.mfp-open,html.mfp-open body{overflow:hidden!important;overscroll-behavior:none}\
#mfp-stage.on{display:block}\
.mfp .beams{position:absolute;inset:-50%;background:repeating-conic-gradient(from 0deg,color-mix(in srgb,var(--glow) 22%,transparent) 0deg 6deg,transparent 6deg 22deg);animation:mfpSpin 18s linear infinite;opacity:.35;-webkit-mask-image:radial-gradient(circle,#000 10%,transparent 55%);mask-image:radial-gradient(circle,#000 10%,transparent 55%);transition:opacity .6s}\
#mfp-stage.hot .beams{opacity:.9;animation-duration:6s}\
@keyframes mfpSpin{to{transform:rotate(360deg)}}\
.mfp .floor{position:absolute;left:0;right:0;bottom:0;height:38%;background:radial-gradient(60% 100% at 50% 100%,color-mix(in srgb,var(--glow) 30%,transparent),transparent 70%)}\
#mfp-fx{position:absolute;left:0;right:0;top:-140px;width:100%;height:calc(100% + 280px);pointer-events:none}\
.mfp .sc{position:absolute;inset:0;display:grid;place-items:center}\
.mfp .snd{position:absolute;top:calc(14px + env(safe-area-inset-top,0px));left:14px;z-index:6;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);font-size:18px;line-height:1;display:grid;place-items:center}\
#mfp-stage .snd{z-index:6}\
.mfp .skip{position:absolute;top:calc(14px + env(safe-area-inset-top,0px));right:14px;z-index:5;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:99px;padding:10px 18px;min-height:44px}\
.mfp .hint{position:absolute;bottom:12%;left:0;right:0;text-align:center;font:600 16px/1 var(--fd);letter-spacing:.3em;color:var(--mute);animation:mfpPulse 1.4s ease-in-out infinite}\
@keyframes mfpPulse{50%{opacity:.35}}\
#mfp-stage .pack{--w:min(58vw,250px);cursor:pointer;filter:drop-shadow(0 0 calc(var(--g,0)*60px) var(--glow));transition:filter .3s}\
#mfp-stage .pack.shake{animation:mfpShake .14s linear infinite}\
@keyframes mfpShake{25%{transform:translate(-4px,2px) rotate(-2deg)}50%{transform:translate(3px,-3px) rotate(1.5deg)}75%{transform:translate(-2px,-1px) rotate(-1deg)}}\
#mfp-stage .pack.burst{animation:mfpBurst .55s cubic-bezier(.2,.8,.2,1) forwards}\
@keyframes mfpBurst{to{transform:scale(1.6) rotate(8deg);opacity:0;filter:brightness(3) blur(6px)}}\
.mfp .flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}\
.mfp .flash.go{animation:mfpFlash .7s ease-out}\
@keyframes mfpFlash{10%{opacity:.95}100%{opacity:0}}\
.mfp .wo{display:grid;justify-items:center;gap:10px;text-align:center;padding:0 16px}\
.mfp .wo .big{font:700 clamp(56px,15vw,140px)/.95 var(--fd);letter-spacing:-.02em;text-transform:uppercase;color:#fff;text-shadow:0 0 40px var(--glow),0 6px 0 rgba(0,0,0,.4)}\
.mfp .wo .flag{font-family:system-ui;font-size:clamp(90px,26vw,200px);line-height:1;filter:drop-shadow(0 0 30px var(--glow))}\
.mfp .wo .sub{font:600 clamp(16px,3.4vw,24px)/1 var(--fd);letter-spacing:.3em;color:var(--glow);text-transform:uppercase}\
.mfp .sw{position:absolute;inset:0;z-index:2;overflow:hidden;pointer-events:none}\
.mfp .sw-rain{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden}\
.mfp .sw .sw-rain img{position:absolute;max-width:none;filter:none;top:0;width:auto;transform:translate(-50%,-120%) rotate(var(--r));animation:mfpRain var(--t) cubic-bezier(.45,0,.9,.6) var(--d) 2 both}\
.mfp .sw-glow{position:absolute;inset:-20%;background:radial-gradient(50% 40% at 50% 50%,color-mix(in srgb,var(--sc) 40%,transparent),transparent 70%);animation:mfpRainGlow 1.6s ease-out both}\
@keyframes mfpRain{0%{transform:translate(-50%,-120%) rotate(var(--r))}100%{transform:translate(-50%,calc(100vh + 30%)) rotate(calc(var(--r) * -1))}}\
@keyframes mfpRainGlow{0%{opacity:0}25%{opacity:1}100%{opacity:.35}}\
.mfp .sw-s{z-index:1}\
@media(prefers-reduced-motion:reduce){.mfp .sw .sw-rain img{display:none}}\
\
.mfp .sw-s{position:absolute;left:-10%;right:-10%;top:50%;height:min(52vh,420px);margin-top:calc(min(52vh,420px)/-2);display:grid;place-items:center;transform:skewY(-7deg) translateX(120%);background:linear-gradient(100deg,transparent 0,rgba(0,0,0,.55) 6%,rgba(0,0,0,.55) 94%,transparent 100%),linear-gradient(100deg,var(--sc) 0,transparent 60%);border-top:3px solid var(--sc);border-bottom:3px solid var(--sc);box-shadow:0 0 80px -10px var(--sc),inset 0 0 120px -40px var(--sc)}\
.mfp .sw-s::before,.mfp .sw-s::after{content:"";position:absolute;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--sc),#fff,var(--sc),transparent);opacity:.7}\
.mfp .sw-s::before{top:14px}.mfp .sw-s::after{bottom:14px}\
.mfp .sw-s.in{animation:mfpSwIn .5s cubic-bezier(.16,1.1,.3,1) forwards}\
.mfp .sw-s.out{animation:mfpSwOut .38s cubic-bezier(.7,0,.84,0) forwards}\
@keyframes mfpSwIn{0%{transform:skewY(-7deg) translateX(120%)}100%{transform:skewY(-7deg) translateX(0)}}\
@keyframes mfpSwOut{0%{transform:skewY(-7deg) translateX(0)}100%{transform:skewY(-7deg) translateX(-125%)}}\
.mfp .sw-c{transform:skewY(7deg);display:flex;align-items:center;justify-content:center;gap:clamp(14px,3vw,36px);text-align:center;padding:0 12%}\
.mfp .sw-c>div{display:grid;gap:8px;justify-items:center}\
.mfp .sw .k{font:600 clamp(13px,2.6vw,20px)/1 var(--fd);letter-spacing:.32em;text-transform:uppercase;color:var(--sc)}\
.mfp .sw .h{font:700 clamp(40px,10vw,112px)/.95 var(--fd);letter-spacing:-.02em;text-transform:uppercase;color:#fff;text-shadow:0 0 36px var(--sc),0 5px 0 rgba(0,0,0,.45)}\
.mfp .sw .n{font:600 clamp(14px,2.8vw,19px)/1.3 var(--fd);color:#e9e4ff}\
.mfp .sw img{height:clamp(120px,30vh,230px);width:auto;filter:drop-shadow(0 0 30px var(--sc));animation:mfpSwImg .7s cubic-bezier(.2,1.3,.3,1) .15s both}\
@keyframes mfpSwImg{0%{transform:translateX(80px) rotate(12deg) scale(.7);opacity:0}100%{transform:none;opacity:1}}\
.mfp .sw .bars{display:flex;gap:6px;margin-top:4px}\
.mfp .sw .bars i{width:clamp(22px,5vw,40px);height:10px;border-radius:3px;background:rgba(255,255,255,.15);transform:skewX(-20deg)}\
.mfp .sw .bars i.on{background:var(--sc);box-shadow:0 0 14px var(--sc);animation:mfpBar .3s ease-out both}\
@keyframes mfpBar{0%{opacity:0;transform:skewX(-20deg) scaleY(3)}100%{opacity:1;transform:skewX(-20deg)}}\
.mfp .s2{display:grid;gap:16px;margin:26px 0 6px}\
.mfp .s2 .bx{position:relative;border-radius:26px;padding:26px;background:#17122f;overflow:hidden;isolation:isolate}\
.mfp .s2 canvas.fx{position:absolute;left:0;top:0;width:100%;height:100%;z-index:1;pointer-events:none}\
.mfp .s2 .ht{position:absolute;z-index:-1;border-radius:50%;pointer-events:none;will-change:transform}\
.mfp .s2 h3{margin:0;font:700 clamp(25px,3.6vw,40px)/1.04 var(--fd);color:#fff;letter-spacing:-.01em}\
.mfp .s2 h3 span{background:linear-gradient(100deg,#ffcc4d 20%,#fff6cf 45%,#ff8a2a 60%,#ffcc4d 85%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:s2sh 5s linear infinite;display:inline-block;line-height:1.1}\
@keyframes s2sh{to{background-position:-250% 0}}\
.mfp .s2 p{margin:8px 0 0;font:500 16px/1.45 var(--fd);color:#e2dcf6;text-wrap:pretty}\
.mfp .s2 .tx{flex:1;min-width:0;position:relative;z-index:3}\
.mfp .s2 .st{background:linear-gradient(180deg,#1a0d26,#200b1c 55%,#3a0f12);box-shadow:inset 0 0 0 1.5px rgba(255,150,60,.5),0 0 46px -14px rgba(255,90,20,.75)}\
.mfp .s2 .st .ht.a{left:-14%;bottom:-70%;width:80%;aspect-ratio:1.7;background:radial-gradient(closest-side,rgba(255,86,20,.62),transparent);animation:s2h1 7s ease-in-out infinite alternate}\
.mfp .s2 .st .ht.b{right:-14%;bottom:-74%;width:84%;aspect-ratio:1.7;background:radial-gradient(closest-side,rgba(120,50,255,.55),transparent);animation:s2h1 9s ease-in-out -3s infinite alternate-reverse}\
@keyframes s2h1{from{transform:translate(-3%,5%) scale(.95)}to{transform:translate(5%,-8%) scale(1.12)}}\
.mfp .s2 .hd{display:flex;align-items:center;gap:20px}\
.mfp .s2 .em{position:relative;flex:none;width:94px;height:112px}\
.mfp .s2 .fl{display:block;width:100%;height:100%;overflow:visible}\
.mfp .s2 .f1,.mfp .s2 .f2,.mfp .s2 .f3{transform-box:fill-box;transform-origin:50% 100%;animation:s2f1 .9s ease-in-out infinite alternate}.mfp .s2 .f2{animation:s2f2 .62s ease-in-out infinite alternate}.mfp .s2 .f3{animation:s2f1 .47s ease-in-out infinite alternate-reverse}\
@keyframes s2f1{0%{transform:scale(1,.94) skewX(3deg)}50%{transform:scale(.95,1.05) skewX(-3deg)}100%{transform:scale(1.04,1) skewX(2deg)}}\
@keyframes s2f2{0%{transform:scale(1.05,.9) skewX(-5deg)}100%{transform:scale(.94,1.1) skewX(5deg)}}\
.mfp .s2 .st:not(.lit) .em .fl{opacity:.55}\
.mfp .s2 .em b{position:absolute;z-index:3;left:0;right:0;bottom:8px;text-align:center;font:700 44px/1 var(--fd);color:#fff;-webkit-text-stroke:6px #6b1400;paint-order:stroke fill;font-variant-numeric:tabular-nums}\
.mfp .s2 .lk{position:relative;z-index:3;flex:none;text-align:center;border-radius:18px;padding:13px 20px 12px;background:linear-gradient(160deg,#ffe58a,#ffb01f);color:#1b1300;overflow:hidden;box-shadow:0 8px 30px -6px rgba(255,170,40,.8)}\
.mfp .s2 .lk:after,.mfp .s2 .d.on:after{content:"";position:absolute;top:-20%;bottom:-20%;left:-60%;width:40%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.75),transparent);transform:skewX(-20deg);animation:s2sw 3.6s ease-in-out infinite}\
@keyframes s2sw{0%,55%{left:-60%}100%{left:140%}}\
.mfp .s2 .lk b{display:block;font:700 34px/1 var(--fd)}.mfp .s2 .lk small{display:block;margin-top:4px;font:600 13px/1 var(--fd)}\
.mfp .s2 .days{display:grid;grid-template-columns:1fr 1fr 1.4fr 1fr 1fr 1fr 1.7fr;gap:10px;margin-top:24px}\
.mfp .s2 .d{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;min-height:212px;border-radius:18px;padding:13px 6px 15px;overflow:hidden;text-align:center;background:radial-gradient(90% 62% at 50% 62%,rgba(var(--g),.34),transparent 76%),linear-gradient(180deg,#1d1433,#120a20);box-shadow:inset 0 0 0 1.5px rgba(var(--g),.42)}\
.mfp .s2 .d small,.mfp .s2 .d b,.mfp .s2 .d>i{position:relative;z-index:3;text-shadow:0 2px 8px rgba(0,0,0,.65)}\
.mfp .s2 .d small{font:600 14px/1 var(--fd);color:#ded6f4;margin-bottom:auto}\
.mfp .s2 .d .ic{position:relative;width:78px;height:93px;margin:10px 0 9px}\
.mfp .s2 .d b{font:700 26px/1.05 var(--fd);color:#fff}.mfp .s2 .d>i{font:500 14px/1.1 var(--fd);font-style:normal;color:#e2dcf6;margin-top:4px}\
.mfp .s2 .d.gift .ic{width:98px;height:95px;margin:22px 0 9px}.mfp .s2 .d7.gift .ic{width:116px;height:112px;margin:14px 0 7px}\
.mfp .s2 .gw{position:absolute;inset:0}.mfp .s2 .gf{position:absolute;inset:0;width:100%;height:100%;overflow:visible;transform-origin:50% 95%;animation:s2gb 3.2s ease-in-out infinite}.mfp .s2 .d7 .gf{animation-delay:-1.3s}\
@keyframes s2gb{0%,52%,100%{transform:none}58%{transform:scale(1.07,.9)}66%{transform:translateY(-4px) scale(.97,1.04) rotate(-3deg)}74%{transform:translateY(-1px) rotate(3deg)}82%{transform:scale(1.05,.94)}}\
.mfp .s2 .ld{transform-box:fill-box;transform-origin:15% 100%;animation:s2ld 3.2s ease-in-out infinite}.mfp .s2 .d7 .ld,.mfp .s2 .d7 .lt{animation-delay:-1.3s}\
@keyframes s2ld{0%,58%,88%,100%{transform:none}68%{transform:translateY(-8px) rotate(-9deg)}78%{transform:translateY(-4px) rotate(-4deg)}}\
.mfp .s2 .lt{opacity:0;animation:s2lt 3.2s ease-in-out infinite;filter:blur(3px)}@keyframes s2lt{0%,58%,88%,100%{opacity:0}70%{opacity:1}}\
.mfp .s2 .ry{position:absolute;left:50%;top:50%;width:250%;aspect-ratio:1;margin:-125% 0 0 -125%;background:repeating-conic-gradient(rgba(var(--g),.42) 0 9deg,transparent 9deg 30deg);-webkit-mask:radial-gradient(closest-side,#000 15%,transparent 82%);mask:radial-gradient(closest-side,#000 15%,transparent 82%);animation:s2ry 18s linear infinite}\
@keyframes s2ry{to{transform:rotate(1turn)}}\
.mfp .s2 .d3{--g:166,100,255!important;background:radial-gradient(90% 70% at 50% 50%,rgba(150,80,255,.7),transparent 80%),linear-gradient(180deg,#35127e,#1a0745);box-shadow:inset 0 0 0 2px #b58aff,0 0 26px -6px rgba(150,80,255,.9)}\
.mfp .s2 .d7{background:radial-gradient(90% 75% at 50% 48%,rgba(255,170,40,.75),transparent 80%),linear-gradient(180deg,#9a3f05,#3d1302);box-shadow:inset 0 0 0 2.5px #ffcc4d,0 0 34px -6px rgba(255,170,40,.95)}\
.mfp .s2 .d.gift b{font-size:20px}.mfp .s2 .d7.gift b{font-size:25px}\
.mfp .s2 .d.on{background:radial-gradient(95% 70% at 50% 66%,rgba(var(--g),.8),transparent 82%),linear-gradient(180deg,#5a1c06,#2a0a04);box-shadow:inset 0 0 0 2.5px #ffcc4d,0 0 28px -4px rgba(255,150,40,.85)}\
.mfp .s2 .d.on:after{z-index:2;opacity:.45;animation-duration:4.4s}\
.mfp .s2 .d .tk{position:absolute;z-index:4;top:8px;right:8px;width:22px;height:22px}\
.mfp .s2 .d.now{animation:s2now 1.5s ease-in-out infinite}.mfp .s2 .d.now small,.mfp .s2 .d.nxt small{color:#ffcc4d;font-weight:700}\
@keyframes s2now{0%,100%{box-shadow:inset 0 0 0 3px #ffcc4d,0 0 0 0 rgba(255,204,77,0)}50%{box-shadow:inset 0 0 0 3px #fff0b0,0 0 34px 2px rgba(255,190,60,.85)}}\
.mfp .s2 .d.nxt{animation:s2nxt 2.4s ease-in-out infinite}@keyframes s2nxt{0%,100%{box-shadow:inset 0 0 0 2px rgba(255,204,77,.45)}50%{box-shadow:inset 0 0 0 2px #ffcc4d,0 0 20px -2px rgba(255,190,60,.55)}}\
.mfp .s2 .fu{position:relative;height:8px;margin:18px 0 0;border-radius:9px;background:repeating-linear-gradient(115deg,#5b4a3c 0 7px,#3a2d25 7px 14px);box-shadow:inset 0 0 0 1px rgba(0,0,0,.4)}\
.mfp .s2 .fu i{position:absolute;left:0;top:0;bottom:0;border-radius:9px;background:linear-gradient(90deg,#ff3d1f,#ff9a1f 60%,#fff0a0);box-shadow:0 0 16px rgba(255,120,30,.9)}\
.mfp .s2 .nx{position:relative;z-index:3;margin-top:15px}.mfp .s2 .nx b{color:#ffcc4d;font-weight:700}\
.mfp .s2 .cl{position:relative;z-index:3;display:flex;flex-wrap:wrap;gap:9px;margin-top:18px}\
.mfp .s2 .cl button{min-height:50px;border:0;border-radius:14px;padding:0 20px;font:700 16px/1.1 var(--fd);cursor:pointer;background:#2bff88;color:#062a16;box-shadow:0 0 26px -4px rgba(43,255,136,.8)}\
.mfp .s2 .cl button.got{background:rgba(255,255,255,.14);color:#fff;box-shadow:none}\
.mfp .s2 .ph{display:flex;align-items:center;gap:24px;min-height:150px;padding-bottom:34px;background:linear-gradient(100deg,#04113a,#0a1f6b 50%,#1b0d56);box-shadow:inset 0 0 0 1.5px rgba(90,220,255,.55),0 0 46px -14px rgba(40,170,255,.9)}\
.mfp .s2 .ph .ht.a{left:-10%;top:-60%;width:60%;aspect-ratio:1.8;background:radial-gradient(closest-side,rgba(30,170,255,.6),transparent);animation:s2h1 6s ease-in-out infinite alternate}\
.mfp .s2 .ph .ht.b{right:-8%;top:-40%;width:56%;aspect-ratio:1.8;background:radial-gradient(closest-side,rgba(130,60,255,.6),transparent);animation:s2h1 8s ease-in-out -2s infinite alternate-reverse}\
.mfp .s2 .px{position:relative;flex:none;display:flex;align-items:center;gap:4px}\
.mfp .s2 .bl{width:58px;height:90px;overflow:visible;filter:drop-shadow(0 0 14px #2fc4ff);animation:s2bl 2.6s ease-in-out infinite}\
@keyframes s2bl{0%,100%{transform:rotate(-3deg) scale(1)}46%{transform:rotate(3deg) scale(1.06)}50%{transform:rotate(-2deg) scale(1.13)}54%{transform:rotate(2deg) scale(1.05)}}\
.mfp .s2 .px b{position:relative;z-index:3;font:700 78px/1 var(--fd);letter-spacing:-.04em;color:#fff;text-shadow:0 0 8px #8ff0ff,0 0 26px #1fb0ff,0 0 60px #1f7bff}\
.mfp .s2 .tw{position:relative;z-index:3;flex:none}.mfp .s2 .tw small{display:block;font:600 14px/1 var(--fd);color:#d5f3ff;margin-bottom:8px}\
.mfp .s2 .tm{display:flex;gap:8px}.mfp .s2 .tm span{width:76px;text-align:center;border-radius:14px;padding:12px 2px 10px;background:linear-gradient(180deg,rgba(5,14,50,.92) 50%,rgba(12,30,86,.92) 50%);box-shadow:inset 0 0 0 1.5px rgba(110,220,255,.4);font:500 13px/1 var(--fd);color:#d5f3ff}\
.mfp .s2 .tm b{display:block;font:700 34px/1 var(--fd);color:#fff;margin-bottom:5px;font-variant-numeric:tabular-nums}.mfp .s2 .tm b.s2t{animation:s2tk .32s cubic-bezier(.2,1.6,.4,1)}\
@keyframes s2tk{0%{transform:translateY(-9px) scale(1.12);opacity:.25;color:#8ff0ff}100%{transform:none;opacity:1}}\
.mfp .s2 .ch{position:absolute;z-index:2;left:0;right:0;bottom:0;height:10px;background:rgba(0,4,24,.65)}\
.mfp .s2 .ch i{display:block;height:100%;width:2%;background:repeating-linear-gradient(115deg,#5fe3ff 0 12px,#1f9bff 12px 24px);background-size:26.5px 100%;box-shadow:0 0 18px #2fc4ff;border-radius:0 9px 9px 0;animation:s2ch .9s linear infinite}@keyframes s2ch{to{background-position:26.5px 0}}\
.mfp .s2 .ph.pon{background:linear-gradient(100deg,#c40f5a,#ff3d2e 50%,#ff8a1a);box-shadow:inset 0 0 0 2px #ffe08a,0 0 60px -8px rgba(255,90,40,1)}.mfp .s2 .pon .ht.a{background:radial-gradient(closest-side,rgba(255,60,160,.8),transparent)}.mfp .s2 .pon .ht.b{background:radial-gradient(closest-side,rgba(255,210,60,.75),transparent)}\
.mfp .s2 .pon p,.mfp .s2 .pon .tw small,.mfp .s2 .pon .tm span{color:#fff}.mfp .s2 .pon .tm span{background:rgba(60,4,20,.72);box-shadow:inset 0 0 0 1.5px rgba(255,230,160,.6)}.mfp .s2 .pon .px b{text-shadow:0 0 10px #fff0a0,0 0 34px #ffb01f,0 0 60px #ff3d1f}.mfp .s2 .pon .bl path{fill:#ffe27a;stroke:#fff}.mfp .s2 .pon .bl{filter:drop-shadow(0 0 16px #ffe08a)}.mfp .s2 .pon .ch i{background-image:repeating-linear-gradient(115deg,#fff0a0 0 12px,#ffb01f 12px 24px);box-shadow:0 0 18px #ffcc4d}\
.mfp .s2 .wel{padding:16px 22px;background:#0b3b6b;color:#fff;font:600 16px/1.4 var(--fd)}.mfp .s2 .wel b{color:#9fe9ff}\
.mfp .s2.off *{animation-play-state:paused!important}\
@media(max-width:760px){.mfp .s2{margin-top:18px}.mfp .s2 .bx{padding:18px 15px}.mfp .s2 .hd{display:grid;grid-template-columns:auto 1fr auto;gap:12px}.mfp .s2 .em{width:68px;height:82px}.mfp .s2 .em b{font-size:32px;bottom:5px}.mfp .s2 .st h3{font-size:23px}.mfp .s2 .st h3 span{display:block;white-space:nowrap}.mfp .s2 .hd .tx{display:contents}.mfp .s2 .hd h3{position:relative;z-index:3}.mfp .s2 .hd p{grid-column:1/-1;grid-row:2;margin:0;position:relative;z-index:3}.mfp .s2 .lk{padding:10px 12px}.mfp .s2 .lk b{font-size:25px}.mfp .s2 .lk small{white-space:nowrap}\
.mfp .s2 .days{grid-template-columns:repeat(3,1fr);gap:9px;margin-top:16px}.mfp .s2 .d{min-height:158px;padding:11px 5px 12px}.mfp .s2 .d .ic{width:60px;height:71px;margin:8px 0 6px}.mfp .s2 .d.gift .ic{width:66px;height:64px;margin:17px 0 6px}.mfp .s2 .d.gift b{font-size:17px}\
.mfp .s2 .d7{grid-column:1/-1;min-height:122px;display:grid;grid-template-columns:auto 1fr;grid-template-rows:auto auto auto;align-content:center;justify-items:start;column-gap:22px;padding:14px 22px;text-align:left}.mfp .s2 .d7.gift .ic{grid-column:1;grid-row:1/4;width:94px;height:91px;margin:0}.mfp .s2 .d7 small,.mfp .s2 .d7 b,.mfp .s2 .d7>i{grid-column:2;margin:0}.mfp .s2 .d7.gift b{font-size:22px;margin:6px 0;white-space:nowrap}\
.mfp .s2 .ph{flex-wrap:wrap;gap:14px;padding-bottom:28px}.mfp .s2 .px b{font-size:58px}.mfp .s2 .bl{width:40px;height:62px}.mfp .s2 .tw{width:100%}.mfp .s2 .tm span{flex:1;width:auto}}\
@media(prefers-reduced-motion:reduce){.mfp .s2 *,.mfp .s2 *:after{animation:none!important}}\
.mfp #mfp-odds .s2o td:last-child,.mfp #mfp-odds .s2o th:last-child,.mfp .s2o td:last-child,.mfp .s2o th:last-child{text-align:left!important}.mfp .s2o td{vertical-align:top}.mfp .s2o td:first-child{font-weight:700;width:34%}\
.mfp .sw .sw-c>img{flex:none;max-width:none!important;max-height:none!important;width:auto!important;object-fit:contain}\
.mfp .sw .sw-c>div{min-width:0;max-width:100%}\
@media(max-width:900px) and (orientation:portrait){.mfp .sw .sw-c{flex-direction:column;gap:18px}.mfp .sw .sw-c>img{height:min(27vh,215px)}}\
@media(prefers-reduced-motion:reduce){.mfp .sw-s.in,.mfp .sw-s.out{animation-duration:.01s}}\
.mfp .slam{animation:mfpSlam .55s cubic-bezier(.2,1.4,.3,1) both}\
@keyframes mfpSlam{0%{transform:scale(2.6);opacity:0;filter:blur(8px)}100%{transform:scale(1);opacity:1;filter:none}}\
.mfp .card.fr{--line:63%}\
.mfp .card.fr.s-potm{--line:61%}.mfp .card.fr.s-potm .c-s6{left:12%;right:12%;top:calc(var(--line) + 10%)}\
.mfp .card.fr.s-sd .c-s6{left:16%;right:16%}\
.mfp .card.fr.s-sp .c-s6,.mfp .card.fr.s-dfg .c-s6,.mfp .card.fr.s-bmi .c-s6,.mfp .card.fr.s-heritage .c-s6,.mfp .card.fr.s-fs .c-s6,.mfp .card.fr.s-ts .c-s6,.mfp .card.fr.s-otw .c-s6,.mfp .card.fr.s-hero .c-s6,.mfp .card.fr.s-fcpro .c-s6,.mfp .card.fr.s-icon .c-s6{left:10.5%;right:10.5%}\
.mfp .card.fr.s-sp .c-s6 b,.mfp .card.fr.s-dfg .c-s6 b,.mfp .card.fr.s-bmi .c-s6 b,.mfp .card.fr.s-heritage .c-s6 b,.mfp .card.fr.s-fs .c-s6 b,.mfp .card.fr.s-ts .c-s6 b,.mfp .card.fr.s-otw .c-s6 b,.mfp .card.fr.s-hero .c-s6 b,.mfp .card.fr.s-fcpro .c-s6 b,.mfp .card.fr.s-icon .c-s6 b{font-size:calc(var(--cw)*.088*var(--tz,1))}\
.mfp .card.fr.s-sd .c-s6 b{font-size:calc(var(--cw)*.08*var(--tz,1))}\
.mfp .card.fr.s-sd .c-s6 i{font-size:calc(var(--cw)*.046*var(--tz,1))}\
.mfp .card.fr.s-sd .c-name{left:16%;right:16%;font-size:calc(var(--cw)*.095*var(--tz,1))}.mfp .card.fr.s-potm .c-s6 b{font-size:calc(var(--cw)*.082*var(--tz,1))}.mfp .card.fr.s-potm .c-s6 i{font-size:calc(var(--cw)*.05*var(--tz,1))}.mfp .card.fr.s-potm .c-name{font-size:calc(var(--cw)*.1*var(--tz,1));top:calc(var(--line) + 1%)}.mfp .card.fr.s-icons{--line:62%}.mfp .card.fr.s-totw,.mfp .card.fr.s-rb,.mfp .card.fr.s-fcpro{--line:64%}\
.mfp .card.fr .c-top{left:9.5%;top:14%;z-index:1;justify-items:center;line-height:.95}\
.mfp .card.fr.s-potm .c-top{top:15.5%;left:13.5%}.mfp .card.fr.s-ts .c-top{left:14%;top:15.5%}\
.mfp .card.fr .c-top{gap:0}.mfp .card.fr .c-rt{font-size:calc(var(--cw)*.2*var(--tz,1));letter-spacing:-.02em;line-height:.82}\
.mfp .card.fr .c-pos{font-size:calc(var(--cw)*.082*var(--tz,1));font-weight:700;margin-top:1px}\
.mfp .card.fr .c-fl{font-size:calc(var(--cw)*.085*var(--tz,1));margin-top:calc(var(--cw)*.012);line-height:1}\
.mfp .card.fr .c-fimg{position:absolute;left:4%;width:96%;top:-2%;height:auto;pointer-events:none;-webkit-mask-image:linear-gradient(#000 54%,transparent 62%);mask-image:linear-gradient(#000 54%,transparent 62%)}\
.mfp .card.fr .c-fimg.hs{left:23%;width:64%;top:calc(var(--line) - 64% * var(--ar));-webkit-mask-image:linear-gradient(#000 92%,transparent 100%);mask-image:linear-gradient(#000 92%,transparent 100%)}.mfp .card.fr.s-gold .c-fimg,.mfp .card.fr.s-gold .c-fbx{-webkit-mask-image:none;mask-image:none}\
.mfp .card.fr .c-name{top:calc(var(--line) + .5%);left:8%;right:8%;font-size:calc(var(--cw)*.105*var(--tz,1));text-transform:none;z-index:1}\
.mfp .card.fr .c-s6{position:absolute;left:7%;right:7%;top:calc(var(--line) + 9%);display:grid;grid-template-columns:repeat(6,1fr);z-index:1;text-align:center}\
.mfp .card.fr .c-s6 span{display:grid;justify-items:center;gap:1px}.c-s6 .c-s6n{grid-column:1/-1;font-weight:800;letter-spacing:.08em;text-transform:uppercase;font-size:calc(var(--cw)*.06*var(--tz,1));opacity:.9}\
.mfp .card.fr .c-s6 i{font-style:normal;font-weight:700;font-size:calc(var(--cw)*.054*var(--tz,1));line-height:1.1;opacity:.92}\
.mfp .card.fr .c-s6 b{font-weight:800;font-size:calc(var(--cw)*.094*var(--tz,1));line-height:1.05}\
.mfp .card.fr .c-top,.mfp .card.fr .c-name,.mfp .card.fr .c-s6{text-shadow:0 2px 6px rgba(0,0,0,.7)}\
.mfp .card.fr .c-wm{bottom:8.5%}\
.mfp .card.fr.s-potm .c-wm{bottom:10.5%}\
.mfp .card.fr.s-gold{color:#3d2b04}.mfp .card.fr.s-gold .c-top,.mfp .card.fr.s-gold .c-name,.mfp .card.fr.s-gold .c-s6{text-shadow:none}.mfp .card.fr.s-gold::before{display:none}.mfp .card.fr.s-gold .c-wm{color:rgba(61,43,4,.6);text-shadow:none;bottom:7%}\
.mfp .card.fr.s-wwi{color:#2e2516}.mfp .card.fr.s-wwi .c-top,.mfp .card.fr.s-wwi .c-name,.mfp .card.fr.s-wwi .c-s6{text-shadow:0 1px 6px rgba(255,255,255,.6)}.mfp .card.fr.s-wwi::before{display:none}.mfp .card.fr.s-wwi .c-wm{color:rgba(46,37,22,.65);text-shadow:none}.mfp .card.fr.s-icons,.mfp .card.fr.s-futicon,.mfp .card.fr.s-tsi,.mfp .card.fr.s-bmi{color:#2e2516}.mfp .card.fr.s-icons .c-top,.mfp .card.fr.s-icons .c-name,.mfp .card.fr.s-icons .c-s6,.mfp .card.fr.s-futicon .c-top,.mfp .card.fr.s-tsi .c-top,.mfp .card.fr.s-bmi .c-top,.mfp .card.fr.s-futicon .c-name,.mfp .card.fr.s-tsi .c-name,.mfp .card.fr.s-bmi .c-name,.mfp .card.fr.s-futicon .c-s6,.mfp .card.fr.s-tsi .c-s6,.mfp .card.fr.s-bmi .c-s6{text-shadow:0 1px 6px rgba(255,255,255,.6)}.mfp .card.fr.s-icons::before,.mfp .card.fr.s-futicon::before,.mfp .card.fr.s-tsi::before,.mfp .card.fr.s-bmi::before{display:none}.mfp .card.fr.s-icons .c-wm,.mfp .card.fr.s-futicon .c-wm,.mfp .card.fr.s-tsi .c-wm,.mfp .card.fr.s-bmi .c-wm{color:rgba(46,37,22,.65);text-shadow:none}\
.mfp .rv{display:grid;justify-items:center;gap:22px}\
.mfp .rv .card{--cw:min(62vw,280px)}\
.mfp .rise{animation:mfpRise 1s cubic-bezier(.2,1,.3,1) both}\
@keyframes mfpRise{0%{transform:perspective(900px) rotateY(540deg) translateY(60px) scale(.4);opacity:0}70%{opacity:1}100%{transform:none}}\
.mfp .win{font:700 clamp(22px,5vw,32px)/1.1 var(--fd);letter-spacing:-.01em;color:var(--glow);text-align:center;padding:0 16px}\
.mfp .sum{position:absolute;inset:0;overflow-y:auto;padding:70px clamp(16px,4vw,40px) 140px;background:radial-gradient(1000px 500px at 15% -10%,rgba(124,58,237,.4),transparent 60%),radial-gradient(800px 450px at 95% 10%,rgba(255,45,135,.22),transparent 60%),linear-gradient(#1a0b3d,#07061a 60%)}\
.mfp .sum h2{font:700 clamp(32px,5vw,48px)/1.05 var(--fd);letter-spacing:-.02em;margin:0 0 10px;text-align:center}\
.mfp .sum>p{color:var(--mute);margin:0 auto 22px;text-align:center;max-width:60ch}\
.mfp .grid{display:flex;flex-wrap:wrap;gap:22px 18px;justify-content:center;max-width:1000px;margin:0 auto}\
.mfp .slot{display:grid;justify-items:center;gap:8px;width:150px;animation:mfpDeal .5s cubic-bezier(.2,1,.3,1) both}\
.mfp .grid .slot{grid-template-rows:1fr auto auto}\
.mfp .grid .slot>.card{align-self:center}\
@keyframes mfpDeal{from{transform:translateY(40px) scale(.8);opacity:0}}\
.mfp .best{position:relative;display:grid;justify-items:center;margin:0 auto 28px;max-width:420px}\
.mfp .best .slot.big{width:auto;position:relative;z-index:1}\
.mfp .best .slot.big .pr b{font-size:24px}.mfp .best .slot.big .claim{min-width:220px}\
.mfp .best-fx{position:absolute;inset:-140px -12px -40px;pointer-events:none;z-index:0;overflow:hidden;-webkit-mask-image:linear-gradient(180deg,transparent,#000 120px,#000 calc(100% - 60px),transparent);mask-image:linear-gradient(180deg,transparent,#000 120px,#000 calc(100% - 60px),transparent)}.mfp .tapc{position:absolute;left:0;right:0;bottom:calc(22px + env(safe-area-inset-bottom,0px));text-align:center;font:600 14px/1 var(--fd);letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.85);animation:mfpTap 1.6s ease-in-out .6s infinite both;pointer-events:none;z-index:4}@keyframes mfpTap{0%,100%{opacity:.45}50%{opacity:1}}.mfp .rv .mfp-see{display:none!important}.mfp .bshine{position:absolute;inset:0;z-index:4;pointer-events:none;-webkit-mask-size:100% 100%;mask-size:100% 100%;background:linear-gradient(108deg,transparent 38%,rgba(255,255,255,.0) 42%,rgba(255,255,255,.95) 50%,rgba(255,255,255,.0) 58%,transparent 62%);background-size:300% 100%;background-repeat:no-repeat;opacity:.75;animation:mfpBShine 3s cubic-bezier(.45,0,.2,1) .4s infinite}@keyframes mfpBShine{0%{background-position:120% 0}55%,100%{background-position:-20% 0}}.mfp .best-fx b{position:absolute;width:calc(7px*var(--z));height:calc(7px*var(--z));margin:-3px 0 0 -3px;border-radius:50%;background:#fff;box-shadow:0 0 8px 3px var(--gc),0 0 16px 4px var(--gc);opacity:0;animation:mfpJet 1.5s var(--d) cubic-bezier(.15,.7,.3,1) infinite}.mfp .best-fx b:nth-child(4n){background:var(--gc)}@keyframes mfpJet{0%{opacity:0;transform:translate(0,0) scale(.4)}12%{opacity:1;transform:translate(calc(var(--dx)*.15),calc(var(--dy)*.15)) scale(1.1)}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.2)}}@media(prefers-reduced-motion:reduce){.mfp .best-fx b,.mfp .bshine{animation:none;display:none}}\
.mfp .best-glow{position:absolute;left:50%;top:calc(36% + 75px);width:340px;height:420px;margin:-210px 0 0 -170px;background:radial-gradient(closest-side,color-mix(in srgb,var(--gc) 55%,transparent),transparent);filter:blur(10px);animation:mfpPulse 2.4s ease-in-out infinite}\
.mfp .best-fx i{position:absolute;left:50%;top:calc(36% + 75px);width:6px;height:6px;border-radius:50%;background:var(--gc);box-shadow:0 0 10px 2px var(--gc),0 0 2px #fff;opacity:0;animation:mfpSpark 1.8s var(--d) cubic-bezier(.2,.7,.3,1) infinite}\
.mfp .best-fx i:nth-child(3n){width:4px;height:4px;background:#fff}\
@keyframes mfpSpark{0%{opacity:0;transform:rotate(var(--a)) translateY(0) scale(.6)}15%{opacity:1}100%{opacity:0;transform:rotate(var(--a)) translateY(calc(-1 * var(--r) * 3.2px)) scale(.2)}}\
@keyframes mfpPulse{0%,100%{opacity:.55;transform:scale(.95)}50%{opacity:1;transform:scale(1.05)}}\
@media(prefers-reduced-motion:reduce){.mfp .best-fx i,.mfp .best-glow{animation:none}}\
@media(max-width:560px){.mfp .grid{gap:18px 10px}.mfp .grid .slot{width:calc((100vw - 56px)/3)}.mfp .grid .slot .card{--cw:calc((100vw - 56px)/3)!important}.mfp .grid .slot .pr{font-size:12px}.mfp .grid .slot .pr b{font-size:15px}.mfp .grid .slot .claim{min-height:38px;font-size:13px;border-radius:10px;padding:0 4px}}\
.mfp .pr{font-size:14px;color:var(--mute);text-align:center;line-height:1.3}\
.mfp .pr b{color:#fff;font-size:18px}\
.mfp .pr s{opacity:.7}\
.mfp .claim{width:100%;min-height:44px;border-radius:12px;font-weight:600;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);color:#fff;text-align:center}\
.mfp .claim .smx{display:none}\
@media(max-width:560px){.mfp .sum{padding:calc(54px + env(safe-area-inset-top,0px)) 12px 0}.mfp .sum h2{font-size:26px;margin-bottom:12px}.mfp .sum>p{display:none}.mfp .best{margin-bottom:16px}.mfp .best .slot.big{gap:6px}.mfp .best .slot.big .pr b{font-size:20px}.mfp .best .slot.big .claim{min-width:0;width:190px;min-height:40px}.mfp .best-glow{width:240px;height:300px;margin:-150px 0 0 -120px}\
.mfp .grid{gap:12px 6px}.mfp .grid .slot{width:calc((100vw - 42px)/4);gap:5px}.mfp .grid .slot .card{--cw:calc((100vw - 42px)/4)!important}.mfp .grid .slot .pr{font-size:11px}.mfp .grid .slot .pr b{font-size:13px}.mfp .grid .slot .pr s,.mfp .pl{display:none}.mfp .grid .slot .claim{min-height:32px;font-size:12px;border-radius:9px;padding:0 2px}.mfp .grid .slot .claim .lg{display:none}.mfp .grid .slot .claim .smx{display:inline}\
.mfp .sum .acts{position:sticky;bottom:0;z-index:5;margin:16px -12px 0;padding:22px 12px calc(12px + env(safe-area-inset-bottom));display:grid;grid-template-columns:1fr 1fr auto;gap:8px;background:linear-gradient(rgba(7,6,26,0),#07061a 28%)}.mfp .sum .acts>button{min-height:46px;padding:10px 8px;font-size:14px;border-radius:12px;white-space:nowrap}.mfp .sum .acts .mfp-again{order:-1;background:linear-gradient(135deg,#ffcc4d,#ff9f1a);color:#1a1033;border-color:transparent;font-weight:700}.mfp .sum .acts .mfp-all{background:rgba(255,255,255,.1);color:#fff;box-shadow:none;letter-spacing:0;font-weight:600}.mfp .sum .acts .mfp-close{font-size:0;padding:0 14px}.mfp .sum .acts .mfp-close::before{content:"\\2715";font-size:16px}}\
.mfp .claim.on{background:linear-gradient(135deg,#ffcc4d,#ff9f1a);border-color:transparent;color:#1a1033}\
.mfp .claim.prize{background:linear-gradient(135deg,#ffcc4d,#ff9f1a);border-color:transparent;color:#1a1033}\
.mfp .claim[disabled]{opacity:.6;cursor:default}\
.mfp .acts{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:28px}\
@media (min-width:900px) and (hover:hover) and (pointer:fine){#mfp-bar{display:none!important}}\
#mfp-bar{position:fixed;left:0;right:0;bottom:0;z-index:2147483001;background:rgba(20,12,48,.94);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-top:1px solid rgba(255,255,255,.12);color:#fff;font-family:"Clash Display",system-ui,sans-serif;display:flex;align-items:center;gap:14px;padding:12px clamp(16px,4vw,40px);box-shadow:0 -10px 30px rgba(0,0,0,.4);transform:translateY(110%);transition:transform .35s}\
#mfp-bar:not(.on){display:none!important}#mfp-bar.on{transform:none;animation:mfpBarUp .35s cubic-bezier(.2,1,.3,1) both}@keyframes mfpBarUp{from{transform:translateY(110%)}to{transform:none}}\
#mfp-bar .bi{margin-right:auto;line-height:1.25}\
#mfp-bar .bi b{font-size:20px}\
#mfp-bar .bi small{display:block;color:#b9b3d6;font-size:13px}\
#mfp-bar .go{background:linear-gradient(135deg,#ffcc4d,#ff9f1a);color:#1a1033;font-weight:700;border-radius:14px;padding:12px 22px;min-height:48px}\
#mfp-toast{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:2147483002;background:rgba(20,12,48,.96);color:#fff;font-family:"Clash Display",system-ui,sans-serif;border:1px solid rgba(255,204,77,.5);border-radius:12px;padding:12px 18px;max-width:min(92vw,520px);text-align:center;opacity:0;transition:opacity .3s;pointer-events:none}\
#mfp-toast.on{opacity:1}\
.mfp .legal{margin-top:56px;padding-top:28px;border-top:1px solid rgba(255,255,255,.1)}\
.mfp .lg-key{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}\
.mfp .lg-key span{font:600 13px/1 var(--fd);color:#e9e4ff;padding:9px 12px;border-radius:99px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1)}\
.mfp .lg-d{border-bottom:1px solid rgba(255,255,255,.08)}\
.mfp .lg-d summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:15px 2px;font:600 15.5px/1.3 var(--fd);color:#fff;-webkit-tap-highlight-color:transparent}\
.mfp .lg-d summary::-webkit-details-marker{display:none}\
.mfp .lg-d summary::after{content:"+";flex:none;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.07);font:500 18px/1 var(--fd);color:var(--mute);transition:transform .25s}\
.mfp .lg-d[open] summary::after{transform:rotate(45deg)}\
.mfp .lg-b{padding:0 2px 16px;color:#bdb6dd;font-size:14.5px;line-height:1.6}\
.mfp .lg-b p{margin:0}\
.mfp .lg-b ul{margin:0;padding-left:18px;display:grid;gap:6px}\
.mfp .lg-b a,.mfp .lgo{color:#7fd3ff;text-decoration:underline;text-underline-offset:2px}\
.mfp .lgo{background:none;border:0;padding:0;font:inherit;cursor:pointer;box-shadow:none;min-height:0}\
.mfp .lg-f{margin:18px 0 0;color:var(--mute);font-size:13px;line-height:1.5}\
.mfp .os-pk span::after,.mfp .fbi::after{background-size:100% 100%!important;will-change:transform}\
.mfp .how>div::after,.mfp .lbcta::after,.mfp .lbshout::after{will-change:transform}\
.mfp .t span{animation-timing-function:steps(60)!important;animation-iteration-count:3!important}\
.mfp .hp{rotate:var(--r);border-radius:10px;overflow:hidden;box-shadow:0 20px 40px -12px rgba(0,0,0,.7),0 0 30px -6px rgba(255,204,77,.35)}\
.mfp .hp img{transform:none!important;box-shadow:none!important}\
.mfp .hp::after{transform:translateX(-110%);background-size:100% 100%!important;mix-blend-mode:normal!important;opacity:.5;animation-name:hpSheen!important;will-change:transform}\
@keyframes hpSheen{0%,55%{transform:translateX(-110%)}100%{transform:translateX(110%)}}\
.mfp .card.legend,.mfp .xc-holo .xf::before,.mfp .xc .xrays,.mfp .xc-year .xr,.mfp .card.shop.whole,.mfp .exb-gold .exb-bg{animation-timing-function:steps(90)!important}\
.mfp .xc .xh,.mfp .xc .xsh{animation-timing-function:steps(26)!important}\
.mfp .how>div::before{--ha:210deg;animation:mfpHowGlow 3.2s ease-in-out infinite!important;will-change:opacity}\
@keyframes mfpHowGlow{0%,100%{opacity:.3}50%{opacity:1}}\
#mfp-sm .sm-o::before,#mfp-sm .sm-o::after,.mfp-sheet .cp-o::before{animation-timing-function:steps(60)!important}\
.mfp .xrow .xw:not(.cf) .xc *,.mfp .xrow .xw:not(.cf) .xc *::before,.mfp .xrow .xw:not(.cf) .xc *::after{animation-play-state:paused!important}\
.mfp .how>div::before{animation:none!important;opacity:.75}\
.mfp .xrow .xw.cf .xc .xh,.mfp .xrow .xw.cf .xc .xsh{animation-name:xcSheen1!important;animation-iteration-count:2!important;animation-timing-function:cubic-bezier(.45,0,.2,1)!important}\
.mfp .xrow .xw.cf .xc .xic{animation-name:xcFloat1!important;animation-iteration-count:2!important}\
@keyframes xcSheen1{0%{background-position:120% 0}60%,100%{background-position:-30% 0}}\
@keyframes xcFloat1{0%,100%{transform:translateY(0)}50%{transform:translateY(calc(var(--cw)*-.02))}}\
.mfp .bshine{animation-iteration-count:3!important}\
.mfp .best-fx i{animation-iteration-count:3!important}\
.mfp .best-fx b{animation-iteration-count:3!important}\
#mfp-lbs .cp-o{display:flex;flex-direction:column}\
#mfp-lbs .cp-p{min-height:0!important;max-height:none!important;height:min(70vh,680px);height:min(70dvh,680px);flex:1 1 auto;padding:16px 16px 18px!important}\
#mfp-lbs .lbfoot{position:relative!important;bottom:auto!important;flex:none;margin:0!important;z-index:2;background:#0d0a24!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;border:1px solid color-mix(in srgb,#ffcc4d 30%,transparent);border-top:1px solid rgba(255,255,255,.12);border-bottom:0;padding:12px 18px calc(16px + env(safe-area-inset-bottom,0px))!important}\
#mfp-stage .gu{position:absolute;inset:0;display:grid;place-items:center;z-index:3;opacity:0;transition:opacity .25s}\
#mfp-stage .gu.on{opacity:1}#mfp-stage .gu.out{opacity:0;transition:opacity .28s}\
#mfp-stage .gu-ring{position:absolute;left:50%;top:50%;width:min(86vw,440px);aspect-ratio:1;margin:calc(min(86vw,440px)/-2) 0 0 calc(min(86vw,440px)/-2);border-radius:50%;background:repeating-conic-gradient(color-mix(in srgb,var(--glow) 60%,transparent) 0 3deg,transparent 3deg 12deg);-webkit-mask:radial-gradient(closest-side,transparent 52%,#000 54%,#000 70%,transparent 72%);mask:radial-gradient(closest-side,transparent 52%,#000 54%,#000 70%,transparent 72%);animation:mfpSpin 6s linear infinite;opacity:.8;will-change:transform}\
#mfp-stage .gu-in{position:relative;display:grid;justify-items:center;gap:6px;text-align:center}\
#mfp-stage .gu-n{font:800 clamp(130px,42vw,230px)/.9 "Barlow Condensed","Clash Display",system-ui,sans-serif;letter-spacing:-.02em;background:linear-gradient(180deg,#fff8d6,#ffd75e 45%,#c8922b);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;filter:drop-shadow(0 0 24px color-mix(in srgb,var(--glow) 70%,transparent));will-change:transform}\
#mfp-stage .gu-n.bump{animation:guBump .22s cubic-bezier(.2,1.6,.4,1)}\
#mfp-stage .gu-n.lock{animation:guLock .6s cubic-bezier(.2,1.5,.35,1) both}\
@keyframes guBump{0%{transform:scale(1.14)}100%{transform:scale(1)}}\
@keyframes guLock{0%{transform:scale(1.45)}55%{transform:scale(.94)}100%{transform:scale(1.04)}}\
#mfp-stage .gu-l{font:700 15px/1 var(--fd);letter-spacing:.42em;color:color-mix(in srgb,var(--glow) 70%,#fff);margin-top:-6px}\
#mfp-stage .gu-s{display:flex;align-items:center;gap:18px;margin-top:14px;min-height:64px;opacity:0;transform:translateY(16px) scale(1.3)}\
#mfp-stage .gu-s.in{opacity:1;transform:none;transition:opacity .25s,transform .35s cubic-bezier(.2,1.5,.35,1)}\
#mfp-stage .gu-f{font-size:58px;line-height:1;filter:drop-shadow(0 6px 14px rgba(0,0,0,.5))}\
#mfp-stage .gu-p{font:800 56px/1 "Barlow Condensed","Clash Display",system-ui,sans-serif;color:#fff;text-shadow:0 0 22px var(--glow)}\
#mfp .zz,#mfp .zz *,#mfp .zz *::before,#mfp .zz *::after,html.mfp-open #mfp *,html.mfp-open #mfp *::before,html.mfp-open #mfp *::after,html.mfp-cpo #mfp *,html.mfp-cpo #mfp *::before,html.mfp-cpo #mfp *::after{animation-play-state:paused!important}\
button.mfp-cpb{animation:none!important;box-shadow:0 10px 28px -8px rgba(0,0,0,.6),0 0 18px rgba(56,182,255,.45)!important}\
button.mfp-cpb::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:0 0 16px 2px rgba(56,182,255,.55),0 0 30px 6px rgba(56,182,255,.3);opacity:0;animation:cpbG2 2.4s ease-in-out infinite;pointer-events:none;will-change:opacity}\
@keyframes cpbG2{50%{opacity:1}}\
.mfp .dot{animation:none!important;position:relative}\
.mfp .dot::after{content:"";position:absolute;inset:0;border-radius:50%;background:#2bff88;opacity:.6;animation:mfpPing2 2s ease-out infinite;will-change:transform,opacity}\
@keyframes mfpPing2{70%,100%{transform:scale(2.8);opacity:0}}\
#mfp-odds{position:fixed;inset:0;z-index:2147483003;display:none;place-items:center;background:rgba(0,0,0,.6);padding:16px}\
#mfp-odds.on{display:grid}\
#mfp-odds>div{font-family:"Clash Display",system-ui,sans-serif;background:linear-gradient(180deg,#1c1240,#0d0a24);border:1px solid rgba(255,255,255,.14);border-radius:16px;padding:22px;max-width:620px;width:100%;max-height:90vh;overflow:auto}\
#mfp-odds h3{font:700 26px/1.1 "Clash Display",system-ui,sans-serif}\
#mfp-odds p{color:var(--mute);margin:6px 0 14px;font-size:15px}\
#mfp-odds table{width:100%;border-collapse:collapse;font-size:15px;margin-bottom:18px;color:#fff}\
#mfp-odds th,#mfp-odds td{text-align:left;padding:8px 6px;border-bottom:1px solid rgba(255,255,255,.1);background:none}\
#mfp-odds th{color:var(--mute);font-weight:500;font-size:13px}\
#mfp-odds td+td,#mfp-odds th+th{text-align:right}\
html.mfp-open #mfs-btn,html.mfp-open #mfq,html.mfp-open #mfs-pop,html.mfp-page #mfs-btn,html.mfp-page:not(.mfq-is-open) #mfq,html.mfp-page #mfs-pop{display:none!important}\
#mfp-stage .beams,#mfp-stage .floor{z-index:0}\
html.mfp-page,html.mfp-page body{overscroll-behavior-y:none}\
#mfp.mfp .xsec{position:relative;margin:56px calc(-1*clamp(16px,4vw,40px)) 0;padding:34px clamp(16px,4vw,40px) 30px;border-radius:28px;isolation:isolate;overflow:hidden;background:radial-gradient(80% 60% at 50% 0%,rgba(255,45,135,.28),transparent 70%),radial-gradient(70% 60% at 100% 100%,rgba(124,58,237,.3),transparent 70%),radial-gradient(60% 50% at 0% 80%,rgba(255,204,77,.18),transparent 70%),linear-gradient(180deg,#160c33,#0b0820);border:1px solid rgba(255,140,220,.28);box-shadow:0 0 60px -20px rgba(255,45,135,.55)}\
#mfp.mfp .xsec::before{content:"";position:absolute;inset:-2px;z-index:-1;border-radius:inherit;padding:2px;background:conic-gradient(from var(--xa,0deg),#ff2d87,#ffcc4d,#7c3aed,#22e4ff,#ff2d87);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;opacity:.75;animation:mfpXsecSpin 6s linear infinite}\
@property --xa{syntax:"<angle>";inherits:false;initial-value:0deg}\
@keyframes mfpXsecSpin{to{--xa:360deg}}\
#mfp.mfp .xsec-tag{display:inline-block;font:800 11px/1 var(--fd);letter-spacing:.18em;text-transform:uppercase;color:#1a0b2e;background:#ffcc4d;padding:7px 12px;border-radius:99px;box-shadow:0 0 18px rgba(255,204,77,.6);animation:mfpkNew2 2s ease-in-out infinite}\
@keyframes mfpkNew2{50%{box-shadow:0 0 28px 4px rgba(255,204,77,.8);transform:scale(1.05)}}\
#mfp.mfp .xsec-h{margin:14px 0 10px!important;font-size:clamp(32px,6vw,44px)!important;line-height:1.1!important;background:linear-gradient(90deg,#fff,#ffd6f0 30%,#ffcc4d 55%,#fff 80%);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;filter:drop-shadow(0 0 16px rgba(255,45,135,.55));animation:mfpXsecTxt 4s linear infinite}\
@keyframes mfpXsecTxt{to{background-position:-200% 0}}\
#mfp.mfp .xsec .sets-sub{color:#f1e6ff}\
#mfp.mfp .xsec .xrow-w{margin-top:10px}\
#mfp.mfp{padding-bottom:16px!important}\
html.mfp-page footer{padding-top:20px!important;padding-bottom:calc(88px + env(safe-area-inset-bottom,0px))!important;margin-top:0!important}\
@media(prefers-reduced-motion:reduce){#mfp.mfp .xsec::before,#mfp.mfp .xsec-h,#mfp.mfp .xsec-tag{animation:none}}\
html:has(#mfp-sm.on) #mfp-dchip,html:has(#mfp-sm.on) button.mfp-cpb,html:has(.mfp-sheet.on) #mfp-dchip,html:has(#mfp-deal.on) button.mfp-cpb,html:has(#mfp-deal.on) #mfp-dchip{display:none!important}\
#mfp-deal .dcode.ok{border-color:#3dffa8!important;box-shadow:0 0 18px rgba(61,255,168,.35)}\
#mfp-deal .dcode.ok em{color:#3dffa8!important}\
#mfp-stage .floor{-webkit-mask-image:linear-gradient(180deg,#000 35%,transparent 97%);mask-image:linear-gradient(180deg,#000 35%,transparent 97%)}\
#mfp-ig{position:fixed;inset:0;z-index:2147483001;display:none;align-items:center;justify-content:center;padding:20px;padding-bottom:calc(20px + env(safe-area-inset-bottom,0px));font-family:Outfit,system-ui,sans-serif}\
#mfp-ig.on{display:flex}\
#mfp-ig .ig-bg{position:absolute;inset:0;background:radial-gradient(120% 80% at 50% 0%,rgba(131,58,180,.45),transparent 60%),rgba(5,4,13,.88);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);animation:mfpIgFade .35s ease both}\
#mfp-ig .ig-c{position:relative;width:min(100%,400px);border-radius:26px;padding:30px 24px 22px;text-align:center;color:#fff;background:linear-gradient(180deg,#1a1033,#0d0920);box-shadow:0 30px 80px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.1),0 0 60px rgba(225,48,108,.25);animation:mfpIgUp .45s cubic-bezier(.2,.9,.3,1.2) both}\
#mfp-ig .ig-c::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1.5px;background:linear-gradient(135deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}\
#mfp-ig .ig-ic{width:64px;height:64px;margin:0 auto 14px;border-radius:20px;display:grid;place-items:center;background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fdf497 5%,#fd5949 45%,#d6249f 60%,#285aeb 90%);box-shadow:0 10px 30px rgba(214,36,159,.45)}\
#mfp-ig .ig-ic svg{width:36px;height:36px}\
#mfp-ig h3{margin:0 0 8px;font:800 26px/1.1 "Clash Display","Barlow Condensed",Outfit,system-ui,sans-serif;letter-spacing:-.01em;color:#fff}\
#mfp-ig p.ig-s{margin:0 auto 18px;max-width:320px;font:500 14.5px/1.45 Outfit,system-ui,sans-serif;color:#d6cff2}\
#mfp-ig p.ig-s b{color:#ffcc4d}\
#mfp-ig .ig-f{display:flex;align-items:center;gap:0;height:54px;border-radius:16px;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.16);padding:0 14px;transition:box-shadow .2s}\
#mfp-ig .ig-f:focus-within{box-shadow:inset 0 0 0 2px #d62976,0 0 24px rgba(214,41,118,.35)}\
#mfp-ig .ig-f.bad{box-shadow:inset 0 0 0 2px #ff4d6d;animation:mfpIgShake .35s}\
#mfp-ig .ig-f span{font:700 18px/1 Outfit,system-ui,sans-serif;color:#b9b3d6;margin-right:2px}\
#mfp-ig .ig-f input{flex:1;min-width:0;height:100%;border:0;outline:0;background:none;color:#fff;font:600 17px/1 Outfit,system-ui,sans-serif;padding:0;margin:0;-webkit-appearance:none;appearance:none;box-shadow:none}\
#mfp-ig .ig-f input::placeholder{color:rgba(255,255,255,.35)}\
#mfp-ig .ig-err{min-height:18px;margin:8px 2px 0;font:600 12.5px/1.35 Outfit,system-ui,sans-serif;color:#ff8da1;text-align:left}\
#mfp-ig .ig-go{width:100%;height:54px;margin-top:8px;border:0;border-radius:16px;cursor:pointer;font:800 17px/1 Outfit,system-ui,sans-serif;color:#fff;background:linear-gradient(90deg,#fa7e1e,#d62976,#962fbf);box-shadow:0 10px 28px rgba(214,41,118,.4);transition:transform .15s,filter .15s}\
#mfp-ig .ig-go:active{transform:scale(.98)}\
#mfp-ig .ig-go:hover{filter:brightness(1.08)}\
#mfp-ig .ig-n{margin:14px 0 0;font:500 11.5px/1.45 Outfit,system-ui,sans-serif;color:#9a93ba}\
#mfp-ig .ig-x{display:none;position:absolute;top:12px;right:12px;width:34px;height:34px;border:0;border-radius:50%;background:rgba(255,255,255,.08);color:#fff;font-size:15px;cursor:pointer}\
#mfp-ig.edit .ig-x{display:block}\
html.mfp-igo,html.mfp-igo body{overflow:hidden!important}\
html.mfp-igo #mfp-dchip,html.mfp-igo button.mfp-cpb,html.mfp-igo #mfp-bar{display:none!important}\
@keyframes mfpIgFade{from{opacity:0}}\
@keyframes mfpIgUp{from{opacity:0;transform:translateY(24px) scale(.96)}}\
@keyframes mfpIgShake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}\
#mfp-stage{background-color:#05040d}\
#mfp-stage::before{content:"";position:absolute;inset:-220px 0;background:#000;opacity:0;transition:opacity .6s;pointer-events:none;z-index:1}\
#mfp-stage.dark::before{opacity:.94}\
#mfp-fx{z-index:2}#mfp-stage .sc{z-index:3}#mfp-stage .sw{z-index:4}#mfp-stage .flash{z-index:5}#mfp-stage .skip{z-index:6}\
#mfp-stage .po{position:relative;display:grid;place-items:center}\
#mfp-stage .po::before{content:"";position:absolute;left:50%;top:50%;width:160vmax;height:160vmax;margin:-80vmax 0 0 -80vmax;background:repeating-conic-gradient(color-mix(in srgb,var(--glow) 55%,transparent) 0 4deg,transparent 4deg 18deg);-webkit-mask:radial-gradient(circle,#000 3%,transparent 36%);mask:radial-gradient(circle,#000 3%,transparent 36%);opacity:calc(var(--g,0)*.9);scale:calc(.3 + var(--g,0)*.9);animation:mfpSpin 7s linear infinite;pointer-events:none;transition:opacity .4s,scale .4s}\
#mfp-stage .po.torn::before{opacity:1;scale:1.5}\
#mfp-stage .pw{position:relative;z-index:1;animation:mfpDrop .75s cubic-bezier(.2,1.35,.4,1) both;transition:transform .25s}\
@keyframes mfpDrop{0%{transform:translateY(-110vh) rotate(-14deg)}100%{transform:none}}\
#mfp-stage .pi{position:relative;cursor:pointer;animation:mfpIdle 2.8s ease-in-out .75s infinite}\
@keyframes mfpIdle{50%{transform:translateY(-12px) rotate(1.2deg)}}\
#mfp-stage .po.charge .pw{transform:scale(calc(1 + var(--g,0)*.14))}\
#mfp-stage .po.charge .pi{animation:mfpRumble .09s linear infinite}\
@keyframes mfpRumble{0%{transform:translate(calc(var(--g,0)*-6px),calc(var(--g,0)*3px)) rotate(calc(var(--g,0)*-2.5deg))}50%{transform:translate(calc(var(--g,0)*6px),calc(var(--g,0)*-3px)) rotate(calc(var(--g,0)*2.5deg))}100%{transform:none}}\
#mfp-stage .po .pack{filter:brightness(calc(1 + var(--g,0)*.7)) drop-shadow(0 0 calc(var(--g,0)*80px) var(--glow));transition:none}\
#mfp-stage .crk{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:var(--g,0);filter:drop-shadow(0 0 4px #fff) drop-shadow(0 0 12px var(--glow))}\
#mfp-stage .crk path{fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke;stroke-dasharray:100;stroke-dashoffset:calc(100px - var(--g,0)*100px)}\
#mfp-stage .tear{display:grid}#mfp-stage .half{grid-area:1/1}\
#mfp-stage .half.t{clip-path:polygon(0 0,100% 0,100% 46%,82% 50%,63% 44%,41% 52%,20% 46%,0 51%);animation:mfpTT .85s cubic-bezier(.5,0,.75,0) forwards}\
#mfp-stage .half.b{clip-path:polygon(0 51%,20% 46%,41% 52%,63% 44%,82% 50%,100% 46%,100% 100%,0 100%);animation:mfpTB .85s cubic-bezier(.5,0,.75,0) forwards}\
@keyframes mfpTT{0%{transform:none}15%{transform:translateY(-14px) rotate(-3deg)}100%{transform:translate(-10vw,-80vh) rotate(-32deg);opacity:0}}\
@keyframes mfpTB{0%{transform:none}15%{transform:translateY(14px) rotate(2deg)}100%{transform:translate(8vw,80vh) rotate(24deg);opacity:0}}\
#mfp-stage .lc{position:absolute;left:50%;top:-100vh;bottom:-100vh;width:180px;margin-left:-90px;background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--glow) 75%,transparent) 30%,#fff 50%,color-mix(in srgb,var(--glow) 75%,transparent) 70%,transparent);filter:blur(5px);transform:scaleX(0);animation:mfpCol 1.3s cubic-bezier(.2,.9,.3,1) forwards;pointer-events:none;z-index:2}\
@keyframes mfpCol{0%{transform:scaleX(0);opacity:1}14%{transform:scaleX(1.25);opacity:1}60%{transform:scaleX(.45);opacity:.9}100%{transform:scaleX(.1);opacity:0}}\
.mfp .sc.quake{animation:mfpQuake .55s cubic-bezier(.36,.07,.19,.97)}\
@keyframes mfpQuake{10%,90%{transform:translate(calc(var(--q,6px)*-.3),0)}20%,80%{transform:translate(calc(var(--q,6px)*.6),calc(var(--q,6px)*.3))}30%,50%,70%{transform:translate(calc(var(--q,6px)*-1),calc(var(--q,6px)*-.4))}40%,60%{transform:translate(var(--q,6px),calc(var(--q,6px)*.4))}}\
.mfp .sc.glitch{animation:mfpGlitch .55s steps(1) 1}\
@keyframes mfpGlitch{0%{transform:translate(-8px,2px);filter:hue-rotate(60deg) saturate(2)}20%{transform:translate(7px,-3px);filter:hue-rotate(-50deg) contrast(1.6)}40%{transform:translate(-4px,-1px) skewX(6deg);filter:invert(.15)}60%{transform:translate(5px,3px);filter:hue-rotate(120deg)}80%{transform:translate(-2px,0) skewX(-4deg);filter:none}100%{transform:none;filter:none}}\
.mfp .rv{position:relative}\
.mfp .rv .rays{position:absolute;left:50%;top:40%;width:150vmax;height:150vmax;margin:-75vmax 0 0 -75vmax;background:repeating-conic-gradient(color-mix(in srgb,var(--glow) 42%,transparent) 0 5deg,transparent 5deg 20deg);-webkit-mask:radial-gradient(circle,#000 3%,transparent 40%);mask:radial-gradient(circle,#000 3%,transparent 40%);animation:mfpSpin 16s linear infinite;opacity:.3;pointer-events:none;z-index:-1}\
.mfp .rv.l1 .rays{opacity:.45}.mfp .rv.l2 .rays,.mfp .rv.l3 .rays{opacity:.65;animation-duration:11s}.mfp .rv.l4 .rays,.mfp .rv.l5 .rays,.mfp .rv.l6 .rays{opacity:1;animation-duration:7s}\
.mfp .rv .rings{position:absolute;left:50%;top:40%;width:0;height:0;z-index:-1;pointer-events:none;perspective:900px}\
.mfp .rv .rings i{position:absolute;left:0;top:0;width:min(92vw,540px);aspect-ratio:1;translate:-50% -50%;border-radius:50%;border:3px dashed var(--glow);box-shadow:0 0 30px color-mix(in srgb,var(--glow) 60%,transparent),inset 0 0 30px color-mix(in srgb,var(--glow) 60%,transparent);opacity:.7;animation:mfpRing1 6s linear infinite}\
.mfp .rv .rings i+i{width:min(72vw,410px);border-style:dotted;animation:mfpRing2 4s linear infinite;opacity:.55}\
@keyframes mfpRing1{from{transform:rotateX(74deg) rotateZ(0)}to{transform:rotateX(74deg) rotateZ(360deg)}}\
@keyframes mfpRing2{from{transform:rotateX(66deg) rotateY(16deg) rotateZ(360deg)}to{transform:rotateX(66deg) rotateY(16deg) rotateZ(0)}}\
.mfp .flip{perspective:1200px}\
.mfp .fi{display:grid;transform-style:preserve-3d;transform:translateY(45vh) scale(.12)}\
.mfp .fi>*{grid-area:1/1;-webkit-backface-visibility:hidden;backface-visibility:hidden}\
.mfp .fi .ff{transform:rotateY(180deg)}\
.mfp .fi .fb2{transform:rotateY(180deg)}\
.mfp .fi:not(.flip):not(.done) .ff{visibility:hidden}\
.mfp .fi.flip .ff{animation:mfpFfIn .75s linear both}\
.mfp .fi.flip .fb2,.mfp .fi.done .fb2,.mfp .fi.done .fb{visibility:hidden}\
.mfp .fi.flip .fb{animation:mfpFbOut .75s linear both}\
@keyframes mfpFfIn{0%,32%{visibility:hidden}33%,100%{visibility:visible}}\
@keyframes mfpFbOut{0%,32%{visibility:visible}33%,100%{visibility:hidden}}\
.mfp .fi.up{animation:mfpUpC var(--ud,.9s) cubic-bezier(.16,.9,.3,1) forwards}\
@keyframes mfpUpC{0%{transform:translateY(45vh) scale(.12) rotateY(0)}100%{transform:translateY(0) scale(1) rotateY(720deg)}}\
.mfp .fi.held{transform:rotateY(720deg)}\
.mfp .fi.pulse{animation:mfpPulseC .42s ease-out}\
@keyframes mfpPulseC{0%{transform:rotateY(720deg) scale(1)}35%{transform:rotateY(720deg) scale(1.09)}100%{transform:rotateY(720deg) scale(1)}}\
.mfp .fi.pulse .fb{animation:mfpFbP .42s ease-out}\
@keyframes mfpFbP{35%{filter:brightness(1.9)}}\
.mfp .fi.flip{animation:mfpFlipC .75s cubic-bezier(.2,1.25,.4,1) forwards}\
@keyframes mfpFlipC{0%{transform:rotateY(720deg) scale(1)}45%{transform:rotateY(840deg) scale(1.14)}100%{transform:rotateY(900deg) scale(1)}}\
.mfp .fi.done{transform:rotateY(180deg)}\
.mfp .fb{width:var(--cw);aspect-ratio:2/3;padding:calc(var(--cw)*.035);clip-path:polygon(14% 0,86% 0,100% 6%,100% 88%,50% 100%,0 88%,0 6%);background:linear-gradient(160deg,color-mix(in srgb,var(--glow) 70%,#fff),color-mix(in srgb,var(--glow) 55%,#000) 50%,color-mix(in srgb,var(--glow) 80%,#fff));filter:drop-shadow(0 0 20px var(--glow))}\
.mfp .fbi{width:100%;height:100%;clip-path:polygon(14% 0,86% 0,100% 6%,100% 88%,50% 100%,0 88%,0 6%);background:radial-gradient(circle at 50% 38%,color-mix(in srgb,var(--glow) 50%,#1a0f3d),#08061a 72%);display:grid;place-items:center;position:relative;overflow:hidden}\
.mfp .fbi::before{content:"";position:absolute;inset:-20%;background:repeating-conic-gradient(from 0deg at 50% 40%,rgba(255,255,255,.08) 0 8deg,transparent 8deg 24deg);animation:mfpSpin 10s linear infinite}\
.mfp .fbi::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.45) 50%,transparent 65%);background-size:300% 100%;animation:mfpSh2 1.8s ease-in-out infinite}\
.mfp .fbi b{position:relative;font:700 calc(var(--cw)*.105*var(--tz,1))/1.05 var(--fd);letter-spacing:.1em;text-align:center;color:#fff;text-shadow:0 0 18px var(--glow),0 0 4px var(--glow)}\
.mfp .fi.done .ff{filter:drop-shadow(0 0 26px var(--glow))}\
.mfp .rv.l5 .fi.done .ff,.mfp .rv.l6 .fi.done .ff{animation:mfpAura 1.1s ease-in-out infinite}\
@keyframes mfpAura{0%,100%{filter:drop-shadow(0 0 22px var(--glow))}50%{filter:drop-shadow(0 0 60px var(--glow)) drop-shadow(0 0 8px #fff)}}\
.mfp .rv .win,.mfp .rv .mfp-see{opacity:0;transform:translateY(14px);transition:opacity .45s,transform .45s;pointer-events:none}\
.mfp .rv.shown .win,.mfp .rv.shown .mfp-see{opacity:1;transform:none;pointer-events:auto}\
.mfp .rv.shown .mfp-see{transition-delay:.15s}\
.mfp .rv.l4 .win,.mfp .rv.l5 .win,.mfp .rv.l6 .win{font-size:clamp(26px,6vw,40px);text-shadow:0 0 24px var(--glow)}\
.mfp .wo{position:relative}\
.mfp .wo .streak{position:absolute;left:-60vw;right:-60vw;top:50%;height:4px;background:linear-gradient(90deg,transparent,var(--glow),#fff,var(--glow),transparent);box-shadow:0 0 24px var(--glow);animation:mfpStreak .75s ease-out forwards;pointer-events:none}\
@keyframes mfpStreak{0%{transform:scaleX(0);opacity:1}100%{transform:scaleX(1);opacity:0}}\
.mfp .card.fr .c-fbx{position:absolute;left:20%;width:70%;aspect-ratio:1;top:calc(var(--line) - 70% * var(--ar));background-repeat:no-repeat;pointer-events:none;-webkit-mask-image:linear-gradient(#000 84%,transparent 100%);mask-image:linear-gradient(#000 84%,transparent 100%)}\
.mfp .os-face .c-fbx{position:absolute;left:4%;right:4%;bottom:0;aspect-ratio:1;background-repeat:no-repeat;-webkit-mask-image:linear-gradient(#000 84%,transparent 100%);mask-image:linear-gradient(#000 84%,transparent 100%)}\
.mfp .card.fr .c-fw{display:block}\
.mfp .c-fw img{display:block;width:100%;height:auto}\
.mfp .c-fw i{position:absolute;width:12.5%;aspect-ratio:1;transform:translate(-50%,-50%);pointer-events:none}\
.mfp .pack.silv{background:linear-gradient(155deg,#f7f9fc 0%,#c9d1dc 20%,#7f8a9b 48%,#e3e8f0 72%,#6c7586 100%);box-shadow:0 30px 60px -20px rgba(0,0,0,.8),0 0 0 2px #f3f6fb inset}\
.mfp .pack.silv .lab{color:#232a36}.mfp .pack.silv .lab em{background:#232a36;color:#e6ebf2}\
.mfp .pack.bron{background:linear-gradient(155deg,#f6c99d 0%,#c98445 20%,#7d4519 48%,#dda36a 72%,#5f3213 100%);box-shadow:0 30px 60px -20px rgba(0,0,0,.8),0 0 0 2px #f3c08f inset}\
.mfp .pack.bron .lab{color:#2e1606}.mfp .pack.bron .lab em{background:#2e1606;color:#f0b27a}\
.mfp .pk .pack:not(.img){--w:min(40vw,150px)}\
.mfp .c-fl .c-fli{display:block;width:calc(var(--cw)*.12);height:auto;margin:0 auto;border-radius:2px}\
@media (prefers-reduced-motion:reduce){.mfp *,.mfp *::before,.mfp *::after{animation:none!important;transition:none!important}}';

// ---------- helpers ----------
function $(id){return document.getElementById(id)}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function money(n){var m=Math.round(n*1000);return m%10?(m/10)+'p':'£'+(m/1000).toFixed(2)}
function pulled(p){return Math.round(p*(1-DISC)*100)/100}
// ---------- stats: events are queued on the device and sent in batches (every ~15 s, 10 packs, or when the page closes)
var QK='mfp_q'+(LIVE?'':'t'),Q=[];try{Q=JSON.parse(LS(QK)||'[]')||[]}catch(e){Q=[]}
function track(o){if(!CFG.STATS)return;var e=null,at=Date.now();
 if(o.t==='open')e={t:'o',at:at,k:o.pack,c:o.cards,x:o.tok||''};else if(o.t==='add')e={t:'a',at:at,n:o.n,v:o.v};else if(o.t==='name')e={t:'n',at:at};
 if(!e)return;Q.push(e);if(Q.length>80)Q=Q.slice(-80);LS(QK,JSON.stringify(Q));
 if(o.t!=='open'||Q.length>=10||e.x)flushQ()}
var qBusy=0;function flushQ(beacon){if(!CFG.STATS||!Q.length)return;var me=lbMe(),ev=Q.slice(0,40),body=JSON.stringify({t:'b',test:!LIVE,p:me.pid,n:me.name||'',e:ev});
 function sent(){Q=Q.slice(ev.length);LS(QK,JSON.stringify(Q))}
 if(beacon){try{if(navigator.sendBeacon&&navigator.sendBeacon(CFG.STATS,new Blob([body],{type:'text/plain;charset=utf-8'}))){sent();return}}catch(e){}}
 if(qBusy)return;qBusy=1;
 fetch(CFG.STATS,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:body,keepalive:body.length<60000}).then(sent,function(){}).then(function(){qBusy=0})}
function fetchT(u,ms,o){var ac=window.AbortController?new AbortController():null,t=setTimeout(function(){if(ac)ac.abort()},ms);o=o||{};o.cache='no-store';if(ac)o.signal=ac.signal;return fetch(u,o).then(function(r){clearTimeout(t);return r},function(e){clearTimeout(t);throw e})}
// ---------- pack tickets: one per pack, rolled and signed by the server (Store Exclusive or nothing)
var TKK='mfp_tk'+(TESTQ?'t':''),TK=[],tkP=null,TKMAX=50*60000;
function loadTK(){try{var o=JSON.parse(LS(TKK)||'null');if(o&&o.pid===lbMe().pid)TK=(o.tk||[]).filter(function(x){return Date.now()-x[1]<TKMAX})}catch(e){TK=[]}}
function saveTK(){LS(TKK,JSON.stringify({pid:lbMe().pid,tk:TK}))}
function getTK(force){if(!CFG.STATS)return Promise.resolve(null);if(tkP&&!force)return tkP;var me=lbMe();
 var p=fetchT(CFG.STATS+'?'+(!TESTQ&&!force?'':'test=1&')+'tk=1&n='+(force?1:12)+'&pid='+encodeURIComponent(me.pid)+(force?'&force='+(force==='whole'?'year':'shop'):'')+'&_='+Date.now(),8000).then(function(r){return r.json()}).then(function(d){
  if(!d||!d.tk)return null;if(force)return d.tk[0]||null;var at=Date.now();d.tk.forEach(function(x){TK.push([x||0,at])});saveTK();return null}).catch(function(){return null});
 if(!force){tkP=p;p.then(function(){tkP=null})}return p}
function takeTK(){TK=TK.filter(function(x){return Date.now()-x[1]<TKMAX});var t=TK.length?TK.shift()[0]:0;saveTK();if(TK.length<5)getTK();return t||null}
// ---------- Exclusive Pack: 25 worldwide, 1 per person, claimed on the server
var XP={left:null,mine:false,busy:0};
function xpUI(){[].forEach.call(document.querySelectorAll('#mfp .xp-l'),function(t){t.textContent=XP.left==null?'25 left':XP.left>0?XP.left+' left':'Sold out';t.classList.toggle('out',XP.left===0)});
 [].forEach.call(document.querySelectorAll('#mfp .xp-b'),function(b){var off=XP.mine||XP.left===0;b.disabled=off;b.textContent=XP.mine?'Opened \u2713':XP.left===0?'Sold out':'Open free'})}
function xpRefresh(){if(!CFG.STATS)return;fetchT(CFG.STATS+'?'+(TESTQ?'test=1&':'')+'xpl=1&pid='+encodeURIComponent(lbMe().pid)+'&_='+Date.now(),8000).then(function(r){return r.json()}).then(function(d){if(d&&typeof d.left==='number'){XP.left=d.left;XP.mine=!!d.mine;xpUI()}}).catch(function(){})}
function xpOpen(pk){if(XP.busy||busy)return;if(XP.mine){toast('You\'ve already opened your Exclusive Pack. It\'s 1 per person.');return}if(XP.left===0){toast('Sold out. All 25 Exclusive Packs have been opened.');return}
 XP.busy=1;toast('Claiming your Exclusive Pack\u2026');
 fetchT(CFG.STATS+'?'+(TESTQ?'test=1&':'')+'xp=1&pid='+encodeURIComponent(lbMe().pid)+'&_='+Date.now(),12000).then(function(r){return r.json()}).then(function(d){XP.busy=0;if(!d)throw 0;if(typeof d.left==='number')XP.left=d.left;
  if(d.ok&&d.tk){XP.mine=true;xpUI();open.ft=d.tk;open(pk);return}
  if(d.mine)XP.mine=true;xpUI();toast(d.mine?'You\'ve already opened your Exclusive Pack. It\'s 1 per person.':d.sold||d.nostock?'Sold out. All 25 Exclusive Packs have been opened.':'Busy right now, try again in a few seconds.')}).catch(function(){XP.busy=0;toast('Couldn\'t reach the server. Try again.')})}
// ---------- pull codes: each card added to the basket gets a server-checked code, so the order can be verified
var SGQ=[],SGT=0;function signPull(c,label,pr){return new Promise(function(res){SGQ.push({c:[label,c.p[1],c.sp?'sp':c.promo?'pr':(c.lo?'lo':'g'),c.set&&c.set.id||'',pr],res:res});clearTimeout(SGT);SGT=setTimeout(sendSign,60)})}
function sendSign(){var q=SGQ.splice(0,9);if(!q.length)return;if(SGQ.length)setTimeout(sendSign,0);if(!CFG.STATS){q.forEach(function(x){x.res('')});return}
 fetchT(CFG.STATS+'?'+(TESTQ?'test=1&':'')+'sg=1&pid='+encodeURIComponent(lbMe().pid)+'&cs='+encodeURIComponent(JSON.stringify(q.map(function(x){return x.c})))+'&_='+Date.now(),7000).then(function(r){return r.json()}).then(function(d){q.forEach(function(x,i){var v=d&&d.ok&&d.c&&d.c[i];x.res(v&&v.code||'')})}).catch(function(){q.forEach(function(x){x.res('')})})}
var STATS=null;
var cdnDown=0;function statGet(qs,o){var direct=function(){return fetch(CFG.STATS+'?'+qs,o)};if(!CFG.STATSC||Date.now()<cdnDown)return direct();
 return fetch(CFG.STATSC+'?'+qs,o).then(function(r){if(!r.ok)throw 0;return r},function(e){if(o&&o.signal&&o.signal.aborted)throw e;throw 0}).catch(function(e){if(e!==0)throw e;cdnDown=Date.now()+600000;return direct()})}
var statBusy=0;function loadStats(){if(!CFG.STATS||document.visibilityState==='hidden')return;if(statBusy&&Date.now()-statBusy<12000)return;statBusy=Date.now();var ac=window.AbortController?new AbortController():null,to=setTimeout(function(){if(ac)ac.abort()},10000);statGet((TESTQ?'test=1&':'')+'_='+Date.now(),{cache:'no-store',signal:ac?ac.signal:undefined}).then(function(r){return r.json()}).then(function(d){clearTimeout(to);statBusy=0;if(d&&typeof d.packs==='number'){STATS=d;statAt=Date.now();renderStats(true);updAgo()}}).catch(function(){clearTimeout(to);statBusy=0})}
function bumpStats(cards){if(!STATS)STATS={packs:0,cards:0,value:0,walkouts:0,untradeables:0,promos:0,added:0};STATS.packs++;cards.forEach(function(c){if(c.shop){STATS.ex=STATS.ex||{};STATS.ex[c.shop.id]=(+STATS.ex[c.shop.id]||0)+1}});cards.forEach(function(c){if(!c.p)return;STATS.cards++;STATS.value+=priceOf(c);if(c.p[1]>=91)STATS.walkouts++;if(c.sp)STATS.untradeables++;if(c.promo)STATS.promos++});renderStats(false)}
function cnt(el,to,money){if(!el)return;var from=+(el.dataset.v||0);el.dataset.v=to;if(from===to){el.textContent=money?'£'+Math.round(to).toLocaleString():to.toLocaleString();return}var t0=performance.now(),id=(el._cn=(el._cn||0)+1);(function f(t){if(el._cn!==id)return;var k=Math.max(0,Math.min(1,(t-t0)/1200)),v=from+(to-from)*(1-Math.pow(1-k,3));el.textContent=money?'£'+Math.round(v).toLocaleString():Math.round(v).toLocaleString();if(k<1)requestAnimationFrame(f)})(t0)}
var VER='5.1',statAt=0;
function osIcon(k){var fr=function(f,c){return '<i class="fr'+(c?' '+c:'')+'" style="background-image:url('+BASE+f+')"></i>'};
 if(k==='packs')return '<div class="os-i os-pk">'+PACKS.filter(function(pk){return pk.img}).map(function(pk,i){return '<span'+(i===2?' class="on"':'')+' style="background-image:url('+BASE+pk.img+')"></span>'}).join('')+'</div>';
 if(k==='cards')return '<div class="os-i os-fan">'+fr('card-goldr.webp')+fr('card-goldr.webp')+fr('card-goldr.webp')+'</div>';
 if(k==='walkouts')return '<div class="os-i os-wo"><i class="ray"></i>'+fr('card-goldr.webp')+'</div>';
 if(k==='untradeables')return '<div class="os-i" style="--gl:rgba(168,85,247,.6)">'+fr('card-potm.webp','bob')+'</div>';
 if(k==='promos')return '<div class="os-i" style="--gl:rgba(56,189,248,.5)">'+fr('card-totw.webp','bob')+'</div>';
 var G='<defs><linearGradient id="og'+k+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".5" stop-color="#ffcc4d"/><stop offset="1" stop-color="#e08a00"/></linearGradient></defs>',F='url(#og'+k+')';
 if(k==='value')return '<div class="os-i os-coin"><svg viewBox="0 0 64 64">'+G+'<circle cx="32" cy="32" r="27" fill="'+F+'"/><circle cx="32" cy="32" r="21" fill="none" stroke="#9a5d00" stroke-opacity=".45" stroke-width="2.5"/><text x="32" y="42" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="27" fill="#7a4500">£</text></svg></div>';
 if(k==='added')return '<div class="os-i" style="--gl:rgba(43,255,136,.4)"><svg viewBox="0 0 64 64">'+G+'<path d="M8 14h8l6 28h28l6-20H19" fill="none" stroke="'+F+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="25" cy="51" r="4.5" fill="'+F+'"/><circle cx="46" cy="51" r="4.5" fill="'+F+'"/><circle cx="48" cy="16" r="11" fill="#2bff88"/><path d="M43 16l4 4 7-8" fill="none" stroke="#0b2a17" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>';
 return '<div class="os-i"><svg viewBox="0 0 64 64">'+G+'<rect x="10" y="34" width="10" height="20" rx="3" fill="'+F+'" opacity=".6"/><rect x="27" y="22" width="10" height="32" rx="3" fill="'+F+'" opacity=".8"/><rect x="44" y="12" width="10" height="42" rx="3" fill="'+F+'"/><path d="M10 26l17-10 10 5 17-12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div>'}
function faceFor(n,r){var i,c;for(i=0;i<PROMO.length;i++){c=PROMO[i];if(c[0]===n&&c[1]===r&&c[7])return c[7]}for(i=0;i<SPC.length;i++){c=SPC[i].p;if(c&&c[0]===n&&c[1]===r&&c[6])return c[6]}if(typeof SETS!=='undefined')for(i=0;i<SETS.length;i++){var cs=SETS[i].cards||[];for(var j=0;j<cs.length;j++){c=cs[j]&&cs[j].p;if(c&&c[0]===n&&c[1]===r&&typeof c[6]==='string'&&/^[pnr]/.test(c[6]))return c[6]}}if(DATA)for(i=0;i<DATA.length;i++){c=DATA[i];if(c[0]===n&&c[1]===r&&c[8])return 'n'+c[8]}return ''}
function setFace(r,k,o){var el=r.querySelector('[data-f='+k+']');if(!el)return;var key=o?o.n+'|'+o.r:'';if(el.dataset.key===key)return;el.dataset.key=key;var f=o?faceFor(o.n,o.r):'';var fh=f?faceHead(f):'';el.innerHTML=fh?fh.replace('c-fimg hs','hs').replace('c-fimg',''):SIL('#a78bfa',.9);var im=el.querySelector('img');if(im){im.onerror=function(){el.innerHTML=SIL('#a78bfa',.9)}}}
function cyclePk(){var r=document.querySelector('.mfp .os-pk');if(!r)return;var a=r.children,i=0;for(;i<a.length;i++)if(a[i].classList.contains('on'))break;if(a[i])a[i].classList.remove('on');a[(i+1)%a.length].classList.add('on')}
function updAgo(){var u=document.querySelector('.mfp [data-k=upd]');if(!u)return;var t=statAt?Math.round((Date.now()-statAt)/1000):-1;u.textContent=(t<0?'Connecting…':'Live · updated '+(t<3?'just now':t+'s ago'))+(PREVIEW?' · v'+VER:'')}
function renderEx(){[].forEach.call(document.querySelectorAll('.mfp .xw'),function(el){var x=SHOP.filter(function(z){return z.id===el.dataset.x})[0];if(!x)return;var n=Math.min(exCount(x.id),x.lim),left=x.lim-n;el.querySelector('.xcn').textContent=n+' / '+x.lim+' packed';el.querySelector('.xbar i').style.width=(n/x.lim*100)+'%';el.classList.toggle('out',left<=0);el.querySelector('.xleft').textContent=left<=0?'All packed':left+' left';el.querySelector('.xbn-n').textContent=n;el.querySelector('.xbl-l').textContent=left})}
var feedKey='';function agoT(iso){var s=Math.max(0,(Date.now()-Date.parse(iso))/1000);return s<60?'just now':s<3600?Math.floor(s/60)+'m ago':s<86400?Math.floor(s/3600)+'h ago':Math.floor(s/86400)+'d ago'}
function renderFeed(f){var t=document.querySelector('.mfp [data-k=feed]');if(!t)return;f=(f||[]).filter(function(x){return x&&x[0]}).slice(0,12);var key=f.map(function(x){return x[3]+'|'+x[0]}).join(',');if(key===feedKey&&Date.now()-(+t.dataset.at||0)<60000)return;var old=feedKey;feedKey=key;t.dataset.at=Date.now();
 if(!f.length){t.classList.remove('run');t.innerHTML='<span class="pf-e">Waiting for the first big pull…</span>';return}
 var one=f.map(function(x){var fc=faceFor(x[0],x[1]),fh=fc&&fc[0]==='n'?faceHead(fc):'',nw=old&&old.indexOf(x[3]+'|'+x[0])<0;return '<span class="pf-i'+(nw?' nw':'')+(x[1]>=91?' wk':'')+'"><i class="pf-f">'+fh+'</i><span><b>'+esc(x[4]||'Someone')+'</b> packed <b class="pf-c">'+esc(x[0])+' '+x[1]+'</b></span><small>'+(x[2]&&x[2]!=='Gold'?esc(x[2])+' · ':'')+agoT(x[3])+'</small></span>'}).join('');
 if(f.length<3){t.classList.remove('run');t.innerHTML=one;[].forEach.call(t.querySelectorAll('img'),function(im){im.onerror=function(){im.remove()}});return}t.innerHTML=one+'<span class="pf-dup" aria-hidden="true">'+one+'</span>';t.style.setProperty('--d',Math.max(18,f.length*6)+'s');t.classList.add('run');
 [].forEach.call(t.querySelectorAll('img'),function(im){im.onerror=function(){im.remove()}})}
function renderStats(anim){renderEx();var r=document.querySelector('.mfp .ost');if(!r||!STATS)return;var d=STATS;renderFeed(d.feed);
 ['packs','cards','walkouts','untradeables','promos','added'].forEach(function(k){cnt(r.querySelector('[data-k='+k+']'),d[k]||0,false)});cnt(r.querySelector('[data-k=value]'),d.value||0,true);var av=r.querySelector('[data-k=avg]');if(av)av.textContent='£'+(d.packs?(d.value/d.packs):0).toFixed(2);
 r.querySelector('[data-k=top]').innerHTML=d.top?'<b>'+esc(d.top.n)+' '+d.top.r+'</b><small>'+esc(d.top.s)+' · packed '+d.top.c.toLocaleString()+(d.top.c===1?' time':' times')+'</small>':'<b>Waiting for packs</b><small>Open one to start the count</small>';
 setFace(r,'top',d.top);setFace(r,'best',d.best);r.querySelector('[data-k=best]').innerHTML=d.best?'<b>'+esc(d.best.n)+' '+d.best.r+'</b><small>'+esc(d.best.s)+'</small>':'<b>Waiting for packs</b><small>Will it be yours?</small>'}
function priceOf(c){if(c.sp)return SP.price;if(c.promo){var k=c.set.id;return k==='icons'||k==='futicon'||k==='tsi'||k==='bmi'||k==='wwi'?2:k==='hero'||k==='otw'||k==='ush'||k==='bmh'||c.p[1]>=88?1:.35}return tierOf(c.p[1]).price}
function tierOf(r){if(r<65)return BRZ;if(r<75)return SLV;for(var i=0;i<TIERS.length;i++)if(r>=TIERS[i].min&&r<=TIERS[i].max)return TIERS[i];return TIERS[TIERS.length-1]}
function tzProbe(){try{var s=document.createElement('span');s.style.cssText='position:absolute;left:-9999px;top:0;visibility:hidden;font-size:100px;line-height:1';s.textContent='x';(document.body||document.documentElement).appendChild(s);var r=parseFloat(getComputedStyle(s).fontSize)/100;s.remove();var de=document.documentElement;if(r>1.01&&r<4)de.style.setProperty('--tz',(1/r).toFixed(4));else de.style.removeProperty('--tz')}catch(e){}}
tzProbe();addEventListener('resize',tzProbe);
var DATA=null,PROMO=[],NAT=[],POOLS={},sound=true,busy=false,skip=false,actx=null,inBasket=0,basketVal=0;

// ---------- sound ----------
var SIL_WAV='data:audio/wav;base64,UklGRvQHAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YdAHAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==',silEl=null;
var audT=0;function audioSleep(){clearTimeout(audT);try{if(silEl){silEl.pause();silEl.removeAttribute('src');silEl.load();silEl=null}}catch(e){}try{if(actx&&actx.state==='running')actx.suspend()}catch(e){}try{if(navigator.mediaSession){navigator.mediaSession.metadata=null;navigator.mediaSession.playbackState='none'}}catch(e){}try{if(navigator.audioSession)navigator.audioSession.type='auto'}catch(e){}}
function audioIdle(){clearTimeout(audT);audT=setTimeout(function(){if(busy)audioIdle();else audioSleep()},15000)}
function mfpGone(){var r=document.getElementById('mfp');return !r||!document.body.contains(r)||!document.documentElement.classList.contains('mfp-page')}
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')audioSleep()});addEventListener('pagehide',audioSleep);addEventListener('blur',function(){if(!busy)audioSleep()});setInterval(function(){if(mfpGone()&&(silEl||(actx&&actx.state==='running')))audioSleep()},1500);
function unlockAudio(){if(mfpGone())return;audioIdle();try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}try{if(!navigator.audioSession&&!silEl){silEl=new Audio(SIL_WAV);silEl.loop=true;silEl.setAttribute('playsinline','');silEl.volume=1}var pr=silEl.play();if(pr&&pr.catch)pr.catch(function(){})}catch(e){}try{actx=actx||new(window.AudioContext||window.webkitAudioContext)();if(actx.state!=='running')actx.resume();var b=actx.createBuffer(1,1,22050),sr=actx.createBufferSource();sr.buffer=b;sr.connect(actx.destination);sr.start(0)}catch(e){}}
['touchstart','pointerdown','click','keydown'].forEach(function(t){document.addEventListener(t,function(){if(sound)unlockAudio()},{passive:true,capture:true})});
function ac(){if(!sound||mfpGone())return null;audioIdle();try{if(navigator.audioSession&&navigator.audioSession.type!=='playback')navigator.audioSession.type='playback'}catch(e){}try{actx=actx||new(window.AudioContext||window.webkitAudioContext)();if(actx.state!=='running')actx.resume();return actx}catch(e){return null}}
function noise(a,d){var b=a.createBuffer(1,a.sampleRate*d,a.sampleRate),x=b.getChannelData(0);for(var i=0;i<x.length;i++)x[i]=Math.random()*2-1;var s=a.createBufferSource();s.buffer=b;return s}
function whoosh(d){var a=ac();if(!a)return;d=d||1.2;var n=noise(a,d),f=a.createBiquadFilter(),g=a.createGain(),t=a.currentTime;f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(300,t);f.frequency.exponentialRampToValueAtTime(4000,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.5,t+d*.8);g.gain.exponentialRampToValueAtTime(.0001,t+d);n.connect(f).connect(g).connect(a.destination);n.start(t);n.stop(t+d)}
function boom(big){var a=ac();if(!a)return;big=big||1;var t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(38,t+.5);g.gain.setValueAtTime(.9*big,t);g.gain.exponentialRampToValueAtTime(.001,t+.7);o.connect(g).connect(a.destination);o.start(t);o.stop(t+.75);var n=noise(a,.25),f=a.createBiquadFilter(),g2=a.createGain();f.type='lowpass';f.frequency.value=1800;g2.gain.setValueAtTime(.5*big,t);g2.gain.exponentialRampToValueAtTime(.001,t+.25);n.connect(f).connect(g2).connect(a.destination);n.start(t)}
function shimmer(){var a=ac();if(!a)return;var t=a.currentTime;[784,988,1175,1568,1976].forEach(function(fq,i){var o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.value=fq;g.gain.setValueAtTime(.0001,t+i*.07);g.gain.exponentialRampToValueAtTime(.18,t+i*.07+.02);g.gain.exponentialRampToValueAtTime(.0001,t+i*.07+.8);o.connect(g).connect(a.destination);o.start(t+i*.07);o.stop(t+i*.07+.85)})}
function tick(){var a=ac();if(!a)return;var t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type='square';o.frequency.value=220+Math.random()*80;g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.001,t+.05);o.connect(g).connect(a.destination);o.start(t);o.stop(t+.06)}

// ---------- art ----------
function SIL(c,op){var id='mfpg'+Math.random().toString(36).slice(2,8);return '<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+c+'" stop-opacity="'+op+'"/><stop offset="1" stop-color="'+c+'" stop-opacity="'+(op*.4)+'"/></linearGradient></defs><circle cx="50" cy="38" r="20" fill="url(#'+id+')"/><path d="M12 100c2-22 18-34 38-34s36 12 38 34z" fill="url(#'+id+')"/></svg>'}
var ICON={packs:'<rect x="22" y="30" width="40" height="56" rx="6" fill="currentColor" opacity=".45" transform="rotate(-12 42 58)"/><rect x="38" y="22" width="40" height="56" rx="6" fill="currentColor" opacity=".7" transform="rotate(8 58 50)"/><rect x="30" y="18" width="40" height="58" rx="6" fill="currentColor"/><path d="M38 40h24M38 50h24" stroke="#000" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/>',
 coin:'<circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" stroke-width="8"/><circle cx="50" cy="50" r="27" fill="currentColor" opacity=".25"/><path d="M58 36c-3-4-8-5-12-4-6 1-8 6-7 11l3 16M34 52h20M36 66h28" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>',
 trade:'<path d="M20 38h52l-12-12M80 62H28l12 12" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>',
 pct:'<circle cx="30" cy="30" r="11" fill="none" stroke="currentColor" stroke-width="8"/><circle cx="70" cy="70" r="11" fill="none" stroke="currentColor" stroke-width="8"/><path d="M75 22 25 78" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>',
 star:'<path d="M50 8l12 27 29 3-22 20 7 29-26-15-26 15 7-29L9 38l29-3z" fill="currentColor"/>',
 inf:'<path d="M50 50c-10-14-18-20-27-20a20 20 0 0 0 0 40c9 0 17-6 27-20s18-20 27-20a20 20 0 0 1 0 40c-9 0-17-6-27-20z" fill="none" stroke="currentColor" stroke-width="8"/>',
 crown:'<path d="M12 74 6 26l24 18L50 14l20 30 24-18-6 48z" fill="currentColor"/><rect x="12" y="80" width="76" height="10" rx="3" fill="currentColor"/>'};
function xcHTML(x,w){if(x.s2)return '<div class="card xc xc-'+x.th+'" style="--cw:'+w+'px;--ac:'+x.col+';--dk:'+x.dk+'"><i class="xr"></i><i class="xf"></i><i class="xrays"></i><i class="xg"></i><i class="xh"></i><i class="xsh"></i>'+
 '<div class="xt">STORE EXCLUSIVE</div>'+(x.tk?'<img class="xtk" src="'+BASE+'tk-'+x.tk+'.webp" alt="" decoding="async">':'<svg class="xic" viewBox="0 0 100 100" aria-hidden="true">'+ICON[x.ic]+'</svg>')+
 '<div class="xb">'+esc(x.big)+'</div><div class="xs'+(x.sub.length>15?' lg':'')+'">'+esc(x.sub)+'</div><div class="xl">'+x.rar+' \u00b7 '+(x.lim===1?'1 OF 1':x.lim+' ONLY')+'</div></div>';
 return '<div class="card xc xc-'+x.th+(x.lv>=4?' xc-holo':'')+'" style="--cw:'+w+'px;--ac:'+x.col+'"><i class="xr"></i><i class="xf"></i>'+(x.lv>=4?'<i class="xrays"></i>':'')+'<i class="xg"></i><i class="xh"></i><i class="xsh"></i>'+
 '<div class="xt">STORE EXCLUSIVE</div><div class="xrar">'+x.rar+'</div><svg class="xic" viewBox="0 0 100 100" aria-hidden="true">'+ICON[x.ic]+'</svg><div class="xb'+(x.big==='\u221e'?' xinf':'')+'">'+esc(x.big)+'</div><div class="xs">'+esc(x.sub)+'</div><div class="xl">'+(x.lim===1?'1 OF 1':'LIMITED \u00b7 '+x.lim+' ONLY')+'</div><div class="xm">MADFUTSHOP.COM</div></div>'}
function lastName(n){var p=n.split(' ');return p.length>1&&n.length>10?p[p.length-1]:n}
var FACEURL='https://trivela.b-cdn.net/27/';
// Dynamic (kit) images are cropped to head and neck so no club crest, sponsor or kit logo is ever shown.
// Box per image: x0,y0,width,height as thousandths of the image. Images not listed show no face.
var FBOX={};'019:253,26,584,422;020:172,-26,656,474;021:189,34,523,377;022:263,30,574,414;024:253,8,554,400;025:207,14,625,451;026:207,3,656,474;027:213,18,615,444;028:289,60,513,370;029:294,38,513,370;030:279,74,513,370;031:343,63,543,392;036:204,52,523,377;037:268,77,543,392;038:203,-14,584,422;039:252,-19,656,474;040:178,45,543,392;041:253,63,543,392;042:112,-19,687,496;043:188,-7,615,444;044:167,-73,687,496;049:177,-26,666,481;050:378,23,564,407;051:243,59,543,392;052:263,12,543,392;053:278,58,615,444;054:187,10,666,481;055:147,-37,656,474;056:183,11,595,429;057:253,12,564,407;059:137,14,625,451;060:193,37,554,400;117682450:284,111,472,340;117718358:239,52,533,385;134451147:259,74,492,355;50401665:254,71,502,363;50402374:275,86,451,326;50403898:289,107,482,348;50403985:259,16,533,385;50404645:188,11,595,429;50404662:222,-47,636,459;50405513:239,67,502,363;50406346:244,81,502,363;50407849:116,-64,759,548;50408416:265,72,441,318;50409660:254,5,533,385;50410197:243,8,564,407;50410334:249,59,533,385;50410432:234,38,533,385;50411173:289,77,523,377;50411180:274,78,492,355;50411277:274,63,513,370;50411878:264,64,472,340;50413058:254,77,523,377;50413981:279,100,472,340;50414437:234,88,523,377;50414851:254,78,502,363;50417754:264,70,533,385;50418277:229,60,513,370;50418505:289,82,482,348;50418776:299,85,492,355;50508651:213,29,595,429;50514142:342,25,625,451;50519998:269,93,482,348;50520193:248,22,605,437;50521556:244,82,461,333;50522413:269,60,482,348;50524633:219,63,533,385;50526413:229,67,502,363;50529429:204,81,502,363;50531752:254,107,492,355;50535131:268,84,564,407;50536618:267,-8,646,466;50539069:264,66,533,385;50539513:258,45,543,392;50540567:239,82,492,355;50540979:197,-19,646,466;50541656:268,27,543,392;50542162:254,53,492,355;50542545:254,42,513,370;50543876:289,35,492,355;50545296:329,100,492,355;50546645:309,89,482,348;50547170:254,13,523,377;50547923:253,77,543,392;50548002:259,71,482,348;50548041:260,68,441,318;50551331:254,27,502,363;50551679:238,16,543,392;50553139:233,-6,574,414;50553489:294,93,482,348;50554313:248,26,554,400;50555358:269,74,492,355;50555496:274,96,472,340;50555799:259,103,513,370;50556019:208,22,584,422;50556849:209,38,533,385;50557157:229,85,482,348;50557344:285,101,431,311;50558003:294,49,492,355;50558451:213,30,574,414;50558541:249,-2,533,385;50558851:254,78,492,355;50558994:284,57,472,340;50559029:239,67,523,377;50561288:269,67,513,370;50561316:208,72,605,437;50561790:248,19,574,414;50562269:223,1,554,400;50562517:274,96,492,355;50563584:259,96,472,340;50564136:249,82,492,355;50564228:264,71,502,363;50565067:249,31,492,355;50565399:264,92,502,363;50565897:249,56,533,385;50566153:238,11,595,429;50566359:309,68,461,333;50566782:213,26,605,437;50567119:284,68,472,340;50567621:208,19,554,400;50568809:300,72,451,326;50569088:274,57,472,340;50569329:273,34,554,400;50569584:234,96,523,377;50569719:274,67,482,348;50569878:259,85,482,348;50570151:209,67,502,363;50570229:279,85,482,348;50570264:239,96,502,363;50570548:279,89,461,333;50570915:260,108,451,326;50571130:278,80,574,414;50571279:238,70,564,407;50571678:263,55,564,407;50572365:284,100,461,333;50572598:198,-25,595,429;50573109:269,100,472,340;50573299:223,37,543,392;50573494:197,-33,646,466;50573586:239,85,513,370;50573648:234,59,533,385;50574178:253,8,574,414;50574189:198,-43,615,444;50574555:279,49,513,370;50575052:198,-6,564,407;50575294:279,132,482,348;50575350:218,-28,564,407;50575428:214,63,513,370;50575715:208,-32,605,437;50576038:224,59,523,377;50576397:350,111,441,318;50576490:264,56,523,377;50577550:233,44,574,414;50577707:228,1,554,400;50577867:304,86,472,340;50578078:263,29,584,422;50578973:233,30,574,414;50579181:258,19,554,400;50580140:229,45,513,370;50580470:309,75,482,348;50583025:244,24,482,348;50583500:157,-70,697,503;50583602:222,-33,625,451;50584019:279,60,502,363;50584116:223,30,543,392;50584200:234,99,523,377;50584577:284,100,472,340;50585891:284,53,502,363;50586923:223,55,543,392;50586951:264,71,502,363;50588278:219,74,523,377;50588426:213,66,554,400;50588596:228,-6,564,407;50588656:182,-48,666,481;50588927:193,55,574,414;50589048:319,100,461,333;50589132:254,56,513,370;50589188:279,100,492,355;50589564:279,49,523,377;50589605:279,97,461,333;50590139:274,42,502,363;50590556:259,111,472,340;50590628:202,-19,646,466;50590753:258,4,584,422;50590762:203,70,554,400;50591047:221,-63,728,526;50591227:279,52,513,370;50591464:280,112,431,311;50592556:207,0,636,459;50593126:238,-6,554,400;50593381:161,-78,728,526;50593509:229,56,523,377;50593513:244,53,502,363;50594290:289,27,533,385;50595025:325,97,451,326;50595660:222,-15,625,451;50595905:213,-7,584,422;50595957:278,48,574,414;50596036:208,11,605,437;50596080:232,-15,646,466;50596532:212,-15,666,481;50596595:254,38,533,385;50596673:171,-67,707,511;50596683:167,-40,636,459;50596879:254,63,502,363;50596897:259,93,482,348;50596941:202,-34,677,488;50597200:305,97,451,326;50597660:299,60,513,370;50597771:244,96,523,377;50597808:264,53,502,363;50598030:233,48,554,400;50598882:243,34,543,392;50598916:314,96,472,340;50599553:259,122,482,348;50599622:254,41,533,385;50600069:280,90,441,318;50600296:269,71,502,363;50600351:254,53,502,363;50600829:299,96,482,348;50600830:259,125,492,355;50600834:234,70,533,385;50600919:238,-3,584,422;50600926:309,77,533,385;50601353:268,8,595,429;50602057:228,37,543,392;50602179:223,41,564,407;50602435:243,55,543,392;50602904:274,45,523,377;50603146:213,33,584,422;50603189:229,74,523,377;50603590:238,59,574,414;50603924:101,-56,748,540;50604371:239,20,533,385;50604747:259,59,533,385;50604825:161,-63,718,518;50605211:106,-86,759,548;50605487:264,85,492,355;50606840:244,45,523,377;50607718:259,67,492,355;50607943:304,97,461,333;50608343:274,34,533,385;50608354:253,45,543,392;50608373:269,104,472,340;50608535:285,100,451,326;50608549:163,84,584,422;50608827:238,34,543,392;50608900:274,81,533,385;50608975:233,44,554,400;50609133:269,70,523,377;50609600:294,107,472,340;50609709:208,18,595,429;50610675:218,44,564,407;50610904:203,55,564,407;50611220:238,22,574,414;50611447:193,1,574,414;50611505:259,56,533,385;67110261:259,103,533,385;67116627:147,-5,687,496;67129153:223,63,543,392;67158233:234,70,533,385;67182160:300,122,451,326;67186876:147,-48,697,503;67192245:218,22,605,437;67192374:288,-25,605,437;67193279:233,84,584,422;67229397:233,59,564,407;67230808:254,85,523,377;67261943:233,91,564,407;67308779:228,41,543,392;67310399:254,103,523,377;67316655:187,-23,677,488;67322964:146,-20,738,533;67329765:184,96,523,377;67330561:224,67,492,355;67335194:223,76,605,437;67335223:212,-4,656,474;67335759:259,132,523,377;67336110:274,81,502,363;67336134:213,65,605,437;67340311:268,40,584,422;67341275:142,-26,677,488;67343100:265,101,431,311;67349089:264,81,523,377;67349502:269,59,523,377;67349948:239,45,523,377;67351699:163,33,615,444;67351939:218,80,574,414;67352494:229,38,533,385;67352836:305,57,451,326;67354218:248,4,615,444;67355727:243,4,584,422;67356819:203,48,564,407;67359754:264,121,523,377;67361026:229,74,533,385;67363107:274,100,482,348;67363653:202,3,625,451;67364014:330,76,431,311;67365539:243,52,554,400;67368061:390,82,451,326;67370604:213,40,595,429;67371523:294,96,482,348;67371770:239,95,533,385;67373316:303,26,554,400;67373922:186,-45,718,518;67374762:151,-71,748,540;67375554:238,63,554,400;67376139:228,23,564,407;67376394:319,118,472,340;67377666:259,78,492,355;67377753:273,41,554,400;67377911:238,26,554,400;67379423:172,14,656,474;67381476:219,63,523,377;67382428:207,-30,697,503;67383910:269,99,513,370;67384056:259,67,523,377;67386042:243,69,574,414;67386507:183,-3,595,429;67388037:259,85,533,385;83957046:274,122,482,348;84098278:253,66,574,414;84114173:374,35,472,340;84117827:289,85,492,355;84122852:294,100,461,333;84125165:264,60,502,363;84134035:254,92,502,363;84137646:338,19,543,392;84137934:258,23,564,407;84138225:254,48,533,385;84144809:265,104,451,326;84151775:289,61,461,333;84161109:264,85,533,385'.split(';').forEach(function(e){var k=e.split(':'),v=k[1].split(',').map(Number);FBOX[k[0]]=v.map(function(n){return n/1000})});
// Club crests on dynamic images are covered with a soft patch in the shirt's own colour (x,y in thousandths of the image, then r,g,b).
var CREST={};'50401665:518,594,91,116,234;50402063:558,581,225,84,76;50403898:552,609,231,237,242;50403985:700,557,240,41,55;50404662:609,570,39,46,50;50405513:555,530,201,151,130;50406346:567,594,252,252,252;50407849:670,559,232,240,246;50408416:576,506,79,118,182;50409012:688,589,238,234,249;50409660:652,535,235,236,235;50410197:570,585,227,55,76;50410330:624,548,225,230,231;50410334:579,557,255,132,28;50411173:552,624,225,225,232;50411180:573,559,14,46,99;50411277:588,550,216,37,55;50411878:612,559,249,251,251;50412102:561,594,32,35,45;50413058:609,624,247,244,252;50414616:658,557,107,42,62;50414851:667,589,254,102,75;50415165:700,611,63,61,64;50416920:539,616,2,48,59;50417754:694,616,134,76,150;50418277:655,607,223,222,222;50418505:658,620,99,235,191;50418776:618,541,3,17,18;50508651:658,603,4,54,126;50514142:706,607,255,233,86;50515359:609,598,30,47,139;50519998:482,581,179,126,152;50520193:546,535,246,246,246;50521556:564,530,73,94,118;50522413:652,596,103,149,208;50526413:606,605,57,23,140;50529429:667,581,106,166,112;50536618:682,596,255,220,61;50539069:570,583,224,226,230;50539513:424,603,248,75,71;50540066:579,528,53,62,64;50540567:585,614,248,250,252;50540979:561,548,158,86,107;50542162:627,616,185,3,51;50542529:439,561,57,69,102;50543876:606,533,75,174,160;50545296:709,605,238,240,242;50546645:603,557,225,62,66;50548002:546,555,70,115,206;50548041:558,539,254,58,80;50551331:600,552,221,228,236;50551679:658,570,213,134,62;50552345:755,557,46,57,74;50553489:552,592,242,152,59;50555358:585,607,235,213,70;50555496:585,607,8,49,74;50555799:570,517,29,52,87;50556019:527,557,245,246,248;50557157:430,587,224,223,228;50557344:533,572,112,159,244;50558003:539,581,213,41,63|424,592,204,36,61;50558451:527,594,237,230,225;50558541:527,544,248,44,67;50558851:633,579,44,45,112;50558994:646,550,49,56,159;50559029:564,611,218,228,227;50560836:597,596,254,38,39;50561288:646,596,229,233,249;50561316:679,607,220,17,55;50561790:676,596,245,56,96;50562269:512,535,41,210,172;50562517:594,513,61,56,61;50562620:476,589,255,194,67;50563584:636,539,225,234,241;50563941:646,579,171,3,23;50564136:627,596,58,65,92;50564228:652,603,215,55,67;50565067:670,533,150,89,127;50565399:539,579,156,237,248;50566153:667,596,232,206,198;50566359:697,524,202,215,230;50566782:479,587,62,112,198;50567119:573,544,56,59,63;50567621:682,561,224,192,212;50568845:600,572,100,214,229;50568937:567,552,227,42,50;50569088:618,568,64,60,64;50569584:627,605,204,206,214;50569719:673,552,4,128,238;50569878:688,561,28,73,201;50570151:652,548,26,62,89;50570229:600,609,237,239,245;50570264:606,607,251,253,255;50570548:621,611,223,190,186;50570915:642,589,151,127,80;50570971:612,467,240,62,76;50571130:715,605,62,142,115;50571678:670,592,69,87,226;50571688:494,537,237,94,107;50572311:682,603,19,36,163;50572365:533,600,229,243,254;50572598:636,550,78,69,196;50572884:576,541,145,193,252;50573109:691,550,188,187,221;50573299:615,581,207,173,7;50573494:564,596,89,36,93;50573586:652,620,3,89,71;50574092:546,579,226,238,248;50574178:688,570,254,221,27;50574189:646,539,225,232,235;50574555:646,581,224,43,42;50575052:655,511,246,48,62;50575428:658,550,206,134,135;50575715:664,544,33,70,230;50576038:627,528,225,225,227;50576397:700,576,59,74,110;50576490:679,561,65,109,209;50577707:558,522,5,72,49;50578078:627,600,235,241,244;50578973:658,596,24,3,2;50579181:524,603,84,11,20;50579475:624,544,46,68,74;50580140:649,555,235,236,240;50580470:652,570,76,68,176;50583025:688,535,189,188,196;50583500:564,557,148,78,136;50583602:542,579,40,131,250;50584019:500,611,251,51,76;50584116:570,496,85,75,93;50584577:555,533,158,138,170;50585362:621,530,75,0,13;50586951:715,585,235,254,140;50587727:533,563,32,49,166;50588278:646,570,193,11,35;50588426:749,596,137,2,3;50588596:591,561,250,43,58;50588597:570,576,233,241,244;50588656:661,561,176,217,254;50588927:603,605,235,66,62;50589048:664,596,10,102,121;50589188:646,603,81,51,54;50589564:579,561,231,200,124;50589605:682,535,209,221,240;50590139:688,489,22,30,32;50590628:673,581,31,38,44|552,572,33,40,50;50590753:676,561,75,105,226;50590762:652,535,231,43,52;50591047:585,502,228,192,197;50591227:700,574,135,179,255;50591464:609,563,246,242,142;50592556:433,605,194,14,33|664,600,187,8,30;50593126:539,513,84,88,95;50593381:709,572,4,27,200;50593509:685,528,91,118,197;50593513:679,583,213,29,40;50593884:667,589,26,58,114;50595025:633,585,49,49,64;50595660:636,570,239,204,190;50595957:488,520,222,113,144;50596080:615,603,5,23,58;50596532:439,570,214,43,204;50596668:691,563,245,238,246;50596673:533,498,243,33,41;50596683:642,548,67,80,88;50596879:679,557,66,132,125;50596897:603,570,3,39,197;50596941:521,572,182,4,3;50597200:639,517,44,53,72;50597660:694,552,41,50,53;50597771:685,609,172,201,254;50598576:618,572,161,162,190;50598644:518,594,166,178,194;50598882:649,559,92,94,105;50599553:667,618,249,143,99;50599622:424,616,254,130,74;50600069:685,555,239,239,239;50600296:649,614,229,233,254;50600351:630,568,233,236,255;50600829:667,607,35,72,143;50600830:549,589,251,225,120;50600834:494,583,223,226,231;50600926:670,596,113,161,243;50601353:597,576,35,38,44;50602057:567,576,247,247,247;50602179:691,581,200,47,55;50602435:624,589,211,218,232;50603189:673,596,48,49,69;50603848:624,517,47,97,176;50603924:667,594,253,37,51;50604747:539,555,41,51,58;50604825:461,596,26,41,89;50605211:621,563,238,245,251;50605215:597,618,70,114,220;50605487:642,572,255,214,81;50606840:524,605,39,96,119;50607718:646,583,44,86,181;50607943:627,596,57,73,200;50608167:661,489,222,54,58;50608354:688,583,110,162,214;50608373:664,589,254,133,109;50608549:688,537,89,92,98;50608827:615,441,191,133,143;50608900:582,609,255,37,38;50608975:664,515,14,67,202;50609133:706,552,240,225,253;50609517:624,589,49,85,181;50609600:579,565,52,79,93;50609709:682,570,226,230,236;50610675:612,596,141,202,246;50610904:646,587,224,235,239;50611220:639,572,207,243,94;50611447:624,592,253,57,61;50611460:691,581,134,230,218;50611505:618,515,142,163,252;67116627:652,614,46,102,222;67182160:661,605,254,145,92;67183430:670,548,200,62,89;67186876:615,600,227,229,229;67192245:627,561,39,90,221;67192374:621,535,24,99,215;67229397:673,614,180,13,49;67302212:633,563,31,68,233;67308779:624,614,21,112,143;67316655:539,533,231,240,245;67330561:536,504,44,74,160;67336110:642,609,59,74,185;67340311:700,592,209,39,64;67341275:555,520,248,249,250;67343100:546,592,69,59,67;67349948:597,603,186,12,31;67351699:761,585,103,108,114;67352836:627,530,2,47,58;67355727:676,587,249,229,86;67356819:676,596,100,38,44;67359754:585,611,49,93,178;67360034:679,557,12,38,69;67363107:679,609,171,216,252;67363653:676,478,253,61,60;67364014:649,506,97,94,99;67368061:727,583,126,40,67;67370604:612,528,225,218,232;67371523:588,603,253,218,51;67371727:646,585,192,3,13;67371770:561,603,218,212,233;67373316:297,485,116,148,230;67373811:591,530,23,24,40;67373922:612,561,51,45,55;67374762:667,570,87,44,200;67376394:682,609,134,27,102;67376538:639,563,59,63,94;67377666:615,603,82,95,104;67377753:661,605,239,243,245;67377911:652,570,23,24,25;67379423:700,594,211,129,179;67379904:630,533,65,77,90;67381476:627,555,242,241,247;67382428:664,548,211,220,236;67383910:658,603,43,78,120;67384056:627,589,30,97,156;67386042:546,535,49,59,67;67386507:624,570,67,213,198;67388037:670,592,228,230,236;83957046:624,614,67,74,84;83966456:724,592,248,78,105;84117827:642,504,235,237,238;84122852:588,603,245,247,249;84125165:646,605,250,44,63;84134035:603,600,240,244,246;84137646:661,583,19,84,253;84137934:636,614,114,34,76;84138225:500,611,202,113,161;84146327:594,491,28,55,190;84151775:597,565,211,1,42;84161109:646,620,61,66,73;117682450:512,620,2,39,109;134451147:279,557,173,58,94;019:712,605,209,1,19;020:530,496,133,74,84;021:591,583,174,20,19;022:646,596,186,6,7;024:606,587,236,240,243;025:646,603,246,220,2;026:721,614,241,241,241;028:670,618,255,239,68;029:627,600,9,13,9;036:606,589,27,36,52;037:676,572,55,34,45;038:670,537,241,253,255;039:579,589,14,17,24;040:533,605,12,29,23;041:691,618,213,250,254;042:679,614,145,5,25;043:642,559,13,13,23;044:533,611,243,252,253;049:415,611,12,13,17|524,620,11,11,15;050:597,622,242,242,242;051:673,614,180,6,47;052:618,589,216,18,33;053:682,622,247,250,252;054:500,618,250,252,253;055:561,587,124,24,15;056:655,589,171,7,35;057:639,618,228,214,85;058:785,607,97,24,26;059:597,603,244,248,244;060:621,603,209,17,18'.split(';').forEach(function(e){var k=e.split(':');CREST[k[0]]=k[1].split('|').map(function(m){return m.split(',').map(Number)})});
function faceImg(f){if(!f)return '';if(f[0]==='r')return '<img class="c-fimg hs" src="'+BASE+'faces/'+f.slice(1)+'.png" alt="" loading="lazy" decoding="async" onerror="this.remove()">';var n=f[0]==='n';if(!n){var pt=(CREST[f.slice(1)]||[]).map(function(m){var c=m[2]+','+m[3]+','+m[4];return '<i style="left:'+(m[0]/10)+'%;top:'+(m[1]/10)+'%;background:radial-gradient(closest-side,rgb('+c+') 56%,rgba('+c+',0) 100%)"></i>'}).join('');return '<span class="c-fimg c-fw"><img src="'+FACEURL+'faces/'+f+'.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.parentNode.remove()">'+pt+'</span>'}return '<img class="c-fimg hs" src="'+FACEURL+'normalFacesBig/'+f.slice(1)+'.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">'}
function faceHead(f){if(!f)return '';if(f[0]==='n'||f[0]==='r')return faceImg(f);var b=FBOX[f.slice(1)];if(!b)return '';var px=b[2]===1?0:b[0]/(1-b[2])*100,py=b[3]===1?0:b[1]/(1-b[3])*100;return '<i class="c-fbx" style="background-image:url('+FACEURL+'faces/'+f+'.png);background-size:'+(100/b[2]).toFixed(2)+'% auto;background-position:'+px.toFixed(2)+'% '+py.toFixed(2)+'%"></i>'}
function cardHTML(c,w){
 var fst=c.set||(c.p&&!c.shop?SETS[0]:null);
 if(fst&&fst.frame){var p=c.p,fk=fst.id==='gold'?(p[8]?'n'+p[8]:''):p[6];c={p:p,set:fst};L=p[2]==='GK'?['DIV','HAN','KIC','REF','SPD','POS']:['PAC','SHO','PAS','DRI','DEF','PHY'];var frm=c.set.frame;if(c.set.id==='gold'&&p[1]<75)frm=p[1]<65?'card-bronze.webp':'card-silver.webp';return '<div class="card fr s-'+c.set.id+'" style="--cw:'+w+'px;--ar:'+(c.set.ar||.82)+';background-image:url('+BASE+frm+')">'+faceImg(fk)+'<div class="c-top"><b class="c-rt">'+p[1]+'</b><span class="c-pos">'+esc(p[2])+'</span><span class="c-fl">'+(p[9]?'<img class="c-fli" src="https://mf-data.b-cdn.net/27/Badges/Nations/nation_large_'+p[9]+'.png" alt="" loading="lazy" referrerpolicy="no-referrer">':p[4]!=null&&NAT[p[4]]?NAT[p[4]][1]:'')+'</span></div><div class="c-name">'+esc(lastName(p[0]))+'</div><div class="c-s6">'+(p[5]&&p[5].length?p[5].map(function(v,i){return '<span><i>'+L[i]+'</i><b>'+v+'</b></span>'}).join(''):'<span class="c-s6n">'+esc(c.set.name)+'</span>')+'</div><div class="c-wm">madfutshop.com</div></div>'}

 if(c.shop)return xcHTML(c.shop,w);
 var p=c.p,r=p[1],pos=p[2],t=tierOf(r),L=pos==='GK'?['DIV','HAN','KIC','REF','SPD','POS']:['PAC','SHO','PAS','DRI','DEF','PHY'],face=r>=FACE,sc=t.cls==='gold'?'#6b4e0a':t.cls==='rare'?'#5a3e00':'#fff';
 return '<div class="card '+t.cls+(face?' shine':'')+'" style="--cw:'+w+'px"><div class="c-top"><b class="c-rt">'+r+'</b><span class="c-pos">'+esc(pos)+'</span><span class="c-fl">'+NAT[p[4]][1]+'</span></div><div class="c-face">'+SIL(sc,face?.75:.35)+'</div><div class="c-name">'+esc(lastName(p[0]))+'</div><div class="c-st">'+p[5].map(function(v,i){return '<span><b>'+v+'</b><i>'+L[i]+'</i></span>'}).join('')+'</div></div>'}
function packHTML(pk){if(pk.img)return '<div class="pack img" role="img" aria-label="'+esc(pk.name)+'" style="background-image:url('+BASE+pk.img+')"></div>';return '<div class="pack '+pk.cls+'"><div class="crimp t"></div><div class="lab"><i>MADFUTSHOP</i><b>'+pk.art+'</b><em>'+SIZE+' PLAYERS</em></div><div class="crimp b"></div></div>'}

// ---------- particles ----------
var cv,cx,P=[],raf=0,emIv=0;
function fit(){if(!cv)return;var d=Math.min(devicePixelRatio||1,2);cv.width=innerWidth*d;cv.height=(innerHeight+2*BLD)*d;cx.setTransform(d,0,0,d,0,BLD*d)}var BLD=140;
function W(){return innerWidth}function H(){return innerHeight}
function add(p){P.push(p);if(P.length>1100)P.splice(0,P.length-1100)}
function sparks(col,n){n=n||6;for(var i=0;i<n;i++)add({x:W()/2+(Math.random()-.5)*200,y:H()*.55+(Math.random()-.5)*120,vx:(Math.random()-.5)*2,vy:-2-Math.random()*4,s:2+Math.random()*3,l:1,d:.02,c:col,k:'s'});run()}
function burst(col,n){for(var i=0;i<n;i++){var a=Math.random()*6.283,v=3+Math.random()*10;add({x:W()/2,y:H()/2,vx:Math.cos(a)*v,vy:Math.sin(a)*v,s:1.5+Math.random()*2.5,l:1,d:.014+Math.random()*.012,c:Math.random()<.25?'#fff':col,k:'t'})}run()}
function implode(col,n){for(var i=0;i<n;i++){var a=Math.random()*6.283,r=Math.max(W(),H())*.33+Math.random()*140;add({x:W()/2+Math.cos(a)*r,y:H()/2+Math.sin(a)*r,v:.03+Math.random()*.035,s:1.2+Math.random()*2,l:1,c:Math.random()<.3?'#fff':col,k:'i'})}run()}
function ring(col,sz){sz=sz||1;add({x:W()/2,y:H()/2,r:24,vr:10+sz*7,l:1,d:.022,w:2+sz*4,c:col,k:'r'});run()}
function bolt(col){var pts=[],x=W()*(.1+Math.random()*.8),y=-10,tx=W()/2+(Math.random()-.5)*90,ty=H()/2,n=14;for(var i=0;i<=n;i++){var k=i/n;pts.push([x+(tx-x)*k+(i&&i<n?(Math.random()-.5)*80:0),y+(ty-y)*k])}add({pts:pts,l:1,d:.055,c:col,k:'b'});run()}
function firework(x,y,col,n){n=n||60;for(var i=0;i<n;i++){var a=Math.random()*6.283,v=1.5+Math.random()*5;add({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,s:1.6+Math.random()*1.4,l:1,d:.011+Math.random()*.008,c:Math.random()<.3?'#fff':col,k:'f'})}run()}
function fireworks(col,n){for(var i=0;i<n;i++)(function(i){setTimeout(function(){if(!stage.classList.contains('on'))return;firework(W()*(.12+Math.random()*.76),H()*(.1+Math.random()*.35),i%2?'#ffd65a':col,70);pop()},i*360)})(i)}
function embers(col){clearInterval(emIv);emIv=0;if(!col)return;emIv=setInterval(function(){if(!stage.classList.contains('on')){clearInterval(emIv);emIv=0;return}for(var i=0;i<2;i++)add({x:Math.random()*W(),y:H()+8,vx:(Math.random()-.5)*.7,vy:-1-Math.random()*2.4,s:1+Math.random()*2.2,l:1,d:.004+Math.random()*.004,c:Math.random()<.5?col:'#ffd65a',k:'e'});run()},70)}
function confetti(cols,n){n=n||160;for(var i=0;i<n;i++){var a=Math.random()*Math.PI*2,v=6+Math.random()*10;add({x:W()/2,y:H()*.45,vx:Math.cos(a)*v,vy:Math.sin(a)*v-6,s:5+Math.random()*6,l:1,c:cols[i%cols.length],r:Math.random()*6,k:'c'})}run()}
function run(){if(raf)return;var f=function(){var w=W(),h=H();cx.clearRect(0,-BLD,w,h+2*BLD);P=P.filter(function(p){return p.l>0&&(p.k==='b'||p.k==='r'||(p.y<h+BLD+60&&p.y>-200&&p.x>-200&&p.x<w+200))});
 P.forEach(function(p){var ox=p.x,oy=p.y;cx.globalCompositeOperation=p.k==='c'?'source-over':'lighter';
  switch(p.k){
  case 's':p.x+=p.vx;p.y+=p.vy;p.vy*=.98;p.l-=p.d;dot(p,p.l);break;
  case 't':p.x+=p.vx;p.y+=p.vy;p.vx*=.95;p.vy=p.vy*.95+.05;p.l-=p.d;line(p,ox-p.vx*3,oy-p.vy*3,p.l);break;
  case 'i':p.x+=(w/2-p.x)*p.v;p.y+=(h/2-p.y)*p.v;p.v*=1.04;if(Math.abs(p.x-w/2)+Math.abs(p.y-h/2)<26)p.l=0;line(p,ox-(p.x-ox)*2,oy-(p.y-oy)*2,.9);break;
  case 'r':p.r+=p.vr;p.vr*=.935;p.l-=p.d;cx.globalAlpha=Math.max(p.l,0);cx.strokeStyle=p.c;cx.lineWidth=p.w*p.l+.5;cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.283);cx.stroke();break;
  case 'b':p.l-=p.d;cx.strokeStyle=p.c;cx.lineJoin='round';[[9,.25],[4,.6],[1.6,1]].forEach(function(z,j){cx.globalAlpha=Math.max(p.l,0)*z[1];cx.lineWidth=z[0];cx.strokeStyle=j===2?'#fff':p.c;cx.beginPath();p.pts.forEach(function(q,i){i?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1])});cx.stroke()});break;
  case 'f':p.x+=p.vx;p.y+=p.vy;p.vx*=.97;p.vy=p.vy*.97+.055;p.l-=p.d;line(p,ox-p.vx*2.5,oy-p.vy*2.5,p.l);break;
  case 'e':p.x+=p.vx+Math.sin(p.y*.02)*.3;p.y+=p.vy;p.l-=p.d;dot(p,p.l*.85);break;
  case 'c':p.x+=p.vx;p.y+=p.vy;p.vy+=.28;p.vx*=.985;p.r+=.2;p.l-=.006;cx.globalAlpha=Math.max(p.l,0);cx.fillStyle=p.c;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);cx.restore();break}});
 cx.globalAlpha=1;cx.globalCompositeOperation='source-over';raf=P.length?requestAnimationFrame(f):0};raf=requestAnimationFrame(f)}
function dot(p,a){cx.globalAlpha=Math.max(a,0);cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.s,0,6.283);cx.fill()}
function line(p,x0,y0,a){cx.globalAlpha=Math.max(a,0);cx.strokeStyle=p.c;cx.lineWidth=p.s;cx.lineCap='round';cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(p.x,p.y);cx.stroke()}

// ---------- pack logic ----------
function rollTier(min,max){var ts=TIERS.filter(function(t){return t.min>=min&&t.min<WALK&&(!max||t.max<=max)}),sum=ts.reduce(function(a,t){return a+t.odds},0),r=Math.random()*sum;for(var i=0;i<ts.length;i++){if((r-=ts[i].odds)<=0)return ts[i]}return ts[ts.length-1]}
function pick(t,used){var pool=POOLS[t.min];for(var i=0;i<30;i++){var j=pool[Math.floor(Math.random()*pool.length)];if(!used[j]){used[j]=1;return j}}return pool[0]}
function lowCard(x){return {lo:1,p:[x[0],x[1],x[2],'',null,x[4],0,'',x[5],x[3]]}}
function genLow(pk,force){var L=LOWT[pk.low],list=SB[pk.low],used={},out=[],i,s=null;
 for(i=0;i<SIZE;i++){var sum=0,r;L.forEach(function(t){sum+=t.odds});r=Math.random()*sum;var t=L[L.length-1];for(var k=0;k<L.length;k++){if((r-=L[k].odds)<=0){t=L[k];break}}
  var key=pk.low+t.min;if(!SBP[key]){SBP[key]=[];list.forEach(function(x,j){if(x[1]>=t.min&&x[1]<=t.max)SBP[key].push(j)})}var pool=SBP[key],j=pool[0];for(var q=0;q<30;q++){j=pool[Math.floor(Math.random()*pool.length)];if(!used[j])break}used[j]=1;out.push(lowCard(list[j]))}
 out.sort(function(a,b){return b.p[1]-a.p[1]});
 s=curEx();
 if(force==='special'||Math.random()<(SPO[pk.k]||0)){var fl=spPool(pk);if(fl.length){out.pop();out.unshift(fl[Math.floor(Math.random()*fl.length)])}}
 if(s){dropLow(out);out.unshift({shop:s,code:CURTK.code,no:CURTK.no})}
 return out}
function lowPick(k,used){var L=LOWT[k],list=SB[k],sum=0,r,t=L[L.length-1];L.forEach(function(x){sum+=x.odds});r=Math.random()*sum;for(var i=0;i<L.length;i++){if((r-=L[i].odds)<=0){t=L[i];break}}
 var key=k+t.min;if(!SBP[key]){SBP[key]=[];list.forEach(function(x,j){if(x[1]>=t.min&&x[1]<=t.max)SBP[key].push(j)})}var pool=SBP[key],j=pool[0];for(var q=0;q<30;q++){j=pool[Math.floor(Math.random()*pool.length)];if(!used[k+j])break}used[k+j]=1;return lowCard(list[j])}
// Rainbow Pack: 9 players = 3 gold (75+), 2 silver, 2 bronze, 1 special (promo) + 1 untradeable 20% of the time (else a 4th gold)
function genMix(pk,force){var used={},lu={},out=[],i,j,s;
 for(i=0;i<3;i++){j=pick(rollTier(75),used);out.push({id:j,p:DATA[j]})}
 if(force==='walkout'){j=pick(TIERS[0],used);out[0]={id:j,p:DATA[j]}}
 if(force==='elite'){j=pick(TIERS[1],used);out[0]={id:j,p:DATA[j]}}
 for(i=0;i<2;i++){out.push(lowPick('s',lu));out.push(lowPick('b',lu))}
 var pe=prPool(pk),bt={};pe.forEach(function(c){(bt[c.set.id]=bt[c.set.id]||[]).push(c)});var ks=Object.keys(bt);if(ks.length){var ar=bt[ks[Math.floor(Math.random()*ks.length)]];out.push(ar[Math.floor(Math.random()*ar.length)])}
 out.sort(function(a,b){return b.p[1]-a.p[1]});
 var el=spPool(pk);if(el.length&&(force==='special'||Math.random()<(SPO.rb!=null?SPO.rb:.2)))out.unshift(el[Math.floor(Math.random()*el.length)]);
 else{j=pick(rollTier(75),used);out.push({id:j,p:DATA[j]});out.sort(function(a,b){return b.p[1]-a.p[1]})}
 while(out.length>SIZE)dropLow(out);
 s=curEx();if(s){dropLow(out);out.unshift({shop:s,code:CURTK.code,no:CURTK.no})}
 return out}
// put guaranteed cards into a Season 2 pack (never the same card twice)
function addG(out,n,list,used){for(var i=0;i<n&&list.length;i++){var c=null,k='';for(var t=0;t<25;t++){c=list[Math.floor(Math.random()*list.length)];k=c.p[0]+c.p[1]+(c.set?c.set.id:'');if(!used[k])break}used[k]=1;dropLow(out);out.push(c)}}
function pool90(){if(!pool90.l){pool90.l=[];DATA.forEach(function(c,j){if(c[1]>=90)pool90.l.push({id:j,p:c,g9:1})});PRC.forEach(function(c){if(c.p[1]>=90)pool90.l.push(c)})}return pool90.l}
function keep90(out){return out.some(function(c){return c.p&&c.p[1]>=90})}
function gen(pk,force){if(pk.low)return genLow(pk,force);if(pk.mix)return genMix(pk,force);var used={},out=[],i,s=null;
 for(i=0;i<SIZE;i++){var j=pick(rollTier(pk.min,pk.max),used);out.push({id:j,p:DATA[j]})}
 if(!pk.max&&Math.random()<(WK[pk.k]||0)){j=pick(TIERS[0],used);out[SIZE-1]={id:j,p:DATA[j]}}
 if(force==='walkout'){j=pick(TIERS[0],used);out[0]={id:j,p:DATA[j]}}
 if(force==='elite'){j=pick(TIERS[1],used);out[0]={id:j,p:DATA[j]}}
 out.sort(function(a,b){return b.p[1]-a.p[1]});
 s=curEx();
 var pr=null;if(force==='promo'||Math.random()<(PRO[pk.k]!=null?PRO[pk.k]:PR.pack)){var pe=prPool(pk);{var bt={};pe.forEach(function(c){(bt[c.set.id]=bt[c.set.id]||[]).push(c)});var ks=Object.keys(bt);if(ks.length)pe=bt[ks[Math.floor(Math.random()*ks.length)]]}if(pe.length)pr=pe[Math.floor(Math.random()*pe.length)]}
 if(pr){out.pop();out.push(pr);out.sort(function(a,b){return b.p[1]-a.p[1]})}
 if(pk.g){var u2={},S=pk.g[1],base=PRC.filter(function(c){return (!S||S.indexOf(c.set.id)>=0)&&c.p[1]>=(S?0:pk.min)});if(S)addG(out,pk.g[0],base,u2);else{var by={};base.forEach(function(c){(by[c.set.id]=by[c.set.id]||[]).push(c)});var ks2=Object.keys(by);for(var qi=0;qi<pk.g[0]&&ks2.length;qi++)addG(out,1,by[ks2[Math.floor(Math.random()*ks2.length)]],u2)}out.sort(function(a,b){return b.p[1]-a.p[1]})}
 if((pk.g90||(S2&&open.wel))&&!keep90(out)){addG(out,1,pool90(),{});out.sort(function(a,b){return b.p[1]-a.p[1]})}
 if(pk.n){var bt3={};prPool(pk).forEach(function(c){(bt3[c.set.id]=bt3[c.set.id]||[]).push(c)});var ks3=Object.keys(bt3),got={};for(var q=0;q<pk.n&&ks3.length;q++){var ar3=bt3[ks3[Math.floor(Math.random()*ks3.length)]],c3=null;for(var tr=0;tr<10;tr++){c3=ar3[Math.floor(Math.random()*ar3.length)];if(!got[c3.p[0]+c3.p[1]])break}got[c3.p[0]+c3.p[1]]=1;dropLow(out);out.push(c3)}out.sort(function(a,b){return b.p[1]-a.p[1]})}
 var sp=null;if(force==='special'||Math.random()<(SPO[pk.k]!=null?SPO[pk.k]:SP.pack)){var el=spPool(pk);if(el.length)sp=el[Math.floor(Math.random()*el.length)]}
 if(sp){dropLow(out);out.unshift(sp)}
 if(s){dropLow(out);out.unshift({shop:s,code:CURTK.code,no:CURTK.no})}
 return out}
function dropLow(out){for(var i=out.length-1;i>=0;i--){if(!out[i].promo&&!out[i].sp&&!out[i].shop&&!(S2&&out[i].p[1]>=90)){out.splice(i,1);return}}out.pop()}

// ---------- stage ----------
var stage,sc;
function sleep(ms){return new Promise(function(r){setTimeout(r,skip?0:ms)})}
function setGlow(c){stage.style.setProperty('--glow',c)}
function flash(){var f=stage.querySelector('.flash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go')}
function wait(el){return new Promise(function(r){el.addEventListener('click',r,{once:true})})}

// rarity level: 0 gold, 1 face card 82+, 2 glow-up 87-90, 3 promo, 4 walkout (91+, Icons, top Shop cards), 5 untradeable, 6 The Whole Shop
function lvlOf(c){if(c.shop)return c.shop.lv;if(c.sp)return 5;var r=c.p[1];if(c.promo){var k=c.set.id;return k==='icons'||k==='futicon'||r>=91?4:3}return r>=WALK?4:r>=FLARE?2:r>=FACE?1:0}
function colOf(c){if(c.shop)return c.shop.col;if(c.sp||c.promo)return c.set.col||GLOW.legend;return GLOW[tierOf(c.p[1]).cls]}
var CHG=[750,1150,1600,1700,2200,2900,2900],TEASE='#ffe7a3';
var CRK='<svg class="crk" viewBox="0 0 100 160" preserveAspectRatio="none" aria-hidden="true"><path pathLength="100" d="M50 80 L41 63 L45 47 L33 26 L36 6"/><path pathLength="100" d="M50 80 L62 64 L58 44 L71 22"/><path pathLength="100" d="M50 80 L31 92 L22 116 L10 128"/><path pathLength="100" d="M50 80 L69 97 L77 124 L73 154"/><path pathLength="100" d="M50 80 L51 105 L43 134"/><path pathLength="100" d="M50 80 L80 78 L94 70"/></svg>';
function quake(n){sc.classList.remove('quake');void sc.offsetWidth;sc.style.setProperty('--q',Math.round((n||1)*7)+'px');sc.classList.add('quake')}
function glitch(){sc.classList.remove('glitch');void sc.offsetWidth;sc.classList.add('glitch')}
function skipP(){return new Promise(function(r){var iv=setInterval(function(){if(skip||!busy){clearInterval(iv);r()}},100)})}
function riser(d){var a=ac();if(!a)return;var t=a.currentTime,o=a.createOscillator(),f=a.createBiquadFilter(),g=a.createGain();o.type='sawtooth';o.frequency.setValueAtTime(80,t);o.frequency.exponentialRampToValueAtTime(760,t+d);f.type='lowpass';f.frequency.setValueAtTime(300,t);f.frequency.exponentialRampToValueAtTime(3200,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.1,t+d*.9);g.gain.exponentialRampToValueAtTime(.0001,t+d+.08);o.connect(f).connect(g).connect(a.destination);o.start(t);o.stop(t+d+.12)}
function thunder(){var a=ac();if(!a)return;var n=noise(a,2.4),f=a.createBiquadFilter(),g=a.createGain(),t=a.currentTime;f.type='lowpass';f.frequency.value=520;g.gain.setValueAtTime(1,t);g.gain.exponentialRampToValueAtTime(.001,t+2.3);n.connect(f).connect(g).connect(a.destination);n.start(t)}
function heart(){boom(.75);setTimeout(function(){boom(.5)},230)}
function pop(){var a=ac();if(!a)return;var n=noise(a,.4),f=a.createBiquadFilter(),g=a.createGain(),t=a.currentTime;f.type='highpass';f.frequency.value=900;g.gain.setValueAtTime(.35,t);g.gain.exponentialRampToValueAtTime(.001,t+.4);n.connect(f).connect(g).connect(a.destination);n.start(t)}

var VPM=null,VPO=null,ZLB=0;
function lockZoom(){
 try{VPM=document.querySelector('meta[name=viewport]');if(!VPM){VPM=document.createElement('meta');VPM.name='viewport';document.head.appendChild(VPM);VPO=null}else if(VPO===null)VPO=VPM.getAttribute('content');
 VPM.setAttribute('content','width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover')}catch(e){}
 if(ZLB)return;ZLB=1;
 var on=function(){return document.documentElement.classList.contains('mfp-zl')};
 ['gesturestart','gesturechange','gestureend'].forEach(function(t){document.addEventListener(t,function(e){if(on())e.preventDefault()},{passive:false})});
 document.addEventListener('touchmove',function(e){if(on()&&(e.touches.length>1||(e.scale&&e.scale!==1)))e.preventDefault()},{passive:false});
 document.addEventListener('dblclick',function(e){if(on())e.preventDefault()},{passive:false});
}
var TCM=null,TCO=null;function bleedOn(){try{document.documentElement.style.background='#05040d';document.body.style.backgroundColor='#05040d';TCM=document.querySelector('meta[name=theme-color]');if(!TCM){TCM=document.createElement('meta');TCM.name='theme-color';document.head.appendChild(TCM);TCO=null}else TCO=TCM.getAttribute('content');TCM.setAttribute('content','#05040d')}catch(e){}}
function bleedOff(){try{document.documentElement.style.background='';document.body.style.backgroundColor='';if(TCM){if(TCO!==null)TCM.setAttribute('content',TCO);else TCM.remove()}TCM=null}catch(e){}}
function unlockZoom(){try{if(VPM){if(VPO!==null)VPM.setAttribute('content',VPO);else VPM.remove()}VPO=null;VPM=null}catch(e){}}
function zlSync(){var on=(stage&&stage.classList.contains('on'))||($('mfp-sm')&&$('mfp-sm').classList.contains('on'))||!!document.querySelector('.mfp-sheet.on');document.documentElement.classList.toggle('mfp-zl',!!on);if(on)lockZoom();else unlockZoom()}
function open(pk,force){
 if((pk.low||pk.mix)&&!SB){if(open.ld)return;open.ld=1;toast('Loading '+pk.name+'…');fetch(CFG.DATA.replace(/cards\.json$/,'sb.json')).then(function(r){return r.json()}).then(function(d){SB=d;open.ld=0;open(pk,force)}).catch(function(){open.ld=0;toast('Couldn\'t load that pack. Try again.')});return}
 if(busy||!DATA)return;
 if((force==='shop'||force==='whole')&&!open.ft){if(open.fl)return;open.fl=1;toast('Getting a test Store Exclusive from the server…');getTK(force).then(function(t){open.fl=0;if(!t){toast('Couldn\'t reach the server for a test Store Exclusive.');return}open.ft=t;open(pk,force)});return}
 CURTK=open.ft||(force==='shop'||force==='whole'?null:takeTK());open.ft=null;
 busy=true;skip=false;ac();stage.querySelector('.skip').style.display='';stage.querySelector('.skip').textContent='Skip';
 open.wel=S2&&!force&&RW.n===0&&LS('mfp_wel')!=='1';var cards=gen(pk,force);if(open.wel){LS('mfp_wel','1');open.wel=false;s2Render()}var exc=cards.filter(function(c){return c.shop})[0];track({t:'open',pack:pk.name,tok:exc?exc.code:'',cards:cards.filter(function(c){return c.p}).map(function(c){return [c.p[0],c.p[1],c.sp?'sp':c.promo?'pr':'g',priceOf(c),c.lo?(c.p[1]>=65?'Silver':'Bronze'):c.set?c.set.name:'Gold']})});bumpStats(cards);if(!force)dealTick();if(S2&&!force)stkTick();
 var best=cards[0],L=lvlOf(best),col=colOf(best);
 stage.classList.remove('hot','dark');setGlow(TEASE);stage.classList.add('on');document.documentElement.style.overflow='hidden';document.documentElement.classList.add('mfp-open','mfp-zl');lockZoom();bleedOn();fit();
 sc.innerHTML='<div class="po"><div class="pw"><div class="pi">'+packHTML(pk)+CRK+'</div></div></div><div class="hint">TAP THE PACK</div>';
 var po=sc.querySelector('.po'),pi=po.querySelector('.pi');whoosh(.55);setTimeout(function(){if(busy&&!skip){boom(.45);ring(TEASE,.5)}},560);
 Promise.race([wait(pi),skipP()]).then(function(){return charge(po,L,col)})
 .then(function(){return tear(po,pk,L,col)})
 .then(function(){if(best.sp&&!best.shop)return utWalk(best,pk);return Promise.resolve(best.sp?rareSwipe(best,pk):null)
 .then(function(){return L===3&&best.promo?promoSwipe(best):null})
 .then(function(){return best.shop?exIntro(best,col,L).then(function(){return exBoard(best,col,L)}).then(function(){return exRarity(best,col,L)}).then(function(){return exVault(best,col,L)}):L>=4?walkout(best,col,L):(L===2&&!best.promo&&!best.sp&&!best.lo)?glowUp(best,col):null})
 .then(function(){return reveal(best,col,L)})})
 .then(function(){embers(false);return summary(cards,pk)}).then(function(){busy=false},function(e){busy=false;embers(false);close();console.error(e)})}

function charge(po,L,col){
 var h=sc.querySelector('.hint');if(h)h.remove();
 var D=CHG[L],t0=performance.now(),turned=false,dark=false,last=0,mid=L>=5?.68:.55;
 po.classList.add('charge');whoosh(D/1000+.3);riser(D/1000);
 return new Promise(function(res){(function f(t){var k=Math.min(1,(t-t0)/D);if(skip)k=1;
  po.style.setProperty('--g',(k*k*.6+k*.4).toFixed(3));
  if(L>=5&&!dark&&k>.3&&!skip){dark=true;stage.classList.add('dark');heart();setTimeout(function(){if(busy&&!skip)heart()},800)}
  if(L>=2&&!turned&&k>mid&&!skip){turned=true;setGlow(col);flash();ring(col,1);boom(.55);if(L>=5){bolt(col);bolt(col);bolt('#fff');thunder();glitch();quake(1.2)}else if(L>=4){bolt(col)}}
  if(t-last>(L>=4?60:100)){last=t;implode(turned?col:TEASE,L>=4?6:L>=2?4:3);if(Math.random()<.5)tick();if(dark&&Math.random()<.1)bolt(turned?col:'#b9a6ff')}
  if(k<1)requestAnimationFrame(f);else res()})(t0)})}

function tear(po,pk,L,col){
 if(L<2)setGlow(L===1?GLOW.rare:'#f5c542');
 var c2=L<2?(L===1?GLOW.rare:'#f5c542'):col;
 po.classList.remove('charge');po.classList.add('torn');
 po.querySelector('.pi').innerHTML='<div class="tear"><div class="half t">'+packHTML(pk)+'</div><div class="half b">'+packHTML(pk)+'</div></div>';
 po.insertAdjacentHTML('beforeend','<i class="lc"></i>');
 flash();boom(L>=4?1.3:L>=2?1:.75);pop();quake(L>=4?2:L>=2?1.3:.8);ring(c2,L>=4?1.8:1.1);if(L>=1)setTimeout(function(){ring('#fff',.7)},90);
 burst(c2,40+L*22);if(L>=2)stage.classList.add('hot');if(L>=5){bolt(col);bolt(col)}
 return sleep(L>=4?950:700)}

function promoSwipe(c){
 var col=c.set.col||'#f5c542',sw=document.createElement('div');sw.className='sw';sw.style.setProperty('--sc',col);stage.insertBefore(sw,stage.querySelector('.flash'));
 var el=document.createElement('div');el.className='sw-s';el.innerHTML='<div class="sw-c"><img src="'+BASE+c.set.frame+'" alt=""><div><div class="k">Promo card</div><div class="h" style="font-size:clamp(30px,7vw,84px)">'+esc(c.set.name)+'</div></div></div>';
 sw.appendChild(el);void el.offsetWidth;el.classList.add('in');whoosh(.5);sparks(col,16);ring(col,.9);
 return sleep(1600).then(function(){el.classList.remove('in');el.classList.add('out');return sleep(360)}).then(function(){sw.remove()})}

function blip(f,d,v){var a=ac();if(!a)return;var t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v||.12,t);g.gain.exponentialRampToValueAtTime(.0001,t+(d||.12));o.connect(g).connect(a.destination);o.start(t);o.stop(t+(d||.12)+.02)}
function siren(d){var a=ac();if(!a)return;var t=a.currentTime,o=a.createOscillator(),g=a.createGain(),f=a.createBiquadFilter();o.type='sawtooth';f.type='lowpass';f.frequency.value=1800;for(var i=0;i<d*2.5;i++){o.frequency.setValueAtTime(520,t+i*.4);o.frequency.linearRampToValueAtTime(880,t+i*.4+.2);o.frequency.linearRampToValueAtTime(520,t+i*.4+.4)}g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.06,t+.08);g.gain.setValueAtTime(.06,t+d-.15);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(f).connect(g).connect(a.destination);o.start(t);o.stop(t+d+.05)}
function exLayer(cls,x){var el=document.createElement('div');el.className='exl '+cls;el.style.setProperty('--xc',x.col);stage.insertBefore(el,stage.querySelector('.flash'));return el}
function exRain(sum,x,big){var w=document.createElement('div');w.className='exrain';var h='',n=big?70:40,cols=[x.col,'#fff',x.col,'#ffd76a'];
 for(var i=0;i<n;i++)h+='<i style="left:'+(Math.random()*100).toFixed(1)+'%;background:'+cols[i%4]+';--d:'+(Math.random()*3).toFixed(2)+'s;--t:'+(2.4+Math.random()*2.6).toFixed(2)+'s;--x:'+((Math.random()-.5)*120).toFixed(0)+'px;--r:'+(Math.random()*720).toFixed(0)+'deg;width:'+(5+Math.random()*6).toFixed(1)+'px;height:'+(8+Math.random()*10).toFixed(1)+'px"></i>';
 w.innerHTML=h;sum.appendChild(w);if(!big)setTimeout(function(){w.classList.add('stop')},9000)}
function exCert(c,sum){var x=c.shop,big=x.lv>=6,no=c.no||Math.max(1,Math.min(exCount(x.id),x.lim)),d=new Date(),ds=d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})+' \u00b7 '+d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
 exRain(sum,x,big);confetti([x.col,'#fff','#ffd76a'],big?160:90);if(big){fireworks(x.col,6);setTimeout(function(){fireworks('#fff',4)},900)}
 var w=Math.round(Math.min(innerWidth*.68,300)),el=document.createElement('div');el.className='excert'+(big?' excert-gold':'');el.style.setProperty('--xc',x.col);el.style.setProperty('--cw',w+'px');
 el.innerHTML='<div class="exc-bg"></div><div class="exc-card"><div class="exc-f">'+xcHTML(x,w)+'</div><div class="exc-b"><div class="exc-in"><small>CERTIFICATE OF AUTHENTICITY</small><b class="exc-t">'+esc(x.t)+'</b><span class="exc-rar">'+x.rar+' \u00b7 STORE EXCLUSIVE</span><div class="exc-no">'+(x.lim===1?'1 / 1':'#'+no+' / '+x.lim)+'</div><dl><dt>Odds</dt><dd>1 in '+fmtN(1/x.p)+' packs</dd><dt>Packed</dt><dd>'+ds+'</dd><dt>Code</dt><dd class="exc-code">'+esc(c.code||'')+'</dd></dl><span class="exc-site">madfutshop.com</span></div><div class="exc-stamp">'+STAMP+'</div></div></div><div class="exc-cap">'+(big?'THE ONLY ONE IN EXISTENCE':'OFFICIALLY VERIFIED')+'</div><span class="exc-tap">Tap to continue</span>';
 stage.appendChild(el);var card=el.querySelector('.exc-card'),done=false,tms=[];
 function at(ms,f){tms.push(setTimeout(f,ms))}
 function finish(){if(done)return;done=true;tms.forEach(clearTimeout);el.classList.add('out');setTimeout(function(){el.remove();var bc=sum.querySelector('.best .card');if(bc&&!bc.querySelector('.exseal')){var sl=document.createElement('i');sl.className='exseal';sl.innerHTML=STAMP;bc.appendChild(sl)}},420)}
 el.addEventListener('click',function(e){e.stopPropagation();finish()});
 void el.offsetWidth;el.classList.add('in');whoosh(.6);
 at(900,function(){card.classList.add('t1');blip(500,.1,.1)});
 at(1080,function(){card.classList.add('back');card.classList.remove('t1');card.classList.add('t2')});
 at(1900,function(){el.classList.add('stamped');boom(big?1.6:1.2);quake(big?1.1:.7);flash();ring(x.col,1.4);burst(x.col,big?80:40);thunder()});
 at(big?4600:3700,function(){card.classList.remove('t2');card.classList.add('t1')});
 at(big?4780:3880,function(){card.classList.remove('back','t1');card.classList.add('t2');blip(700,.1,.1)});
 at(big?5800:4900,finish)}
function exIntro(c,col,L){var x=c.shop,big=L>=6;sc.innerHTML='';stage.classList.add('dark');
 var el=exLayer('exi'+(big?' exi-gold':''),x),scan=Math.round(1/x.p*(2+Math.random()*3));
 el.innerHTML='<i class="exi-b1"></i><i class="exi-b2"></i><i class="exi-scan"></i><div class="exi-c"><div class="exi-w">\u26a0 RARE DROP DETECTED \u26a0</div><div class="exi-s">SCANNING <b class="exi-n">0</b> PACKS</div><div class="exi-bar"><i></i></div><div class="exi-m">MATCH FOUND</div></div>';
 var n=el.querySelector('.exi-n'),bar=el.querySelector('.exi-bar i'),D=big?3400:L>=4?2700:2200;
 void el.offsetWidth;el.classList.add('in');siren(D/1000);heart();quake(.3);
 var t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/(D-700));n.textContent=fmtN(Math.round(scan*(1-Math.pow(1-k,2))));bar.style.width=(k*100)+'%';if(k<1&&!skip)requestAnimationFrame(f);else n.textContent=fmtN(scan)})(t0);
 var hb=setInterval(function(){if(!skip)heart()},900);
 return sleep(D-700).then(function(){clearInterval(hb);el.classList.add('found');flash();boom(1);ring(x.col,1.2);glitch();blip(980,.18,.14);return sleep(skip?0:900)}).then(function(){el.classList.add('out');return sleep(skip?0:300)}).then(function(){el.remove()})}
function exRarity(c,col,L){var x=c.shop,big=L>=6,el=exLayer('exr'+(big?' exr-gold':''),x),w=x.rar,dl=big?190:130;
 el.innerHTML='<div class="exr-k">'+(x.lim===1?'ONE OF ONE':'ONLY '+x.lim+' EXIST')+'</div><div class="exr-w">'+w.split('').map(function(ch,i){return '<span style="animation-delay:'+(i*dl)+'ms">'+ch+'</span>'}).join('')+'</div><div class="exr-o">1 IN '+fmtN(1/x.p)+' PACKS</div>';
 void el.offsetWidth;el.classList.add('in');
 for(var i=0;i<w.length;i++)(function(i){setTimeout(function(){if(!skip){blip(300+i*90,.14,.12);if(i%2===0)sparks(x.col,10)}},i*dl)})(i);
 return sleep(w.length*dl+150).then(function(){if(!skip){boom(big?1.5:1.1);flash();ring(x.col,1.6);burst(x.col,big?80:45);if(L>=4)bolt(x.col);quake(big?1.2:.6)}el.classList.add('hit');return sleep(skip?0:(big?1700:1200))}).then(function(){el.classList.add('out');return sleep(skip?0:320)}).then(function(){el.remove()})}
function exVault(c,col,L){var x=c.shop,big=L>=6,el=exLayer('exv'+(big?' exv-gold':''),x);
 el.innerHTML='<div class="exv-d exv-l"><i></i></div><div class="exv-d exv-r"><i></i></div><div class="exv-s">'+STAMP+'</div><div class="exv-t">'+esc(x.t)+'</div><i class="exv-light"></i>';
 void el.offsetWidth;el.classList.add('in');whoosh(.5);
 return sleep(520).then(function(){if(!skip){boom(1.2);quake(.8);thunder()}el.classList.add('shut');riser(big?2:1.4);var hb=setInterval(function(){if(!skip)heart()},700);
  return sleep(skip?0:(big?2200:1600)).then(function(){clearInterval(hb)})}).then(function(){el.classList.add('crack');flash();glitch();if(!skip){blip(1200,.2,.15);bolt('#fff');bolt(x.col)}return sleep(skip?0:380)})
 .then(function(){el.classList.add('open');if(!skip){boom(big?1.8:1.3);ring(x.col,2);burst(x.col,big?120:70);fireworks(x.col,big?7:4);confetti([x.col,'#fff',x.col],big?140:80)}return sleep(skip?0:900)}).then(function(){el.remove();stage.classList.remove('dark')})}
function exBoard(c,col,L){
 var x=c.shop,ti=SHOP.indexOf(x),N=SHOP.length,no=c.no||Math.max(1,Math.min(exCount(x.id),x.lim)),rh=Math.max(34,Math.min(54,Math.floor((innerHeight-300)/N)));
 sc.innerHTML='';stage.classList.add('dark');setGlow(col);
 var el=document.createElement('div');el.className='exb'+(/^year/.test(x.id)?' exb-gold':'');el.style.setProperty('--rh',rh+'px');el.style.setProperty('--xc',x.col);
 el.innerHTML='<div class="exb-bg"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="exb-top"><div class="exb-k">STORE EXCLUSIVE</div><div class="exb-o">1 IN <b class="exb-n">0</b> PACKS</div></div>'+
  '<div class="exb-b"><div class="exb-sel"></div>'+SHOP.map(function(z,i){return '<div class="exb-r" style="--rc:'+z.col+'"><span class="exb-p">'+z.rar+'</span><span class="exb-t">'+esc(z.t)+'</span><span class="exb-x">1 in '+fmtN(1/z.p)+'</span></div>'}).join('')+'</div><div class="exb-st"></div>';
 stage.insertBefore(el,stage.querySelector('.flash'));
 var rows=el.querySelectorAll('.exb-r'),sel=el.querySelector('.exb-sel'),num=el.querySelector('.exb-n'),oo=el.querySelector('.exb-o'),st=el.querySelector('.exb-st');
 var path=[];for(var i=N-1;i>=ti;i--)path.push(i);
 if(path.length<3){var tp=Math.max(0,ti-2);path=[];for(i=N-1;i>=tp;i--)path.push(i);for(i=tp+1;i<=ti;i++)path.push(i)}
 var shown=0;function roll(to){var from=shown,t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/260);shown=Math.round(from+(to-from)*k);num.textContent=fmtN(shown);if(k<1&&!skip)requestAnimationFrame(f);else{shown=to;num.textContent=fmtN(to)}})(t0)}
 function go(r){sel.style.transform='translateY('+(r*rh)+'px)';sel.style.setProperty('--rc',SHOP[r].col);oo.style.setProperty('--rc',SHOP[r].col);rows[r].classList.add('pass');roll(Math.round(1/SHOP[r].p))}
 void el.offsetWidth;el.classList.add('in');whoosh(.6);if(L>=4)riser(Math.min(3,path.length*.32));
 go(path[0]);
 var j=0;
 function step(){if(skip){go(ti);return Promise.resolve()}j++;if(j>=path.length)return Promise.resolve();
  var k=j/(path.length-1||1),dl=150+Math.pow(k,2.4)*(L>=6?760:L>=4?560:420);
  return sleep(dl).then(function(){go(path[j]);blip(260+(N-path[j])*70,.1,.1);if(L>=5&&j>path.length-4)quake(.4);return step()})}
 return sleep(650).then(step).then(function(){
  var r=rows[ti];r.classList.add('hit');el.classList.add('done');flash();boom(L>=6?1.6:1.1);ring(x.col,1.4);burst(x.col,L>=6?90:50);
  if(L>=4){bolt(x.col);bolt('#fff');thunder();quake(L>=6?1.6:.9)}if(L>=6){glitch();fireworks(x.col,6)}
  st.innerHTML='<b>'+(x.lim===1?'THE ONLY ONE':'#'+no+' OF '+x.lim)+'</b><span>'+(x.lim===1?'1 of 1 in existence':'You packed number '+no+' of '+x.lim)+'</span>';st.classList.add('on');
  return sleep(skip?0:(L>=6?2600:1900))}).then(function(){el.classList.add('out');return sleep(skip?0:380)}).then(function(){el.remove()})}
function rain(sw,c,col){var r=document.createElement('div');r.className='sw-rain';var h='',n=innerWidth<=560?14:22;
 for(var k=0;k<n;k++){var z=Math.random(),sz=Math.round(70+z*110),x=Math.round(k/n*100+(Math.random()-.5)*8),d=(Math.random()*.9).toFixed(2),t=(.55+(1-z)*.45).toFixed(2),rot=Math.round((Math.random()-.5)*24);
  h+='<img src="'+BASE+c.set.frame+'" alt="" style="left:'+x+'%;height:'+sz+'px;--d:'+d+'s;--t:'+t+'s;--r:'+rot+'deg;opacity:'+(.45+z*.55).toFixed(2)+';filter:drop-shadow(0 0 '+Math.round(8+z*22)+'px '+col+')'+(z<.3?' blur(2px)':'')+';z-index:'+Math.round(z*10)+'">'}
 r.innerHTML=h+'<i class="sw-glow"></i>';sw.appendChild(r);boom(.4);
 for(var q=0;q<9;q++)setTimeout(function(){if(!skip){tick();if(Math.random()<.35)whoosh(.25)}},120+q*95);
 setTimeout(function(){r.remove()},2600)}
function rareSwipe(c,pk){
 var col=c.set.col||'#f5c542',spo=SPO[pk.k]||SP.pack,n=spPool(pk).length||1,odds=Math.round(n/spo);
 sc.innerHTML='';var sw=document.createElement('div');sw.className='sw';sw.style.setProperty('--sc',col);stage.insertBefore(sw,stage.querySelector('.flash'));
 var slides=[
  '<div><div class="k">MadFut exclusive</div><div class="h">Untradeable</div><div class="n">You can\'t buy this card anywhere in the game</div></div>',
  '<div><div class="k">Card type</div><div class="h" style="font-size:clamp(34px,8vw,92px)">'+esc(c.set.name)+'</div></div>',
  '<div><div class="k">How rare</div><div class="h">1 in <span class="mfp-cnt2">0</span></div><div class="n">packs for this exact card · only 1 in '+Math.round(1/spo)+' '+esc(pk.name)+'s holds any untradeable</div><div class="bars"><i></i><i></i><i></i><i></i><i></i></div></div>'];
 var i=0;
 function next(){if(i>=slides.length||skip){sw.remove();return Promise.resolve()}
  var el=document.createElement('div');el.className='sw-s';el.innerHTML='<div class="sw-c">'+slides[i]+'</div>';if(i===1)rain(sw,c,col);sw.appendChild(el);void el.offsetWidth;el.classList.add('in');whoosh(.5);sparks(col,12);
  var last=i===2;i++;
  if(last){var num=el.querySelector('.mfp-cnt2'),t0=performance.now();(function up(t){var k=Math.min(1,(t-t0)/900);num.textContent=Math.round(odds*(1-Math.pow(1-k,3))).toLocaleString();if(k<1&&!skip)requestAnimationFrame(up);else num.textContent=odds.toLocaleString()})(t0);
   [].forEach.call(el.querySelectorAll('.bars i'),function(b,j){setTimeout(function(){b.classList.add('on');tick()},500+j*140)})}
  return sleep(last?2300:1500).then(function(){el.classList.remove('in');el.classList.add('out');return sleep(360)}).then(function(){el.remove();return next()})}
 return next()}

// 87-90 gold: rating climb (75 -> rating), lock-in, then flag + position slam, before the card flip
function glowUp(c,col){
 stage.classList.remove('dark');stage.classList.add('hot');setGlow(col);
 var nat=NAT[c.p[4]]||null,to=c.p[1],from=75;
 sc.innerHTML='<div class="gu"><div class="gu-ring"></div><div class="gu-in"><div class="gu-n">'+from+'</div><div class="gu-l">RATING</div><div class="gu-s"></div></div></div>';
 var el=sc.querySelector('.gu'),n=el.querySelector('.gu-n'),st=el.querySelector('.gu-s'),t0=performance.now(),D=1800,last=from;
 void el.offsetWidth;el.classList.add('on');whoosh(.6);
 return new Promise(function(res){(function f(t){var k=Math.min(1,(t-t0)/D),v=Math.round(from+(to-from)*(1-Math.pow(1-k,2.4)));
   if(v!==last){last=v;n.textContent=v;tick();if(v>=82){n.classList.remove('bump');void n.offsetWidth;n.classList.add('bump');burst(col,v>=86?10:5);if(v>=86)ring(col,.6)}}
   if(k<1&&!skip)requestAnimationFrame(f);else{n.textContent=to;res()}})(t0)})
 .then(function(){if(skip)return;n.classList.add('lock');flash();boom(1);ring(col,1.6);burst(col,34);quake(.8);return sleep(700)})
 .then(function(){if(skip)return;st.innerHTML=(nat?'<span class="gu-f">'+nat[1]+'</span>':'')+'<span class="gu-p">'+esc(c.p[2])+'</span>';st.classList.add('in');boom(.7);ring(col,1.1);burst(col,18);return sleep(1150)})
 .then(function(){el.classList.add('out');return sleep(skip?0:280)}).then(function(){sc.innerHTML='';stage.classList.remove('hot')})}
function walkout(c,col,L){
 stage.classList.remove('dark');stage.classList.add('hot');setGlow(col);
 sc.innerHTML='<div class="wo"></div>';var wo=sc.querySelector('.wo');
 var steps=c.shop?[['big','STORE<br>EXCLUSIVE',''],['sub',esc(c.shop.rar)+' · '+(c.shop.lim===1?'1 OF 1':'ONLY '+c.shop.lim),''],['big',esc(c.shop.big),'']].concat(c.shop.tk?[['sub',esc(c.shop.sub),'']]:[]):(NAT[c.p[4]]?[['flag',NAT[c.p[4]][1],esc(NAT[c.p[4]][0])]]:[]).concat([['big',esc(c.p[2]),'Position'],c.p[3]?['big',esc(c.p[3]),'Club']:['big',esc(c.set.name),c.sp?'Untradeable':'Card type']]);
 var i=0;
 function next(){if(i>=steps.length||skip){flash();return Promise.resolve()}var s=steps[i++];
  wo.innerHTML='<i class="streak"></i><div class="'+s[0]+' slam">'+s[1]+'</div>'+(s[2]?'<div class="sub slam" style="animation-delay:.12s">'+s[2]+'</div>':'');
  var bg=wo.querySelector('.big');if(bg&&s[1].length>10)bg.style.fontSize='clamp(44px,11vw,110px)';
  boom(.9);ring(col,1.1);burst(col,26);quake(.7);if(L>=5)bolt(col);if(L>=4&&i===steps.length)fireworks(col,2);
  return sleep(1400).then(function(){wo.innerHTML='';return sleep(200)}).then(next)}
 return next()}

function reveal(c,col,L){
 setGlow(col);stage.classList.remove('dark');if(L>=2)stage.classList.add('hot');
 var w=Math.round(Math.min(innerWidth*.62,280));
 var title=c.sp||c.promo?c.set.name+' pull':c.shop?(/^year/.test(c.shop.id)?'1 of 1: Whole Shop For A Year':'Store Exclusive · '+c.shop.t):(c.p[1]>=91?'Legend pull':c.p[1]>=87?'Elite pull':c.p[1]>=82?'Face card':'Best in pack');
 sc.innerHTML='<div class="rv l'+L+'"><div class="rays"></div>'+(L>=4?'<div class="rings"><i></i><i></i></div>':'')+'<div class="flip"><div class="fi" style="--cw:'+w+'px"><div class="fb"><div class="fbi"><b>MADFUT<br>SHOP</b></div></div><div class="fb fb2" aria-hidden="true"><div class="fbi"><b>MADFUT<br>SHOP</b></div></div><div class="ff">'+cardHTML(c,w)+'</div></div></div><div class="win">'+esc(title)+'</div><button class="open mfp-see">See all cards</button></div>';
 var rv=sc.firstChild,fi=rv.querySelector('.fi'),up=[560,700,950,950,1150,1350,1350][L],pulses=[0,1,3,2,3,4,4][L];
 fi.style.setProperty('--ud',up+'ms');void fi.offsetWidth;fi.classList.add('up');whoosh(.8);
 return sleep(up).then(function(){fi.classList.remove('up');fi.classList.add('held');var n=0;
  function p(){if(n>=pulses||skip)return Promise.resolve();n++;fi.classList.remove('pulse');void fi.offsetWidth;fi.classList.add('pulse');boom(.3+n*.12);tick();ring(col,.45+n*.25);burst(col,8+n*8);if(L>=5)bolt(col);return sleep(Math.max(300,560-n*70)).then(p)}
  return p()})
 .then(function(){fi.classList.remove('pulse','held');void fi.offsetWidth;fi.classList.add('flip');flash();shimmer();boom(L>=4?1.15:.6);ring(col,L>=4?2:1.1);if(L>=2)setTimeout(function(){ring('#fff',1)},120);quake(L>=4?1.6:L>=2?.9:.4);
  var cols=c.shop?['#f5c542','#fff','#6c2bd9']:[col,'#fff','#f5c542'];if(L>=1)confetti(cols,[0,70,120,130,230,320,340][L]);
  if(L>=4){fireworks(col,L>=5?7:4);embers(col)}else if(L>=2)embers(col);
  if(L>=5){bolt(col);setTimeout(function(){if(busy){bolt(col);bolt('#fff');thunder()}},300)}
  return sleep(750)})
 .then(function(){fi.classList.remove('flip');fi.classList.add('done');rv.classList.add('shown');if(!sc.querySelector('.tapc')){var tc=document.createElement('div');tc.className='tapc';tc.textContent='Tap anywhere to continue';sc.appendChild(tc)}skip=false;stage.querySelector('.skip').textContent='See all';return wait(rv.querySelector('.mfp-see'))})}

// ---------- untradeable walkout (cinematic) ----------
// Plays for every pack whose best card is an untradeable (c.sp). Chains + padlock, warp, nation / position / set
// clues, rating count-up, the real odds as a grid of packs, then the card flies out of "your" pack and flips.
var UTW_CSS=0;
function utwCss(){if(UTW_CSS)return;UTW_CSS=1;var st=document.createElement('style');st.textContent=[
'.mfp .utw{position:absolute;inset:0;z-index:3;overflow:hidden;perspective:1200px;background:#030208;color:#fff;font-family:"Barlow Condensed",Outfit,sans-serif;-webkit-user-select:none;user-select:none}',
'.mfp .utw-bg{position:absolute;inset:0;background:radial-gradient(70% 55% at 50% 55%,#1d0f3a 0%,#0a0618 55%,#030208 100%);transition:background .6s}',
'.mfp .utw.dark .utw-bg{background:#020103}.mfp .utw.gold .utw-bg{background:radial-gradient(70% 60% at 50% 45%,#4a3208 0%,#1a0f04 50%,#050302 100%)}',
'.mfp .utw-beams{position:absolute;inset:0;opacity:0;transition:opacity .5s;pointer-events:none}.mfp .utw.lit .utw-beams{opacity:1}',
'.mfp .utw-beams i{position:absolute;bottom:-10%;left:50%;width:22vmin;height:150vh;margin-left:-11vmin;transform-origin:50% 100%;background:linear-gradient(to top,rgba(255,214,90,.5),rgba(255,214,90,.07) 60%,transparent);filter:blur(6px)}',
'.mfp .utw-beams i:nth-child(1){animation:utwS1 3.2s ease-in-out infinite alternate}.mfp .utw-beams i:nth-child(2){animation:utwS2 2.7s ease-in-out infinite alternate}.mfp .utw-beams i:nth-child(3){animation:utwS3 3.6s ease-in-out infinite alternate}',
'@keyframes utwS1{from{transform:rotate(-36deg)}to{transform:rotate(-8deg)}}@keyframes utwS2{from{transform:rotate(30deg)}to{transform:rotate(4deg)}}@keyframes utwS3{from{transform:rotate(-14deg)}to{transform:rotate(22deg)}}',
'.mfp .utw canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}',
'.mfp .utw-cam{position:absolute;inset:0}',
'.mfp .utw-lock{position:absolute;inset:0;opacity:0;pointer-events:none}',
'.mfp .utw-ch{position:absolute;left:50%;top:50%;width:260vmax;height:clamp(26px,5vmin,44px);margin-left:-130vmax;margin-top:calc(clamp(26px,5vmin,44px)/-2);filter:drop-shadow(0 6px 10px rgba(0,0,0,.7)) drop-shadow(0 0 14px rgba(255,200,80,.35))}',
'.mfp .utw-ch svg{width:100%;height:100%;display:block}',
'.mfp .utw-pl{position:absolute;left:50%;top:50%;width:clamp(90px,22vmin,170px);height:auto;transform:translate(-50%,-44%);opacity:0;filter:drop-shadow(0 14px 24px rgba(0,0,0,.8)) drop-shadow(0 0 30px rgba(255,200,80,.5))}',
'.mfp .utw-pl .sh{transform:translateY(-22px)}',
'.mfp .utw-clue{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;pointer-events:none}',
'.mfp .utw-c{grid-area:1/1;display:grid;justify-items:center;gap:2vh;opacity:0}',
'.mfp .utw-big{font:700 clamp(110px,30vw,280px)/.85 var(--fd,system-ui);background:linear-gradient(#fff6c8,#ffd24a 45%,#c27a00);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 30px rgba(255,190,60,.55)) drop-shadow(0 8px 0 rgba(0,0,0,.5))}',
'.mfp .utw-flag{font-size:clamp(120px,34vw,260px);line-height:1;font-family:"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif;filter:drop-shadow(0 20px 40px rgba(0,0,0,.6))}',
'.mfp .utw-lab{font-weight:800;font-size:clamp(16px,3.4vw,26px);letter-spacing:.5em;text-indent:.5em;color:#ffe9a8;text-transform:uppercase;text-shadow:0 0 18px rgba(255,190,60,.6)}',
'.mfp .utw-set{font:700 clamp(46px,11vw,120px)/.95 var(--fd,system-ui);text-align:center;padding:0 16px;background:linear-gradient(100deg,#c27a00,#fff3b0 30%,#ffd24a 50%,#fff3b0 70%,#c27a00);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:utwSheen 1.4s linear infinite;filter:drop-shadow(0 0 24px rgba(255,190,60,.5))}',
'@keyframes utwSheen{to{background-position:-250% 0}}',
'.mfp .utw-odds{position:absolute;left:0;right:0;bottom:10vh;display:flex;justify-content:center;align-items:baseline;gap:.25em;font:700 clamp(40px,10vw,96px)/1 var(--fd,system-ui);opacity:0;pointer-events:none;filter:drop-shadow(0 0 24px rgba(255,200,70,.45)) drop-shadow(0 6px 0 rgba(0,0,0,.5))}',
'.mfp .utw-odds b{font-weight:700;background:linear-gradient(#fff6d6,#ffd24a 55%,#c98a12);-webkit-background-clip:text;background-clip:text;color:transparent}.mfp .utw-odds span{color:rgba(255,230,160,.45);font-size:.7em}',
'.mfp .utw-cw{position:absolute;left:50%;top:41%;transform:translate(-50%,-50%);transform-style:preserve-3d;opacity:0;pointer-events:none}',
'.mfp .utw-card{position:relative;transform-style:preserve-3d}',
'.mfp .utw-card>.card{backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:visible}',
'.mfp .utw-back{position:absolute;inset:0;transform:rotateY(180deg);backface-visibility:hidden;-webkit-backface-visibility:hidden;display:grid;place-items:center;background:radial-gradient(60% 50% at 50% 45%,#4a3208,#120b02 70%);-webkit-mask:var(--fr) center/100% 100%;mask:var(--fr) center/100% 100%}',
'.mfp .utw-back::after{content:"";position:absolute;inset:0;background:var(--fr) center/100% 100%;filter:brightness(.35) sepia(1) saturate(3) hue-rotate(-10deg);opacity:.8}',
'.mfp .utw-bl{position:relative;z-index:1;width:52%;aspect-ratio:1;border-radius:50%;padding:3%;background:conic-gradient(#9a6a12,#fff3c4,#ffd24a,#9a6a12,#fff3c4,#ffd24a,#9a6a12);box-shadow:0 0 30px rgba(255,200,80,.8),0 0 80px rgba(255,170,40,.45);animation:utwSpin 3s linear infinite}',
'.mfp .utw-bl img{width:100%;height:100%;display:block;border-radius:50%;animation:utwSpin 3s linear infinite reverse}',
'@keyframes utwSpin{to{transform:rotate(360deg)}}',
'.mfp .utw-sun{position:absolute;left:50%;top:50%;width:300%;aspect-ratio:1;margin:-150% 0 0 -150%;background:repeating-conic-gradient(rgba(255,214,90,.38) 0 5deg,transparent 5deg 15deg);-webkit-mask:radial-gradient(closest-side,#000 8%,rgba(0,0,0,.6) 35%,transparent 70%);mask:radial-gradient(closest-side,#000 8%,rgba(0,0,0,.6) 35%,transparent 70%);opacity:0;animation:utwSpin 18s linear infinite}',
'.mfp .utw-glow{position:absolute;inset:-25%;background:radial-gradient(closest-side,rgba(255,200,70,.75),rgba(255,140,20,.25) 55%,transparent);filter:blur(20px);opacity:0}',
'.mfp .utw-card>.card.sil{filter:brightness(0) drop-shadow(0 0 2px #ffd24a) drop-shadow(0 0 14px rgba(255,210,74,.9))}',
'.mfp .utw-ring{position:absolute;left:50%;top:50%;width:20vmin;height:20vmin;margin:-10vmin 0 0 -10vmin;border-radius:50%;border:6px solid rgba(255,230,160,.9);box-shadow:0 0 40px rgba(255,200,80,.9),inset 0 0 40px rgba(255,200,80,.6);opacity:0;pointer-events:none}',
'.mfp .utw-fl{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}',
'.mfp .utw-vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(85% 75% at 50% 50%,transparent 55%,rgba(0,0,0,.85))}',
'.mfp .utw-ti{position:absolute;left:0;right:0;bottom:calc(5vh + 70px);display:grid;justify-items:center;gap:8px;opacity:0;pointer-events:none;text-align:center}',
'.mfp .utw-ti b{font:700 clamp(30px,7vw,58px)/1 var(--fd,system-ui);background:linear-gradient(#fff,#ffd24a);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 16px rgba(255,200,70,.5))}',
'.mfp .utw-eng{display:flex;align-items:center;gap:10px;font-weight:700;font-size:clamp(12px,2.4vw,16px);letter-spacing:.3em;text-indent:.3em;color:#e9cf86;white-space:nowrap;text-transform:uppercase}',
'.mfp .utw-eng i{width:clamp(18px,6vw,70px);height:1px;background:linear-gradient(90deg,transparent,#e9cf86)}.mfp .utw-eng i:last-child{transform:scaleX(-1)}',
'.mfp .rv.utw-rv{position:absolute;left:0;right:0;bottom:calc(3vh + env(safe-area-inset-bottom,0px));z-index:4;display:grid;justify-items:center;background:none}',
'@media (prefers-reduced-motion:reduce){.mfp .utw-beams i,.mfp .utw-sun,.mfp .utw-bl,.mfp .utw-bl img{animation:none!important}}'
].join('\n');document.head.appendChild(st)}

function utwSnd(){
 var a=ac();if(!a)return null;var M=a.createGain();M.gain.value=.85;var cp=a.createDynamicsCompressor();cp.threshold.value=-12;cp.ratio.value=6;M.connect(cp);cp.connect(a.destination);
 var NB=a.createBuffer(1,a.sampleRate*2,a.sampleRate),d=NB.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 function env(g,t,at,pk,dc){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(pk,t+at);g.gain.exponentialRampToValueAtTime(.0001,t+at+dc)}
 function nz(t,dur,ty,f0,f1,pk,q){var s=a.createBufferSource();s.buffer=NB;s.loop=true;var f=a.createBiquadFilter();f.type=ty;f.Q.value=q||1;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);var g=a.createGain();env(g,t,Math.min(.02,dur/3),pk,dur);s.connect(f);f.connect(g);g.connect(M);s.start(t);s.stop(t+dur+.1)}
 function os(t,ty,f0,f1,dur,pk,at){var o=a.createOscillator();o.type=ty;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);var g=a.createGain();env(g,t,at||.005,pk,dur);o.connect(g);g.connect(M);o.start(t);o.stop(t+dur+(at||.005)+.1)}
 var S={
  boom:function(t,k){k=k||1;os(t,'sine',120,34,1.4,.9*k);os(t,'triangle',220,50,.4,.4*k);nz(t,.5,'lowpass',2400,200,.6*k)},
  hit:function(t){os(t,'sine',90,40,.35,.6);nz(t,.18,'bandpass',3000,800,.4,1.2)},
  riser:function(t,dur){var o=a.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(70,t);o.frequency.exponentialRampToValueAtTime(900,t+dur);var f=a.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(300,t);f.frequency.exponentialRampToValueAtTime(5000,t+dur);var g=a.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.2,t+dur);g.gain.exponentialRampToValueAtTime(.0001,t+dur+.05);o.connect(f);f.connect(g);g.connect(M);o.start(t);o.stop(t+dur+.1);nz(t,dur,'bandpass',300,6000,.22,2)},
  beat:function(t){os(t,'sine',70,40,.18,.9);os(t+.2,'sine',62,38,.22,.7)},
  tick:function(t,f){os(t,'triangle',f,f*1.02,.06,.25)},
  whoosh:function(t,dur){nz(t,dur||.5,'bandpass',400,4000,.45,.8)},
  shimmer:function(t,dur){dur=dur||2.5;[1568,2093,2637,3136,4186].forEach(function(f,i){os(t+i*.04,'sine',f,f*1.003,dur,.06,.01)})},
  clank:function(t,k){k=k||1;[523,1307,2210,3420,4870].forEach(function(f,i){os(t,'sine',f,f*.995,.5-i*.07,.16*k/(i*.6+1))});nz(t,.06,'highpass',2500,6000,.35*k)},
  lock:function(t){nz(t,.03,'highpass',3000,8000,.6);os(t,'square',2400,1800,.05,.15);[880,1760,2640].forEach(function(f){os(t+.01,'sine',f,f,.6,.08)});os(t,'sine',120,60,.25,.5)},
  pop:function(t){nz(t,.5,'lowpass',5000,300,.35);os(t,'sine',160,50,.3,.35)},
  launch:function(t){nz(t,.6,'bandpass',600,3500,.12,4)},
  crowd:function(t,dur){var s=a.createBufferSource();s.buffer=NB;s.loop=true;var f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=900;f.Q.value=.6;var g=a.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.32,t+.6);g.gain.setValueAtTime(.32,t+dur*.6);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(g);g.connect(M);s.start(t);s.stop(t+dur+.1)},
  choir:function(t,dur){[130.8,196,261.6,329.6,392].forEach(function(f){[.994,1.006].forEach(function(dt){var o=a.createOscillator();o.type='sawtooth';o.frequency.value=f*dt;var fl=a.createBiquadFilter();fl.type='lowpass';fl.frequency.value=1800;var g=a.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.045,t+.35);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(fl);fl.connect(g);g.connect(M);o.start(t);o.stop(t+dur+.1)})})}
 };
 return {play:function(n,at){if(!sound)return;try{S[n].apply(null,[a.currentTime+(at||0)].concat([].slice.call(arguments,2)))}catch(e){}},
  duck:function(to,dur){var t=a.currentTime;M.gain.cancelScheduledValues(t);M.gain.setValueAtTime(M.gain.value,t);M.gain.linearRampToValueAtTime(to,t+dur)}}}

function utWalk(c,pk){
 utwCss();
 var spo=SPO[pk.k]!=null?SPO[pk.k]:SP.pack,pool=spPool(pk).length||1,N=Math.max(2,Math.round(pool/spo));
 var nat=NAT[c.p[4]]||null,setName=String(c.set.name||'').replace(/ Cards$/,''),R=c.p[1];
 var snd=utwSnd()||{play:function(){},duck:function(){}},P=function(){snd.play.apply(null,arguments)};
 var ar=c.set.ar||.82,w=Math.round(Math.min(innerWidth*.74,400,innerHeight*.5*ar));
 sc.innerHTML='';stage.classList.remove('hot','dark');
 var u=document.createElement('div');u.className='utw';
 u.innerHTML='<div class="utw-bg"></div><div class="utw-beams"><i></i><i></i><i></i></div><div class="utw-cam"><canvas></canvas>'+
  '<div class="utw-lock"><div class="utw-ch c1"><svg viewBox="0 0 2400 60" preserveAspectRatio="xMidYMid meet"></svg></div><div class="utw-ch c2"><svg viewBox="0 0 2400 60" preserveAspectRatio="xMidYMid meet"></svg></div>'+
  '<svg class="utw-pl" viewBox="0 0 100 120"><defs><linearGradient id="utwpg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".45" stop-color="#ffd24a"/><stop offset="1" stop-color="#9a6a12"/></linearGradient><linearGradient id="utwps" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b8861e"/><stop offset=".5" stop-color="#fff3c4"/><stop offset="1" stop-color="#b8861e"/></linearGradient></defs><g class="sh"><path d="M28 56V36a22 22 0 0 1 44 0v20" fill="none" stroke="url(#utwps)" stroke-width="11" stroke-linecap="round"/></g><rect x="12" y="52" width="76" height="62" rx="12" fill="url(#utwpg)" stroke="#7a520c" stroke-width="2"/><rect x="18" y="57" width="64" height="8" rx="4" fill="rgba(255,255,255,.35)"/><circle cx="50" cy="80" r="8" fill="#3a2604"/><path d="M46 84h8l3 16H43z" fill="#3a2604"/></svg></div>'+
  '<div class="utw-clue"><div class="utw-c" data-c="nat">'+(nat?'<span class="utw-flag">'+nat[1]+'</span><span class="utw-lab">'+esc(nat[0])+'</span>':'')+'</div><div class="utw-c" data-c="pos"><span class="utw-big">'+esc(c.p[2])+'</span></div><div class="utw-c" data-c="set"><span class="utw-set">'+esc(setName)+'</span></div><div class="utw-c" data-c="rat"><span class="utw-big utw-rn">'+(R-17)+'</span></div></div>'+
  '<div class="utw-odds"><b>1</b><span>/</span><b>'+N.toLocaleString('en-GB')+'</b></div>'+
  '<div class="utw-ring"></div>'+
  '<div class="utw-cw" style="--fr:url('+BASE+c.set.frame+')"><div class="utw-sun"></div><div class="utw-glow"></div><div class="utw-card">'+cardHTML(c,w)+'<div class="utw-back"><div class="utw-bl"><img src="'+BASE+'mf-logo.webp" alt=""></div></div></div></div>'+
  '<div class="utw-ti"><b>WALKOUT!</b><span class="utw-eng"><i></i>'+esc(setName)+' · Untradeable<i></i></span></div>'+
  '<div class="utw-vig"></div><div class="utw-fl"></div></div>';
 sc.appendChild(u);
 var q=function(s){return u.querySelector(s)},cam=q('.utw-cam'),cv=q('canvas'),cx=cv.getContext('2d'),W=0,H=0,DPR=Math.min(2,devicePixelRatio||1);
 function size(){W=u.clientWidth;H=u.clientHeight;cv.width=W*DPR;cv.height=H*DPR;cx.setTransform(DPR,0,0,DPR,0,0)}size();
 // chains
 [].forEach.call(u.querySelectorAll('.utw-ch svg'),function(svg,k){var id='utwcg'+k,h='<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".5" stop-color="#e0a92e"/><stop offset="1" stop-color="#7a520c"/></linearGradient></defs>';for(var x=0;x<2400;x+=56){h+='<rect x="'+x+'" y="14" width="66" height="32" rx="16" fill="none" stroke="url(#'+id+')" stroke-width="9"/><rect x="'+(x+40)+'" y="25" width="44" height="10" rx="5" fill="url(#'+id+')" stroke="#5a3c08" stroke-width="2"/>'}svg.innerHTML=h});
 var card=q('.utw-card'),front=card.querySelector('.card'),back=q('.utw-back'),cw=q('.utw-cw');front.classList.remove('shine');
 card.style.width=front.offsetWidth+'px';card.style.height=front.offsetHeight+'px';
 // ---- canvas fx
 var Pt=[],dust=[],warp=0,warpS=[],rockets=[],G=null,shakeT=0,shakeA=0,shakeD=1,alive=true,last=performance.now();
 for(var i=0;i<70;i++)dust.push({x:Math.random(),y:Math.random(),r:Math.random()*1.8+.4,v:Math.random()*.02+.006,a:Math.random()*.5+.15});
 for(i=0;i<140;i++)warpS.push({a:Math.random()*Math.PI*2,d:Math.random(),v:.6+Math.random()*1.4});
 function burst(n,o){for(var i=0;i<n;i++){var an=Math.random()*Math.PI*2,s=(o.sp||600)*(.25+Math.random()*.9);Pt.push({x:o.x!=null?o.x:W/2,y:o.y!=null?o.y:H/2,vx:Math.cos(an)*s,vy:Math.sin(an)*s-(o.up||0),g:o.g!=null?o.g:300,life:o.life||(1+Math.random()*1.2),t:0,r:o.r||(1.5+Math.random()*2.5),c:o.c||['#fff3b0','#ffd24a','#e8b44a','#ffffff'][i%4],k:o.k||'sp',rot:Math.random()*6,vr:(Math.random()-.5)*12,w:6+Math.random()*10,h:4+Math.random()*6,dr:o.drag!=null?o.drag:1.6})}}
 function shake(a,d){shakeA=a;shakeT=shakeD=d}
 function gridMake(){var port=H>W,cols=Math.max(10,Math.round(Math.sqrt(N*(port?.62:1.9)))),rows=Math.ceil(N/cols);var s=Math.min(W*.86/(cols*1.28),H*.6/(rows*1.62)),ch=s*1.38,gx=s*.28,gy=s*.24,tw=cols*(s+gx)-gx,th=rows*(ch+gy)-gy,x0=(W-tw)/2,y0=(H-th)/2-H*.05,cells=[];for(var i=0;i<N;i++){var cc=i%cols,r=(i/cols)|0,x=x0+cc*(s+gx),y=y0+r*(ch+gy);cells.push({x:x,y:y,d:Math.hypot(x-W/2,y-H/2),l:0})}var md=0;cells.forEach(function(c){if(c.d>md)md=c.d});var best=0,bd=1e9;cells.forEach(function(c,i){var dd=Math.hypot(c.x-W*.53,c.y-H*.47);if(dd<bd){bd=dd;best=i}});G={cells:cells,cw:s,ch:ch,md:md,t:0,pick:best,z:1,win:0,dim:0}}
 function gridDraw(dt){if(!G)return;G.t+=dt;var p=G.cells[G.pick];cx.save();if(G.z!==1){var px=p.x+G.cw/2,py=p.y+G.ch/2;cx.translate(px,py);cx.scale(G.z,G.z);cx.translate(-px,-py)}
  var dec=Math.pow(.02,dt);for(var i=0;i<G.cells.length;i++){var c=G.cells[i],a=Math.min(1,Math.max(0,(G.t-c.d/G.md*.55)/.25));if(a<=0)continue;c.l*=dec;var base=.22*a*(1-G.dim*.85),lit=i===G.pick?Math.max(c.l,G.win):c.l;
   cx.fillStyle=lit>.05?'rgba(255,'+(210+lit*45|0)+','+(90+lit*150|0)+','+Math.min(1,base+lit)+')':'rgba(255,205,90,'+base+')';cx.fillRect(c.x,c.y,G.cw,G.ch)}
  if(G.win>0){cx.globalCompositeOperation='lighter';var gr=cx.createRadialGradient(p.x+G.cw/2,p.y+G.ch/2,0,p.x+G.cw/2,p.y+G.ch/2,G.cw*9);gr.addColorStop(0,'rgba(255,230,150,'+(.7*G.win)+')');gr.addColorStop(1,'rgba(255,200,80,0)');cx.fillStyle=gr;cx.fillRect(p.x-G.cw*9,p.y-G.cw*9,G.cw*19,G.cw*19);cx.globalCompositeOperation='source-over'}cx.restore()}
 function loop(now){if(!alive)return;var dt=Math.min(.05,(now-last)/1000);last=now;cx.clearRect(0,0,W,H);cx.globalCompositeOperation='lighter';
  dust.forEach(function(d){d.y-=d.v*dt*3;if(d.y<-.02)d.y=1.02;cx.fillStyle='rgba(255,215,120,'+d.a+')';cx.beginPath();cx.arc(d.x*W,d.y*H,d.r,0,7);cx.fill()});
  if(warp>0){warp-=dt;var k=Math.min(1,warp*2);cx.lineCap='round';warpS.forEach(function(s){s.d+=s.v*dt*1.8;if(s.d>1.2)s.d=.02;var r0=s.d*Math.max(W,H)*.7,r1=r0+40+s.d*260;cx.strokeStyle='rgba(255,225,130,'+(k*Math.min(1,s.d*2))+')';cx.lineWidth=1+s.d*3;cx.beginPath();cx.moveTo(W/2+Math.cos(s.a)*r0,H/2+Math.sin(s.a)*r0);cx.lineTo(W/2+Math.cos(s.a)*r1,H/2+Math.sin(s.a)*r1);cx.stroke()})}
  cx.globalCompositeOperation='source-over';gridDraw(dt);cx.globalCompositeOperation='lighter';
  for(var i=rockets.length-1;i>=0;i--){var r=rockets[i];r.t+=dt;var kk=Math.min(1,r.t/.7),y=H+10+(r.ty-H-10)*(1-Math.pow(1-kk,2));cx.fillStyle='rgba(255,230,160,.9)';cx.beginPath();cx.arc(r.x,y,2.5,0,7);cx.fill();if(kk>=1){rockets.splice(i,1);var pal=[['#ffd24a','#fff3b0'],['#ffffff','#ffe9b0'],['#e8b44a','#fff6d6']][Math.random()*3|0];burst(70,{x:r.x,y:r.ty,sp:420,g:120,life:1.6,drag:1.2,c:pal[0]});P('pop')}}
  for(i=Pt.length-1;i>=0;i--){var p=Pt[i];p.t+=dt;if(p.t>p.life){Pt.splice(i,1);continue}var dm=1-Math.min(1,p.dr*dt);p.vx*=dm;p.vy*=dm;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;var f=1-p.t/p.life;cx.globalAlpha=f;
   if(p.k==='sp'){cx.strokeStyle=p.c;cx.lineWidth=p.r;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x-p.vx*.04,p.y-p.vy*.04);cx.stroke()}
   else{cx.globalCompositeOperation='source-over';cx.save();cx.translate(p.x,p.y);cx.rotate(p.rot);cx.fillStyle=p.c;if(p.k==='cf'){cx.scale(1,Math.cos(p.rot*2));cx.fillRect(-p.w/2,-p.h/2,p.w,p.h)}else{cx.beginPath();cx.moveTo(0,-p.w);cx.lineTo(p.h,p.w*.6);cx.lineTo(-p.h,p.w*.4);cx.closePath();cx.fill()}cx.restore();cx.globalCompositeOperation='lighter'}}
  cx.globalAlpha=1;cx.globalCompositeOperation='source-over';
  if(shakeT>0){shakeT-=dt;var sk=shakeA*Math.max(0,shakeT)/shakeD;cam.style.transform='translate('+((Math.random()-.5)*sk)+'px,'+((Math.random()-.5)*sk)+'px)'}else if(cam.style.transform)cam.style.transform='';
  // show the face that points at the viewer (iPhone ignores backface-visibility here)
  var m=getComputedStyle(card).transform,cz=1;if(m&&m!=='none'){var v=m.match(/matrix(3d)?\(([^)]+)\)/);if(v&&v[1])cz=+v[2].split(',')[10]}front.style.visibility=cz>=0?'visible':'hidden';back.style.visibility=cz>=0?'hidden':'visible';
  requestAnimationFrame(loop)}
 requestAnimationFrame(loop);addEventListener('resize',size);
 // ---- helpers
 var an=function(el,k,o){var x={fill:'forwards'};for(var j in o)x[j]=o[j];return el.animate(k,x)};
 var timers=[],at=function(s,fn){timers.push(setTimeout(fn,s*1000))};
 function fl(a,d){an(q('.utw-fl'),[{opacity:a},{opacity:0}],{duration:d||500,easing:'ease-out'})}
 function ring(){an(q('.utw-ring'),[{opacity:1,transform:'scale(.3)'},{opacity:0,transform:'scale(9)'}],{duration:900,easing:'cubic-bezier(.1,.7,.3,1)'})}
 function slam(el,from){el.style.opacity=1;return an(el,[{opacity:0,transform:'scale('+(from||2.6)+')',filter:'blur(12px)'},{opacity:1,transform:'scale(.94)',filter:'blur(0)',offset:.6},{opacity:1,transform:'scale(1)'}],{duration:380,easing:'cubic-bezier(.2,.9,.3,1)'})}
 function out(el,d){return an(el,[{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(.7) translateY(-20px)'}],{duration:d||260,easing:'ease-in'})}
 var fin=false,resolve;
 // ---- timeline
 u.classList.add('dark');
 var L1=q('.utw-lock'),c1=q('.utw-ch.c1'),c2=q('.utw-ch.c2'),pl=q('.utw-pl'),sh=pl.querySelector('.sh');
 at(.1,function(){L1.style.opacity=1;an(c1,[{transform:'rotate(-32deg) translateX(-110vmax)'},{transform:'rotate(-32deg) translateX(6px)',offset:.85},{transform:'rotate(-32deg) translateX(0)'}],{duration:420,easing:'cubic-bezier(.3,.9,.3,1)'});an(c2,[{transform:'rotate(32deg) translateX(110vmax)'},{transform:'rotate(32deg) translateX(-6px)',offset:.85},{transform:'rotate(32deg) translateX(0)'}],{duration:420,delay:170,easing:'cubic-bezier(.3,.9,.3,1)'});
  P('boom',0,.5);P('whoosh',0,.35);P('clank',.36);P('whoosh',.17,.35);P('clank',.53,1.1)});
 at(.48,function(){shake(10,.25)});at(.65,function(){shake(12,.25)});
 at(.85,function(){pl.style.opacity=1;an(pl,[{transform:'translate(-50%,-160%) scale(.9)',opacity:0},{transform:'translate(-50%,-40%) scale(1.04)',opacity:1,offset:.75},{transform:'translate(-50%,-44%) scale(1)',opacity:1}],{duration:380,easing:'cubic-bezier(.4,0,.6,1)'});P('whoosh',0,.3);P('clank',.3,.7)});
 at(1.35,function(){an(sh,[{transform:'translateY(-22px)'},{transform:'translateY(2px)',offset:.7},{transform:'translateY(0)'}],{duration:140,easing:'ease-in'});P('lock',.1)});
 at(1.48,function(){fl(.55,350);ring();shake(16,.35);burst(70,{sp:700,life:1})});
 at(1.7,function(){an(pl,[{filter:'drop-shadow(0 0 30px rgba(255,200,80,.5))'},{filter:'drop-shadow(0 0 70px rgba(255,220,120,1)) brightness(1.6)'}],{duration:400})});
 at(2.3,function(){an(L1,[{opacity:1},{opacity:0}],{duration:200});u.classList.remove('dark');u.classList.add('lit');fl(1,700);ring();P('boom',0,1.2);P('whoosh',0,.8);shake(22,.7);burst(140,{sp:1100,life:1.4});burst(40,{k:'sh',sp:800,g:900,c:'#e0a92e',life:1.4,drag:.6});burst(30,{k:'sh',sp:700,g:900,c:'#2a1a06',life:1.6,drag:.6});warp=.75});
 var clue=function(id,t,from){at(t,function(){var el=q('[data-c='+id+']');if(!el.innerHTML)return;slam(el,from);P('hit');P('whoosh',0,.4);P('beat',.5);shake(8,.3);burst(40,{sp:500,life:.9})});at(t+.95,function(){out(q('[data-c='+id+']'))})};
 clue('nat',3.1);clue('pos',4.2);
 at(5.3,function(){var el=q('[data-c=set]');slam(el,1.6);P('boom',0,.6);P('shimmer',0,1.2);shake(10,.4);ring()});at(6.35,function(){out(q('[data-c=set]'))});
 at(6.6,function(){var el=q('[data-c=rat]'),n=el.querySelector('.utw-rn'),r=R-17;el.style.opacity=1;an(el,[{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'scale(1)'}],{duration:250});P('riser',0,1.1);
  (function step(){r++;n.textContent=r;P('tick',0,500+(r-(R-17))*70);an(n,[{transform:'scale(1.12)'},{transform:'scale(1)'}],{duration:90});if(r<R)timers.push(setTimeout(step,Math.max(28,95-(r-R+17)*4)));else{P('boom',0,1.1);P('shimmer',0,1.5);fl(.9,500);ring();shake(18,.5);burst(160,{sp:1200,life:1.6});u.classList.add('gold');an(n,[{transform:'scale(1.6)',filter:'brightness(2)'},{transform:'scale(1)',filter:'brightness(1)'}],{duration:500,easing:'cubic-bezier(.2,1.4,.4,1)'})}})();
 });
 at(8.5,function(){out(q('[data-c=rat]'),300)});
 // the odds: one pack in N
 at(8.7,function(){u.classList.remove('gold','lit');u.classList.add('dark');gridMake();P('riser',0,1.6);P('shimmer',.1,1.4)});
 at(9.35,function(){var n=0,dl=25;(function hop(){if(!G)return;if(n<14){G.cells[Math.floor(Math.random()*G.cells.length)].l=1;P('tick',0,900+Math.random()*900);n++;dl*=1.12;timers.push(setTimeout(hop,dl))}else{
   G.win=1;G.dim=1;P('boom',0,1);P('shimmer',0,2);P('lock');fl(.35,300);shake(10,.3);var p=G.cells[G.pick];burst(60,{x:p.x+G.cw/2,y:p.y+G.ch/2,sp:420,life:1.1});
   var o=q('.utw-odds');o.style.opacity=1;an(o,[{opacity:0,transform:'translateY(16px)',filter:'blur(8px)'},{opacity:1,transform:'none',filter:'blur(0)'}],{duration:600,easing:'cubic-bezier(.2,.8,.2,1)'})}})()});
 var from=[0,0];
 at(10.95,function(){out(q('.utw-odds'),300);var t0=performance.now();(function zz(now){if(!G)return;var k=Math.min(1,(now-t0)/600);G.z=1+Math.pow(k,3)*60;if(k<1)requestAnimationFrame(zz)})(t0);P('whoosh',0,.7);P('riser',0,.6)});
 at(11.55,function(){if(G){var p=G.cells[G.pick];from=[p.x+G.cw/2-W/2,p.y+G.ch/2-H*.41]}G=null;fl(1,500);u.classList.remove('dark');u.classList.add('lit','gold')});
 // the card flies out of that pack, spinning, back first
 at(11.6,function(){cw.style.opacity=1;P('riser',0,1.4);P('whoosh',.2,1);
  an(cw,[{transform:'translate(calc(-50% + '+from[0]+'px),calc(-50% + '+from[1]+'px)) scale(.05)'},{transform:'translate(-50%,-50%) scale(1)'}],{duration:900,easing:'cubic-bezier(.15,.85,.3,1)'});
  an(card,[{transform:'rotateY(180deg) rotateZ(-8deg)'},{transform:'rotateY(900deg) rotateZ(0)'}],{duration:1500,easing:'cubic-bezier(.3,0,.2,1)'});an(q('.utw-glow'),[{opacity:0},{opacity:1}],{duration:1500})});
 at(13.1,function(){front.classList.add('sil');an(card,[{transform:'rotateY(900deg)'},{transform:'rotateY(1080deg) scale(1.04)'}],{duration:500,easing:'cubic-bezier(.2,.9,.3,1)'});P('hit',.35);P('beat',.5);P('riser',.4,.8)});
 at(13.85,function(){snd.duck(.15,.35);u.classList.add('dark');u.classList.remove('lit');an(card,[{transform:'rotateY(1080deg) scale(1.04)'},{transform:'rotateY(1080deg) scale(.96)'}],{duration:500,easing:'ease-in'});P('beat')});
 at(14.35,function(){snd.duck(.85,.05);u.classList.remove('dark');u.classList.add('lit');front.classList.remove('sil');
  an(front,[{filter:'brightness(4) saturate(0)'},{filter:'brightness(1) saturate(1)'}],{duration:700,easing:'ease-out',fill:'none'});
  an(card,[{transform:'rotateY(1080deg) scale(1.12)'},{transform:'rotateY(1080deg) scale(1)'}],{duration:700,easing:'cubic-bezier(.2,1.4,.4,1)'});
  an(cam,[{scale:'1'},{scale:'1.06'},{scale:'1'}],{duration:2600,easing:'ease-in-out',fill:'none'});
  P('boom',0,1.6);P('boom',.12,1);P('choir',0,5);P('shimmer',0,3);P('crowd',0,5.5);P('whoosh',0,.7);
  var hd=front.querySelector('.c-fimg,.c-fbx');if(hd){hd.style.zIndex=2;hd.style.transformOrigin='50% 90%';an(hd,[{transform:'translateY(0) scale(1)'},{transform:'translateY(-26%) scale(1.6)',filter:'drop-shadow(0 0 36px rgba(255,210,74,1)) brightness(1.3)',offset:.22},{transform:'translateY(-24%) scale(1.55)',filter:'drop-shadow(0 0 28px rgba(255,210,74,.9)) brightness(1.15)',offset:.62},{transform:'translateY(0) scale(1)'}],{duration:2300,easing:'cubic-bezier(.25,.9,.3,1)',fill:'none'})}
  an(q('.utw-sun'),[{opacity:0,transform:'scale(.4)'},{opacity:1,transform:'scale(1.15)'},{opacity:.85,transform:'scale(1)'}],{duration:1400,easing:'cubic-bezier(.2,.9,.3,1)'});
  [0,180,360].forEach(function(d){timers.push(setTimeout(ring,d))});fl(1,900);shake(26,.8);
  burst(220,{sp:1500,life:2});burst(160,{k:'cf',sp:900,up:500,g:520,life:3.4,drag:.9});
  [0,.35,.7,1.1,1.5,1.9,2.4].forEach(function(d){at(d,function(){P('launch');rockets.push({x:W*(.15+Math.random()*.7),ty:H*(.12+Math.random()*.3),t:0})})})});
 at(15.8,function(){P('whoosh',0,.4);P('hit',.3);shake(10,.3)});
 at(16.0,function(){an(q('.utw-ti'),[{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:500});P('whoosh',0,.6)});
 at(16.6,finish);
 function finish(){if(fin)return;fin=true;timers.forEach(clearTimeout);timers=[];
  if(skip){document.getAnimations&&u.getAnimations({subtree:true}).forEach(function(a){try{a.finish()}catch(e){}});[].forEach.call(u.querySelectorAll('.utw-lock,.utw-c,.utw-odds'),function(e){e.style.opacity=0});G=null;cw.style.opacity=1;cw.getAnimations().forEach(function(a){a.cancel()});cw.style.transform='translate(-50%,-50%)';q('.utw-glow').style.opacity=1;q('.utw-sun').style.opacity=.85;q('.utw-ti').style.opacity=1;front.classList.remove('sil');u.className='utw lit gold';P('boom',0,1);P('choir',0,4);fl(1,600);burst(200,{sp:1400,life:2})}
  card.getAnimations().forEach(function(a){a.cancel()});var t0=performance.now();
  (function idle(now){if(!alive)return;var k=(now-t0)/1000;card.style.transform='rotateY('+(Math.sin(k*.8)*10)+'deg) rotateX('+(Math.sin(k*.6)*5)+'deg) translateY('+(Math.sin(k*1.2)*6)+'px)';if(Math.random()<.08)burst(1,{x:W/2+(Math.random()-.5)*W*.5,y:H*.5+(Math.random()-.5)*H*.4,sp:60,g:-20,life:1.6,k:'cf',c:'#ffd24a'});requestAnimationFrame(idle)})(t0);
  skip=false;stage.querySelector('.skip').textContent='See all';
  var rv=document.createElement('div');rv.className='rv shown utw-rv';rv.innerHTML='<button class="open mfp-see">See all cards</button>';sc.appendChild(rv);
  rv.querySelector('.mfp-see').addEventListener('click',function(){alive=false;removeEventListener('resize',size);resolve()},{once:true})}
 var sk=setInterval(function(){if(!busy){clearInterval(sk);alive=false;return}if(skip&&!fin){clearInterval(sk);finish()}if(fin)clearInterval(sk)},100);
 return new Promise(function(r){resolve=r})}

function summary(cards,pk){
 stage.classList.remove('hot','dark');stage.querySelector('.skip').style.display='none';
 var slot=function(c,i,w,cls){var d='style="animation-delay:'+(i*.06)+'s"';cls=cls||'slot';
  if(c.shop)return '<div class="'+cls+'" '+d+'>'+cardHTML(c,w)+'<div class="pr"><b>Store Exclusive</b><span class="pl"><br>Claim within 48 hours</span></div><button class="claim prize" data-prize="'+i+'">Claim</button></div>';
  var pr=priceOf(c);return '<div class="'+cls+((lvlOf(c)>=4||c.sp||c.promo)?' wk':'')+'" '+d+'>'+cardHTML(c,w)+'<div class="pr"><b>'+money(pulled(pr))+'</b> <s>'+money(pr)+'</s><span class="pl"><br>Pulled price</span></div><button class="claim" data-i="'+i+'"><span class="lg">Add to basket</span><span class="smx">Add</span></button></div>'};
 var b0=cards[0],gc=b0.shop?b0.shop.col:(b0.sp||b0.promo)?b0.set.col:b0.p[1]<65?GLOW.bronze:b0.p[1]<75?GLOW.silver:'#ffcc4d';
 var spk='';for(var k=0;k<18;k++)spk+='<i style="--a:'+(k*20+Math.round(Math.random()*12))+'deg;--d:'+(Math.random()*1.6).toFixed(2)+'s;--r:'+(55+Math.round(Math.random()*35))+'%"></i>';
 var bw=Math.round(innerWidth<=560?Math.min(innerWidth*.42,190):Math.min(innerWidth*.62,260)),bar=b0.shop?2/3:((b0.set||SETS[0]).ar||.82),bmid=Math.round(bw/bar/2),jet='';for(k=0;k<28;k++){var sd=k%2?1:-1;jet+='<b style="top:'+(140+bmid+Math.round((Math.random()-.5)*bw/bar*.7))+'px;left:calc(50% + '+(sd*bw/2*.92).toFixed(0)+'px);--dx:'+(sd*(50+Math.random()*110)).toFixed(0)+'px;--dy:'+((Math.random()-.5)*90).toFixed(0)+'px;--d:'+(Math.random()*1.8).toFixed(2)+'s;--z:'+(.5+Math.random()*.9).toFixed(2)+'"></b>'}var hero='<div class="best" style="--gc:'+gc+'"><div class="best-fx" aria-hidden="true"><div class="best-glow"></div>'+spk+jet+'</div>'+slot(b0,0,bw,'slot big')+'</div>';
 var rows=cards.slice(1).map(function(c,i){return slot(c,i+1,150)}).join('');
 var pl=cards.filter(function(c){return c.p}),all=pl.reduce(function(a,c){return a+pulled(priceOf(c))},0);
 sc.innerHTML='<div class="sum"><h2>Your '+esc(pk.name)+'</h2><p>Add the cards you want to your basket. Cards you leave are gone when you open the next pack.</p>'+hero+'<div class="grid">'+rows+'</div><div class="acts"><button class="open mfp-all">Add all '+pl.length+' · '+money(all)+'</button><button class="ghost mfp-again">Open another</button><button class="ghost mfp-close">Back to packs</button></div></div>';
 var sum=sc.querySelector('.sum');var bc=sum.querySelector('.best .card');if(bc){var bs=document.createElement('i');bs.className='bshine';var bgi=getComputedStyle(bc).backgroundImage;if(bc.classList.contains('fr')&&bgi&&bgi!=='none'){bs.style.webkitMaskImage=bgi;bs.style.maskImage=bgi}bc.appendChild(bs)}
 if(DEAL&&!DEAL.seen)setTimeout(function(){if(DEAL&&!DEAL.seen&&stage.classList.contains('on'))dealShow()},1800);else dealWant=1;
 [].forEach.call(sum.querySelectorAll('.claim[data-i]'),function(b){b.onclick=function(){addCard(cards[+b.dataset.i],b)}});
 [].forEach.call(sum.querySelectorAll('.claim[data-prize]'),function(b){b.onclick=function(){claimPrize(cards[+b.dataset.prize],b)}});
 sum.querySelector('.mfp-all').onclick=function(e){var btn=e.currentTarget;[].forEach.call(sum.querySelectorAll('.claim[data-i]:not([disabled])'),function(b){addCard(cards[+b.dataset.i],b,true)});btn.disabled=true;btn.textContent='All added';toast('Pack added to your basket.')};
 if(b0.shop)exCert(b0,sum);return new Promise(function(r){sum.querySelector('.mfp-close').onclick=function(){close();r()};sum.querySelector('.mfp-again').onclick=function(){close();r();setTimeout(function(){open(pk)},50)}})}
function close(){embers(false);[].forEach.call(stage.querySelectorAll('.excert,.exl'),function(e){e.remove()});stage.classList.remove('on','hot','dark');document.documentElement.style.overflow='';document.documentElement.classList.remove('mfp-open');zlSync();bleedOff();sc.innerHTML='';P=[]}

// ---------- basket (real Ecwid cart) ----------
function addCard(c,b,quiet){
 if(b.classList.contains('on')){if(!quiet)removeCard(c,b);return}
 var pr=priceOf(c),pid=CFG.PRODUCTS[String(pr)],label=c.p[0]+' '+c.p[1]+' '+c.p[2]+(c.sp||c.promo?' ('+c.set.name+')':'');
 b.disabled=true;b.textContent='Adding…';
 if(!window.Ecwid||!Ecwid.Cart||!pid){b.disabled=false;b.textContent='Add to basket';toast('Basket isn\'t ready yet. Try again in a second.');return}
 signPull(c,label,pr).then(function(code){label=label+' \u00b7 '+(code||'unverified');
 Ecwid.Cart.addProduct({id:pid,quantity:1,options:{'Player':label},callback:function(ok){
  if(ok){track({t:'add',n:1,v:pulled(pr)});if(STATS){STATS.added++;renderStats(false)}b.classList.add('on');b.disabled=false;b.dataset.lab=label;b.dataset.pid=pid;b.innerHTML='<span class="lg">In basket \u2713 \u00b7 Remove</span><span class="smx">\u2713 Remove</span>';b.setAttribute('aria-label',label+' is in your basket. Tap to remove');inBasket++;basketVal+=pulled(pr);renderBar();if(!quiet)addedToast(label)}
  else{b.disabled=false;b.textContent='Add to basket';toast('Couldn\'t add that card. Try again.')}}})})}
var PAYMIN=.5;
function addedToast(label){var n=label.split(' \u00b7 ')[0]+' added to your basket.';Ecwid.Cart.get(function(c){var t=(c&&c.items||[]).reduce(function(a,i){return a+(+(i.product&&i.product.price)||0)*(+i.quantity||1)},0);toast(t>0&&t<PAYMIN?n+' Card payments start at 50p, so add another card before you check out.':n)})}
function removeCard(c,b){
 var lab=b.dataset.lab,pid=+b.dataset.pid,pr=priceOf(c);if(!window.Ecwid||!Ecwid.Cart)return;
 b.disabled=true;b.textContent='Removing…';
 Ecwid.Cart.get(function(cart){var items=(cart&&cart.items)||[],ix=-1;for(var i=items.length-1;i>=0;i--){var it=items[i];if(it.product&&it.product.id===pid&&it.options&&it.options.Player===lab){ix=i;break}}
  function done(ok){b.disabled=false;if(ok){b.classList.remove('on');b.innerHTML='<span class="lg">Add to basket</span><span class="smx">Add</span>';b.removeAttribute('aria-label');inBasket=Math.max(0,inBasket-1);basketVal=Math.max(0,Math.round((basketVal-pulled(pr))*100)/100);renderBar();var all=document.querySelector('#mfp-stage .mfp-all');if(all){all.disabled=false;all.textContent='Add the rest'}toast(lab.split(' \u00b7 ')[0]+' removed from your basket.')}else{b.innerHTML='<span class="lg">In basket \u2713 \u00b7 Remove</span><span class="smx">\u2713 Remove</span>';toast('Couldn\'t remove that card. Try again.')}}
  if(ix<0){done(true);return}
  try{Ecwid.Cart.removeProduct(ix,function(){done(true)})}catch(e){done(false)}})}
function claimPrize(c,b){
 var code=c.code||'';if(!code){toast('Screenshot this and message us in chat to claim your '+c.shop.t+'.');return}
 b.disabled=true;b.textContent=code;
 try{navigator.clipboard.writeText(code)}catch(e){}
 toast('Code '+code+' copied. Send it to us with a screenshot to claim your '+c.shop.t+'.');
 setTimeout(function(){if(window.mfqOpenChat)window.mfqOpenChat();else location.hash='chat'},900)}
function renderBar(){var bar=$('mfp-bar');bar.classList.toggle('on',inBasket>0);document.documentElement.classList.toggle('mfp-baron',inBasket>0);bar.querySelector('b').textContent=money(basketVal);bar.querySelector('span').textContent=inBasket+(inBasket===1?' card added':' cards added')}
/* ---- Pack deals: every 5th pack, a single-use 15-minute coupon from the server ---- */
var DEAL=null,DEALN=0,dealWant=0,dealIv=0;
function dealCSS(){if($('mfp-dcss'))return;var st=document.createElement('style');st.id='mfp-dcss';st.textContent='#mfp-deal{position:fixed;inset:0;z-index:2147483060;display:none;place-items:center;padding:16px;font-family:"Clash Display",system-ui,sans-serif;color:#fff}#mfp-deal.on{display:grid;animation:mfpDIn .25s ease-out}#mfp-deal .dbg{position:absolute;inset:0;background:rgba(5,4,13,.78)}#mfp-deal .dw{position:relative;width:min(380px,100%);max-height:calc(100dvh - 32px);overflow:auto;border-radius:22px;padding:18px 18px 14px;background:linear-gradient(#1c0f42,#0d0a24) padding-box,linear-gradient(135deg,#ffcc4d,#ff2d87 55%,#7c3aed) border-box;border:2px solid transparent;box-shadow:0 20px 60px rgba(0,0,0,.6);animation:mfpDPop .4s cubic-bezier(.2,1.4,.4,1)}#mfp-deal .dx{position:absolute;top:10px;right:10px;width:34px;height:34px;border-radius:50%;border:0;background:rgba(255,255,255,.08);color:#fff;font-size:15px;cursor:pointer}#mfp-deal .dtop{display:flex;align-items:center;gap:10px;margin:0 40px 12px 0;flex-wrap:wrap}#mfp-deal .dtag{font-weight:700;font-size:13px;letter-spacing:.06em;text-transform:uppercase;padding:5px 10px;border-radius:99px;background:linear-gradient(135deg,#ff2d87,#ff9f1a)}#mfp-deal .dtime{font-size:13px;color:#c9c3e6}#mfp-deal .dtime b,#mfp-dchip b{font-variant-numeric:tabular-nums;color:#ffcc4d}#mfp-deal h3{margin:4px 0 2px;font:600 30px/1.05 "Clash Display",system-ui,sans-serif;letter-spacing:-.01em}#mfp-deal h3 b{color:#ffcc4d}#mfp-deal .dsub{margin:0 0 14px;color:#c9c3e6;font-size:14px}#mfp-deal .dits{display:grid;gap:8px;margin-bottom:12px}#mfp-deal .di{display:flex;gap:12px;align-items:center;padding:10px;border-radius:14px;background:rgba(255,255,255,.06)}#mfp-deal .di img,#mfp-deal .dimg{width:64px;height:64px;flex:none;border-radius:10px;object-fit:cover;background:rgba(255,255,255,.08)}#mfp-deal .di b{display:block;font-weight:600;font-size:15px;line-height:1.2;margin-bottom:4px}#mfp-deal .di span{font-size:15px;font-weight:700;color:#7dffb0}#mfp-deal .di s{color:#8f88b3;font-weight:500;margin-right:4px}#mfp-deal .dplus{display:block;text-align:center;font-style:normal;font-weight:700;color:#ffcc4d;margin:-4px 0}#mfp-deal .dcode{width:100%;display:flex;align-items:center;gap:10px;padding:11px 14px;margin-bottom:10px;border-radius:12px;border:1.5px dashed rgba(255,204,77,.6);background:rgba(255,204,77,.08);color:#fff;cursor:pointer;font:inherit;text-align:left}#mfp-deal .dcode span{font-size:12px;color:#c9c3e6}#mfp-deal .dcode b{font:700 17px/1 ui-monospace,Menlo,monospace;letter-spacing:.04em;flex:1}#mfp-deal .dcode em{font-style:normal;font-size:13px;font-weight:700;color:#ffcc4d}#mfp-deal .dgo,#mfp-deal .dno{width:100%;min-height:50px;border-radius:14px;font-size:16px;margin-bottom:8px}#mfp-deal .dgo{background:linear-gradient(135deg,#ffcc4d,#ff9f1a);color:#1a1033;border:0;font-weight:700}#mfp-deal .dno{background:transparent;border:1px solid rgba(255,255,255,.16);color:#c9c3e6}#mfp-deal .dfine{margin:2px 0 0;text-align:center;font-size:12px;color:#8f88b3}#mfp-dchip{position:fixed;left:14px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:2147483004;display:none;place-items:center;width:54px;height:54px;padding:0;border:0;border-radius:50%;background:radial-gradient(circle,#1c0f42 0 21px,transparent 22px),conic-gradient(#ffcc4d calc(var(--p,1)*360deg),rgba(255,255,255,.14) 0);box-shadow:0 6px 18px rgba(0,0,0,.5);cursor:pointer;-webkit-tap-highlight-color:transparent}#mfp-dchip.on{display:grid}html.mfp-open #mfp-dchip{display:none!important}#mfp-dchip b{font:700 22px/1 "Clash Display",system-ui,sans-serif;color:#ffcc4d}html.mfp-baron #mfp-dchip,html.mfp-open #mfp-dchip{bottom:calc(88px + env(safe-area-inset-bottom,0px))}@keyframes mfpDIn{from{opacity:0}}@keyframes mfpDPop{from{opacity:0;transform:scale(.9) translateY(14px)}}@media (prefers-reduced-motion:reduce){#mfp-deal.on,#mfp-deal .dw{animation:none}}';document.head.appendChild(st)}
function dealLoad(){dealCSS();try{var o=JSON.parse(LS('mfp_deal')||'null');if(o&&o.exp>Date.now())DEAL=o;else LS('mfp_deal',null)}catch(e){}DEALN=+LS('mfp_dn')||0;dealChip()}
function dealSave(){if(DEAL)LS('mfp_deal',JSON.stringify(DEAL));else LS('mfp_deal',null)}
function dealTick(){try{rwTick()}catch(e){}DEALN++;LS('mfp_dn',String(DEALN));if(DEALN%5||!CFG.STATS||(DEAL&&DEAL.exp>Date.now()+60000))return;dealWant=0;
 fetchT(CFG.STATS+'?'+(TESTQ?'test=1&':'')+'deal=1&pid='+encodeURIComponent(lbMe().pid)+'&_='+Date.now(),15000).then(function(r){return r.json()}).then(function(d){if(d&&d.ok&&d.items&&d.items.length){d.seen=0;DEAL=d;dealSave();if(dealWant&&stage.classList.contains('on'))setTimeout(dealShow,400)}}).catch(function(){})}
function dealLeft(){return DEAL?Math.max(0,DEAL.exp-Date.now()):0}
function dealFmt(ms){var s=Math.ceil(ms/1000);return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
function dealGone(){DEAL=null;dealSave();var m=$('mfp-deal');if(m)m.classList.remove('on');dealChip()}
function dealClock(){clearInterval(dealIv);dealIv=0;if(!DEAL)return;var run=function(){if(document.visibilityState==='hidden')return;var l=dealLeft();if(!l){dealGone();return}var t=dealFmt(l);[].forEach.call(document.querySelectorAll('.mfp-dt'),function(e){e.textContent=t});var c=$('mfp-dchip');if(c&&c.classList.contains('on')){c.style.setProperty('--p',(l/(15*60000)).toFixed(3));c.setAttribute('aria-label','Your pack deal: '+t+' left')}};run();if(DEAL)dealIv=setInterval(run,1000)}
function dealChip(){var c=$('mfp-dchip');if(!c){c=document.createElement('button');c.id='mfp-dchip';c.type='button';c.innerHTML='<b>%</b>';c.onclick=dealShow;document.body.appendChild(c)}
 var dm=$('mfp-deal'),mo=!!(dm&&dm.classList.contains('on')),on=!!(DEAL&&DEAL.seen&&dealLeft()>0&&!mo);c.classList.toggle('on',on);if(on||mo)dealClock();else{clearInterval(dealIv);dealIv=0}}
function dealShow(){if(!DEAL||!dealLeft())return dealGone();var d=DEAL,m=$('mfp-deal');d.seen=1;dealSave();
 if(!m){m=document.createElement('div');m.id='mfp-deal';m.className='mfp';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-labelledby','mfp-deal-t');document.body.appendChild(m)}
 var full=d.items.reduce(function(a,x){return a+x.p},0),now=d.items.reduce(function(a,x){return a+x.np},0);
 var head=d.pair?'<h3 id="mfp-deal-t">Both for <b>'+money(Math.round(now*100)/100)+'</b></h3><p class="dsub">Save '+d.pct+'% on this pair \u00b7 was '+money(Math.round(full*100)/100)+'</p>':'<h3 id="mfp-deal-t"><b>'+d.pct+'% off</b></h3><p class="dsub">One of our bestsellers, just for you</p>';
 var its=d.items.map(function(x){return '<div class="di">'+(x.img?'<img src="'+esc(x.img)+'" alt="" loading="lazy" onerror="this.remove()">':'<i class="dimg"></i>')+'<div><b>'+esc(x.n)+'</b><span><s>'+money(x.p)+'</s> '+money(x.np)+'</span></div></div>'}).join(d.pair?'<i class="dplus">+</i>':'');
 m.innerHTML='<div class="dbg"></div><div class="dw"><button class="dx" aria-label="Close">\u2715</button><div class="dtop"><span class="dtag">\ud83d\udd25 Pack deal</span><span class="dtime">Ends in <b class="mfp-dt">'+dealFmt(dealLeft())+'</b></span></div>'+head+'<div class="dits">'+its+'</div><button class="dcode" aria-label="Copy code '+esc(d.code)+'"><span>Your code</span><b>'+esc(d.code)+'</b><em>Copy</em></button><button class="open dgo">'+(d.pair?'Add both to basket':'Add to basket')+' & copy code</button><button class="ghost dno">Maybe later</button><p class="dfine">One use only \u00b7 paste the code at checkout \u00b7 '+(d.pair?'both products must be in your basket':'only for this product')+'</p></div>';
 m.classList.add('on');dealChip();
 var cp=function(){var ok=0;try{navigator.clipboard.writeText(d.code);ok=1}catch(e){}if(!ok){try{var ta=document.createElement('textarea');ta.value=d.code;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;opacity:0;top:0;left:0';document.body.appendChild(ta);ta.select();ta.setSelectionRange(0,99);document.execCommand('copy');ta.remove()}catch(e){}}var bt=m.querySelector('.dcode'),em=bt&&bt.querySelector('em');if(em){em.textContent='Copied \u2713';bt.classList.add('ok');clearTimeout(cp.t);cp.t=setTimeout(function(){em.textContent='Copy';bt.classList.remove('ok')},2200)}};
 var hide=function(){m.classList.remove('on');dealChip()};
 m.querySelector('.dbg').onclick=hide;m.querySelector('.dx').onclick=hide;m.querySelector('.dno').onclick=hide;
 m.querySelector('.dcode').onclick=function(){cp();toast('Code copied. Paste it at checkout.')};
 var go=m.querySelector('.dgo');go.onclick=function(){if(go.dataset.done){hide();try{Ecwid.Cart.gotoCheckout()}catch(e){location.href='/products/cart'}return}
  cp();if(!window.Ecwid||!Ecwid.Cart){toast('Code copied. Basket isn\'t ready yet, try again in a second.');return}
  go.disabled=true;go.textContent='Adding\u2026';var left=d.items.length,okN=0;
  d.items.forEach(function(x){try{Ecwid.Cart.addProduct({id:+x.id,quantity:1,options:x.o||{},callback:function(ok){if(ok)okN++;if(--left)return;go.disabled=false;
   if(okN){d.added=1;dealSave();go.dataset.done=1;go.textContent='Checkout \u00b7 paste '+d.code;toast('Added to your basket. Code copied: paste it at checkout.')}else{var u=d.items[0]&&d.items[0].u;toast('Opening the product: pick your options, add it, then paste '+d.code+' at checkout.');if(u)setTimeout(function(){location.href=u},1200);else go.textContent='Try again'}}})}catch(e){left--}})};
 setTimeout(function(){try{go.focus({preventScroll:true})}catch(e){}},60)}
// ---------- pack milestone rewards ----------
// Lifetime packs per player (this device's player ID). The server counts them and hands out a single-use
// checkout code (min order £10) per milestone; this page only shows progress. Must match RW in the stats script.
var RWD=[[50,'x5 Bot Trades','bt'],[100,'x20 91+ Packs','pk'],[250,'x25 Bot Trades','bt'],[500,'x200 91+ Packs','pk'],[1000,'x50 Bot Trades','bt']],RWMIN=10;
var RW={n:0,got:{}},rwBusy={};
function rwLoad(){try{var o=JSON.parse(LS('mfp_rw')||'null');if(o&&o.pid===lbMe().pid)RW={n:+o.n||0,got:o.got||{}}}catch(e){}}
function rwSave(){LS('mfp_rw',JSON.stringify({pid:lbMe().pid,n:RW.n,got:RW.got}))}
function rwURL(t){return CFG.STATS+'?'+(TESTQ?'test=1&':'')+'rw='+t+'&pid='+encodeURIComponent(lbMe().pid)+'&_='+Date.now()}
function rwMerge(d){if(!d)return;if(d.packs>RW.n)RW.n=+d.packs;if(d.got)Object.keys(d.got).forEach(function(k){RW.got[k]=d.got[k]});rwSave();rwRender()}
function rwSync(){if(!CFG.STATS)return;fetchT(rwURL(0),12000).then(function(r){return r.json()}).then(rwMerge).catch(function(){})}
function rwTick(){var was=RW.n;RW.n++;rwSave();rwRender();RWD.forEach(function(t){if(was<t[0]&&RW.n>=t[0]&&!RW.got[t[0]])setTimeout(function(){toast('\ud83c\udf81 '+t[0]+' packs opened! '+t[1]+' unlocked. Claim it under Pack Rewards.')},2600)});if(RW.n%25===0)setTimeout(rwSync,20000)}
function rwClaim(t){if(rwBusy[t])return;rwBusy[t]=1;rwRender();try{flushQ()}catch(e){}
 setTimeout(function(){fetchT(rwURL(t),30000).then(function(r){return r.json()}).then(function(d){rwBusy[t]=0;rwMerge(d);
  if(d&&d.code){rwCopy(d.code,t)}else if(d&&d.wait){toast('We\u2019ve counted '+(d.packs||0)+' of your packs so far. Give it a minute and try again.')}else toast('Couldn\u2019t get your code right now. Try again in a minute.');rwRender()
 }).catch(function(){rwBusy[t]=0;rwRender();toast('Couldn\u2019t reach the server. Try again in a minute.')})},1500)}
function rwCopy(code,t){var ok=0;try{navigator.clipboard.writeText(code);ok=1}catch(e){}if(!ok){try{var ta=document.createElement('textarea');ta.value=code;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;opacity:0;top:0;left:0';document.body.appendChild(ta);ta.select();ta.setSelectionRange(0,99);document.execCommand('copy');ta.remove()}catch(e){}}var r=RWD.filter(function(x){return x[0]==t})[0];toast('Code '+code+' copied. Enter it at checkout on an order of \u00a3'+RWMIN+'+ to get '+(r?r[1]:'your reward')+' free.')}
var RWIMG={bt:'https://d2j6dbq0eux0bg.cloudfront.net/images/71178600/products/869044314/6301123082.png',pk:'https://d2j6dbq0eux0bg.cloudfront.net/images/71178600/products/868906396/6297682462.jpg'},rwMore=0;
function rwIcon(k){return '<img src="'+RWIMG[k==='bt'?'bt':'pk']+'" alt="" loading="lazy">'}
function rwRender(){var w=$('mfp-rw');if(!w)return;var n=RW.n,next=RWD.filter(function(t){return n<t[0]})[0];
 var seg=100/RWD.length,fill=0;RWD.forEach(function(t,i){var lo=i?RWD[i-1][0]:0;if(n>=t[0])fill+=seg;else if(n>lo)fill+=seg*(n-lo)/(t[0]-lo)});
 w.innerHTML='<div class="rw-top"><div><b class="rw-n">'+fmtN(n)+'</b><span>packs opened</span></div><p>'+(next?'<b>'+fmtN(next[0]-n)+'</b> more for <b>'+esc(next[1])+'</b>':'All rewards unlocked. Legend.')+'</p></div>'+
 '<div class="rw-track"><i style="width:'+fill.toFixed(2)+'%"></i>'+RWD.map(function(t,i){return '<span class="rw-dot'+(n>=t[0]?' on':'')+'" style="left:'+(seg*(i+1)).toFixed(2)+'%"><em>'+fmtN(t[0])+'</em></span>'}).join('')+'</div>'+
 '<div class="rw-list">'+RWD.map(function(t){var k=t[0],c=RW.got[k],ok=n>=k,st=c?'got':ok?'ready':'lock';
  return '<div class="rw-t rw-'+st+' rw-'+t[2]+'"><span class="rw-ic">'+rwIcon(t[2])+'</span><b>'+esc(t[1])+'</b><small>'+fmtN(k)+' packs</small>'+
   (c?'<button class="rw-code" data-c="'+esc(c)+'" data-t="'+k+'"><span>'+esc(c)+'</span><em>Copy</em></button>':ok?'<button class="rw-go" data-t="'+k+'"'+(rwBusy[k]?' disabled':'')+'>'+(rwBusy[k]?'Getting code\u2026':'Claim')+'</button>':'<span class="rw-p"><i style="width:'+Math.min(100,n/k*100).toFixed(1)+'%"></i></span><small class="rw-left">'+fmtN(n)+' / '+fmtN(k)+'</small>')+'</div>'}).join('')+'</div>'+
 '<button class="rw-more" aria-expanded="'+(rwMore?'true':'false')+'">'+(rwMore?'Show less':'Show more')+'</button><p class="rw-note"'+(rwMore?'':' hidden')+'>Each code works once, free with any order of \u00a3'+RWMIN+' or more. Your progress saves on this device, so keep opening on the same phone or browser.</p>';
 [].forEach.call(w.querySelectorAll('.rw-go'),function(b){b.onclick=function(){rwClaim(+b.dataset.t)}});
 [].forEach.call(w.querySelectorAll('.rw-code'),function(b){b.onclick=function(){rwCopy(b.dataset.c,b.dataset.t);var em=b.querySelector('em');if(em){em.textContent='Copied \u2713';b.classList.add('ok');setTimeout(function(){em.textContent='Copy';b.classList.remove('ok')},2200)}}});
 var mo=w.querySelector('.rw-more');if(mo)mo.onclick=function(){rwMore=!rwMore;rwRender()}}
function rwInit(){rwLoad();rwRender();rwSync()}
var tt=0;function toast(m){var t=$('mfp-toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on')},3600)}


// ---------- "What you can pack" ----------
// Battery: decorative CSS animations pause in sections that are off screen, and on the whole page while a pack or a window is open.
function sleepOffscreen(){var m=document.getElementById('mfp');if(!m||!window.IntersectionObserver)return;var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('zz',!e.isIntersecting)})},{rootMargin:'80px 0px'});
 [].forEach.call(m.querySelectorAll('#mfp>section,#mfp>div,#mfp .in>section,#mfp .in>div,#mfp .in>a,#mfp .in>button'),function(el){io.observe(el)})}
function exScroll(root){var r=root.querySelector('.xrow');if(!r)return;
 // Coverflow + gentle auto-scroll. Battery-friendly: tile positions are measured once (not every frame),
 // and the loop only runs while the row is on screen, the page is visible and nobody has touched it.
 var ks=r.querySelectorAll('.xw'),cen=[],vw=0,max=0,sl=0,pos=0,raf=0,ign=0,vis=false,run=0,on=true,last=0;
 function measure(){vw=r.clientWidth;max=r.scrollWidth-vw;sl=pos=r.scrollLeft;cen=[].map.call(ks,function(k){return k.offsetLeft-(k.offsetParent===r?0:r.offsetLeft)+k.offsetWidth/2})}
 function upd(){raf=0;var c=sl+vw/2,bi=-1,bd=9;for(var k=0;k<ks.length;k++){var p=(cen[k]-c)/vw,a=Math.min(Math.abs(p),1);if(a<bd){bd=a;bi=k}ks[k].style.transform='perspective(900px) rotateY('+(-p*16).toFixed(1)+'deg) scale('+(1-a*.12).toFixed(3)+')';ks[k].style.opacity=(1-a*.5).toFixed(2)}for(k=0;k<ks.length;k++)ks[k].classList.toggle('cf',k===bi)}
 r.addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(function(){sl=pos=r.scrollLeft;upd()})},{passive:true});
 addEventListener('resize',function(){measure();upd()});measure();upd();
 [].forEach.call(ks,function(w){var fl=function(){if(w._fl)return;w._fl=1;var inn=w.querySelector('.xw-in');inn.classList.remove('t2');inn.classList.add('t1');setTimeout(function(){w.classList.toggle('flip');inn.classList.remove('t1');inn.classList.add('t2');setTimeout(function(){inn.classList.remove('t2');w._fl=0},360)},170);w.setAttribute('aria-label',w.querySelector('.xw-f b').textContent+(!w.classList.contains('flip')?': details shown, tap to flip back':': tap for details'));blip(520,.08,.06)};w.addEventListener('click',fl);w.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();fl()}})});var stop=function(){on=false};['touchstart','wheel','mousedown','keydown'].forEach(function(t){r.addEventListener(t,stop,{passive:true})});
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 var adv=0,ai=setInterval(function(){if(!on||!vis||document.hidden)return;if(++adv>4){clearInterval(ai);return}var c=sl+vw/2,nx=null;for(var k=0;k<cen.length;k++){if(cen[k]>c+8){nx=cen[k];break}}var to=nx==null||sl>=max-2?0:Math.min(max,nx-vw/2);try{r.scrollTo({left:to,behavior:'smooth'})}catch(e){r.scrollLeft=to}},4500);
 if(window.IntersectionObserver){new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(r);var tio=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('zz',!e.isIntersecting)})},{root:r});[].forEach.call(ks,function(k){tio.observe(k)})}else vis=true}
function LBHTMLf(){return '<div class="lbw"><div class="lbprize"><span>\ud83d\udce3</span><p><b>Weekly #1</b> gets shouted out to <b>150K+ followers</b> on Instagram & TikTok</p></div><div class="lbt">'+LBT.map(function(b,i){return '<button data-lb="'+b[0]+'" class="'+(i?'':'on')+'">'+b[2]+'</button>'}).join('')+'</div><div class="lbx"><div class="lbd"><span class="lbd-t"></span><span class="lbd-r"></span></div><div class="lbpod"></div><ol class="lbl"></ol></div><div class="lbfoot"></div></div>'}
var LBT=[['today','','Today','Most packs opened today','packs'],['week','','This week','Most packs opened this week','packs'],['day','','Best day','Most packs in a single day','packs'],['bought','','Cards bought','Most gold+ pulled cards bought this week','cards'],['walk','','Walkouts','Most 91+ walkouts','walkouts'],['best','','Best pull','Rarest card ever packed',''],['ex','','Exclusives','Most Store Exclusives packed','exclusives']],LB=null,lbCur='today';
function igClean(v){return String(v||'').trim().replace(/^https?:\/\/(www\.)?instagram\.com\//i,'').replace(/[\/?#].*$/,'').replace(/^@+/,'').replace(/\s+/g,'').toLowerCase()}
function igOpen(edit){var o=$('mfp-ig');if(!o)return;var i=o.querySelector('input'),cur=lbMe().name;i.value=cur?cur.replace(/^@/,''):'';o.querySelector('.ig-err').textContent='';o.querySelector('.ig-f').classList.remove('bad');o.querySelector('.ig-go').textContent=edit?'Save':'Start opening packs';o.classList.toggle('edit',!!edit);o.classList.add('on');document.documentElement.classList.add('mfp-igo');if(edit||matchMedia('(hover:hover) and (pointer:fine)').matches)setTimeout(function(){try{i.focus({preventScroll:true})}catch(e){}},420)}
function igClose(){var o=$('mfp-ig');if(o)o.classList.remove('on');document.documentElement.classList.remove('mfp-igo')}
function igInit(){var o=$('mfp-ig');if(!o)return;var f=o.querySelector('form'),i=f.querySelector('input'),er=f.querySelector('.ig-err'),box=f.querySelector('.ig-f');
 function bad(m){er.textContent=m;box.classList.remove('bad');void box.offsetWidth;box.classList.add('bad')}
 i.oninput=function(){if(er.textContent){er.textContent='';box.classList.remove('bad')}};
 f.onsubmit=function(e){e.preventDefault();var v=igClean(i.value);
  if(!v)return bad('Enter your Instagram username to start.');
  if(!/^[a-z0-9._]+$/.test(v))return bad('Instagram usernames only use letters, numbers, full stops and underscores.');
  if(v.length<2)return bad('That username is too short.');
  if(v.length>30)return bad('Instagram usernames are 30 characters max.');
  if(!nameOk('@'+v))return bad('That username isn\'t allowed. Use your real Instagram.');
  var was=lbMe().name,nv='@'+v;try{localStorage.setItem('mfp_name',nv)}catch(x){}i.blur();igClose();
  if(was!==nv){track({t:'name'});toast(was?'Saved. You\'re now '+nv+' on the leaderboards.':'You\'re in as '+nv+'. Good luck!');lbRender();setTimeout(loadLB,2500)}};
 o.querySelector('.ig-x').onclick=function(){if(lbMe().name)igClose()};
 addEventListener('keydown',function(e){if(e.key==='Escape'&&o.classList.contains('on')&&lbMe().name)igClose()});
 var nm=lbMe().name;if(!nm||nm.charAt(0)!=='@')setTimeout(function(){igOpen(false)},600)}
function lbMe(){var o={pid:'',name:''};try{o.pid=localStorage.getItem('mfp_pid')||'';if(!o.pid){o.pid=(Date.now().toString(36)+Math.random().toString(36).slice(2,10)).slice(0,20);localStorage.setItem('mfp_pid',o.pid)}o.name=localStorage.getItem('mfp_name')||''}catch(e){}return o}
function lbVal(b,v){return b==='spent'?money(+v||0):b==='best'?esc(v||''):fmtN(+v||0)}
var BADS=['fuck','fuk','shit','cunt','bitch','nigg','niga','faggot','retard','whore','slut','pussy','penis','vagina','porn','hitler','wank','twat','bastard','bollock','tranny','motherf','asshole','dildo','jizz','pedo','paedo','molest','rapist','nazi','kkk','cock','dick'],BADT=['ass','fag','cum','anal','sex','rape','paki','chink','spic','kike','nonce','tit','tits','coon','gay','homo','mod','mods'],IMPS=['madfutshop','madfutstore','madfutofficial','officialmadfut','madfutteam','madfutsupport','futcentral','fc27central','futtheory','admin','moderator','claude','anthropic','ecwid'];
function leet(t){return t.replace(/[0@]/g,'o').replace(/[1!|]/g,'i').replace(/3/g,'e').replace(/4/g,'a').replace(/[5$]/g,'s').replace(/7/g,'t').replace(/8/g,'b')}
function nameOk(n){var low=String(n).toLowerCase(),flat=leet(low).replace(/[^a-z]/g,''),sq=flat.replace(/(.)\1+/g,'$1');
 if(BADS.some(function(w){return flat.indexOf(w)>=0||sq.indexOf(w)>=0})||IMPS.some(function(w){return flat.indexOf(w)>=0}))return false;
 return !low.split(/[^a-z0-9@$!|]+/).filter(function(t){return /[a-z]/.test(t)}).map(function(t){return leet(t).replace(/[^a-z]/g,'')}).some(function(t){return BADT.indexOf(t)>=0})}
function lbIni(n){n=String(n||'?').replace(/^@/,'');return esc(n.slice(0,2).toUpperCase())}
function lbHue(n){var h=0;n=String(n);for(var i=0;i<n.length;i++)h=(h*31+n.charCodeAt(i))%360;return h}
function lbReset(){if(lbCur!=='today'&&lbCur!=='week'&&lbCur!=='bought')return '';var n=new Date(),lon=new Date(n.toLocaleString('en-US',{timeZone:'Europe/London'})),end=new Date(lon);end.setHours(24,0,0,0);if(lbCur!=='today'){var dw=(lon.getDay()+6)%7;end.setDate(end.getDate()+(6-dw))}var ms=end-lon,h=Math.floor(ms/3600000),mi=Math.floor(ms%3600000/60000);return 'Resets '+(h>=24?Math.floor(h/24)+'d '+(h%24)+'h':h+'h '+mi+'m')}
function lbRender(){var r=document.querySelector('.mfp .lbw');if(!r)return;var b=LBT.filter(function(x){return x[0]===lbCur})[0],me=lbMe();
 r.querySelector('.lbd-t').textContent=b[3];var pz=r.querySelector('.lbprize p');if(pz)pz.innerHTML=lbCur==='bought'?'<b>Weekly #1</b> wins free items like <b>x2,500 Bot Trades</b> + a shout-out to <b>150K+ followers</b>':'<b>Weekly #1</b> gets shouted out to <b>150K+ followers</b> on Instagram & TikTok';var rs=lbReset();r.querySelector('.lbd-r').textContent=rs;r.querySelector('.lbd-r').style.display=rs?'':'none';
 var L=LB&&LB[lbCur]||[],mt=LB&&LB.me&&LB.me.tag,unit=lbCur==='spent'||lbCur==='best'?'':b[4];
 var pod=r.querySelector('.lbpod'),ol=r.querySelector('.lbl');
 {var ord=[1,0,2];pod.innerHTML=ord.map(function(k){var x=L[k];if(!x)return '<div class="pd pd'+(k+1)+' pdg"><div class="pd-av"><b>?</b><i>'+(k+1)+'</i></div><b class="pd-n">Up for grabs</b><span class="pd-v">&nbsp;</span><div class="pd-base"></div></div>';var mine=x[2]===mt;return '<div class="pd pd'+(k+1)+(mine?' pdme':'')+'"><div class="pd-av" style="--h:'+lbHue(x[0])+'">'+lbIni(x[0])+'<i>'+(k+1)+'</i></div><b class="pd-n">'+esc(x[0])+'</b><span class="pd-v">'+lbVal(lbCur,x[1])+(unit?' <small>'+unit+'</small>':'')+'</span><div class="pd-base"></div></div>'}).join('');
  var rest=L.slice(3);while(rest.length<7)rest.push(null);ol.innerHTML=rest.map(function(x,i){if(!x)return '<li class="lbghost" style="animation-delay:'+(i*.04)+'s"><span class="lbr">'+(i+4)+'</span><span class="lb-av lb-avg">?</span><b class="lbn">Up for grabs</b><span class="lbv">\u2014</span></li>';var mine=x[2]===mt;return '<li class="'+(mine?'lbmine':'')+'" style="animation-delay:'+(i*.04)+'s"><span class="lbr">'+(i+4)+'</span><span class="lb-av" style="--h:'+lbHue(x[0])+'">'+lbIni(x[0])+'</span><b class="lbn">'+esc(x[0])+(mine?' <em>YOU</em>':'')+'</b><span class="lbv">'+lbVal(lbCur,x[1])+'</span></li>'}).join('')}
 var f=document.querySelector('#mfp-lbs .lbfoot')||r.querySelector('.lbfoot'),m=LB&&LB.me&&LB.me[lbCur];
 if(me.name){f.innerHTML='<span class="lb-av lb-av-me" style="--h:'+lbHue(me.name)+'">'+lbIni(me.name)+'</span><div class="lbf-t"><b>'+esc(me.name)+'</b><button class="lbch">Change Instagram</button></div><div class="lbf-r">'+(m&&m[1]?'<b>#'+m[1]+'</b><span>'+lbVal(lbCur,m[0])+(unit?' '+unit:'')+'</span>':'<span class="lbf-n">Not ranked yet</span>')+'</div>'}
 else{f.innerHTML='<form class="lbf"><input maxlength="20" autocapitalize="off" autocorrect="off" placeholder="Your Instagram @ to join" aria-label="Your Instagram username"><button class="open">Join</button></form>';var fi=f.querySelector('input');fi.readOnly=true;fi.onclick=fi.onfocus=function(e){fi.blur();igOpen(false)};f.querySelector('form').onsubmit=function(e){e.preventDefault();igOpen(false)};return}
 var fm=f.querySelector('form');if(fm)fm.onsubmit=function(e){e.preventDefault();var v=fm.querySelector('input').value.replace(/[^A-Za-z0-9 _.@\-]/g,'').replace(/\s+/g,' ').trim().slice(0,20);if(v.replace(/@/g,'').length<2){toast('Pick a name with at least 2 letters or numbers.');return}if(!nameOk(v)){toast('That name isn\'t allowed on the leaderboards. Pick another one.');return}try{localStorage.setItem('mfp_name',v)}catch(x){}track({t:'name'});toast('You\'re on the leaderboards as '+v+'. Good luck!');lbRender();setTimeout(loadLB,2500)};
 var ch=f.querySelector('.lbch');if(ch)ch.onclick=function(){igOpen(true)}}
function lbCta(){var c=document.querySelector('.mfp .lbc-s');if(!c||!LB)return;var w=LB.week&&LB.week[0];c.textContent=w?'This week\'s #1: '+w[0]+' \u00b7 '+w[1]+' packs':'Top the week and get shouted out to 150,000+ followers'}
var lbBusy=0;function loadLB(){if(!CFG.STATS||document.visibilityState==='hidden'||lbBusy)return;var me=lbMe();lbBusy=1;statGet((TESTQ?'test=1&':'')+'lb=1'+(me.name?'&pid='+encodeURIComponent(me.pid):'')+'&_='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(d){lbBusy=0;if(d&&d.day){LB=d;lbRender();lbCta()}}).catch(function(){lbBusy=0})}
function lbInit(root){var lbs=document.createElement('div');lbs.id='mfp-lbs';lbs.className='mfp mfp-sheet';lbs.style.setProperty('--sa','#ffcc4d');lbs.setAttribute('role','dialog');lbs.setAttribute('aria-modal','true');lbs.setAttribute('aria-labelledby','mfp-lbs-t');
 lbs.innerHTML='<div class="cp-bg"></div><div class="cp-o"><div class="cp-p"><div class="cp-h lb-h"><div><h3 id="mfp-lbs-t">Leaderboards</h3><span class="lblive"><i></i>Live</span></div><button class="cp-x" aria-label="Close">&#x2715;</button></div>'+LBHTMLf()+'</div></div>';document.body.appendChild(lbs);var lfo=lbs.querySelector('.lbfoot');if(lfo)lbs.querySelector('.cp-o').appendChild(lfo);
 var cta=root.querySelector('.lbcta');if(cta)cta.onclick=function(){sheetOpen(lbs)};lbs.querySelector('.cp-x').onclick=function(){sheetClose(lbs)};lbs.querySelector('.cp-bg').onclick=function(){sheetClose(lbs)};
 var w=lbs.querySelector('.lbw');if(!w)return;[].forEach.call(w.querySelectorAll('[data-lb]'),function(bt){bt.onclick=function(){[].forEach.call(w.querySelectorAll('[data-lb]'),function(x){x.classList.remove('on')});bt.classList.add('on');lbCur=bt.dataset.lb;lbRender()}});sleepOffscreen();lbRender();loadLB();setInterval(function(){var o=document.getElementById('mfp-lbs');if((o&&o.classList.contains('on'))||!(loadLB.t>Date.now()-90000)){loadLB.t=Date.now();loadLB()}},20000)}
function howIn(root){var h=root.querySelector('.how');if(!h)return;if(!('IntersectionObserver' in window)){h.classList.add('in');return}var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){h.classList.add('in');o.disconnect()}},{threshold:.2});o.observe(h)}
var shY=0;function cpIsOpen(){var c=$('mfp-cp');return !!(c&&c.classList.contains('on'))}
function sheetOpen(c){if(!c)return;shY=scrollY;c.classList.remove('closing');c.classList.add('on');zlSync();document.documentElement.classList.add('mfp-cpo');document.documentElement.style.overflow='hidden';c.querySelector('.cp-p').scrollTop=0;whoosh(.3);if(c.id==='mfp-lbs'){lbRender();loadLB()}setTimeout(function(){c.querySelector('.cp-x').focus({preventScroll:true})},80)}
function sheetClose(c){if(!c||!c.classList.contains('on'))return;c.classList.add('closing');setTimeout(function(){c.classList.remove('on','closing');zlSync();if(!document.querySelector('.mfp-sheet.on'))document.documentElement.classList.remove('mfp-cpo');if(!stage.classList.contains('on')&&!$('mfp-sm').classList.contains('on')&&!document.querySelector('.mfp-sheet.on')){document.documentElement.classList.remove('mfp-open');document.documentElement.style.overflow='';window.scrollTo(0,shY)}},260)}
function cpOpen(){sheetOpen($('mfp-cp'))}function cpClose(){sheetClose($('mfp-cp'))}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!$('mfp-sm').classList.contains('on')){var o=document.querySelector('.mfp-sheet.on');if(o)sheetClose(o)}});
function cpSetup(root){var hs=[].filter.call(root.querySelectorAll('h2.h2'),function(h){return /What you can pack/.test(h.textContent)})[0],sets=root.querySelector('.sets');if(!hs||!sets)return;var sub=hs.nextElementSibling;
 var c=document.createElement('div');c.id='mfp-cp';c.className='mfp mfp-sheet';c.setAttribute('role','dialog');c.setAttribute('aria-modal','true');c.setAttribute('aria-labelledby','mfp-cp-t');
 c.innerHTML='<div class="cp-bg"></div><div class="cp-o"><div class="cp-p"><div class="cp-h"><div><h3 id="mfp-cp-t">Cards Packable</h3><p>Every card type you can pull from the free packs. Tap one to see all its cards.</p></div><button class="cp-x" aria-label="Close">&#x2715;</button></div></div></div>';
 var pn=c.querySelector('.cp-p');if(sub&&sub.classList.contains('sets-sub'))sub.remove();hs.remove();pn.appendChild(sets);document.body.appendChild(c);
 var n=0;SETS.forEach(function(st){n+=st.cards?st.cards.length:0});
 var b=document.createElement('button');b.className='mfp mfp-cpb';b.setAttribute('aria-haspopup','dialog');b.innerHTML='<span class="cpb-i">\ud83c\udccf</span><span>Cards Packable</span>';document.body.appendChild(b);
 b.onclick=cpOpen;c.querySelector('.cp-x').onclick=cpClose;c.querySelector('.cp-bg').onclick=cpClose;
 (function chk(){b.classList.toggle('show',document.documentElement.classList.contains('mfp-page')&&document.body.contains(root));setTimeout(chk,700)})()}
function setupSets(root){
 SETS[0].cards=DATA.map(function(p,i){return {id:i,p:p}});
 (PROMO||[]).forEach(function(x){var st=SETS.filter(function(z){return z.id===x[6]})[0];if(st){var c={p:[x[0],x[1],x[2],x[3],x[4],x[5],x[7]],set:st,promo:true};st.cards.push(c);PRC.push(c)}});
 if(d_sp&&d_sp.length)d_sp.forEach(function(x){var st=SETS.filter(function(z){return z.id===x.set})[0];if(st){var c={p:x.p,set:st,sp:true};st.cards.push(c);SPC.push(c)}});
 SETS.forEach(function(st){
  var box=root.querySelector('.set[data-set="'+st.id+'"]');if(!box)return;
  box.querySelector('.mfp-art').innerHTML=st.frame?'<img src="'+BASE+st.frame+'" alt="" loading="lazy">':cardHTML(st.cards[0],96);
  box.querySelector('.mfp-cnt').textContent=st.cards.length?st.cards.length.toLocaleString()+' cards':'Coming soon';
  box.setAttribute('aria-label',st.name+', '+(st.cards.length?st.cards.length+' cards':'coming soon'));
  box.onclick=function(){openSet(st)};
 });
}
function findCard(n,r,s){var sl=(s||'Gold').toLowerCase(),i,st,c;
 if(sl==='silver'||sl==='bronze'){var L=SB&&SB[sl==='silver'?'s':'b'];if(L)for(i=0;i<L.length;i++)if(L[i][0]===n&&L[i][1]===r)return lowCard(L[i]);return null}
 for(i=0;i<SETS.length;i++){st=SETS[i];if((i===0&&sl==='gold')||st.name.toLowerCase()===sl){for(var j=0;j<st.cards.length;j++){c=st.cards[j];if(c.p[0]===n&&c.p[1]===r)return c}}}
 if(DATA)for(i=0;i<DATA.length;i++)if(DATA[i][0]===n&&DATA[i][1]===r)return {id:i,p:DATA[i]};return null}
function agoStr(iso){var t=Date.parse(iso);if(!t)return '';var m=Math.round((Date.now()-t)/60000);return m<1?'just now':m<60?m+' min ago':m<1440?Math.round(m/60)+' h ago':Math.round(m/1440)+' d ago'}
function openList(kind){
 var m=$('mfp-sm'),ss=m.querySelector('.ss'),pn=m.querySelector('.sm-p');smLast=document.activeElement;smY=scrollY;
 var top=kind==='top';m.style.setProperty('--sc',top?'#a78bfa':'#ffd65a');ss.innerHTML='';
 pn.innerHTML='<div class="sm-h"><div><h3 id="mfp-sm-t">'+(top?'Most packed cards':'Best pulls ever')+'</h3><p>'+(top?'The 20 cards packed the most on madfutshop.com, live.':'The rarest cards anyone has packed on madfutshop.com, live.')+(LIVE?'':' <b>Test mode:</b> showing your preview packs.')+'</p></div></div><div class="lgrid"><p class="empty">Loading…</p></div>';
 m.classList.add('on');document.documentElement.classList.add('mfp-open');document.documentElement.style.overflow='hidden';pn.scrollTop=0;zlSync();
 setTimeout(function(){m.querySelector('.sm-x').focus()},60);
 var g=pn.querySelector('.lgrid');
 function draw(d){var L=(top?d.top:d.best)||[];if(!L.length){g.innerHTML='<p class="empty">Nothing yet. Open a pack to start the list.</p>';return}
  var need=L.some(function(x){var sl=String(x[2]).toLowerCase();return sl==='silver'||sl==='bronze'});
  if(need&&!SB&&!draw.ld){draw.ld=1;fetch(CFG.DATA.replace(/cards\.json$/,'sb.json')).then(function(r){return r.json()}).then(function(j){SB=j;draw(d)}).catch(function(){})}
  g.innerHTML=L.map(function(x,i){var c=findCard(x[0],x[1],x[2]);var w=innerWidth<=560?96:118,ar=c&&!c.shop?((c.set||SETS[0]).ar||.82):.82;w=Math.round(w*ar/.867);
   return '<div class="li'+(i<3?' li'+(i+1):'')+'"><span class="lr">#'+(i+1)+'</span>'+(c?cardHTML(c,w):'<div class="lph" style="width:'+w+'px"><b>'+x[1]+'</b><span>'+esc(x[0])+'</span></div>')+'<b class="ln">'+esc(lastName(x[0]))+' '+x[1]+'</b><small>'+esc(x[2]||'Gold')+'</small><span class="lc">'+(top?'Packed '+x[3]+(x[3]===1?' time':' times'):(x[4]?agoStr(x[4]):'')+(x[3]>1?' · x'+x[3]:''))+'</span></div>'}).join('')}
 statGet((TESTQ?'test=1&':'')+'list=1&_='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(draw).catch(function(){g.innerHTML='<p class="empty">Couldn\'t load the list. Try again in a moment.</p>'})}
var smLast=null,smY=0;
function openSet(st){
 var m=$('mfp-sm'),ss=m.querySelector('.ss'),pn=m.querySelector('.sm-p');smLast=document.activeElement;smY=scrollY;
 m.style.setProperty('--sc',st.col||'#f5c542');
 var fr=st.frame?BASE+st.frame:'',h='';
 if(fr)for(var k=0;k<14;k++){var w=50+Math.round(Math.random()*80);h+='<div class="ssi" style="left:'+Math.round(Math.random()*96-6)+'%;--w:'+w+'px;--t:'+(2.2+Math.random()*2.6).toFixed(2)+'s;--dl:-'+(Math.random()*4.5).toFixed(2)+'s;--o:'+(.25+Math.random()*.45).toFixed(2)+'"><span></span><img src="'+fr+'" alt=""></div>'}
 ss.innerHTML=h;
 var mins=st.id==='gold'?[0,90,85,80]:[];
 pn.innerHTML='<div class="sm-h">'+(fr?'<img src="'+fr+'" alt="">':'')+'<div><h3 id="mfp-sm-t">'+esc(st.name)+(st.tag?' <i class="pill u">'+esc(st.tag)+'</i>':'')+'</h3><p>'+esc(st.desc)+'</p><small>'+(st.cards.length?st.cards.length.toLocaleString()+' cards':'Coming soon')+'</small></div></div>'+
  (st.cards.length?'<div class="flt"><input type="search" placeholder="Search a player or club" aria-label="Search '+esc(st.name)+'">'+mins.map(function(x){return '<button data-min="'+x+'" class="'+(x===0?'on':'')+'">'+(x?x+'+':'All')+'</button>'}).join('')+'</div><div class="cgrid"></div><p class="empty" style="display:none">No cards match that search.</p><button class="ghost more">Show more</button>':'<p class="empty">The full '+esc(st.name)+' list is coming soon.</p>');
 m.classList.add('on');document.documentElement.classList.add('mfp-open');document.documentElement.style.overflow='hidden';pn.scrollTop=0;zlSync();
 setTimeout(function(){m.querySelector('.sm-x').focus()},60);
 if(!st.cards.length)return;
 var q='',min=0,shown=0,list=[],g=pn.querySelector('.cgrid'),mo=pn.querySelector('.more');
 function filter(){var ql=q.toLowerCase();list=st.cards.filter(function(c){return c.p[1]>=min&&(!ql||(c.p[0]+' '+c.p[3]).toLowerCase().indexOf(ql)>=0)});shown=0;g.innerHTML='';page()}
 function page(){var next=list.slice(shown,shown+30);g.insertAdjacentHTML('beforeend',next.map(function(c){return cardHTML(c,112)}).join(''));shown+=next.length;mo.style.display=shown<list.length?'':'none';mo.textContent='Show more ('+(list.length-shown).toLocaleString()+' left)';pn.querySelector('.empty').style.display=list.length?'none':''}
 var inp=pn.querySelector('input'),tm=0;inp.oninput=function(){clearTimeout(tm);tm=setTimeout(function(){q=inp.value.trim();filter()},150)};
 [].forEach.call(pn.querySelectorAll('[data-min]'),function(b){b.onclick=function(){[].forEach.call(pn.querySelectorAll('[data-min]'),function(x){x.classList.remove('on')});b.classList.add('on');min=+b.dataset.min;filter()}});
 mo.onclick=page;filter()}
function closeSet(){var m=$('mfp-sm');if(!m.classList.contains('on'))return;m.classList.remove('on');zlSync();m.querySelector('.ss').innerHTML='';if(!stage.classList.contains('on')&&!cpIsOpen()){document.documentElement.classList.remove('mfp-open');document.documentElement.style.overflow='';var y=smY;window.scrollTo(0,y);requestAnimationFrame(function(){if(Math.abs(scrollY-y)>2)window.scrollTo(0,y)})}if(smLast&&smLast.focus)smLast.focus({preventScroll:true})}
var d_sp=[{"set":"potm","p":["Kane",97,"ST","FC Bayern M\u00fcnchen",29,[87,98,96,92,63,95],"p022"]},{"set":"potm","p":["Wirtz",94,"CAM","Liverpool",36,[90,92,95,96,67,80],"p056"]},{"set":"potm","p":["Malen",94,"ST","AS Roma",43,[96,95,88,94,53,85],"p052"]},{"set":"potm","p":["Konsa",94,"CB","Arsenal",29,[85,68,85,84,95,92],"p031"]},{"set":"potm","p":["Nico Paz",94,"CAM","Como",3,[93,94,94,96,65,81],"p027"]},{"set":"potm","p":["Hermoso",93,"CB","AS Roma",85,[88,76,89,85,94,93],"p060"]},{"set":"draft","p":["Scirea",95,"CB","Juventus",50,[80,69,89,85,96,90],"p044"]},{"set":"draft","p":["Bowen",94,"RM","West Ham",29,[91,93,91,94,56,85],"p037"]},{"set":"draft","p":["Paul Van Himst",94,"ST","Anderlecht",7,[85,93,92,93,50,85],"p041"]},{"set":"draft","p":["McTominay",94,"CDM","SSC Napoli",79,[88,92,93,92,92,93],"p043"]},{"set":"draft","p":["Seys",93,"LB","Club Brugge",7,[92,73,89,91,91,86],"p039"]},{"set":"draft","p":["Rodrigo Mora",93,"CAM","AS Roma",74,[92,85,91,95,57,74],"p042"]},{"set":"draft","p":["Huddlestone",92,"CDM","Derby County",29,[72,89,94,88,91,92],"p038"]},{"set":"draft","p":["Pierce Charles",91,"GK","QPR",69,[92,90,93,90,59,89],"p036"]},{"set":"draft","p":["Vanaken",91,"CAM","Club Brugge",7,[75,91,95,89,71,89],"p040"]},{"set":"fcpro","p":["Parker",73,"CB","New York Red Bulls",95,[75,33,51,62,72,80],"p50558451"]},{"set":"fcpro","p":["Richardson",73,"CM","Le Havre AC",63,[72,66,70,76,70,72],"p50593884"]},{"set":"fcpro","p":["Izan Gonz\u00e1lez",73,"CM","Girona FC",85,[75,65,71,74,67,71],"p50415165"]},{"set":"fcpro","p":["Moukoko",73,"ST","\u00c7orum FK",36,[76,71,63,77,35,73],"n240833"]},{"set":"fcpro","p":["Alysson",73,"RM","Aston Villa",9,[83,70,73,76,36,68],"p50414616"]},{"set":"fcpro","p":["Abdelkarim",73,"ST","FC Barcelona",28,[84,70,58,71,26,74],"p50417754"]},{"set":"fcpro","p":["Ndjantou",73,"CAM","Paris SG",32,[84,70,72,75,48,70],"p50410197"]},{"set":"fcpro","p":["Talles Magno",73,"LW","New York City FC",9,[87,65,67,73,42,65],"p50585403"]},{"set":"fcpro","p":["Cowell",73,"RW","New York Red Bulls",95,[94,63,66,71,35,78],"p50578973"]},{"set":"fcpro","p":["Poulsen",73,"ST","Hamburger SV",25,[75,73,68,74,59,79],"p67316655"]},{"set":"fcpro","p":["van Persie",73,"ST","Feyenoord",43,[84,72,60,74,25,68],"p50413981"]},{"set":"fcpro","p":["Ouazane",72,"CAM","Ajax",63,[83,70,73,74,44,68],"p50414437"]},{"set":"fcpro","p":["Felipe Andrade",72,"LB","Houston Dynamo",9,[79,49,60,64,70,78],"p50410334"]},{"set":"fcpro","p":["Stoica",72,"LM","Estrela da Amadora",76,[90,69,62,71,30,68],"p84134035"]},{"set":"fcpro","p":["Souza",72,"LB","FC Porto",9,[83,48,68,72,70,70],"p67192245"]},{"set":"fcpro","p":["Bettinelli",72,"GK","Man City",29,[71,71,70,72,33,72],"n204246"]},{"set":"fcpro","p":["Vergara",72,"CAM","SSC Napoli",50,[79,70,71,75,50,70],"p50608354"]},{"set":"fcpro","p":["Gomis",72,"LM","RB Leipzig",32,[84,69,67,76,35,61],"p50609709"]},{"set":"fcpro","p":["Th\u00e9o",72,"CM","C\u00f3rdoba CF",32,[76,73,71,72,65,72],"p50610904"]},{"set":"fcpro","p":["Kon\u00e9",72,"CB","RB Leipzig",32,[83,44,57,60,68,79],"p50403898"]},{"set":"fcpro","p":["Al Dawsari",72,"CM","Al Hilal",78,[73,63,73,72,68,74],"p117682450"]},{"set":"fcpro","p":["Emerson Negueba",71,"LM","Jeju United",9,[91,60,56,73,41,73],"p50414851"]},{"set":"fcpro","p":["Obaretin",71,"CB","FC Lorient",50,[72,39,54,62,73,80],"p67182160"]},{"set":"fcpro","p":["Longoni",71,"GK","Paris SG",50,[71,70,70,73,55,66],"p50418505"]},{"set":"nominee","p":["Kane",93,"ST","FC Bayern M\u00fcnchen",29,[81,94,92,88,57,88],"p021"]},{"set":"nominee","p":["Lamine Yamal",92,"RW","FC Barcelona",85,[92,90,90,95,43,72],"p020"]},{"set":"nominee","p":["Olise",92,"RM","FC Bayern M\u00fcnchen",32,[90,89,93,93,52,73],"p019"]},{"set":"nominee","p":["Nico Paz",91,"CAM","Como",3,[90,90,88,94,61,76],"p026"]},{"set":"nominee","p":["Konsa",90,"CB","Arsenal",29,[82,64,81,81,91,90],"p030"]},{"set":"nominee","p":["Grimaldo",90,"LB","Atl\u00e9tico de Madrid",85,[84,86,92,90,82,73],"p029"]},{"set":"nominee","p":["Thauvin",90,"CAM","RC Lens",32,[86,89,90,91,57,80],"p025"]},{"set":"nominee","p":["Mittelst\u00e4dt",89,"LB","VfB Stuttgart",36,[83,72,86,87,89,80],"p059"]},{"set":"nominee","p":["Wirtz",89,"CAM","Liverpool",36,[85,87,90,93,61,75],"p055"]},{"set":"nominee","p":["Malen",89,"ST","AS Roma",43,[93,91,83,91,49,78],"p051"]},{"set":"nominee","p":["Verbruggen",89,"GK","Brighton",43,[89,87,90,92,63,89],"p028"]},{"set":"nominee","p":["Reijnders",89,"CM","Al Qadsiah",43,[87,86,90,89,87,89],"p024"]},{"set":"nominee","p":["Hermoso",88,"CB","AS Roma",85,[83,70,83,80,89,88],"p058"]},{"set":"nominee","p":["G\u00fcler",88,"CAM","Real Madrid",92,[88,87,92,91,63,72],"p054"]},{"set":"nominee","p":["de Lange",87,"GK","PSV",43,[87,86,89,89,69,89],"p057"]},{"set":"nominee","p":["Gabri Veiga",87,"CM","FC Porto",85,[86,88,88,89,81,85],"p053"]},{"set":"nominee","p":["Nusa",87,"LW","RB Leipzig",70,[93,85,82,92,55,76],"p050"]},{"set":"nominee","p":["Esposito",86,"ST","Lombardia FC",50,[87,89,81,86,45,85],"p049"]},{"set":"potmf","p":["Jensen",86,"ST","",70,[87,87,80,86,37,80],"n227369"]},{"set":"sd","p":["Diouf",85,"RM","",32,[85,83,83,86,76,84],"n268534"]},{"set":"sd","p":["Rovella",85,"CDM","",50,[83,70,86,87,84,78],"n255001"]},{"set":"icon","p":["Schuster",88,"CM","",36,[82,87,91,87,79,83],"rschuster88"]},{"set":"icon","p":["Schuster",90,"CM","",36,[85,89,93,89,82,85],"rschuster90"]},{"set":"icon","p":["Schuster",92,"CM","",36,[88,90,94,91,84,87],"rschuster92"]},{"set":"icon","p":["Schuster",95,"CM","",36,[90,92,97,95,86,88],"rschuster95"]}]; // special cards: [{set:'potm'|'icon', p:[name,rating,pos,club,nationIndex,[6 stats]]}]
// ---------- mount ----------
function mount(root){if(false&&PREVIEW&&!LIVE&&!document.getElementById('mfp-pvb')){var pb=document.createElement('a');pb.id='mfp-pvb';pb.href=location.pathname+'?preview=off';pb.innerHTML='&#128274; PREVIEW MODE · only you can see this · <u>Exit</u>';pb.style.cssText='position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:2147483000;background:#ef4444;color:#fff!important;font:800 13px/1 Outfit,system-ui,sans-serif;letter-spacing:.04em;padding:10px 16px;border-radius:99px;box-shadow:0 8px 24px rgba(0,0,0,.5);text-decoration:none;white-space:nowrap';document.body.appendChild(pb)}(function pg(){document.documentElement.classList.toggle('mfp-page',document.body.contains(root));setTimeout(pg,800)})();
 if(root.dataset.mfp)return;root.dataset.mfp='1';
 if(!document.getElementById('mfp-css')){var st=document.createElement('style');st.id='mfp-css';st.textContent=CSS;document.head.appendChild(st);
  var lk=document.createElement('link');lk.rel='stylesheet';lk.href='https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700;800&family=Outfit:wght@400;500;600;700;800&display=swap';document.head.appendChild(lk)}
 root.innerHTML='<div id="mfp" class="mfp">'+
  '<section class="hero"><div class="hpk" aria-hidden="true">'+HPK.map(function(h,i){return '<div class="hp" style="left:'+h[1]+'%;top:'+h[2]+'%;--s:'+h[3]+';--t:'+h[4]+'s;--dl:-'+(i*1.3).toFixed(1)+'s;--r:'+h[5]+'deg"><img src="'+BASE+PACKS[h[0]].img+'" alt=""></div>'}).join('')+'</div><div class="in">'+
  '<span class="live"><span class="dot"></span>'+(S2?'MadFut 27 · Free packs':'Free packs · Open unlimited')+'</span>'+
  '<h1 class="t">'+(S2?'Season 2':'MadFut 27')+' <span>Packs</span></h1>'+
  '<p class="sub">Open free packs as many times as you like. Every card you pull is 20% under the shop price, so add the ones you want to your basket and skip the rest.</p>'+
  '<div class="stats"><div class="stat"><b>'+PACKS.length+'</b><small>Packs</small></div><div class="stat"><b class="mfp-n">20,024</b><small>Cards</small></div><div class="stat"><b>4p</b><small>Cards from</small></div></div>'+
  '<div class="chips"><button class="chip mfp-oddsbtn">View odds</button><button class="chip mfp-sound">Sound on</button></div>'+
  '</div></section>'+
  (S2?(function(t){t=t.map(function(x){return '<span><i>\u2605</i>'+x+'</span>'}).join('');return '<div class="tick"><div class="tick-r">'+t+t+'</div></div>'})(['Free to open \u00b7 as many as you like','8 new packs','90+ guaranteed in every 90+ Pack','Every card 20% under shop price','Daily streak \u00b7 more luck every day','Power Hour 7\u20138pm UK','Odds published for every pack','Win Store Exclusives']):'<div class="tick"><div class="tick-r"><span><i>★</i>Free to open · as many as you like</span><span><i>★</i>Every card 20% under shop price</span><span><i>★</i>New: Rainbow Pack · every card type in one</span><span><i>★</i>85+ Pack · special card in every pack</span><span><i>★</i>Cards from 4p</span><span><i>★</i>Odds published for every pack</span><span><i>★</i>Win Store Exclusives · free bot trades, discounts & more</span><span><i>★</i>Untradeable MadFut card · 1 in 5 Rainbow Packs</span><span><i>★</i>Special card guaranteed in every 85+, x3 and Rainbow Pack</span><span><i>★</i>Free to open · as many as you like</span><span><i>★</i>Every card 20% under shop price</span><span><i>★</i>New: Rainbow Pack · every card type in one</span><span><i>★</i>85+ Pack · special card in every pack</span><span><i>★</i>Cards from 4p</span><span><i>★</i>Odds published for every pack</span><span><i>★</i>Win Store Exclusives · free bot trades, discounts & more</span><span><i>★</i>Untradeable MadFut card · 1 in 5 Rainbow Packs</span><span><i>★</i>Special card guaranteed in every 85+, x3 and Rainbow Pack</span></div></div>')+
  '<div class="in"><button class="lbcta" aria-haspopup="dialog"><span class="lbc-i">\ud83c\udfc6</span><span class="lbc-t"><b>Leaderboards</b><small class="lbc-s">Top the week and get shouted out to 150,000+ followers</small></span><span class="lbc-go">View \u203a</span></button>'+(S2?'<div id="mfp-s2" class="s2"></div>':'')+'<h2 class="h2">Choose your pack</h2><div class="packs">'+PACKS.map(function(pk,i){return [pk,i]}).sort(function(a,b){return (b[0].xp?1:0)-(a[0].xp?1:0)}).map(function(x){var pk=x[0],i=x[1];return '<div class="pk'+(pk.xp?' xp':'')+'" style="--a:'+pk.a+';--b:'+pk.b+'">'+(pk.tag?'<span class="tag'+(pk.xp?' xp-l':'')+'">'+pk.tag+'</span>':'')+'<div>'+packHTML(pk)+'<h3>'+esc(pk.name)+'</h3><small>'+esc(pk.sub)+'</small><button class="open'+(pk.xp?' xp-b':'')+'" data-pk="'+i+'">Open free</button></div></div>'}).join('')+'</div>'+
  '<h2 class="h2">Pack Rewards</h2><p class="sets-sub">Open free packs to unlock free extras on your next order.</p><div class="rw" id="mfp-rw"></div>'+
  '<div class="xsec"><span class="xsec-tag">\u2605 Win real prizes \u2605</span><h2 class="h2 xsec-h">MadFut Store Exclusives</h2><p class="sets-sub">Rare prize cards that can drop in <b>any free pack</b>. Limited numbers, counted live. Rarest first.</p><div class="xrow-w"><div class="xrow">'+SHOP.map(function(x){return '<div class="xw" data-x="'+x.id+'" style="--ac:'+x.col+'" role="button" tabindex="0" aria-label="'+esc(x.t)+': tap for details"><div class="xw-in"><div class="xw-f"><div class="xw-c">'+xcHTML(x,innerWidth<=560?132:168)+'<span class="xso">ALL PACKED</span></div><b>'+esc(x.t)+'</b><span class="xodd">1 in '+fmtN(1/x.p)+' packs</span><div class="xbar"><i></i></div><div class="xmeta"><small class="xcn">0 / '+x.lim+' packed</small><small class="xleft">'+x.lim+' left</small></div><span class="xtap">Tap for details</span></div>'+
 '<div class="xw-b" aria-hidden="true"><div class="xbh"><span class="xbr">'+x.rar+'</span><div class="xstamp">'+STAMP+'</div></div><b class="xbt">'+esc(x.t)+'</b><div class="xbn"><b class="xbn-n">0</b><span>/ '+x.lim+'</span></div><small class="xbl">packed so far \u00b7 <i class="xbl-l">'+x.lim+'</i> left</small><div class="xbo">1 in '+fmtN(1/x.p)+' packs</div>'+
 '<div class="xhow"><b>How to claim</b><ol><li>Pack it in any free pack</li><li>Tap <em>Claim</em> to copy your code</li><li>Send code + screenshot in chat within 48h</li></ol></div><span class="xtap">Tap to flip back</span></div></div></div>'}).join('')+'</div></div>'+
  '</div><h2 class="h2">What you can pack</h2><p class="sets-sub">Tap a card type to see every card in it.</p><div class="sets">'+SETS.map(function(st){return '<button class="set" data-set="'+st.id+'" style="--sc:'+(st.col||'#f5c542')+'"><span class="set-art mfp-art"></span><b>'+esc(st.name)+'</b><small class="mfp-cnt"></small>'+(st.tag?'<i class="pill u">'+esc(st.tag)+'</i>':'')+'</button>'}).join('')+'</div>'+
  '<h2 class="h2">How it works</h2><div class="how"><div style="--hc:#ffcc4d;--hd:0s"><span class="hi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l2 4v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7z"/><path d="M4 7h16M12 11v6M9 14h6"/></svg></span><span class="hn">01</span><b>Open a pack</b><p>Pick any pack and tap to open. It\'s free, every time.</p></div><div style="--hc:#ff2d87;--hd:.12s"><span class="hi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20 8H6"/><circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg></span><span class="hn">02</span><b>Keep what you love</b><p>Add the cards you want to your basket at <em>20% under</em> the shop price.</p></div><div style="--hc:#22e4ff;--hd:.24s"><span class="hi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg></span><span class="hn">03</span><b>Check out</b><p>Pay as normal and your cards are <em>delivered instantly</em> to your MadFut account.</p></div></div>'+
  '<h2 class="h2">Our Statistics</h2><p class="sets-sub"><span class="ldot"></span>Live from every pack opened on madfutshop.com'+(LIVE?'':' · <b>test mode</b>: showing your preview packs only. Public counting starts '+new Date(CFG.LAUNCH).toLocaleDateString('en-GB',{day:'numeric',month:'long'}))+'</p><div class="ost">'+
  [['packs','Packs opened'],['cards','Cards pulled'],['value','Value pulled'],['walkouts','91+ walkouts'],['untradeables','Untradeables packed'],['promos','Promos packed'],['added','Cards claimed'],['avg','Avg pack value']].map(function(x){return '<div class="os"><div class="os-t"><b data-k="'+x[0]+'">'+(x[0]==='value'||x[0]==='avg'?'£0':'0')+'</b><small>'+x[1]+'</small></div>'+osIcon(x[0])+'</div>'}).join('')+'<div class="os wide os-tap" data-list="top" role="button" tabindex="0" aria-label="See the most packed cards"><span class="os-more">See top 20 ›</span><div class="os-t"><small>Most packed player</small><div data-k="top"><b>Waiting for packs</b><small>Open one to start the count</small></div></div><div class="os-i os-face" data-f="top">'+SIL('#a78bfa',.9)+'</div></div><div class="os wide os-tap" data-list="best" role="button" tabindex="0" aria-label="See the best pulls ever"><span class="os-more">See best pulls ›</span><div class="os-t"><small>Best pull ever</small><div data-k="best"><b>Waiting for packs</b><small>Will it be yours?</small></div></div><div class="os-i os-face" data-f="best" style="--rc:#ffd65a">'+SIL('#a78bfa',.9)+'</div></div></div><div class="os-live"><span class="ldot"></span><span data-k="upd">Connecting…</span></div><div class="pf" role="region" aria-label="Live pulls"><div class="pf-h"><span class="ldot"></span>Live pulls</div><div class="pf-w"><div class="pf-t" data-k="feed"><span class="pf-e">Waiting for the first big pull…</span></div></div></div>'+
  
  '<section class="legal" id="mfp-terms"><h2 class="h2">Terms, odds &amp; fair play</h2><div class="lg-key"><span>\u2705 Free to play</span><span>\ud83d\udeab No purchase needed</span><span>\ud83c\udfb2 Odds published</span><span>\ud83d\udd1e Under 18? Ask a parent before buying</span></div><details class="lg-d"><summary>Free to play \u00b7 no purchase needed</summary><div class="lg-b"><p>Opening packs is completely free. You never pay to open a pack, and you can\'t buy extra packs. No purchase is ever needed to open packs or to claim a MadFut Store Exclusive. Packs and the cards in them have no cash value and can\'t be exchanged for money.</p></div></details><details class="lg-d"><summary>Odds &amp; how packs work</summary><div class="lg-b"><p>Every card in a pack is picked at random using the chances shown under <button type="button" class="lgo lg-odds">View full pack odds</button>. '+(S2?'Card odds are the same for everyone. Store Exclusive odds go up with your daily streak and during Power Hour, by the amounts shown on the page, and the same rules apply to every player.':'The odds are the same for everyone and are never changed for an individual player.')+' If we run a special event with different odds, we\'ll show the new odds before you open. Store Exclusive odds and remaining numbers are shown on each card above.</p></div></details><details class="lg-d"><summary>Adding pulled cards to your basket</summary><div class="lg-b"><p>Cards you pull can be added to your basket at 20% off our normal price. This is optional. You only pay if you choose to check out, and the pack result itself is not a purchase. The discount only applies to cards added from a pack and while stock lasts. Our <a href="/products/pages/terms">Terms &amp; Conditions</a>, <a href="/products/pages/shipping-payment">Delivery &amp; Payment</a> and <a href="/products/pages/returns">Return Policy</a> apply to every order.</p></div></details><details class="lg-d"><summary>Pack deals</summary><div class="lg-b"><p>Every so often after opening packs you may get a pack deal: a discount code for a random product or pair of products from the shop. Each code works once, only on the products shown, and ends after 15 minutes. A pair deal only works when both products are in your basket. Deals are random, can\'t be swapped or extended, and nobody needs to buy anything to keep opening packs.</p></div></details><details class="lg-d"><summary>MadFut Store Exclusives (prizes)</summary><div class="lg-b"><ul><li>Store Exclusives are prizes, limited to the numbers shown. Once a prize\'s limit is reached, it can no longer drop.</li><li>To claim, tap <b>Claim</b> to copy your code, then send the code and a screenshot to us in chat or to <a href="mailto:contact@madfutshop.com">contact@madfutshop.com</a> within 48 hours. Unclaimed prizes expire after 48 hours.</li><li>We check every code against our records before delivering. Each code can be claimed once.</li><li>Prizes are delivered as described to your MadFut account. There is no cash alternative, and prizes can\'t be transferred or sold.</li><li>If a limit is reached by two players at the same moment, we\'ll give the later player a prize of equal or higher value.</li></ul></div></details><details class="lg-d"><summary>Who can play</summary><div class="lg-b"><p>Packs are free for anyone aged 13 or over. If you\'re under 18, you need permission from a parent or guardian before buying anything or claiming a prize. We may ask for that permission before delivering.</p></div></details><details class="lg-d"><summary>Leaderboards &amp; shout-outs</summary><div class="lg-b"><p>Before opening packs we ask for your Instagram username, so we know who\'s on the leaderboards. It\'s saved on your device and shown publicly on this page (leaderboards and live pulls). The weekly #1 may be named and tagged in a post on our social media accounts. A shout-out is the only reward for leaderboards, except <b>Cards bought</b>: its weekly #1 (Monday to Sunday, UK time) also wins free items from the shop, such as x2,500 Bot Trades, which we\'ll arrange with you in chat. <b>Cards bought</b> only counts pulled cards from paid orders, and only gold cards (rated 75+) and special cards, and the weekly winner must have spent at least \u00a310 on pulled cards that week to receive the prize (otherwise it goes to the next player who did); cancelled or refunded orders are removed. If two players tie, the one who got there first wins. We may remove names that are offensive, impersonate someone or break these rules. To change it, tap <b>Change Instagram</b> in the leaderboards, or email us to have it removed.</p></div></details><details class="lg-d"><summary>Fair play</summary><div class="lg-b"><p>Using bots, scripts, edited pages, bugs or multiple devices or accounts to farm packs, prizes or leaderboard places isn\'t allowed. If we see this, we may cancel the prizes, codes, discounts or leaderboard places involved and block access to packs.</p></div></details><details class="lg-d"><summary>Your data</summary><div class="lg-b"><p>To count packs and run the leaderboards, we store a random ID on your device and send pack results (cards pulled, pack type, time) to our server. We also store the Instagram username you enter, on your device and on our server, to show it on the leaderboards. We don\'t collect your email or payment details here unless you contact us. More in our <a href="/products/pages/privacy-policy">Privacy Policy</a>.</p></div></details><details class="lg-d"><summary>Not affiliated</summary><div class="lg-b"><p>MadFutShop is an independent store. We\'re not affiliated with, endorsed by or connected to the makers of MadFut, EA SPORTS FC, FIFA or any club, league or player. All names, logos and images belong to their owners and are used for identification only.</p></div></details><details class="lg-d"><summary>Changes &amp; contact</summary><div class="lg-b"><p>We may update, pause or end packs, odds, prizes or leaderboards at any time, for example to fix errors or misuse. Prizes already validly won will still be honoured. Questions or complaints: <a href="mailto:contact@madfutshop.com">contact@madfutshop.com</a>.</p></div></details><p class="lg-f">Play for fun and take breaks. Packs are a free game, never a way to make money. Last updated 22 December 2026.</p></section>'+
  (false&&PREVIEW?'<section class="tools"><div><b>Preview tools · only you can see this'+(LIVE?'':' · goes live '+new Date(CFG.LAUNCH).toLocaleString())+'</b><div class="trow"><button class="ghost" data-force="walkout">Force a 91+ walkout</button><button class="ghost" data-force="elite">Force an 89–90 glow-up</button><button class="ghost" data-force="promo">Force a promo card</button><button class="ghost" data-force="special">Force an untradeable card</button><button class="ghost" data-force="shop">Force a Store Exclusive</button><button class="ghost" data-force="whole">Force the 1 of 1</button></div><p class="note">To turn preview off on this device, add ?preview=off to the page address.</p></div></section>':'')+
  '</div></div>';
 var fx=document.createElement('div');fx.className='mfp';
 fx.innerHTML='<div id="mfp-stage" aria-live="polite"><div class="beams"></div><div class="floor"></div><canvas id="mfp-fx"></canvas><div class="sc"></div><div class="flash"></div><button class="skip">Skip</button><button class="snd" aria-label="Sound on" aria-pressed="true">\uD83D\uDD0A</button></div>'+
  '<div id="mfp-ig" role="dialog" aria-modal="true" aria-labelledby="mfp-ig-t"><div class="ig-bg"></div><form class="ig-c" novalidate><button type="button" class="ig-x" aria-label="Close">&#x2715;</button><div class="ig-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.1" fill="#fff" stroke="none"/></svg></div><h3 id="mfp-ig-t">Enter your Instagram</h3><p class="ig-s">So we know who\'s top of the leaderboards. The weekly #1 gets <b>shouted out to 150K+ followers</b>.</p><label class="ig-f"><span>@</span><input type="text" inputmode="text" autocomplete="username" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="60" enterkeyhint="go" placeholder="yourusername" aria-label="Your Instagram username"></label><div class="ig-err" aria-live="polite"></div><button type="submit" class="ig-go">Start opening packs</button><p class="ig-n">Shown on the leaderboards and live pulls. Saved on this device, change it any time.</p></form></div>'+
  '<div id="mfp-bar"><div class="bi"><b>£0.00</b> · <span>0 cards added</span><small>Pulled prices, already in your basket</small></div><button class="go">Checkout</button></div><div id="mfp-toast"></div><div id="mfp-sm" role="dialog" aria-modal="true" aria-labelledby="mfp-sm-t"><div class="ss" aria-hidden="true"></div><div class="sm-bg"></div><div class="sm-w"><button class="sm-x" aria-label="Close">&#x2715;</button><div class="sm-o"><div class="sm-p"></div></div></div></div>'+
  (S2?s2Odds():'<div id="mfp-odds"><div><h3>Pack odds</h3><p>Packs are free to open. Each card in a pack is rolled on its own with the chances below, except 91+ gold cards, which are rolled once per pack: 1 in 100 Gold Packs, 1 in 67 80+ Gold Packs, 1 in 40 Super Gold Packs and 1 in 100 x3 Random Packs. 80+ and Super Gold packs only use the tiers they include, scaled up to 100%. The 85+ Pack uses the 85–90 tiers only (no 91+ gold cards), plus one guaranteed promo card. The x3 Random Pack uses the Gold Pack chances for its other 6 cards. The Exclusive Pack uses the Gold Pack chances and always includes one Store Exclusive: 10% Discount (60%), 5 Free Bot Trades (30%) or 25% Discount (10%), while stock lasts. Only 25 exist worldwide, 1 per person. You only pay for cards you add to your basket.</p><table><thead><tr><th>Rating</th><th>Chance per card</th><th>Shop price</th><th>Pulled price</th></tr></thead><tbody>'+
  TIERS.map(function(t){return '<tr><td>'+(t.min===91?'91+':t.min===t.max?t.min:t.min+'–'+t.max)+'</td><td>'+(t.min===91?'Per pack (see above)':Math.round(t.odds*100)+'%')+'</td><td>'+money(t.price)+'</td><td>'+money(pulled(t.price))+'</td></tr>'}).join('')+
  '</tbody></table><h3 style="font-size:22px">Silver and Bronze packs</h3><p>Silver Pack: 9 players rated 65–74 (72–74: 15%, 70–71: 25%, 67–69: 30%, 65–66: 30%). Bronze Pack: 9 players rated under 65 (60–64: 50%, 55–59: 35%, under 55: 15%). Silver cards '+money(SLV.price)+' ('+money(pulled(SLV.price))+' pulled), bronze cards '+money(BRZ.price)+' ('+money(pulled(BRZ.price))+' pulled). Silver Packs have a 3% chance (1 in 33) of an untradeable FC Pro Live card; Bronze Packs have no promo or untradeable cards. Store Exclusives can still drop in both.</p><h3 style="font-size:22px">Rainbow Pack</h3><p>9 cards: 1 guaranteed promo card (75+ rated), 2 silver, 2 bronze and 3 gold cards (Gold Pack chances per card), plus 1 more card that is an untradeable card 20% of the time (1 in 5) and a gold card the rest of the time. If a Store Exclusive drops, it replaces the lowest card.</p><h3 style="font-size:22px">Promo cards</h3><p>Every promo in the game: TOTW, Ones to Watch, FUT Heroes, Icons, FUT Icons, Thunderstruck, Thunderstruck Icons, Ultimate Scream, Ultimate Scream Heroes, Star Performer, Destined for Glory, Future Stars, Heritage, Barclaysmen Heroes and Icons, Partners, and UEL/UECL Road to the Knockouts. Chance per pack of holding one: Gold Pack 7% (cards rated 75–84 only), 80+ Gold Pack 12%, Super Gold Pack 35%, 85+ Pack: 1 guaranteed in every pack, x3 Random Pack: 3 guaranteed in every pack (75+ rated, each card\'s promo type picked separately, never the same card twice). In every pack, the promo type is picked first at random with equal chance among the types that have cards at the pack\'s rating, then a card of that type at random. Prices: Icons, FUT Icons, Thunderstruck Icons and Barclaysmen Icons '+money(2)+' ('+money(pulled(2))+' pulled); FUT Heroes, Ultimate Scream Heroes, Barclaysmen Heroes, Ones to Watch and every other promo rated 88+ '+money(1)+' ('+money(pulled(1))+' pulled); all other promo cards '+money(.35)+' ('+money(pulled(.35))+' pulled).</p><h3 style="font-size:22px">Untradeable MadFut cards</h3><p>World POTM, Nominee and Draft League cards. Chance per pack of holding one: Gold Pack 0.8%, 80+ Gold Pack 1.5%, Super Gold Pack 3%, 85+ Pack 7%, x3 Random Pack 3%, picked at random from the cards that fit the pack (80+, Super Gold and 85+ packs only use cards at or above their rating). FC Pro Live cards drop only in Silver Packs (3%). Shop price '+money(SP.price)+', pulled price '+money(pulled(SP.price))+'.</p><h3 style="font-size:22px">MadFut Store Exclusives</h3><p>Prize cards that can drop in any pack, one at most per pack. Each has a limited number; once they are all packed it stops dropping. Prizes are checked by us before they are given.</p><table><thead><tr><th>Exclusive</th><th>Chance per pack</th><th>Limit</th></tr></thead><tbody>'+
  SHOP.map(function(x){return '<tr><td>'+esc(x.t)+'</td><td>1 in '+fmtN(1/x.p)+' ('+(x.p*100).toFixed(x.p<.0001?3:x.p<.001?3:2)+'%)</td><td>'+x.lim+'</td></tr>'}).join('')+
  '</tbody></table><button class="open mfp-oddsclose">Close</button></div></div>');
 document.body.appendChild(fx);
 stage=$('mfp-stage');sc=stage.querySelector('.sc');cv=$('mfp-fx');cx=cv.getContext('2d');fit();addEventListener('resize',fit);
 (function(){var sb=stage.querySelector('.snd');try{if(localStorage.getItem('mfp_snd')==='0')sound=false}catch(e){}var r=function(){sb.textContent=sound?'\uD83D\uDD0A':'\uD83D\uDD07';sb.setAttribute('aria-pressed',sound?'true':'false');sb.setAttribute('aria-label',sound?'Sound on':'Sound off')};r();sb.onclick=function(e){e.stopPropagation();sound=!sound;try{localStorage.setItem('mfp_snd',sound?'1':'0')}catch(x){}if(sound){unlockAudio();blip(660,.12,.12)}else if(silEl)try{silEl.pause()}catch(x){}r()}})();stage.addEventListener('click',function(e){var see=sc.querySelector('.rv.shown .mfp-see');if(see&&!e.target.closest('button'))see.click()});stage.querySelector('.skip').onclick=function(){var see=sc.querySelector('.rv.shown .mfp-see');if(see){see.click();return}skip=true};
 [].forEach.call(root.querySelectorAll('.os-tap'),function(t){t.onclick=function(){openList(t.dataset.list)};t.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openList(t.dataset.list)}}});var sm=$('mfp-sm');sm.querySelector('.sm-x').onclick=closeSet;sm.querySelector('.sm-bg').onclick=closeSet;sm.querySelector('.sm-w').onclick=function(e){if(e.target===e.currentTarget)closeSet()};addEventListener('keydown',function(e){if(e.key==='Escape')closeSet()});
 [].forEach.call(root.querySelectorAll('[data-pk]'),function(b){b.onclick=function(){var nm=lbMe().name;if(!nm||nm.charAt(0)!=='@'){igOpen(false);return}var pk=PACKS[+b.dataset.pk];if(pk.xp){xpOpen(pk);return}open(pk)}});igInit();xpRefresh();setInterval(function(){if(document.visibilityState!=='hidden')xpRefresh()},30000);
 [].forEach.call(root.querySelectorAll('[data-force]'),function(b){b.onclick=function(){open(PACKS[0],b.dataset.force)}});
 root.querySelector('.mfp-sound').onclick=function(e){sound=!sound;e.currentTarget.textContent=sound?'Sound on':'Sound off'};
 root.querySelector('.mfp-oddsbtn').onclick=function(){$('mfp-odds').classList.add('on')};root.querySelectorAll('.lg-odds').forEach(function(b){b.onclick=function(){$('mfp-odds').classList.add('on')}});
 fx.querySelector('.mfp-oddsclose').onclick=function(){$('mfp-odds').classList.remove('on')};
 $('mfp-bar').querySelector('.go').onclick=function(){close();try{Ecwid.Cart.gotoCheckout()}catch(e){location.href='/products/cart'}};
 fetch(CFG.DATA).then(function(r){return r.json()}).then(function(d){NAT=d.nations;DATA=d.cards;PROMO=d.promos||[];TIERS.forEach(function(t){POOLS[t.min]=[];DATA.forEach(function(c,i){if(c[1]>=t.min&&c[1]<=t.max)POOLS[t.min].push(i)})});setupSets(root);cpSetup(root);howIn(root);lbInit(root);dealLoad();rwInit();if(S2)s2Init();exScroll(root);renderEx();loadTK();getTK();loadStats();setInterval(loadStats,30000);setInterval(flushQ,15000);window.addEventListener('pagehide',function(){flushQ(true)});document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')flushQ(true)});setInterval(function(){if(!document.hidden)updAgo()},5000);setInterval(function(){var o=document.querySelector('.mfp .os-pk');if(!document.hidden&&o&&!o.closest('.zz'))cyclePk()},3000);window.addEventListener('pageshow',loadStats);window.addEventListener('focus',loadStats);window.addEventListener('online',loadStats);document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')loadStats()});var tn=root.querySelector('.mfp-n');if(tn)tn.textContent=(DATA.length+PRC.length+SPC.length+17469).toLocaleString()}).catch(function(){toast('Could not load the cards. Refresh to try again.')});
}
// ---------- Season 2: daily streak, Power Hour, welcome pack. Everything that matters is decided on the server.
var STK={n:0,today:false,luck:1,got:{},ph:null},stkBusy=0,phOn=false;
var SDAY=[1,1.2,1.4,1.6,1.8,2,2],SRW={3:'x5 Bot Trades',7:'x25 Bot Trades'};
function stkURL(m){return CFG.STATS+'?'+(TESTQ?'test=1&':'')+'stk='+m+'&pid='+encodeURIComponent(lbMe().pid)+'&_='+Date.now()}
function stkGet(m){return fetchT(stkURL(m),15000).then(function(r){return r.json()}).then(function(d){if(!d||!d.ok||typeof d.n!=='number')return d;STK={n:d.n,today:!!d.today,luck:+d.luck||1,got:d.got||{},ph:d.ph||STK.ph,at:Date.now(),off:(+d.now||Date.now())-Date.now()};s2Render();return d}).catch(function(){return null})}
function stkIdx(){return STK.n?(STK.n-1)%7+1:0}
function stkTick(){s2Render();if(STK.today||stkBusy)return;stkBusy=1;try{flushQ()}catch(e){}
 var t=0;(function go(){setTimeout(function(){var was=STK.n;stkGet('2').then(function(d){if(d&&d.ok&&d.today){stkBusy=0;if(d.n>was)toast('Day '+d.n+' streak. '+(d.luck>1?'Your Store Exclusive luck is now '+d.luck+'x.':'Come back tomorrow for more luck.'));return}if(++t<4)go();else stkBusy=0})},t?9000:4000)})()}
function stkClaim(k,b){if(STK.got[k]){rwCopyS(STK.got[k],SRW[k]);return}b.disabled=true;b.textContent='Getting your code\u2026';stkGet('c'+k).then(function(d){if(d&&d.ok&&d.got&&d.got[k])rwCopyS(d.got[k],SRW[k]);else{toast('That didn\'t go through. Try again in a few seconds.');s2Render()}})}
function rwCopyS(code,t){try{navigator.clipboard.writeText(code)}catch(e){}toast('Code '+code+' copied. Enter it at checkout on an order of \u00a3'+RWMIN+'+ for your free '+t+'.')}
function phState(){var p=STK.ph;if(!p)return null;var now=Date.now()+(STK.off||0),a=p.s,b=p.e;while(b<=now){a+=864e5;b+=864e5}return {on:now>=a,left:(now>=a?b:a)-now,x:p.x}}
function p2(n){return (n<10?'0':'')+n}
var FC=[['#ff5a1f','#ffa51f','#fff0a0','255,110,30'],['#ff4418','#ff8f1f','#ffe58a','255,84,28'],['#ffb01f','#ffd76a','#fff7d0','255,196,70'],['#ff1f6b','#ff6a8a','#ffd9e2','255,50,120'],['#a02bff','#d07bff','#f6e0ff','175,70,255'],['#1f7bff','#4fd6ff','#eafcff','60,150,255'],['#ffb01f','#ffd76a','#fff7d0','255,196,70']];
function flm(i){var c=FC[i];return '<svg class="fl" viewBox="-8 -8 80 96" aria-hidden="true"><g class="f1"><path fill="'+c[0]+'" d="M33 0c3 15 25 23 25 47 0 18-12 31-26 31S6 67 6 50c0-12 7-19 12-26 1 6 3 9 6 11C23 23 26 10 33 0z"/><path fill="'+c[0]+'" style="opacity:.75!important" d="M53 14c0 6 6 8 6 15 0 4-3 7-6 7s-5-3-5-6c0-6 5-9 5-16zM12 8c0 4 4 6 4 10 0 3-2 5-4 5s-4-2-4-5c0-4 4-6 4-10z"/></g><path class="f2" fill="'+c[1]+'" d="M34 27c2 10 13 15 13 30 0 11-7 18-15 18s-14-7-14-17c0-8 5-12 8-17 1 5 2 6 4 7-1-8 1-14 4-21z"/><path class="f3" fill="'+c[2]+'" d="M33 48c1 6 7 8 7 16 0 6-4 10-8 10s-7-4-7-9c0-7 6-10 8-17z"/></svg>'}
function gft(g){var a=g?['#ff9a1f','#c43a00','#ffd35c','#fff3b8']:['#a46bff','#5a1fd6','#ffcc4d','#fff0b0'],k=g?'g':'p';return '<div class="gw"><i class="ry"></i><svg class="gf" viewBox="0 0 120 116" aria-hidden="true"><defs><linearGradient id="gb'+k+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+a[0]+'"/><stop offset="1" stop-color="'+a[1]+'"/></linearGradient><linearGradient id="gr'+k+'" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="'+a[2]+'"/><stop offset=".5" stop-color="'+a[3]+'"/><stop offset="1" stop-color="'+a[2]+'"/></linearGradient></defs><ellipse cx="60" cy="110" rx="46" ry="5" fill="#000" style="opacity:.35!important"/><path d="M16 54h88v48a8 8 0 0 1-8 8H24a8 8 0 0 1-8-8z" fill="url(#gb'+k+')"/><path d="M16 54h88v9H16z" fill="#000" style="opacity:.28!important"/><path d="M50 54h20v56H50z" fill="url(#gr'+k+')"/><path d="M22 66h8v34h-8z" fill="#fff" style="opacity:.22!important"/><ellipse class="lt" cx="60" cy="53" rx="40" ry="9" fill="#fffbe0"/><g class="ld"><path d="M13 32h94a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6H13a6 6 0 0 1-6-6V38a6 6 0 0 1 6-6z" fill="url(#gb'+k+')"/><path d="M13 32h94a6 6 0 0 1 6 6v2H7v-2a6 6 0 0 1 6-6z" fill="#fff" style="opacity:.35!important"/><path d="M49 32h22v24H49z" fill="url(#gr'+k+')"/><path d="M60 32C44 32 28 24 31 13s22-6 29 19c7-25 26-30 29-19S76 32 60 32z" fill="none" stroke="url(#gr'+k+')" stroke-width="9" stroke-linejoin="round"/><circle cx="60" cy="31" r="7" fill="'+a[3]+'"/></g></svg></div>'}
var TCK='<svg class="tk" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#1fd873"/><path d="M6.5 12.5l3.8 3.8 7.2-8" fill="none" stroke="#04250f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
BLT='<svg class="bl" viewBox="0 0 64 100" aria-hidden="true"><defs><linearGradient id="blg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#8ff0ff"/><stop offset="1" stop-color="#1f9bff"/></linearGradient></defs><path d="M38 2L6 56h22l-8 42 38-60H34z" fill="url(#blg)" stroke="#eaffff" stroke-width="2.5" stroke-linejoin="round"/></svg>';
function s2Render(){var w=$('mfp-s2');if(!w)return;var ix0=stkIdx(),fresh=ix0===7&&!STK.today,ix=fresh?0:ix0,nx=ix+1,off=STK.n?Math.floor((STK.n-1)/7)*7+(fresh?7:0):0,ph=phState(),h='';
 var luckAt=function(d){return SDAY[Math.min(off+d,7)-1]},gift=[3,7].filter(function(k){return k>ix})[0],togo=gift?gift-ix:0,hot=ix?Math.min(ix-1,5):0;if(hot===2)hot=1;
 if(RW.n===0&&LS('mfp_wel')!=='1')h+='<div class="bx wel"><b>Welcome gift:</b> your first pack has a guaranteed 90+ card, whichever pack you pick.</div>';
 h+='<div class="bx st'+(STK.n?' lit':'')+'"><i class="ht a"></i><i class="ht b"></i><canvas class="fx"></canvas><div class="hd"><div class="em" data-f="'+hot+'" data-s="'+(STK.n?2.5:1.5)+'" data-a="'+(STK.n?1:.45)+'">'+flm(hot)+(STK.n?'<b>'+STK.n+'</b>':'')+'</div><div class="tx"><h3>Season 2 <span>Daily Streak</span></h3><p>'+(STK.today?'Day '+STK.n+' done. Come back tomorrow for day '+(STK.n+1)+'.':STK.n?'Open one pack today to keep your '+STK.n+' day streak alive.':'Open one pack a day. Your luck on Store Exclusives goes up every day you come back.')+'</p></div>'+
 '<div class="lk"><b>'+STK.luck+'x</b><small>luck now</small></div></div><div class="days">'+
 SDAY.map(function(z,i){var d=i+1,on=d<=ix,now=!STK.today&&d===nx,nxt=STK.today&&d===nx,c=FC[i];return '<div class="d d'+d+(SRW[d]?' gift':'')+(on?' on':'')+(now?' now':'')+(nxt?' nxt':'')+'" style="--c:'+c[0]+';--g:'+c[3]+'"><small>'+(now?'Today':nxt?'Tomorrow':'Day '+(off+d))+'</small>'+(SRW[d]?'<div class="ic" data-k="'+(d===7?1:.7)+'">'+gft(d===7)+'</div>':'<div class="ic" data-f="'+i+'" data-s="'+(on?1.45:.85+i*.11).toFixed(2)+'" data-a="'+(on?1:now||nxt?.85:.55)+'">'+flm(i)+'</div>')+(SRW[d]?'<b>'+SRW[d]+'</b><i>'+luckAt(d)+'x luck</i>':'<b>'+luckAt(d)+'x</b><i>luck</i>')+(on?TCK:'')+'</div>'}).join('')+'</div><div class="fu" data-ix="'+ix+'"><i></i></div>';
 var cl=[3,7].filter(function(k){return ix0>=k});
 if(cl.length)h+='<div class="cl">'+cl.map(function(k){return '<button data-c="'+k+'"'+(STK.got[k]?' class="got"':'')+'>'+(STK.got[k]?'Copy code: '+SRW[k]:'Claim '+SRW[k])+'</button>'}).join('')+'</div><p class="nx">Free with any \u00a3'+RWMIN+'+ order. Miss a day and the streak starts again.</p>';
 else if(gift)h+='<p class="nx">'+(togo===1?'One more day':togo+' more days')+' to your free <b>'+SRW[gift]+'</b> with any \u00a3'+RWMIN+'+ order. Miss a day and the streak starts again.</p>';
 h+='</div>';
 h+='<div class="bx ph'+(ph&&ph.on?' pon':'')+'"><i class="ht a"></i><i class="ht b"></i><canvas class="fx"></canvas><div class="px">'+BLT+'<b>'+(ph?ph.x:3)+'x</b></div><div class="tx"><h3>'+(ph&&ph.on?'Power Hour is on':'Power Hour')+'</h3><p>'+(ph&&ph.on?'Store Exclusives are '+ph.x+'x easier to hit right now.':'Store Exclusives are '+(ph?ph.x:3)+'x easier to hit. Every day, 7\u20138pm UK.')+'</p></div><div class="tw"><small>'+(ph?(ph.on?'Ends in':'Starts in'):'')+'</small><div class="tm">'+(ph?s2Clock(ph):'')+'</div></div><div class="ch"><i></i></div></div>';
 w.innerHTML=h;[].forEach.call(w.querySelectorAll('[data-c]'),function(b){b.onclick=function(){stkClaim(+b.dataset.c,b)}});fxSet()}
function s2T(ph){var s=Math.max(0,Math.floor(ph.left/1000));return [Math.floor(s/3600),Math.floor(s/60)%60,s%60]}
function s2Clock(ph){return s2T(ph).map(function(x,i){return '<span><b>'+p2(x)+'</b>'+['hours','mins','secs'][i]+'</span>'}).join('')}
// only touch the digits that changed, and give them a small tick
function s2Tick(){var ph=phState(),t=document.querySelector('#mfp-s2 .tm');if(!ph||!t)return;var c=document.querySelector('#mfp-s2 .ch i');if(c)c.style.width=(100*Math.max(.02,Math.min(1,ph.on?ph.left/36e5:1-ph.left/828e5))).toFixed(1)+'%';
 if(!t.firstChild){t.innerHTML=s2Clock(ph);return}var v=s2T(ph);[].forEach.call(t.querySelectorAll('b'),function(b,i){var n=p2(v[i]);if(b.textContent!==n){b.textContent=n;b.className='';void b.offsetWidth;b.className='s2t'}})}
// ---------- living fire, sparks and lightning. One small loop, only while the section is on screen.
var FX={b:[],on:false,see:false,raf:0,sp:{}};
function fxSprite(rgb){if(FX.sp[rgb])return FX.sp[rgb];var c=document.createElement('canvas');c.width=c.height=64;var x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba('+rgb+',1)');g.addColorStop(.35,'rgba('+rgb+',.55)');g.addColorStop(1,'rgba('+rgb+',0)');x.fillStyle=g;x.fillRect(0,0,64,64);return FX.sp[rgb]=c}
function fxSet(){var w=$('mfp-s2');if(!w)return;var D=Math.min(window.devicePixelRatio||1,1.5);
 FX.b=[].map.call(w.querySelectorAll('.bx canvas.fx'),function(c){var bx=c.parentNode,r=bx.getBoundingClientRect(),W=bx.clientWidth,H=bx.clientHeight;c.width=W*D;c.height=H*D;var at=function(e){var q=e.getBoundingClientRect();return {x:q.left-r.left+q.width/2,y:q.top-r.top,w:q.width,h:q.height}},o={x:c.getContext('2d'),W:W,H:H,D:D,p:[],e:[],z:[],nb:400,t:0,fl:0,st:bx.classList.contains('st'),pon:bx.classList.contains('pon')};
  [].forEach.call(bx.querySelectorAll('[data-f]'),function(e){var q=at(e),s=+e.dataset.s;o.e.push({k:'f',x:q.x,y:q.y+q.h*.86,s:s*q.w/(e.className==='em'?94:62),a:+e.dataset.a,c:FC[+e.dataset.f][3],r:0})});
  [].forEach.call(bx.querySelectorAll('[data-k]'),function(e){var q=at(e);o.e.push({k:'g',x:q.x,y:q.y+q.h*.5,w:q.w*.62,s:+e.dataset.k,r:0})});
  var fu=bx.querySelector('.fu');if(fu){var n=+fu.dataset.ix,q=at(fu),dy=n&&bx.querySelector('.d'+n),x=n?(dy&&r.width>760?at(dy).x:q.x-q.w/2+q.w*n/7):q.x-q.w/2+6;fu.firstChild.style.width=Math.max(6,x-(q.x-q.w/2)).toFixed(0)+'px';o.e.push({k:'s',x:x,y:q.y+q.h/2,r:0})}
  if(!o.st){var pz=bx.querySelector('.px');o.px=at(pz)}
  return o});fxGo()}
function fxGo(){var ok=FX.see&&!document.hidden&&FX.b.length&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches);if(ok&&!FX.raf){FX.l=0;FX.raf=requestAnimationFrame(fxLoop)}else if(!ok&&FX.raf){cancelAnimationFrame(FX.raf);FX.raf=0}}
function fxLoop(t){FX.raf=requestAnimationFrame(fxLoop);if(t-FX.l<30)return;var dt=Math.min(50,FX.l?t-FX.l:33);FX.l=t;FX.b.forEach(function(o){fxStep(o,dt,t)})}
function fxBolt(a,b,rough){var P=[a,b];for(var d=rough;d>3;d*=.54){var Q=[P[0]];for(var i=1;i<P.length;i++){var p=P[i-1],q=P[i],nx=-(q[1]-p[1]),ny=q[0]-p[0],l=Math.hypot(nx,ny)||1,k=(Math.random()-.5)*d*2;Q.push([(p[0]+q[0])/2+nx/l*k,(p[1]+q[1])/2+ny/l*k],q)}P=Q}return P}
function fxStep(o,dt,t){var x=o.x,R=Math.random,s=dt/1000,P=o.p;x.setTransform(o.D,0,0,o.D,0,0);x.clearRect(0,0,o.W,o.H);x.globalCompositeOperation='lighter';
 o.e.forEach(function(e){
  if(e.k==='f'){e.r+=s*22;while(e.r>1){e.r--;P.push({k:0,x0:e.x,x:e.x+(R()-.5)*22*e.s,y:e.y+(R()-.5)*4,v:-(38+R()*42)*e.s,z:(9+R()*8)*e.s,l:0,m:.55+R()*.4,c:e.c,a:e.a,w:R()*6})}
   if(R()<s*2.2*e.a)P.push({k:1,x:e.x+(R()-.5)*14*e.s,y:e.y-24*e.s,vx:(R()-.5)*26,v:-(34+R()*46),z:1.2+R()*1.7,l:0,m:1+R()*.9,c:e.c,a:1,w:R()*6})}
  else if(e.k==='g'){e.r+=s*(4+3*e.s);while(e.r>1){e.r--;var q=R()*6.28,d=e.w*(.45+R()*.5);P.push({k:2,x:e.x+Math.cos(q)*d,y:e.y+Math.sin(q)*d*.8,vx:0,v:-7,z:(3+R()*4)*e.s+1.5,l:0,m:.6+R()*.6,c:'255,226,140',a:1,w:0})}}
  else{e.r+=s*46;while(e.r>1){e.r--;var q=-R()*3.14,d=30+R()*85;P.push({k:1,x:e.x,y:e.y,vx:Math.cos(q)*d,v:Math.sin(q)*d,g:150,z:.9+R()*1.3,l:0,m:.25+R()*.35,c:'255,190,80',a:1,w:0})}var z=13+3*Math.sin(t/60);x.globalAlpha=.95;x.drawImage(fxSprite('255,140,40'),e.x-z*1.6,e.y-z*1.6,z*3.2,z*3.2);x.drawImage(fxSprite('255,255,235'),e.x-z*.6,e.y-z*.6,z*1.2,z*1.2)}});
 if(o.st){if(R()<s*7)P.push({k:1,x:R()*o.W,y:o.H+4,vx:(R()-.5)*16,v:-(22+R()*40),z:.9+R()*1.9,l:0,m:2.6+R()*2.4,c:R()<.75?'255,130,50':'255,210,110',a:.8,w:R()*6})}
 else{if(R()<s*(o.pon?26:12))P.push({k:1,x:R()*o.W,y:o.H+3,vx:(R()-.5)*20,v:-(30+R()*70),z:.8+R()*1.5,l:0,m:1.2+R()*1.6,c:o.pon?'255,230,160':'120,225,255',a:.85,w:R()*6});
  o.nb-=dt;if(o.nb<0){o.nb=o.pon?380+R()*700:1100+R()*1900;var a=[o.px.x+(R()-.5)*20,o.px.y+o.px.h*(.2+R()*.6)],b=R()<.6?[o.px.x+(R()<.5&&o.px.x>90?-1:1)*(90+R()*o.W*.55),R()<.5?-4:o.H+4]:[o.W*(.15+R()*.8),-4],c=R()<.6?a:[b[0]+(R()-.5)*180,o.H+4],m=fxBolt(c,b,46),i=(m.length*(.3+R()*.4))|0;o.z.push({p:m,l:0,w:1},{p:fxBolt(m[i],[m[i][0]+(R()-.5)*150,m[i][1]+(R()<.5?-1:1)*70],22),l:0,w:.55});o.fl=1}
  o.fl=Math.max(0,o.fl-s*4);if(o.fl){x.globalAlpha=o.fl*.16;x.drawImage(fxSprite(o.pon?'255,220,150':'90,190,255'),-o.W*.2,-o.H,o.W*1.4,o.H*3)}
  o.z=o.z.filter(function(b){b.l+=s;var f=1-b.l/.34;if(f<=0)return false;f*=.55+.45*Math.abs(Math.sin(b.l*48));x.lineJoin='round';[[13,.13],[6,.3],[2.2,1]].forEach(function(q,j){x.globalAlpha=f*q[1];x.lineWidth=q[0]*b.w;x.strokeStyle=j===2?'#fff':o.pon?'#ffd98a':'#48c8ff';x.beginPath();b.p.forEach(function(p,i){i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])});x.stroke()});return true})}
 o.p=P.filter(function(p){p.l+=s;var f=p.l/p.m;if(f>=1)return false;
  if(p.k===0){p.y+=p.v*s;p.x+=((p.x0-p.x)*2.6+Math.sin(t/130+p.w)*16)*s;var z=p.z*(1-f*.8);x.globalAlpha=p.a*(f<.15?f/.15:1-f)*.72;x.drawImage(fxSprite(p.c),p.x-z,p.y-z,z*2,z*2);if(f<.35){x.globalAlpha*=.55;z*=.55;x.drawImage(fxSprite('255,240,190'),p.x-z,p.y-z,z*2,z*2)}}
  else if(p.k===1){if(p.g)p.v+=p.g*s;p.y+=p.v*s;p.x+=(p.vx+Math.sin(t/260+p.w)*10)*s;x.globalAlpha=p.a*(1-f)*(.7+.3*Math.sin(t/70+p.w));var z=p.z*3;x.drawImage(fxSprite(p.c),p.x-z,p.y-z,z*2,z*2);x.fillStyle='#fff';x.globalAlpha*=.9;x.fillRect(p.x-p.z*.5,p.y-p.z*.5,p.z,p.z)}
  else{p.y+=p.v*s;var k=Math.sin(f*3.14),z=p.z*k;x.globalAlpha=k;x.fillStyle='#fff6cf';x.beginPath();x.moveTo(p.x,p.y-z*1.7);x.quadraticCurveTo(p.x,p.y,p.x+z*1.7,p.y);x.quadraticCurveTo(p.x,p.y,p.x,p.y+z*1.7);x.quadraticCurveTo(p.x,p.y,p.x-z*1.7,p.y);x.quadraticCurveTo(p.x,p.y,p.x,p.y-z*1.7);x.fill()}
  return true});x.globalAlpha=1}
function s2Init(){var w=$('mfp-s2');if(w&&window.IntersectionObserver)new IntersectionObserver(function(e){FX.see=e[e.length-1].isIntersecting;w.classList.toggle('off',!FX.see);fxGo()},{rootMargin:'60px'}).observe(w);else FX.see=true;
 var rz;window.addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(fxSet,150)});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fxSet);
 s2Render();(function go(n){stkGet('1').then(function(d){phCheck();s2Tick();if(!(d&&d.ph)&&n<3)setTimeout(function(){go(n+1)},4000)})})(0);
 setInterval(function(){if(document.hidden)return;phCheck();s2Tick()},1000);
 document.addEventListener('visibilitychange',function(){fxGo();if(!document.hidden&&Date.now()-(STK.at||0)>600000)stkGet('1')})}
// when Power Hour starts or ends, swap unused blank tickets for fresh ones rolled at the new odds (winning tickets are kept)
function phCheck(){var ph=phState();if(!ph||ph.on===phOn)return;phOn=ph.on;TK=TK.filter(function(x){return x[0]});saveTK();getTK();s2Render()}
function s2Odds(){var row=function(a,b){return '<tr><td>'+a+'</td><td>'+b+'</td></tr>'};
 return '<div id="mfp-odds"><div><h3>Pack odds</h3><p>Packs are free to open and hold 9 players. You only pay for cards you add to your basket.</p><table class="s2o"><thead><tr><th>Pack</th><th>What\'s inside</th></tr></thead><tbody>'+
 row('90+ Pack','1 guaranteed card rated 90 or higher, picked at random from every 90+ gold and promo card. The rest are 83+.')+row('Icon Pack','1 guaranteed Icon (Icons, FUT Icons, Thunderstruck, Barclaysmen or Winter Wildcards Icons). The rest are 83+.')+row('x5 Random Pack','5 guaranteed promo cards rated 80+. The promo type is picked first, each type equally likely. The rest are 80+.')+row('Winter Wildcards Pack','2 guaranteed Winter Wildcards or Winter Wildcards Icons. The rest are 82+.')+row('Heroes Pack','2 guaranteed Heroes (FUT, Ultimate Scream or Barclaysmen). The rest are 82+.')+row('Promo Pack','3 guaranteed cards from Thunderstruck, Destined for Glory, Future Stars, Ultimate Scream or Star Performer. The rest are 80+.')+row('TOTW Pack','2 guaranteed Team of the Week cards. The rest are 80+.')+row('Untradeable Pack','1 guaranteed untradeable card rated 82+. The rest are 82+.')+
 '</tbody></table><p>Every card in the listed groups is equally likely, except in the x5 Random Pack. Every pack also has a 2% chance (1 in 50) of a 91+ gold card, and every pack except the Untradeable Pack has a 3% chance (1 in 33) of an untradeable card. If a Store Exclusive drops, it replaces the lowest card.</p><h3 style="font-size:22px">The other gold cards</h3><p>Each one is rolled on its own. Packs only use the ratings they include, scaled up to 100%.</p><table><thead><tr><th>Rating</th><th>Share</th><th>Shop price</th><th>Pulled price</th></tr></thead><tbody>'+
 TIERS.filter(function(t){return t.min>=80&&t.min<91}).map(function(t){return '<tr><td>'+(t.min===t.max?t.min:t.min+'\u2013'+t.max)+'</td><td>'+Math.round(t.odds*100)+'</td><td>'+money(t.price)+'</td><td>'+money(pulled(t.price))+'</td></tr>'}).join('')+
 '</tbody></table><h3 style="font-size:22px">Welcome gift</h3><p>The first pack you ever open always has at least one card rated 90 or higher.</p><h3 style="font-size:22px">Store Exclusives</h3><p>Any pack can hold one. The chances below go up with your daily streak (day 1: 1x, day 2: 1.2x, day 3: 1.4x, day 4: 1.6x, day 5: 1.8x, day 6 and later: 2x) and by 3x in Power Hour, 7\u20138pm UK. The two boosts multiply together. The Whole Shop For A Year is never boosted.</p><table><thead><tr><th>Exclusive</th><th>Normal chance per pack</th><th>How many</th></tr></thead><tbody>'+
 SHOP.map(function(x){return '<tr><td>'+esc(x.t)+'</td><td>1 in '+fmtN(1/x.p)+'</td><td>'+x.lim+'</td></tr>'}).join('')+'</tbody></table><button class="open mfp-oddsclose">Close</button></div></div>'}

var tries=0;(function find(){var r=document.getElementById('mfs-packs');if(r)return mount(r);if(++tries<80)setTimeout(find,250)})();
})();
