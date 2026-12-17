/* MadFutShop bundle: wheel, chat, checkout, votes, menu, hero, sbc, stats */
/* Scroll-friendly timers: the modules' repeating checks skip their turn while the visitor is scrolling or swiping
   (and while the tab is hidden), then carry on as soon as it stops. On phones those checks measured the page in the
   middle of scrolling, which made scrolling stutter. Page-transition timing is left alone. */
(function () {
  if (window.__mfSI) return;
  var last = 0, mark = function () { last = Date.now(); };
  addEventListener('scroll', mark, { passive: true, capture: true });
  addEventListener('touchmove', mark, { passive: true });
  addEventListener('wheel', mark, { passive: true });
  var si = window.setInterval.bind(window);
  window.__mfSI = function (fn, ms) {
    if (typeof fn !== 'function') return si.apply(window, arguments);
    var a = [].slice.call(arguments, 2);
    return si(function () { if (document.hidden || Date.now() - last < 220) return; fn.apply(this, a); }, ms);
  };
})();
/* ==== wheel.js ==== */
try {
(function (setInterval) {
!function(){if(!window.__mfSpin){window.__mfSpin=1;var e,t,n,r,a,o={sheetUrl:"https://script.google.com/macros/s/AKfycbyJ6BtRSmq3P8CGmbfz_PUno5hvdr2FpzJpK2P-Ox2E-OwHIYddDWczLWhDpcnk4SvR/exec",discordUrl:"",shopUrl:"/",prizeHours:24,minSpend:25,streakLength:5,streakBoost:3,igFollow:"@madfut.apps",freeProducts:{0:883210022,1:883206518,2:883211048,3:883206527,4:883211050,5:883210040,6:883211051,7:883211052},retiredProducts:[883211028,883206511,883211029,883211030,883206512]},i={coin:"https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@bb74662/wheel/p1.webp",ubt:"https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@bb74662/wheel/p2.jpg",ucards:"https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@bb74662/wheel/p3.jpg",ucoins:"https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@bb74662/wheel/p4.jpg",ucoll:"https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@bb74662/wheel/p5.jpg",ultm:"https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@bb74662/wheel/p6.jpg",upacks:"https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@bb74662/wheel/p7.jpg",utokens:"https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@bb74662/wheel/p8.jpg",uuntr:"https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@bb74662/wheel/p9.jpg"},s=[{label:"UNLIMITED BOT TRADES",short:"BOT TRADES",img:"ubt",chance:1,type:"item",code:"U-BOTTRADES"},{label:"UNLIMITED CARDS",short:"CARDS",img:"ucards",chance:1,type:"item",code:"U-CARDS"},{label:"UNLIMITED COINS",short:"COINS",img:"ucoins",chance:1,type:"item",code:"U-COINS"},{label:"UNLIMITED COLLECTIONS",short:"COLLECTIONS",img:"ucoll",chance:1,type:"item",code:"U-COLLECTIONS"},{label:"UNLIMITED LTM POINTS",short:"LTM POINTS",img:"ultm",chance:1,type:"item",code:"U-LTMPOINTS"},{label:"UNLIMITED PACKS",short:"PACKS",img:"upacks",chance:1,type:"item",code:"U-PACKS"},{label:"UNLIMITED ULTIMATE TOKENS",short:"TOKENS",img:"utokens",chance:1,type:"item",code:"U-TOKENS"},{label:"UNLIMITED UNTRADEABLE CARDS",short:"UNTRADEABLES",img:"uuntr",chance:1,type:"item",code:"U-UNTRADEABLES"}],f="mfSpinV4",c="#CA8A04",A="#0A1C2E",p="#068EEF",d=s.length,l=360/d,x=0,m=0,u={"":c,rare:"#ff3d8b",jackpot:p},w=864e5,g=null,P=0,j=null,v="#mfs-btn{position:fixed;left:16px;bottom:16px;z-index:2147483000;width:58px;height:58px;border-radius:16px;border:2px solid "+c+";background:"+A+";box-shadow:0 10px 24px -8px rgba(0,0,0,.6);cursor:pointer;font-size:28px;line-height:1;display:flex;align-items:center;justify-content:center;transition:transform .2s;padding:0}#mfs-btn:hover{transform:scale(1.08)}#mfs-btn.ready{animation:mfs-wob 2.6s ease-in-out infinite}#mfs-btn .dot{position:absolute;top:-6px;right:-6px;background:#e11d2e;color:#fff;font:700 11px/1 system-ui,sans-serif;padding:4px 6px;border-radius:99px;border:2px solid "+A+"}@keyframes mfs-wob{0%,80%,100%{transform:rotate(0)}84%{transform:rotate(-12deg)}88%{transform:rotate(10deg)}92%{transform:rotate(-6deg)}96%{transform:rotate(3deg)}}html.mfs-lock,html.mfs-lock body{overflow:hidden!important}#mfs-ov{position:fixed;inset:0;z-index:2147483001;background:rgba(3,8,15,.78);display:none;align-items:center;justify-content:center;padding:16px;font-family:'Clash Display',Helvetica,system-ui,sans-serif}#mfs-ov.open{display:flex;animation:mfs-in .25s ease}@keyframes mfs-in{from{opacity:0}}#mfs-card{position:relative;overflow-x:hidden;overflow-y:auto;-webkit-overflow-scrolling:touch;width:100%;max-width:760px;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);background:repeating-linear-gradient(135deg,rgba(255,255,255,.025) 0 2px,transparent 2px 9px),radial-gradient(120% 90% at 20% 0%,#1d2a14 0%,#0b0b0d 55%,#050506 100%);border:2px solid "+c+";border-radius:22px;color:#fff;display:flex;gap:28px;align-items:center;padding:30px 32px;box-shadow:0 30px 80px -20px rgba(0,0,0,.85),inset 0 0 60px rgba(202,138,4,.12);box-sizing:border-box}#mfs-x{position:absolute;top:10px;right:12px;background:none;border:0;color:#fff;opacity:.75;font-size:30px;cursor:pointer;line-height:1;z-index:4;width:44px;height:44px}#mfs-x:hover{opacity:1}#mfs-wrap{position:relative;flex:0 0 auto;width:min(330px,80vw);aspect-ratio:1}#mfs-wheel{width:100%;height:100%;transition:transform 5.2s cubic-bezier(.12,.75,.12,1);filter:drop-shadow(0 12px 28px rgba(0,0,0,.7))}#mfs-ptr{position:absolute;top:-12px;left:50%;transform:translateX(-50%);width:0;height:0;border-left:17px solid transparent;border-right:17px solid transparent;border-top:34px solid #ffd43b;filter:drop-shadow(0 3px 4px rgba(0,0,0,.6));z-index:2}#mfs-side{flex:1;min-width:0;position:relative}#mfs-side h2{font-size:36px;line-height:1.02;margin:0 0 6px;font-weight:700;color:#fff;letter-spacing:-.5px;text-transform:uppercase;font-style:italic}#mfs-side h2 span{color:#ffd43b}#mfs-side p{margin:0 0 16px;font-size:15px;line-height:1.45;color:#c9c9c0}.mfs-streak{display:flex;align-items:center;gap:8px;margin-bottom:14px;font:600 11px system-ui,sans-serif;color:#9a9a90;letter-spacing:.3px}.mfs-streak b{display:flex;gap:4px}.mfs-streak i{width:9px;height:9px;border-radius:50%;border:1.5px solid rgba(255,255,255,.35);display:block;box-sizing:border-box}.mfs-streak i.on{background:#22c55e;border-color:#22c55e}.mfs-streak i.gold{border-color:#ffd43b}.mfs-streak i.gold.on{background:#ffd43b}.mfs-go{display:block;width:100%;border:0;border-radius:10px;background:linear-gradient(180deg,#ffd43b,#CA8A04);color:#111;font-weight:800;font-size:19px;line-height:1;font-family:inherit;font-style:italic;letter-spacing:.5px;padding:18px;cursor:pointer;box-shadow:0 10px 24px -10px rgba(0,0,0,.7),inset 0 -3px 0 rgba(0,0,0,.2);text-decoration:none;text-align:center;box-sizing:border-box}.mfs-go:disabled{opacity:.55;cursor:default}.mfs-rev{display:flex;align-items:center;gap:16px;margin-bottom:10px}.mfs-art{position:relative;flex:0 0 auto;width:104px;height:120px;display:flex;align-items:center;justify-content:center}.mfs-art:before{content:'';position:absolute;inset:-34px;border-radius:50%;background:repeating-conic-gradient(var(--c) 0 9deg,transparent 9deg 24deg);opacity:.55;animation:mfs-spin 7s linear infinite;-webkit-mask:radial-gradient(circle,#000 30%,transparent 70%);mask:radial-gradient(circle,#000 30%,transparent 70%)}.mfs-art svg{position:relative;height:120px;width:auto;filter:drop-shadow(0 0 14px var(--c));animation:mfs-pop .6s cubic-bezier(.2,1.6,.4,1)}@keyframes mfs-spin{to{transform:rotate(360deg)}}@keyframes mfs-pop{from{transform:scale(.3) rotate(-8deg);opacity:0}}.mfs-won{font-size:13px;text-transform:uppercase;letter-spacing:2px;color:#ffd43b;margin-bottom:4px;font-weight:600}.mfs-prize{font-size:26px;font-weight:800;line-height:1.05;font-style:italic}.mfs-prize.jackpot{color:#5fc0ff;text-shadow:0 0 18px rgba(6,142,239,.8)}.mfs-prize.rare{color:#ff7ab0}.mfs-exp{font:600 14px system-ui,sans-serif;color:#ffb4b4;margin:0 0 10px}.mfs-exp b{color:#ff6b6b;font-variant-numeric:tabular-nums}.mfs-code{display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.05);border:1.5px dashed rgba(255,212,59,.6);border-radius:10px;padding:7px 7px 7px 12px;margin-bottom:6px}.mfs-code b{flex:1;font-size:18px;letter-spacing:1.5px;font-family:ui-monospace,Menlo,Consolas,monospace;word-break:break-all;text-align:left}.mfs-code small{display:block;font:600 11px system-ui,sans-serif;color:#aaa;letter-spacing:.5px}.mfs-code button{border:0;background:#fff;color:#111;font:700 12px system-ui,sans-serif;padding:10px 12px;border-radius:7px;cursor:pointer}#mfs-side p.mfs-how{font:13px/1.5 system-ui,sans-serif;color:#9a9a90;margin:4px 0 14px}#mfs-side p.mfs-how b{color:#ffb4b4;font-variant-numeric:tabular-nums;font-weight:600}.mfs-big{font:700 40px/1 ui-monospace,Menlo,Consolas,monospace;color:#ffd43b;margin:0 0 18px;font-variant-numeric:tabular-nums}.mfs-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:12px;font:13px system-ui,sans-serif;color:#9a9a90}.mfs-foot b{font-variant-numeric:tabular-nums;font-weight:600;color:#cfcfc6}.mfs-extra{background:none;border:1px solid rgba(255,61,139,.55);color:#ff9cc4;border-radius:99px;font:600 12px system-ui,sans-serif;padding:7px 12px;cursor:pointer}.mfs-ig{display:none;margin-top:10px}.mfs-ig.show{display:block}.mfs-ig b{display:block;font-size:15px;margin-bottom:8px}.mfs-ig form{display:flex;gap:8px}.mfs-ig input{flex:1;min-width:0;border:1px solid rgba(255,255,255,.25);background:rgba(0,0,0,.35);color:#fff;border-radius:8px;padding:10px 12px;font:16px system-ui,sans-serif;outline:none}.mfs-ig input:focus{border-color:#ff3d8b}.mfs-ig button{border:0;border-radius:8px;background:linear-gradient(135deg,#f58529,#dd2a7b,#8134af);color:#fff;font:700 14px system-ui,sans-serif;padding:0 14px;cursor:pointer;white-space:nowrap}.mfs-ig button:disabled{opacity:.6}.mfs-ig em{display:block;font:12px system-ui,sans-serif;color:#ff8f8f;margin-top:6px;font-style:normal}.mfs-ig em:empty{display:none}.mfs-ig small{display:block;font:11px system-ui,sans-serif;color:#8a8a80;margin-top:6px}.mfs-odds{background:none;border:0;color:#8a8a80;text-decoration:underline;font:12px system-ui,sans-serif;cursor:pointer;padding:2px 0}.mfs-tbl{margin-top:6px;font:13px/1.6 system-ui,sans-serif;color:#d4d4cf;display:none;text-align:left}.mfs-tbl.show{display:block}.mfs-tbl div{display:flex;justify-content:space-between;border-bottom:1px solid rgba(255,255,255,.08)}.mfs-feed{display:none;margin-top:12px;font:12px system-ui,sans-serif;color:#8a8a80;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mfs-c{position:absolute;top:-12px;width:9px;height:14px;border-radius:2px;animation:mfs-fall linear forwards;pointer-events:none;z-index:3}@keyframes mfs-fall{to{transform:translateY(780px) rotate(720deg);opacity:.2}}#mfs-small{margin:6px 0 14px!important;font:12px/1.4 system-ui,sans-serif!important;color:#888!important;opacity:1!important}#mfs-cartnote{margin:0 0 16px;border:2px solid #22c55e;border-radius:12px;background:rgba(34,197,94,.08);padding:10px 12px;font-family:inherit}.mfs-cn-row{display:flex;align-items:center;gap:12px;padding:6px 0}.mfs-cn-row+.mfs-cn-row{border-top:1px solid rgba(34,197,94,.25)}#mfs-cartnote .mfs-cn-free{flex:0 0 auto!important;display:inline-block!important;background:#16a34a!important;color:#fff!important;font:800 12px/1 system-ui,sans-serif!important;letter-spacing:1px!important;padding:6px 8px!important;border-radius:6px!important;opacity:1!important;visibility:visible!important}.mfs-cn-row b{display:block;font-size:15px}.mfs-cn-row small{display:block;font-size:12px;opacity:.8;margin-top:2px}.mfs-cn-row code{font-weight:700}@media(max-width:720px){#mfs-ov{padding:10px;align-items:center}#mfs-card{flex-direction:column;gap:12px;padding:20px 16px 16px;text-align:center;max-width:400px;max-height:calc(100dvh - 20px);border-radius:18px}#mfs-wrap{width:min(230px,60vw,34dvh)}#mfs-ptr{top:-8px;border-left-width:12px;border-right-width:12px;border-top-width:24px}#mfs-side{width:100%;flex:none}#mfs-side h2{font-size:26px;margin-bottom:6px}#mfs-side p{font-size:14px;margin-bottom:12px}.mfs-streak{justify-content:center;margin-bottom:8px}.mfs-foot:only-of-type{justify-content:center}#mfs-side>.mfs-foot:first-of-type{justify-content:center}.mfs-foot{font-size:12px}.mfs-go{font-size:16px;padding:14px}.mfs-rev{justify-content:center;text-align:left;gap:12px;margin-bottom:8px}.mfs-art{width:62px;height:72px}.mfs-art:before{inset:-18px}.mfs-art svg{height:72px}.mfs-won{font-size:11px;letter-spacing:1.5px}.mfs-prize{font-size:20px}.mfs-exp{font-size:13px;margin-bottom:8px}.mfs-code{padding:6px 6px 6px 12px;margin-bottom:6px}.mfs-code b{font-size:15px}.mfs-code small{font-size:10px}#mfs-side p.mfs-how{font-size:12px;margin:4px 0 10px}.mfs-ig{padding:9px;margin-bottom:10px}.mfs-ig b{font-size:13px;margin-bottom:6px}.mfs-ig input{padding:9px 10px}.mfs-ig button{font-size:12px;padding:0 10px}.mfs-tbl{font-size:12px}}@media(max-width:720px) and (max-height:700px){#mfs-wrap{width:min(200px,55vw,30dvh)}#mfs-side h2{font-size:22px}}";"loading"===document.readyState?document.addEventListener("DOMContentLoaded",Q):Q()}function b(e){return(e=e||new Date).getFullYear()+"-"+(e.getMonth()+1)+"-"+e.getDate()}function H(e){try{localStorage.setItem(f,JSON.stringify(e))}catch(e){}try{e.last&&(document.cookie="mfsLast="+e.last+";path=/;max-age=259200;SameSite=Lax")}catch(e){}}function y(){var e,t=function(){try{return JSON.parse(localStorage.getItem(f))||{}}catch(e){return{}}}();return t.wins=t.wins||[],t.last||t.day!==b()||t.wins.forEach(function(e){e.t>(t.last||0)&&(t.last=e.t)}),t.last=Math.max(t.last||0,(e=document.cookie.match(/(?:^|; )mfsLast=(\d+)/))?+e[1]:0),k(t)||(t.bonus=0,t.ig=""),t.wins=t.wins.filter(function(e){return e.t+36e5*o.prizeHours>Date.now()&&s[e.i]&&s[e.i].code===e.c}),t.igUsed=t.igUsed||{},t}function k(e){return!!e.last&&Date.now()-e.last<w}function R(e){return e.last+w-Date.now()}function h(e){return!k(e)||1===e.bonus}function V(e){return k(e)?e.streak||1:e.last&&Date.now()-e.last<2*w?(e.streak||0)%o.streakLength+1:1}function L(e){return String(e).replace(/[&<>"']/g,function(e){return"&#"+e.charCodeAt(0)+";"})}function z(e){e<0&&(e=0);var t=Math.floor(e/1e3),n=Math.floor(t/3600),r=Math.floor(t%3600/60),a=t%60;return(n<10?"0":"")+n+":"+(r<10?"0":"")+r+":"+(a<10?"0":"")+a}function q(e){if(o.sheetUrl)try{fetch(o.sheetUrl,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain"},body:JSON.stringify(e)})}catch(e){}if(o.discordUrl)try{fetch(o.discordUrl,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:"\ud83c\udfa1 "+(e.ig?"@"+e.ig+" ":"")+e.event+": "+(e.prize||"")+(e.code?" ("+e.code+")":"")})})}catch(e){}}function B(e,t){if(!o.sheetUrl)return t(null);var n=Object.keys(e).map(function(t){return t+"="+encodeURIComponent(e[t])}).join("&");fetch(o.sheetUrl+(o.sheetUrl.indexOf("?")>-1?"&":"?")+n).then(function(e){return e.json()}).then(t,function(){t(null)})}function K(e,t){return'<svg viewBox="0 0 '+t+" "+t+'" width="'+t+'" height="'+t+'" xmlns="http://www.w3.org/2000/svg"><image href="'+i[e.img]+'" width="'+t+'" height="'+t+'" clip-path="url(#mfsR)"/></svg>'}function C(e){var t=(e*l-l/2-90)*Math.PI/180,n=(e*l+l/2-90)*Math.PI/180,r=190,a=s[e],o="jackpot"===a.rarity,i=o?"url(#mfsJ)":e%2?"url(#mfsG)":"url(#mfsD)",f=!o&&e%2?"#1a1200":"#fff",c=("coin"===a.img||a.img,a.short.split(" ")),A=a.short,p="";a.short.length>14&&c.length>1&&(A=c.slice(0,Math.ceil(c.length/2)).join(" "),p=c.slice(Math.ceil(c.length/2)).join(" "));var d='<text x="200" y="'+(p?30:40)+'" text-anchor="middle" fill="'+f+'" font-weight="800" font-style="italic" font-size="12.5" font-family="Clash Display,Helvetica,Arial,sans-serif">'+L(A)+"</text>"+(p?'<text x="200" y="44" text-anchor="middle" fill="'+f+'" font-weight="800" font-style="italic" font-size="12.5" font-family="Clash Display,Helvetica,Arial,sans-serif">'+L(p)+"</text>":"");return'<path d="M200 200 L'+(200+r*Math.cos(t))+" "+(200+r*Math.sin(t))+" A"+r+" "+r+" 0 0 1 "+(200+r*Math.cos(n))+" "+(200+r*Math.sin(n))+'Z" fill="'+i+'" stroke="#ffd43b" stroke-width="2"/><g transform="rotate('+e*l+' 200 200)">'+(o?'<circle cx="200" cy="98" r="40" fill="url(#mfsGl)"/>':"")+'<svg x="171" y="69" width="58" height="58" overflow="visible">'+K(a,58).replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"")+"</svg>"+d+"</g>"}function S(e){return s.map(function(t){return t.chance*(e&&t.rarity?o.streakBoost:1)})}function O(e){var n,r,i,f=V(e),c=1===e.bonus&&k(e);t.innerHTML="<h2>"+(c?"Bonus <span>Spin!</span>":"Christmas <span>Spin!</span>")+'</h2><p class="mfs-sub">'+(c?"Thanks @"+L(e.ig)+", good luck!":"Every spin wins a free Unlimited item. One spin every 24 hours.")+'</p><button class="mfs-go" id="mfs-spin" type="button">'+(c?"SPIN AGAIN":"SPIN NOW")+'</button><div class="mfs-foot"><button class="mfs-odds" type="button">See odds</button></div>'+(n=f>=o.streakLength,r=S(n),i=r.reduce(function(e,t){return e+t},0),'<div class="mfs-tbl">'+s.map(function(e,t){return"<div><span>"+e.label+"</span><span>"+Math.round(r[t]/i*1e3)/10+"%</span></div>"}).join("")+'</div><div class="mfs-feed" id="mfs-feed"></div>'),t.querySelector("#mfs-spin").onclick=X,function(){clearInterval(a);var e=document.getElementById("mfs-feed");if(!e)return;function t(t){if(t&&t.length){var n=0;r(),a=setInterval(r,4e3)}else e.style.display="none";function r(){var r,a=t[n++%t.length];e.innerHTML="\ud83c\udfc6 "+(a.ig?"@"+L((r=a.ig,(r=String(r)).length<=3?r[0]+"**":r.slice(0,2)+"***"+r.slice(-1))):"Someone")+" won "+L(a.prize),e.style.display="block"}}if(g)return t(g);B({action:"recent"},function(e){t(g=e&&e.wins||[])})}()}function D(e,n){var a=e.wins[e.wins.length-1],i=s[a.i],f=i.rarity||"",c=0===e.bonus&&k(e);t.innerHTML='<div class="mfs-rev"><div class="mfs-art" style="--c:'+u[f]+'">'+K(i,120)+'</div><div><div class="mfs-won">'+(n?"jackpot"===f?"\ud83d\udea8 Jackpot!":"You won":"Your prize")+'</div><div class="mfs-prize '+f+'">'+i.label+'</div></div></div><p class="mfs-how">Added free to your next order \xb7 expires in <b id="mfs-cd">'+z(a.t+36e5*o.prizeHours-Date.now())+'</b></p><a class="mfs-go" href="'+o.shopUrl+'">SHOP NOW</a><div class="mfs-foot"><span>Next spin in <b id="mfs-nx">'+z(R(e))+"</b></span>"+(c?'<button class="mfs-extra" type="button">\ud83c\udf81 Extra spin</button>':"")+"</div>"+(c?'<div class="mfs-ig"><form><input name="ig" placeholder="Your Instagram @" autocomplete="off" autocapitalize="off" maxlength="31"><button type="submit">GO</button></form><em></em><small>Follow '+o.igFollow+" for your prizes to count</small></div>":"");var A=t.querySelector(".mfs-extra");A&&(A.onclick=function(){t.querySelector(".mfs-ig").classList.add("show"),A.remove(),t.querySelector(".mfs-ig input").focus()});var p=t.querySelector(".mfs-ig form");p&&(p.onsubmit=function(e){e.preventDefault();var n=p.ig.value.trim().replace(/^@/,"").toLowerCase(),r=t.querySelector(".mfs-ig em");if(/^[a-z0-9._]{2,30}$/.test(n)){var a=y();a.igUsed[n]&&Date.now()-a.igUsed[n]<w?r.textContent="That Instagram already got its extra spin today.":(p.querySelector("button").disabled=!0,r.textContent="Checking\u2026",B({action:"check",ig:n},function(e){if(e&&e.usedToday)return r.textContent="That Instagram already got its extra spin today.",void(p.querySelector("button").disabled=!1);(a=y()).ig=n,a.bonus=1,a.igUsed[n]=Date.now(),H(a),q({event:"ig_bonus",ig:n,prize:a.wins.map(function(e){return s[e.i].label}).join(", "),code:""}),T(),O(a)}))}else r.textContent="That doesn't look like an Instagram handle."}),clearInterval(r),r=setInterval(function(){var e=document.getElementById("mfs-cd"),t=document.getElementById("mfs-nx");e&&(e.textContent=z(a.t+36e5*o.prizeHours-Date.now())),t&&(t.textContent=z(R(y())))},1e3)}function X(){var n=y();if(!m&&h(n)){m=1;var r=t.querySelector("#mfs-spin");r.disabled=!0,r.textContent="SPINNING...";var a=1===n.bonus&&k(n);a||(n.streak=V(n),n.last=Date.now(),n.day=b(),n.bonus=0,n.ig="");for(var i=S(n.streak>=o.streakLength),f=i.reduce(function(e,t){return e+t},0),A=Math.random()*f,u=0;u<d&&!((A-=i[u])<0);u++);u>=d&&(u=0);var w=(Math.random()-.5)*l*.7;x+=2520+(((360-u*l+w)%360+360)%360-x%360+360)%360,e.querySelector("#mfs-wheel").style.transform="rotate("+x+"deg)",n.wins.push({i:u,c:s[u].code,t:Date.now()}),a&&(n.bonus=2),H(n),T(),q({event:a?"bonus_spin":"spin",ig:n.ig||"",prize:s[u].label,code:s[u].code,streak:n.streak}),setTimeout(function(){m=0,D(y(),1);var t=s[u].rarity;!function(t){for(var n=e.querySelector("#mfs-card"),r=[c,"#fff",p,"#ff3d8b","#ffd43b"],a=0;a<t;a++){var o=document.createElement("i");o.className="mfs-c",o.style.left=100*Math.random()+"%",o.style.background=r[a%r.length],o.style.animationDuration=1.6+1.8*Math.random()+"s",o.style.animationDelay=.5*Math.random()+"s",n.appendChild(o),setTimeout(o.remove.bind(o),4200)}}("jackpot"===t?150:t?100:60)},5400)}}function I(){e.classList.add("open"),document.documentElement.classList.add("mfs-lock");var n=y();if(h(n))return O(n);if(!n.wins.length)return function(e){t.innerHTML='<h2>See you <span>soon!</span></h2><p class="mfs-sub">Your next free spin unlocks in</p><div class="mfs-big" id="mfs-nx">'+z(R(e))+'</div><a class="mfs-go" href="'+o.shopUrl+'">SHOP NOW</a>',clearInterval(r),r=setInterval(function(){var e=y(),t=document.getElementById("mfs-nx");if(h(e))return clearInterval(r),T(),O(e);t&&(t.textContent=z(R(e)))},1e3)}(n);D(n,0);var a=e.querySelector("#mfs-wheel");a.style.transition="none",x=((360-n.wins[n.wins.length-1].i*l)%360+360)%360,a.style.transform="rotate("+x+"deg)",a.getBoundingClientRect(),a.style.transition=""}function E(){m||(e.classList.remove("open"),document.documentElement.classList.remove("mfs-lock"),clearInterval(r),clearInterval(a))}function T(){var e=h(y());n.classList.toggle("ready",e),n.innerHTML="\ud83c\udf81"+(e?'<span class="dot">1</span>':""),n.setAttribute("aria-label",e?"Free spin available":"Your spin prize")}function J(){var e=document.getElementById("mfs-cartnote");e&&e.remove();var t=y().wins.filter(function(e){return"item"===s[e.i].type&&!o.freeProducts[e.i]});if(t.length){var n=document.querySelector(".ec-cart__products, .ec-cart, .ec-store__content-wrapper, .ec-store");if(n){var r=document.createElement("div");r.id="mfs-cartnote",r.innerHTML=t.map(function(e){return'<div class="mfs-cn-row"><span class="mfs-cn-free">FREE</span><div><b>'+s[e.i].label+"</b><small>Spin the Wheel prize \xb7 code <code>"+e.c+'</code> \xb7 expires in <span data-exp="'+(e.t+36e5*o.prizeHours)+'">'+z(e.t+36e5*o.prizeHours-Date.now())+"</span></small></div></div>"}).join(""),n.insertBefore(r,n.firstChild)}}}function Z(){var e=document.getElementById("mfs-small");if(j){var t,n=o.minSpend-j.spend;if(t=n>0?"Spend \xa3"+n.toFixed(2).replace(/\.00$/,"")+" more to get your free "+j.labels.join(" + ")+". ":"",t+="Free Spin the Wheel items are only added to orders of \xa3"+o.minSpend+" or more (not counting the free item).",!e||e.textContent!==t||!document.body.contains(e)){e&&e.remove();var r=document.querySelector(".ec-cart__products");if(r&&r.parentNode){var a=document.createElement("p");a.id="mfs-small",a.textContent=t,r.parentNode.insertBefore(a,r.nextSibling)}}}else e&&e.remove()}function W(){!P&&window.Ecwid&&Ecwid.Cart&&Ecwid.Cart.get&&(P=1,Ecwid.Cart.get(function(e){var t,n=e&&e.items||[],r=(t={},(o.retiredProducts||[]).forEach(function(e){t[e]=-1}),Object.keys(o.freeProducts).forEach(function(e){t[o.freeProducts[e]]=+e+1}),t),a={},i=y();i.wins.forEach(function(e){var t=o.freeProducts[e.i];t&&(a[t]=1)});var f=0;n.forEach(function(e){e.product&&r[e.product.id]||(f+=(+e.product.price||0)*(+e.quantity||1))});var c=f>=o.minSpend,A=i.wins.filter(function(e){return o.freeProducts[e.i]}).map(function(e){return s[e.i].label});j=A.length?{spend:f,labels:A}:null,Z();var p=[],d={};n.forEach(function(e,t){var n=e.product&&e.product.id;r[n]&&(!c||!a[n]||d[n]||e.quantity>1?p.push(t):d[n]=1)});var l=c?Object.keys(a).filter(function(e){return!d[e]}):[];function x(){P=0}function m(){if(!l.length)return x();Ecwid.Cart.addProduct({id:+l.shift(),quantity:1,callback:function(){m()}})}p.length?Ecwid.Cart.removeProducts?Ecwid.Cart.removeProducts(p,function(){m()}):(p.reverse().forEach(function(e){Ecwid.Cart.removeProduct(e)}),setTimeout(m,600)):m(),setTimeout(x,4e3)}))}function N(){if(!window.Ecwid||!Ecwid.OnPageLoaded)return setTimeout(N,500);Ecwid.OnPageLoaded.add(function(e){var t=String(e&&e.type||"");/CART|CHECKOUT/.test(t)&&(W(),function(){var e=y().wins;if(e.length&&window.Ecwid&&Ecwid.Cart&&Ecwid.Cart.setOrderComments){var t=y(),n="Spin prize: "+e.map(function(e){return s[e.i].label+" ("+e.c+")"}).join(", ")+(t.ig?" | IG: @"+t.ig:"");Ecwid.Cart.get(function(e){var t=e&&e.orderComments||"";-1===t.indexOf("Spin prize:")&&Ecwid.Cart.setOrderComments(t?t+"\n"+n:n)})}}(),setTimeout(J,300))}),Ecwid.OnCartChanged&&Ecwid.OnCartChanged.add(function(){setTimeout(W,300)}),setTimeout(W,1500),setInterval(function(){j&&!document.getElementById("mfs-small")&&Z(),document.querySelectorAll("#mfs-cartnote [data-exp]").forEach(function(e){e.textContent=z(+e.getAttribute("data-exp")-Date.now())})},1e3)}function Q(){if(!document.getElementById("mfs-btn")){var r=document.createElement("style");r.textContent=v,document.head.appendChild(r),(n=document.createElement("button")).id="mfs-btn",n.type="button",n.onclick=I,(e=document.createElement("div")).id="mfs-ov",e.innerHTML='<div id="mfs-card" role="dialog" aria-modal="true" aria-label="Christmas Spin"><button id="mfs-x" type="button" aria-label="Close">\xd7</button><div id="mfs-wrap"><div id="mfs-ptr"></div>'+function(){for(var e='<svg id="mfs-wheel" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="mfsJ" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7fd0ff"/><stop offset="1" stop-color="#0457a8"/></linearGradient><linearGradient id="mfsG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe066"/><stop offset=".55" stop-color="#e0a40c"/><stop offset="1" stop-color="#a86a00"/></linearGradient><linearGradient id="mfsD" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a2a30"/><stop offset="1" stop-color="#0c0c0f"/></linearGradient><clipPath id="mfsR" clipPathUnits="objectBoundingBox"><rect width="1" height="1" rx=".16" ry=".16"/></clipPath><radialGradient id="mfsGl"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><circle cx="200" cy="200" r="199" fill="#ffd43b"/><circle cx="200" cy="200" r="195" fill="#111"/>',t=0;t<d;t++)e+=C(t);for(t=0;t<d;t++){var n=(t*l-l/2-90)*Math.PI/180;e+='<circle cx="'+(200+191*Math.cos(n))+'" cy="'+(200+191*Math.sin(n))+'" r="5" fill="#fff" stroke="#a86a00"/>'}return e+'<circle cx="200" cy="200" r="36" fill="#ffd43b"/><image href="'+i.coin+'" x="168" y="168" width="64" height="64"/></svg>'}()+'</div><div id="mfs-side"></div></div>',document.body.appendChild(n),document.body.appendChild(e),t=e.querySelector("#mfs-side"),e.querySelector("#mfs-x").onclick=E,e.addEventListener("click",function(n){if(n.target===e&&E(),n.target.classList.contains("mfs-odds")){var r=t.querySelector(".mfs-tbl");r&&r.classList.toggle("show")}}),document.addEventListener("keydown",function(e){"Escape"===e.key&&E()}),T(),setInterval(T,6e4),N(),window.MFSpin={open:I,cfg:o,prizes:s,reset:function(){localStorage.removeItem(f),T()}}}}}();
})(window.__mfSI || setInterval);
} catch (e) { if (window.console) console.error("mf wheel.js", e); }

/* ==== chat.js ==== */
try {
(function (setInterval) {
/* MadFutShop live support chat widget v1.6 (replaces Chatway)
   Load with: <script src="https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@<commit>/chat.js" defer></script> */
/* ======== SETTINGS ======== */
window.MFQ_CHAT_CONFIG = window.MFQ_CHAT_CONFIG || {
  whatsapp: "353899479063",                  // digits only, with country code
  sms: "+353899479063",                      // set to "" to hide SMS
  instagram: "madfutstore27",                // no @
  discord: "https://discord.gg/sxtbRPu2Yx",
  email: "contact@madfutshop.com",

  timezone: "Europe/London",                 // "Online" shows during these hours
  onlineFrom: 9,
  onlineTo: 23,

  // Optional: a free Formspree link (formspree.io) so every message is also emailed to you
  formspree: ""
};
/* ========================== */

(function(){ if (document.getElementById('mfq-css')) return; var st=document.createElement('style'); st.id='mfq-css'; st.textContent="#mfq, :where(#mfq) * { box-sizing: border-box; margin: 0; padding: 0; }\n#mfq {\n  --bg1:#07061a; --bg2:#1a0b3d; --pur:#7c3aed; --pink:#ff2d87; --cyan:#22e4ff; --gold:#ffcc4d; --red:#ff3b4e; --grn:#2bff88; --mut:#b9b3d6;\n  position: fixed; right: 16px; bottom: 16px; z-index: 2147482990;\n  font-family: \"Clash Display\", \"Poppins\", system-ui, sans-serif; color: #fff;\n}\n:where(#mfq) button { cursor: pointer; border: 0; background: none; color: inherit; font: inherit; -webkit-tap-highlight-color: transparent; }\n\n/* ---------- launcher ---------- */\n#mfq .mfq-launch { position: relative; width: 58px; height: 58px; border-radius: 16px; padding: 2px;\n  background: linear-gradient(140deg, var(--pur), var(--pink) 50%, var(--cyan));\n  box-shadow: 0 10px 24px -8px rgba(0,0,0,.6); transition: transform .2s; animation: mfqWob 3.2s ease-in-out infinite; }\n#mfq .mfq-launch:hover { transform: scale(1.08); }\n#mfq .mfq-launch-in { width: 100%; height: 100%; border-radius: 14px; background: linear-gradient(180deg, #1a0b3d, #07061a); display: flex; align-items: center; justify-content: center; position: relative; overflow: hidden; }\n#mfq .mfq-launch-in::after { content: \"\"; position: absolute; top: -20%; left: -70%; width: 45%; height: 140%; background: linear-gradient(100deg, transparent, rgba(255,255,255,.35), transparent); transform: skewX(-18deg); animation: mfqShine 4s ease-in-out infinite; }\n#mfq .mfq-launch svg { width: 28px; height: 28px; transition: transform .25s, opacity .2s; }\n#mfq .mfq-launch .mfq-ic-x { position: absolute; opacity: 0; transform: rotate(-90deg); }\n#mfq.open .mfq-launch { animation: none; }\n#mfq.open .mfq-launch .mfq-ic-chat { opacity: 0; transform: rotate(90deg); }\n#mfq.open .mfq-launch .mfq-ic-x { opacity: 1; transform: none; }\n#mfq .mfq-badge { position: absolute; top: -6px; right: -6px; background: var(--red); color: #fff; font: 700 11px/1 system-ui, sans-serif; padding: 4px 6px; border-radius: 99px; border: 2px solid #07061a; animation: mfqPulse 2s infinite; }\n#mfq.open .mfq-badge, #mfq.seen .mfq-badge { display: none; }\n@keyframes mfqWob { 0%,82%,100% { transform: rotate(0) } 85% { transform: rotate(-10deg) } 89% { transform: rotate(8deg) } 93% { transform: rotate(-5deg) } 97% { transform: rotate(2deg) } }\n@keyframes mfqShine { 0%,55% { left: -70% } 85%,100% { left: 140% } }\n@keyframes mfqPulse { 50% { box-shadow: 0 0 14px 3px rgba(255,59,78,.55) } }\n\n/* ---------- panel ---------- */\n#mfq .mfq-panel { position: absolute; right: 0; bottom: 72px; width: 390px; height: min(660px, calc(100dvh - 110px));\n  border-radius: 24px; padding: 2px; background: linear-gradient(160deg, var(--pur), rgba(255,255,255,.08) 45%, var(--cyan));\n  box-shadow: 0 30px 80px -20px rgba(0,0,0,.85);\n  opacity: 0; transform: translateY(18px) scale(.97); pointer-events: none; transition: opacity .22s, transform .3s cubic-bezier(.2,.9,.25,1.15); }\n#mfq.open .mfq-panel { opacity: 1; transform: none; pointer-events: auto; }\n#mfq .mfq-pi { position: relative; height: 100%; border-radius: 22px; overflow: hidden; overflow: clip; display: flex; flex-direction: column;\n  background: radial-gradient(500px 300px at 10% -10%, rgba(124,58,237,.5), transparent 60%), radial-gradient(400px 260px at 100% 5%, rgba(255,45,135,.3), transparent 60%), linear-gradient(180deg, var(--bg2), var(--bg1) 60%); }\n#mfq .mfq-beams { position: absolute; left: 50%; top: -60px; width: 560px; height: 360px; transform: translateX(-50%); pointer-events: none;\n  background: conic-gradient(from 180deg at 50% 0%, transparent 0deg, rgba(34,228,255,.18) 8deg, transparent 16deg, transparent 30deg, rgba(255,204,77,.16) 38deg, transparent 46deg, transparent 314deg, rgba(255,45,135,.18) 322deg, transparent 330deg, transparent 344deg, rgba(124,58,237,.25) 352deg, transparent 360deg);\n  filter: blur(6px); animation: mfqSweep 9s ease-in-out infinite alternate; }\n@keyframes mfqSweep { 0% { transform: translateX(-50%) rotate(-8deg) } 100% { transform: translateX(-50%) rotate(8deg) } }\n#mfq .mfq-view { position: relative; z-index: 1; flex: 1; min-height: 0; display: flex; flex-direction: column; }\n#mfq .mfq-chatv { display: none; }\n#mfq.chatting .mfq-home { display: none; }\n#mfq.chatting .mfq-chatv { display: flex; }\n\n#mfq .mfq-icbtn { width: 38px; height: 38px; border-radius: 11px; display: flex; align-items: center; justify-content: center; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.14); transition: border-color .2s; flex-shrink: 0; }\n#mfq .mfq-icbtn:hover { border-color: var(--gold); }\n#mfq .mfq-icbtn svg { width: 18px; height: 18px; }\n\n/* home */\n#mfq .mfq-home { overflow-y: auto; padding: 16px 18px 14px; scrollbar-width: thin; scrollbar-color: rgba(255,255,255,.2) transparent; }\n#mfq .mfq-home > *, #mfq .mfq-chatv > * { flex-shrink: 0; }\n#mfq .mfq-chatv > .mfq-msgs { flex-shrink: 1; }\n#mfq .mfq-msgs > * { flex-shrink: 0; }\n#mfq .mfq-topbar { display: flex; justify-content: space-between; align-items: center; }\n#mfq .mfq-live { display: inline-flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; padding: 7px 13px; border-radius: 999px; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.14); }\n#mfq .mfq-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--grn); animation: mfqPing 1.8s infinite; flex-shrink: 0; }\n#mfq.away .mfq-dot { background: var(--gold); animation: none; }\n@keyframes mfqPing { 0% { box-shadow: 0 0 0 0 rgba(43,255,136,.7) } 70% { box-shadow: 0 0 0 9px rgba(43,255,136,0) } 100% { box-shadow: 0 0 0 0 rgba(43,255,136,0) } }\n#mfq .mfq-t { font-size: 31px; font-weight: 700; line-height: 1; letter-spacing: -.02em; margin: 22px 0 10px; }\n#mfq .mfq-t span { white-space: nowrap; background: linear-gradient(90deg, var(--gold), #ff9f1a, #fff1c2, var(--gold)); background-size: 300% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: mfqShim 5s linear infinite; }\n@keyframes mfqShim { 100% { background-position: 300% 0 } }\n#mfq .mfq-sub { color: var(--mut); font-size: 14px; line-height: 1.5; }\n\n#mfq .mfq-stats { display: flex; gap: 8px; margin: 18px 0 16px; }\n#mfq .mfq-stat { flex: 1; text-align: center; padding: 10px 6px; border-radius: 14px; background: linear-gradient(rgba(255,255,255,.09), rgba(255,255,255,.03)); border: 1px solid rgba(255,255,255,.12); }\n#mfq .mfq-sv { display: block; font-size: 18px; font-weight: 700; line-height: 1.1; }\n#mfq .mfq-sl { display: block; font-size: 9.5px; color: var(--mut); letter-spacing: .07em; text-transform: uppercase; margin-top: 3px; }\n\n#mfq .mfq-go { width: 100%; display: flex; align-items: center; justify-content: center; gap: 10px; font-weight: 700; font-size: 16px; letter-spacing: .04em; padding: 15px 20px; border-radius: 14px;\n  background: linear-gradient(135deg, var(--gold), #ff9f1a); color: #1a1033 !important; box-shadow: 0 10px 30px -6px rgba(255,170,30,.7); transition: transform .2s; position: relative; overflow: hidden; }\n#mfq .mfq-go:hover { transform: translateY(-2px) scale(1.02); }\n#mfq .mfq-go::after { content: \"\"; position: absolute; top: -20%; left: -60%; width: 35%; height: 140%; background: linear-gradient(100deg, transparent, rgba(255,255,255,.55), transparent); transform: skewX(-18deg); animation: mfqShine 3.5s ease-in-out infinite; }\n#mfq .mfq-go svg { width: 18px; height: 18px; }\n\n#mfq .mfq-h2 { display: flex; align-items: center; gap: 12px; font-size: 19px; font-weight: 700; margin: 22px 0 12px; }\n#mfq .mfq-h2::after { content: \"\"; flex: 1; height: 1px; background: linear-gradient(90deg, rgba(255,255,255,.25), transparent); }\n\n/* channel rows */\n#mfq .mfq-row { width: 100%; display: flex; align-items: center; gap: 14px; text-align: left; padding: 10px 14px 10px 10px; margin-bottom: 9px; border-radius: 16px;\n  background: linear-gradient(rgba(255,255,255,.07), rgba(255,255,255,.024)); border: 1px solid rgba(255,255,255,.1); transition: border-color .2s, transform .15s, background .2s; }\n#mfq .mfq-row:hover { border-color: var(--c1); background: linear-gradient(rgba(255,255,255,.1), rgba(255,255,255,.04)); transform: translateX(3px); }\n#mfq .mfq-row:active { transform: scale(.98); }\n#mfq .mfq-rn { display: block; font-weight: 600; font-size: 15px; }\n#mfq .mfq-rs { display: block; color: var(--mut); font-size: 12px; margin-top: 1px; }\n#mfq .mfq-tag { margin-left: auto; font-size: 10px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; padding: 6px 9px; border-radius: 9px; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.14); white-space: nowrap; }\n#mfq .mfq-tag.hot { background: linear-gradient(135deg, var(--gold), #ff9f1a); color: #1a1033; border: 0; }\n\n/* app icons */\n#mfq .mfq-ico { width: 44px; height: 44px; border-radius: 12px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; background: var(--bgc); color: #fff; }\n#mfq .mfq-ico svg { width: 24px; height: 24px; display: block; }\n#mfq .mfq-ico.ig { background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%); }\n#mfq .mfq-ico.em { background: #fff; color: #1a1033; }\n\n#mfq .mfq-foot { text-align: center; font-size: 11px; color: var(--mut); letter-spacing: .08em; text-transform: uppercase; padding: 8px 0 2px; opacity: .8; }\n\n/* ---------- chat view ---------- */\n#mfq .mfq-ch { display: flex; align-items: center; gap: 12px; padding: 14px 14px 12px; border-bottom: 1px solid rgba(255,255,255,.1); background: rgba(0,0,0,.25); }\n#mfq .mfq-av { width: 44px; height: 44px; border-radius: 14px; padding: 2px; background: linear-gradient(140deg, var(--gold), var(--pink), var(--pur)); flex-shrink: 0; }\n#mfq .mfq-av span { width: 100%; height: 100%; border-radius: 12px; background: linear-gradient(180deg, #1a0b3d, #07061a); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 15px; letter-spacing: .02em; }\n#mfq .mfq-av span b { background: linear-gradient(135deg, var(--gold), #ff9f1a); -webkit-background-clip: text; background-clip: text; color: transparent; }\n#mfq .mfq-chn { font-weight: 700; font-size: 16px; line-height: 1.2; }\n#mfq .mfq-chs { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--mut); margin-top: 2px; }\n#mfq .mfq-chs .mfq-dot { width: 7px; height: 7px; }\n#mfq .mfq-ch .mfq-icbtn:last-child { margin-left: auto; }\n\n#mfq .mfq-msgs { flex: 1; min-height: 0; overflow-y: auto; padding: 16px 14px; display: flex; flex-direction: column; gap: 10px; scrollbar-width: thin; scrollbar-color: rgba(255,255,255,.2) transparent; }\n#mfq .mfq-m { max-width: 84%; padding: 11px 14px; border-radius: 16px; font-size: 14px; line-height: 1.45; white-space: pre-wrap; word-wrap: break-word; animation: mfqIn .3s cubic-bezier(.2,.9,.25,1.2); }\n#mfq .mfq-m.bot { align-self: flex-start; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.12); border-bottom-left-radius: 5px; }\n#mfq .mfq-m.me { align-self: flex-end; background: linear-gradient(135deg, var(--pur), var(--pink)); border-bottom-right-radius: 5px; box-shadow: 0 8px 20px -8px rgba(255,45,135,.7); }\n@keyframes mfqIn { from { opacity: 0; transform: translateY(8px) scale(.96) } }\n#mfq .mfq-chips { display: flex; flex-wrap: wrap; gap: 7px; animation: mfqIn .3s; }\n#mfq .mfq-chip { font-size: 13px; font-weight: 600; letter-spacing: .02em; padding: 8px 12px; border-radius: 10px; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.16); transition: border-color .2s, background .2s, transform .12s; }\n#mfq .mfq-chip:hover { border-color: var(--gold); background: rgba(255,204,77,.1); }\n#mfq .mfq-chip:active { transform: scale(.94); }\n#mfq .mfq-pick { align-self: stretch; animation: mfqIn .3s; }\n#mfq .mfq-typing { align-self: flex-start; display: flex; gap: 4px; padding: 13px 15px; border-radius: 16px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.12); }\n#mfq .mfq-typing i { width: 7px; height: 7px; border-radius: 50%; background: var(--gold); animation: mfqDot 1s infinite; }\n#mfq .mfq-typing i:nth-child(2) { animation-delay: .15s } #mfq .mfq-typing i:nth-child(3) { animation-delay: .3s }\n@keyframes mfqDot { 0%,60%,100% { opacity: .3; transform: none } 30% { opacity: 1; transform: translateY(-3px) } }\n\n#mfq .mfq-in { display: flex; gap: 8px; padding: 12px 12px 14px; border-top: 1px solid rgba(255,255,255,.1); background: rgba(0,0,0,.25); }\n#mfq .mfq-in textarea { flex: 1; resize: none; font-family: inherit; font-size: 16px; color: #fff; background: rgba(255,255,255,.05); border: 1px dashed rgba(255,255,255,.35); border-radius: 14px; padding: 11px 13px; max-height: 110px; outline: none; transition: border-color .2s; }\n#mfq .mfq-in textarea::placeholder { color: var(--mut); }\n#mfq .mfq-in textarea:focus { border-color: var(--gold); border-style: solid; }\n#mfq .mfq-send { width: 48px; height: 48px; border-radius: 14px; align-self: flex-end; flex-shrink: 0; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, var(--gold), #ff9f1a); color: #1a1033; box-shadow: 0 8px 22px -6px rgba(255,170,30,.7); transition: transform .15s, opacity .2s; }\n#mfq .mfq-send:disabled { opacity: .35; box-shadow: none; cursor: default; }\n#mfq .mfq-send:not(:disabled):active { transform: scale(.92); }\n#mfq .mfq-send svg { width: 20px; height: 20px; }\n\n#mfq .mfq-toast { position: absolute; left: 50%; bottom: 84px; transform: translate(-50%, 20px); opacity: 0; z-index: 5; font-weight: 600; font-size: 13px; white-space: nowrap; background: #14102b; border: 1px solid var(--grn); padding: 10px 15px; border-radius: 13px; box-shadow: 0 14px 40px rgba(0,0,0,.45); transition: .35s cubic-bezier(.2,.9,.25,1.2); pointer-events: none; }\n#mfq .mfq-toast.on { opacity: 1; transform: translate(-50%, 0); }\n\n@media (max-width: 520px) {\n  \n  #mfq .mfq-panel { position: fixed; inset: 0; width: 100%; height: 100%; border-radius: 0; padding: 0; }\n  #mfq .mfq-pi { border-radius: 0; }\n  #mfq.open .mfq-launch { display: none; }\n  #mfq .mfq-home { padding-top: max(16px, env(safe-area-inset-top)); }\n  #mfq .mfq-ch { padding-top: max(14px, env(safe-area-inset-top)); }\n  #mfq .mfq-in { padding-bottom: max(14px, env(safe-area-inset-bottom)); }\n}\n@media (prefers-reduced-motion: reduce) { #mfq *, #mfq *::before, #mfq *::after { animation: none !important; } }\n\n/* ---------- placement / devices ---------- */\n#mfq .mfq-launch { -webkit-tap-highlight-color: transparent; }\nhtml.mfq-is-open #mfq { z-index: 2147483005; }\n/* menu open: hide both buttons */\nhtml.mfq-hide #mfq, html.mfq-hide #mfs-btn { display: none !important; }\n/* phones: chat is full screen, so hide the wheel button and lock the page */\n@media (max-width: 520px) {\n  html.mfq-is-open #mfs-btn { display: none !important; }\n  html.mfq-is-open, html.mfq-is-open body { overflow: hidden !important; }\n  #mfq .mfq-panel { top: 0; bottom: auto; height: 100%; }\n}\n/* side tabs (cart, checkout, and product pages on phones/tablets) */\nhtml.mfq-tabs #mfq { right: 0; top: auto; bottom: var(--mfq-tab-bottom, 16px); }\nhtml.mfq-tabs #mfq .mfq-launch { width: 36px; height: 56px; border-radius: 14px 0 0 14px; padding: 2px 0 2px 2px; animation: none; }\nhtml.mfq-tabs #mfq .mfq-launch-in { border-radius: 12px 0 0 12px; }\nhtml.mfq-tabs #mfq .mfq-launch svg { width: 20px; height: 20px; }\nhtml.mfq-tabs #mfq .mfq-launch:hover { transform: translateX(-3px); }\nhtml.mfq-tabs #mfq .mfq-badge { display: none; }\nhtml.mfq-tabs #mfq .mfq-panel { position: fixed; right: 16px; bottom: 16px; }\nhtml.mfq-tabs #mfs-btn { left: 0 !important; top: auto !important; bottom: var(--mfq-tab-bottom, 16px) !important; width: 36px !important; height: 56px !important; border-radius: 0 14px 14px 0 !important; border-left: 0 !important; font-size: 19px !important; animation: none !important; }\nhtml.mfq-tabs #mfs-btn:hover { transform: translateX(3px) !important; }\nhtml.mfq-tabs #mfs-btn .dot { display: none !important; }\n@media (max-width: 520px) { html.mfq-tabs #mfq .mfq-panel { right: 0; bottom: auto; } }\n\n/* checkout: no gift button, chat becomes a small \"Need help?\" pill */\n#mfq .mfq-help-txt { display: none; }\nhtml.mfq-help #mfs-btn { display: none !important; }\nhtml.mfq-help #mfq { right: 16px; left: auto; top: auto; bottom: var(--mfq-tab-bottom, 16px); }\nhtml.mfq-help #mfq .mfq-launch { width: auto; height: 44px; border-radius: 999px; padding: 2px; animation: mfqGlow 3.2s ease-in-out infinite; box-shadow: 0 0 22px -6px rgba(255,45,135,.7), 0 0 28px -8px rgba(34,228,255,.6), 0 8px 20px -8px rgba(0,0,0,.45); }\n@keyframes mfqGlow { 0%,100% { box-shadow: 0 0 18px -6px rgba(255,45,135,.6), 0 0 24px -8px rgba(34,228,255,.5), 0 8px 20px -8px rgba(0,0,0,.45); } 50% { box-shadow: 0 0 28px -4px rgba(255,45,135,.85), 0 0 36px -6px rgba(34,228,255,.75), 0 8px 20px -8px rgba(0,0,0,.45); } }\n#mfs-btn { display: none !important; }\nhtml.mfq-help #mfq .mfq-launch:hover { transform: translateY(-2px); }\nhtml.mfq-help #mfq .mfq-launch-in { border-radius: 999px; padding: 0 16px 0 12px; gap: 8px; }\nhtml.mfq-help #mfq .mfq-launch-in::after { display: none; }\nhtml.mfq-help #mfq .mfq-launch svg { width: 20px; height: 20px; }\nhtml.mfq-help #mfq .mfq-help-txt { display: inline; font: 600 14px/1 \"Clash Display\", system-ui, sans-serif; color: #fff; white-space: nowrap; }\nhtml.mfq-help #mfq.open .mfq-help-txt { display: none; }\nhtml.mfq-help #mfq.open .mfq-launch-in { padding: 0 12px; }\nhtml.mfq-help #mfq .mfq-badge { display: none; }\nhtml.mfq-help #mfq .mfq-panel { position: fixed; right: 16px; bottom: calc(var(--mfq-tab-bottom, 16px) + 56px); }\n@media (max-width: 520px) { html.mfq-help #mfq .mfq-panel { right: 0; bottom: auto; } }\n"; (document.head||document.documentElement).appendChild(st); })();

(function () {
function mfqInit() {
  if (document.getElementById('mfq')) return;
  document.body.insertAdjacentHTML('beforeend', "<div id=\"mfq\">\n  <div class=\"mfq-panel\" role=\"dialog\" aria-label=\"MadFutShop live support\">\n    <div class=\"mfq-pi\">\n      <div class=\"mfq-beams\"></div>\n      <div class=\"mfq-view mfq-home\">\n        <div class=\"mfq-topbar\">\n          <span class=\"mfq-live\"><span class=\"mfq-dot\"></span><span class=\"mfq-livetxt\">Live support \u2022 Online now</span></span>\n          <button class=\"mfq-icbtn mfq-close\" aria-label=\"Close\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\"><path d=\"M6 6l12 12M18 6L6 18\"/></svg></button>\n        </div>\n        <h2 class=\"mfq-t\">Need Help? <span>Message Us</span></h2>\n        <p class=\"mfq-sub\">Questions, pending orders or wheel prizes? Send us a message and we\u2019ll sort it.</p>\n        <div class=\"mfq-stats\">\n          <div class=\"mfq-stat\"><span class=\"mfq-sv\">\u26a1 Fast</span><span class=\"mfq-sl\">Replies</span></div>\n          <div class=\"mfq-stat\"><span class=\"mfq-sv\">\ud83d\udd12 100%</span><span class=\"mfq-sl\">Safe &amp; secure</span></div>\n          <div class=\"mfq-stat\"><span class=\"mfq-sv\">\ud83c\udf81 Prizes</span><span class=\"mfq-sl\">Claim here</span></div>\n        </div>\n        <button class=\"mfq-go mfq-start\">START A NEW CHAT <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linejoin=\"round\"><path d=\"M4 12L20 4l-4 16-4-7-8-1z\"/></svg></button>\n        <h3 class=\"mfq-h2\">Or Message Us On</h3>\n        <div class=\"mfq-channels\"></div>\n        <p class=\"mfq-foot\">MadFutShop \u2022 Trusted MadFut store</p>\n      </div>\n      <div class=\"mfq-view mfq-chatv\">\n        <div class=\"mfq-ch\">\n          <button class=\"mfq-icbtn mfq-back\" aria-label=\"Back\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\"><path d=\"M15 5l-7 7 7 7\"/></svg></button>\n          <div class=\"mfq-av\"><span><b>MF</b></span></div>\n          <div><div class=\"mfq-chn\">MadFutShop Support</div><div class=\"mfq-chs\"><span class=\"mfq-dot\"></span><span class=\"mfq-stxt\">Online now</span></div></div>\n          <button class=\"mfq-icbtn mfq-close\" aria-label=\"Close\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\"><path d=\"M6 6l12 12M18 6L6 18\"/></svg></button>\n        </div>\n        <div class=\"mfq-msgs\"></div>\n        <div class=\"mfq-in\">\n          <textarea rows=\"1\" placeholder=\"Type your message\u2026\" aria-label=\"Message\"></textarea>\n          <button class=\"mfq-send\" disabled aria-label=\"Send\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linejoin=\"round\"><path d=\"M4 12L20 4l-4 16-4-7-8-1z\"/></svg></button>\n        </div>\n        <div class=\"mfq-toast\"></div>\n      </div>\n    </div>\n  </div>\n\n  <button class=\"mfq-launch\" aria-label=\"Open live support\">\n    <span class=\"mfq-launch-in\">\n      <svg class=\"mfq-ic-chat\" viewBox=\"0 0 24 24\"><defs><linearGradient id=\"mfqg\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffcc4d\"/><stop offset=\"1\" stop-color=\"#ff9f1a\"/></linearGradient></defs><path fill=\"url(#mfqg)\" d=\"M12 3C6.5 3 2 6.9 2 11.7c0 2.6 1.3 4.9 3.4 6.5L4.6 22l4.3-2.3c1 .3 2 .4 3.1.4 5.5 0 10-3.9 10-8.7S17.5 3 12 3zm-4 10a1.3 1.3 0 110-2.6A1.3 1.3 0 018 13zm4 0a1.3 1.3 0 110-2.6 1.3 1.3 0 010 2.6zm4 0a1.3 1.3 0 110-2.6 1.3 1.3 0 010 2.6z\"/></svg>\n      <span class=\"mfq-help-txt\">Need help?</span><svg class=\"mfq-ic-x\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#ffcc4d\" stroke-width=\"2.6\" stroke-linecap=\"round\"><path d=\"M6 6l12 12M18 6L6 18\"/></svg>\n    </span>\n    <span class=\"mfq-badge\">1</span>\n  </button>\n</div>");
  var C = window.MFQ_CHAT_CONFIG || {};
  var root = document.getElementById('mfq'); if (!root) return;
  var $ = function (s) { return root.querySelector(s); };
  var $$ = function (s) { return root.querySelectorAll(s); };
  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem('mfq_' + k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem('mfq_' + k, JSON.stringify(v)); } catch (e) {} }
  };

  var ICON = {
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 01-4.79-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.4 9.4 0 01-1.44-5.01c0-5.2 4.23-9.43 9.44-9.43a9.4 9.4 0 016.67 2.77 9.37 9.37 0 012.76 6.67c0 5.2-4.23 9.43-9.43 9.43zm8.02-17.46A11.27 11.27 0 0012.05.72C5.8.72.71 5.8.71 12.06c0 2 .52 3.95 1.52 5.67L.62 23.6l6-1.57a11.3 11.3 0 005.42 1.38h.01c6.25 0 11.34-5.08 11.34-11.34 0-3.03-1.18-5.88-3.32-8.02z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.64-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.7 21.31.27 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 100 12.32 6.16 6.16 0 000-12.32zM12 16a4 4 0 110-8 4 4 0 010 8zm6.4-11.85a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"/></svg>',
    discord: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.32 4.37a19.8 19.8 0 00-4.89-1.52.07.07 0 00-.08.04c-.21.38-.44.86-.61 1.25a18.27 18.27 0 00-5.49 0 12.64 12.64 0 00-.62-1.25.08.08 0 00-.08-.04 19.74 19.74 0 00-4.88 1.52.07.07 0 00-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 00.03.05 19.9 19.9 0 005.99 3.03.08.08 0 00.08-.03c.46-.63.87-1.3 1.23-1.99a.08.08 0 00-.04-.1 13.1 13.1 0 01-1.87-.9.08.08 0 01-.01-.12l.37-.29a.07.07 0 01.08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 01.08.01l.37.29a.08.08 0 010 .12c-.6.35-1.22.65-1.87.9a.08.08 0 00-.04.1c.36.7.77 1.36 1.22 1.99a.08.08 0 00.09.03 19.84 19.84 0 006-3.03.08.08 0 00.03-.05c.5-5.18-.84-9.67-3.55-13.66a.06.06 0 00-.03-.03zM8.02 15.33c-1.18 0-2.16-1.09-2.16-2.42s.96-2.42 2.16-2.42c1.21 0 2.18 1.1 2.16 2.42 0 1.33-.96 2.42-2.16 2.42zm7.97 0c-1.18 0-2.15-1.09-2.15-2.42s.95-2.42 2.15-2.42c1.21 0 2.18 1.1 2.16 2.42 0 1.33-.95 2.42-2.16 2.42z"/></svg>',
    sms: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C6.48 3 2 6.69 2 11.25c0 2.6 1.46 4.92 3.75 6.43-.12 1.07-.6 2.2-1.5 3.07 1.96-.08 3.6-.83 4.7-1.73.97.24 2 .38 3.05.38 5.52 0 10-3.69 10-8.15S17.52 3 12 3z"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M3 6.5l9 6.5 9-6.5"/></svg>'
  };
  var CH = [
    { id: 'whatsapp', name: 'WhatsApp', sub: 'Quickest way to reach us', tag: 'Fastest', hot: true, bg: '#25D366', hover: '#25D366', on: !!C.whatsapp },
    { id: 'instagram', name: 'Instagram DM', sub: '@' + C.instagram, tag: 'DM', bg: '', cls: 'ig', hover: '#e1306c', on: !!C.instagram },
    { id: 'discord', name: 'Discord', sub: 'Join the MadFutShop server', tag: 'Join', bg: '#5865F2', hover: '#5865F2', on: !!C.discord },
    { id: 'sms', name: 'SMS', sub: 'Text us directly', tag: 'Text', bg: '#34C759', hover: '#34C759', on: !!C.sms },
    { id: 'email', name: 'Email', sub: C.email, tag: 'Email', bg: '#fff', cls: 'em', hover: '#ffcc4d', on: !!C.email }
  ].filter(function (c) { return c.on; });

  function row(c, i) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'mfq-row';
    b.style.setProperty('--c1', c.hover);
    b.innerHTML = '<span class="mfq-ico ' + (c.cls || '') + '" style="--bgc:' + c.bg + '">' + ICON[c.id] + '</span>' +
      '<span><span class="mfq-rn"></span><span class="mfq-rs"></span></span><span class="mfq-tag' + (c.hot ? ' hot' : '') + '"></span>';
    b.querySelector('.mfq-rn').textContent = c.name;
    b.querySelector('.mfq-rs').textContent = c.sub;
    b.querySelector('.mfq-tag').textContent = c.tag;
    return b;
  }
  CH.forEach(function (c, i) { var r = row(c, i); r.onclick = function () { openChannel(c.id, ''); }; $('.mfq-channels').appendChild(r); });

  // online / away
  var online = (function () {
    try {
      var h = parseInt(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hour12: false, timeZone: C.timezone || 'Europe/London' }).format(new Date()), 10) % 24;
      var f = C.onlineFrom == null ? 9 : C.onlineFrom, t = C.onlineTo == null ? 23 : C.onlineTo;
      return f <= t ? (h >= f && h < t) : (h >= f || h < t);
    } catch (e) { return true; }
  })();
  if (!online) {
    root.classList.add('away');
    $('.mfq-livetxt').textContent = 'Live support • Back soon';
    $('.mfq-stxt').textContent = 'Away • we’ll reply soon';
  }

  // open/close
  if (store.get('seen')) root.classList.add('seen');
  function setOpen(o) { root.classList.toggle('open', o); document.documentElement.classList.toggle('mfq-is-open', o); if (o) { root.classList.add('seen'); store.set('seen', true); fitPanel(); } }

  // phones: keep the full-screen chat inside the visible area when the keyboard opens
  var panel = $('.mfq-panel'), pi = $('.mfq-pi');
  pi.addEventListener('scroll', function () { if (pi.scrollLeft || pi.scrollTop) { pi.scrollLeft = 0; pi.scrollTop = 0; } });
  function fitPanel() {
    var vv = window.visualViewport;
    if (!vv || window.innerWidth > 520 || !root.classList.contains('open')) { panel.style.top = ''; panel.style.height = ''; return; }
    panel.style.top = vv.offsetTop + 'px';
    panel.style.height = vv.height + 'px';
    var m = root.querySelector('.mfq-msgs'); if (m) m.scrollTop = m.scrollHeight;
  }
  if (window.visualViewport) { visualViewport.addEventListener('resize', fitPanel); visualViewport.addEventListener('scroll', fitPanel); }
  window.addEventListener('resize', fitPanel);

  // side tabs on cart/checkout (all screens) and product pages (phones + tablets)
  var pageType = '';
  function applyMode() {
    var p = location.pathname, t = pageType;
    var checkout = /^(CART|CHECKOUT|ORDER)/.test(t) || /\/products\/(cart|checkout)/i.test(p);
    var product = t === 'PRODUCT' || (!t && /-p\d+$/.test(p));
    var codes = /^\/madfutcodes/i.test(p);
    var tabs = !checkout && (product || codes) && window.innerWidth < 1025;
    /* the "Need help?" pill is used everywhere except where the side tabs are */
    document.documentElement.classList.toggle('mfq-help', !tabs);
    document.documentElement.classList.toggle('mfq-tabs', tabs);
    liftTabs();
  }
  /* lifts the chat button above a sticky bar; writes to the page only when the height changes (a write on every scroll event re-styles the whole page) */
  var liftH = -1, liftQ = 0;
  function liftTabs() {
    liftQ = 0;
    var bar = document.querySelector('.InApp_sticky-add-to-cart.is-visible, .mfc-sticky.on'), h = 16;
    if (bar) { var r = bar.getBoundingClientRect(); if (r.height && r.top < window.innerHeight) h = Math.round(window.innerHeight - r.top) + 12; }
    if (h !== liftH) { liftH = h; document.documentElement.style.setProperty('--mfq-tab-bottom', h + 'px'); }
  }
  window.addEventListener('scroll', function () { if (!liftQ) liftQ = requestAnimationFrame(liftTabs); }, { passive: true }); setInterval(liftTabs, 1500);
  (function hookEcwid(n) {
    if (window.Ecwid && Ecwid.OnPageLoaded && Ecwid.OnPageLoaded.add) { Ecwid.OnPageLoaded.add(function (pg) { pageType = (pg && pg.type) || ''; applyMode(); }); }
    else if (n < 40) setTimeout(function () { hookEcwid(n + 1); }, 250);
  })(0);
  window.addEventListener('popstate', applyMode); window.addEventListener('resize', applyMode); applyMode();

  // hide both buttons while the site menu is open
  function menuCheck() { document.documentElement.classList.toggle('mfq-hide', !!document.querySelector('.ins-tile--open-menu') && !root.classList.contains('open')); }
  try { new MutationObserver(menuCheck).observe(document.body, { attributes: true, subtree: true, attributeFilter: ['class'] }); } catch (e) {}
  menuCheck();
  $('.mfq-launch').onclick = function () { setOpen(!root.classList.contains('open')); };
  $$('.mfq-close').forEach(function (b) { b.onclick = function () { setOpen(false); }; });
  $('.mfq-start').onclick = startChat;
  $('.mfq-back').onclick = function () { root.classList.remove('chatting'); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  window.mfqOpenChat = function () { setOpen(true); startChat(); };
  function clearHash() { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }
  // a link ending in #chat should not pop the chat open on arrival; only an in-page #chat link opens it
  if (location.hash === '#chat') clearHash();
  window.addEventListener('hashchange', function () { if (location.hash === '#chat') { clearHash(); window.mfqOpenChat(); } });

  // chat flow
  var msgs = $('.mfq-msgs'), ta = $('.mfq-in textarea'), sendBtn = $('.mfq-send');
  var st = {};
  var TOPICS = ['📦 Where’s my order?', '🃏 Product question', '💳 Payment problem', '🎁 Claim wheel prize', '💬 Something else'];
  function scroll() { msgs.scrollTop = msgs.scrollHeight; }
  function add(who, t) { var d = document.createElement('div'); d.className = 'mfq-m ' + who; d.textContent = t; msgs.appendChild(d); scroll(); }
  function bot(t, cb) {
    var ty = document.createElement('div'); ty.className = 'mfq-typing'; ty.innerHTML = '<i></i><i></i><i></i>'; msgs.appendChild(ty); scroll();
    setTimeout(function () { ty.remove(); add('bot', t); if (cb) cb(); }, 700);
  }
  function chips(list, fn) {
    var w = document.createElement('div'); w.className = 'mfq-chips';
    list.forEach(function (l) { var b = document.createElement('button'); b.type = 'button'; b.className = 'mfq-chip'; b.textContent = l; b.onclick = function () { w.remove(); fn(l); }; w.appendChild(b); });
    msgs.appendChild(w); scroll();
  }
  function startChat() {
    root.classList.add('chatting'); msgs.innerHTML = '';
    st = { topic: '', order: '', text: '', step: 'topic' };
    bot('Hey 👋 Welcome to MadFutShop! What can we help with?', function () {
      chips(TOPICS, function (t) { add('me', t); st.topic = t.replace(/^\S+\s/, ''); next(); });
    });
    setTimeout(function () { ta.focus({ preventScroll: true }); }, 350);
  }
  function next() {
    if (/order|payment|prize/i.test(st.topic)) {
      st.step = 'order';
      bot(/prize/i.test(st.topic) ? 'Let’s go 🎉 What did you win, and what’s your order number (if you’ve ordered)?' : 'No stress, what’s your order number? It’s in your confirmation email.');
    } else { st.step = 'msg'; bot('Type your message below. Add your MadFut username if it’s about an item.'); }
  }
  function send() {
    var v = ta.value.trim(); if (!v) return;
    ta.value = ''; size(); sendBtn.disabled = true; add('me', v);
    if (st.step === 'topic') { st.topic = 'General'; st.text = v; return finish(); }
    if (st.step === 'order') { st.order = v; st.step = 'msg'; return bot('Got it ✅ Anything else? (MadFut username, what went wrong, etc.)'); }
    st.text = st.text ? st.text + '\n' + v : v; finish();
  }
  function compose() {
    var l = ['Hi MadFutShop!', 'Topic: ' + (st.topic || 'General')];
    if (st.order) l.push('Order: ' + st.order);
    if (st.text) l.push('', st.text);
    l.push('', '(sent from madfutshop.com)'); return l.join('\n');
  }
  function finish() {
    st.step = 'done'; var body = compose();
    if (C.formspree) { try { fetch(C.formspree, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ topic: st.topic, order: st.order, message: st.text, page: location.href, _subject: 'Website chat: ' + st.topic }) }); } catch (e) {} }
    bot('Your message is ready 🔥 Pick where you want the reply, then just hit send.', function () {
      var p = document.createElement('div'); p.className = 'mfq-pick';
      CH.forEach(function (c, i) { var r = row(c, i); r.onclick = function () { openChannel(c.id, body); }; p.appendChild(r); });
      msgs.appendChild(p); scroll();
    });
  }
  function toast(t) { var e = $('.mfq-toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { e.classList.remove('on'); }, 2600); }
  function copy(t) {
    try { if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(t); return true; } } catch (e) {}
    try { var x = document.createElement('textarea'); x.value = t; x.style.position = 'fixed'; x.style.opacity = '0'; document.body.appendChild(x); x.select(); document.execCommand('copy'); x.remove(); return true; } catch (e) { return false; }
  }
  function openChannel(id, text) {
    var enc = encodeURIComponent(text || ''), url = '';
    if (id === 'whatsapp') url = 'https://wa.me/' + String(C.whatsapp).replace(/\D/g, '') + (text ? '?text=' + enc : '');
    if (id === 'sms') url = 'sms:' + C.sms + (text ? ((/iPhone|iPad|Macintosh/i.test(navigator.userAgent) ? '&' : '?') + 'body=' + enc) : '');
    if (id === 'email') url = 'mailto:' + C.email + '?subject=' + encodeURIComponent('Website message: ' + (st.topic || 'Question')) + (text ? '&body=' + enc : '');
    if (id === 'instagram') { url = 'https://ig.me/m/' + C.instagram; if (text && copy(text)) toast('✅ Message copied, paste it in the DM'); }
    if (id === 'discord') { url = C.discord; if (text && copy(text)) toast('✅ Message copied, paste it on Discord'); }
    if (!url) return;
    var delay = text && (id === 'instagram' || id === 'discord') ? 800 : 0;
    setTimeout(function () { if (/^(sms|mailto):/.test(url)) location.href = url; else window.open(url, '_blank', 'noopener'); }, delay);
  }
  function size() { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 110) + 'px'; }
  ta.addEventListener('input', function () { size(); sendBtn.disabled = !ta.value.trim(); });
  ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
  sendBtn.onclick = send;

  // Clash Display is already on madfutshop.com; load it only if missing
  if (!document.querySelector('link[href*="clash-display"],link[href*="Clash"]')) {
    var l = document.createElement('link'); l.rel = 'stylesheet';
    l.href = 'https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&display=swap';
    document.head.appendChild(l);
  }
}
if (document.body) mfqInit(); else document.addEventListener('DOMContentLoaded', mfqInit);
})();

})(window.__mfSI || setInterval);
} catch (e) { if (window.console) console.error("mf chat.js", e); }

/* ==== checkout.js ==== */
try {
(function (setInterval) {
/* MadFutShop checkout upgrade v1 (light premium) - LIVE
   Cart + checkout restyle, clearer fields, progress bar, trust strip,
   sticky total bar on phones, express pay first, one-tap add-on.
   Load with: <script src="https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@<commit>/checkout.js" defer></script>
   To switch off: delete that one line in Ecwid. */
(function () {
  if (window.__mfcLoaded) return; window.__mfcLoaded = true;

  /* PREVIEW GATE: while true, only people who opened the site with ?mfcpreview=1 see the new checkout.
     (?mfcpreview=0 turns it off again.) Set to false to show it to everyone. */
  var PREVIEW_ONLY = false;
  try {
    var q = location.search.match(/[?&]mfcpreview=([01])/);
    if (q) { if (q[1] === '1') localStorage.setItem('mfc_preview', '1'); else localStorage.removeItem('mfc_preview'); }
    if (PREVIEW_ONLY && localStorage.getItem('mfc_preview') !== '1') return;
  } catch (e) { if (PREVIEW_ONLY) return; }

  var CFG = {
    addon: { id: 869011220, name: '50K Coins', price: 7.00, label: 'Add 50K Coins to your order', img: '' },
    trust: ['43,500+ orders', 'Same-day delivery', 'Secure checkout']
  };

  /* ---------------- styles ---------------- */
  var css = `
html.mfc-on { --mfc-ink:#14102b; --mfc-mut:#6b6684; --mfc-line:#ebe8f3; --mfc-bg:#f7f6fb; --mfc-pur:#7c3aed; --mfc-gold1:#ffcc4d; --mfc-gold2:#ff9f1a; --mfc-ok:#16a34a; --mfc-r:18px; }
html.mfc-on .ec-cart, html.mfc-on .ec-cart * { font-family: "Clash Display", system-ui, -apple-system, "Segoe UI", sans-serif !important; letter-spacing: 0 !important; }
html.mfc-on .ec-cart { color: var(--mfc-ink); }
html.mfc-on .ec-cart .ec-text-muted, html.mfc-on .ec-cart .ec-cart-step__body { color: var(--mfc-mut) !important; }

/* page titles */
html.mfc-on .ins-tile--product-browser .ins-tile__wrap { margin-top: 16px !important; }
html.mfc-on .ec-cart .ec-page-title { margin: 0 0 14px !important; }
html.mfc-on .ec-cart .ec-header-h1 { font-size: 28px !important; line-height: 1.1 !important; font-weight: 700 !important; }

/* progress bar */
html.mfc-on .ec-cart .mfc-progress { display: flex !important;align-items: center !important;gap: 6px !important;margin: 0 0 22px !important;padding: 12px 14px !important;background: var(--mfc-bg) !important;border: 1px solid var(--mfc-line) !important;border-radius: 16px !important;font-family: "Clash Display", system-ui, sans-serif !important; }
html.mfc-on .ec-cart .mfc-progress .mfc-st { display: flex !important;align-items: center !important;gap: 6px !important;font-size: 12px !important;font-weight: 600 !important;color: #a39fb8 !important;white-space: nowrap !important; }
html.mfc-on .ec-cart .mfc-progress .mfc-st i { width: 22px !important;height: 22px !important;border-radius: 50% !important;display: inline-flex !important;align-items: center !important;justify-content: center !important;font-style: normal !important;font-size: 11px !important;font-weight: 700 !important;background: #fff !important;border: 1.5px solid #d9d5e6 !important;color: #a39fb8 !important;flex-shrink: 0 !important; }
html.mfc-on .ec-cart .mfc-progress .mfc-st.on { color: var(--mfc-ink) !important; }
html.mfc-on .ec-cart .mfc-progress .mfc-st.on i { background: linear-gradient(135deg, var(--mfc-gold1), var(--mfc-gold2)) !important;border-color: transparent !important;color: #1a1033 !important; }
html.mfc-on .ec-cart .mfc-progress .mfc-st.done i { background: var(--mfc-ink) !important;border-color: var(--mfc-ink) !important;color: #fff !important; }
html.mfc-on .ec-cart .mfc-progress .mfc-st.done { color: var(--mfc-ink) !important; }
html.mfc-on .ec-cart .mfc-progress .mfc-ln { flex: 1 !important;height: 2px !important;min-width: 8px !important;border-radius: 2px !important;background: #e2deee !important; }
html.mfc-on .ec-cart .mfc-progress .mfc-ln.done { background: var(--mfc-ink) !important; }
@media (max-width: 400px) { .mfc-progress .mfc-st span { display: none; } .mfc-progress .mfc-st.on span { display: inline; } }

/* cards */
html.mfc-on .ec-cart .ec-cart__products,
html.mfc-on .ec-cart .ec-cart__summary,
html.mfc-on .ec-cart .ec-cart-step--current > .ec-cart-step__wrap,
html.mfc-on .ec-cart .ec-cart__credits-and-coupons {
  background: #fff; border: 1px solid var(--mfc-line) !important; border-radius: var(--mfc-r) !important; box-shadow: 0 10px 30px -18px rgba(26,16,51,.25);
}
html.mfc-on .ec-cart .ec-cart__products { padding: 6px 14px !important; margin-bottom: 14px !important; }
html.mfc-on .ec-cart .ec-cart-item { padding: 14px 0 !important; border-bottom: 1px solid var(--mfc-line) !important; margin: 0 !important; }
html.mfc-on .ec-cart .ec-cart-item:last-child, html.mfc-on .ec-cart .ec-cart-item--summary { border-bottom: 0 !important; }
html.mfc-on .ec-cart .ec-cart-item__picture { border-radius: 12px !important; overflow: hidden; }
html.mfc-on .ec-cart .ec-cart-item__image { border-radius: 12px; overflow: hidden; }
html.mfc-on .ec-cart .ec-cart-item__title { font-size: 15px !important; font-weight: 600 !important; line-height: 1.3 !important; color: var(--mfc-ink) !important; }
html.mfc-on .ec-cart .ec-cart-item__price, html.mfc-on .ec-cart .ec-cart-item__price-inner { font-weight: 700 !important; color: var(--mfc-ink) !important; }
html.mfc-on .ec-cart .ec-cart-item__count, html.mfc-on .ec-cart .ec-cart-item__count * { color: var(--mfc-mut) !important; font-size: 13px !important; }
html.mfc-on .ec-cart .ec-cart-item__control-inner { color: #b8b3cc !important; }
html.mfc-on .ec-cart .ec-cart-item__pills .ec-pill, html.mfc-on .ec-cart .ec-cart-item__pills > * { background: var(--mfc-bg) !important; border-radius: 8px !important; font-size: 12px !important; }

/* summary */
html.mfc-on .ec-cart .ec-cart__summary { width: 100%; border-collapse: separate !important; padding: 6px 16px !important; margin-bottom: 0 !important; }
html.mfc-on .ec-cart .ec-cart-summary__row td { padding-top: 10px !important; padding-bottom: 10px !important; }
html.mfc-on .ec-cart .ec-cart-summary__row--total td { font-size: 20px !important; font-weight: 700 !important; text-transform: none !important; }
html.mfc-on .ec-cart .ec-cart-summary__row--total .ec-cart-summary__title { font-size: 16px !important; }

/* trust strip */
html.mfc-on .ec-cart .mfc-trust { display: flex !important;flex-wrap: wrap !important;justify-content: center !important;gap: 6px 14px !important;margin: 12px 0 18px !important;font-family: "Clash Display", system-ui, sans-serif !important;font-size: 12px !important;font-weight: 600 !important;color: var(--mfc-mut) !important; }
html.mfc-on .ec-cart .mfc-trust span { display: inline-flex !important;align-items: center !important;gap: 5px !important; }
html.mfc-on .ec-cart .mfc-trust svg { width: 14px !important;height: 14px !important;color: var(--mfc-ok) !important;flex-shrink: 0 !important; }


/* coupon */
html.mfc-on .ec-cart .ec-cart__credits-and-coupons { padding: 14px 16px !important; margin: 0 0 18px !important; }
html.mfc-on .ec-cart .ec-cart__credits-and-coupons--title b { font-size: 14px !important; font-weight: 600 !important; }
html.mfc-on .ec-cart .ec-cart-coupon__text, html.mfc-on .ec-cart .ec-cart-coupon__text * { font-size: 14px !important; }
html.mfc-on .ec-cart .ec-link { color: var(--mfc-pur) !important; }

/* step cards */
html.mfc-on .ec-cart .ec-cart-step--current > .ec-cart-step__wrap { padding: 18px 16px !important; }
html.mfc-on .ec-cart .ec-cart-step--email.ec-cart-step--current { background: #fff; border: 1px solid var(--mfc-line); border-radius: var(--mfc-r); box-shadow: 0 10px 30px -18px rgba(26,16,51,.25); padding: 18px 16px !important; }
html.mfc-on .ec-cart .ec-cart-step--email.ec-cart-step--current .ec-cart__credits-and-coupons { box-shadow: none; background: var(--mfc-bg); }
html.mfc-on .ec-cart .ec-cart-step__title.ec-header-h4 { font-size: 20px !important; font-weight: 700 !important; }

/* field labels */
html.mfc-on .ec-cart .ec-cart-email__text,
html.mfc-on .ec-cart .ec-form__title { font-size: 14px !important; font-weight: 600 !important; color: var(--mfc-ink) !important; margin: 0 0 8px !important; line-height: 1.3 !important; }
html.mfc-on .ec-cart .mfc-help { display: block !important;font-size: 12px !important;font-weight: 500 !important;color: var(--mfc-mut) !important;margin: -4px 0 8px !important;font-family: "Clash Display", system-ui, sans-serif !important; }

/* inputs */
html.mfc-on .ec-cart .form-control:not(.form-control--button):not(.form-control--checkbox):not(.form-control--radio):not(.form-control--select-inline) input.form-control__text,
html.mfc-on .ec-store .ec-cart input.form-control__text[type],
html.mfc-on .ec-cart select.form-control__select {
  height: 52px !important; border-radius: 14px !important; border: 1.5px solid #e2deee !important; background: #fff !important; font-size: 16px !important; color: var(--mfc-ink) !important; padding: 0 44px 0 16px !important; box-shadow: none !important; transition: border-color .15s, box-shadow .15s;
}
html.mfc-on .ec-cart input.form-control__text:focus { border-color: var(--mfc-pur) !important; box-shadow: 0 0 0 4px rgba(124,58,237,.12) !important; outline: none !important; }
html.mfc-on .ec-cart .form-control__placeholder, html.mfc-on .ec-cart .form-control__placeholder-inner { color: #a7a2bb !important; font-size: 15px !important; left: 16px !important; }
html.mfc-on .ec-cart .form-control.mfc-valid input.form-control__text { border-color: var(--mfc-ok) !important; background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2316a34a' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7.5'/%3E%3C/svg%3E") no-repeat right 14px center / 20px !important; }
html.mfc-on .ec-cart .form-control.mfc-invalid input.form-control__text { border-color: #ef4444 !important; }
html.mfc-on .ec-cart .mfc-err { display: block !important;font-size: 12px !important;color: #dc2626 !important;margin-top: 6px !important;font-family: "Clash Display", system-ui, sans-serif !important; }

/* checkboxes */
html.mfc-on .ec-cart .ec-cart__agreement { margin: 16px 0 6px !important; }
html.mfc-on .ec-cart .form-control--checkbox { display: flex !important; align-items: flex-start; gap: 10px; margin-bottom: 12px !important; }
html.mfc-on .ec-cart .form-control__checkbox-view { position: relative !important; flex: 0 0 22px; width: 22px !important; height: 22px !important; margin-top: -1px; display: flex !important; align-items: center; justify-content: center; border-radius: 7px !important; border: 2px solid #d6d1e6 !important; background: #fff !important; box-shadow: none !important; transition: background .18s, border-color .18s, box-shadow .18s; }
html.mfc-on .ec-cart .form-control__checkbox-view::before, html.mfc-on .ec-cart .form-control__checkbox-view::after { display: none !important; }
html.mfc-on .ec-cart .form-control--checkbox:hover .form-control__checkbox-view { border-color: #ff8a3c !important; }
html.mfc-on .ec-cart .form-control__checkbox:focus-visible + .form-control__checkbox-view { box-shadow: 0 0 0 3px rgba(255,138,60,.3) !important; }
html.mfc-on .ec-cart .form-control__checkbox:checked + .form-control__checkbox-view, html.mfc-on .ec-cart .form-control__checkbox:checked ~ .form-control__checkbox-view { background: linear-gradient(135deg,#ffb547,#ff6b3a) !important; border-color: #ff7a3c !important; box-shadow: 0 3px 10px -3px rgba(255,107,58,.6) !important; }
html.mfc-on .ec-cart .form-control__checkbox-view svg { position: relative !important; z-index: 1; width: 12px !important; height: 10px !important; opacity: 0 !important; transform: scale(.6); transition: opacity .15s, transform .18s; }
html.mfc-on .ec-cart .form-control__checkbox-view svg path { stroke: #fff !important; stroke-width: 2.6px !important; }
html.mfc-on .ec-cart .form-control__checkbox:checked + .form-control__checkbox-view svg, html.mfc-on .ec-cart .form-control__checkbox:checked ~ .form-control__checkbox-view svg { opacity: 1 !important; transform: none; }
html.mfc-on .ec-cart .form-control--checkbox .form-control__inline-label, html.mfc-on .ec-cart .form-control--checkbox .form-control__inline-label * { font-size: 13px !important; line-height: 1.45 !important; color: var(--mfc-mut) !important; }
html.mfc-on .ec-cart .form-control--checkbox .form-control__inline-label a { color: var(--mfc-ink) !important; text-decoration: underline; text-underline-offset: 2px; text-decoration-color: #cfcae0; }
html.mfc-on .ec-cart .form-control--checkbox .form-control__inline-label > label:first-child { color: var(--mfc-ink) !important; }

/* buttons */
html.mfc-on .ec-cart .form-control--button.form-control--primary .form-control__button,
html.mfc-on .ec-cart .ec-form__row--continue .form-control__button {
  height: 56px !important; border-radius: 14px !important; background: linear-gradient(135deg, var(--mfc-gold1), var(--mfc-gold2)) !important; color: #1a1033 !important; border: 0 !important; box-shadow: 0 12px 26px -12px rgba(255,159,26,.9) !important; font-weight: 700 !important; font-size: 17px !important;
}
html.mfc-on .ec-cart .form-control--button.form-control--primary .form-control__button *,
html.mfc-on .ec-cart .ec-form__row--continue .form-control__button * { color: #1a1033 !important; font-weight: 700 !important; }
html.mfc-on .ec-cart .ec-cart__buttons > div { display: flex; flex-direction: column; gap: 10px; }
html.mfc-on .ec-cart .ec-cart__buttons > div > .mfc-express { order: -2; }
html.mfc-on .ec-cart .ec-cart__checkout { display: flex !important; flex-direction: column !important; }
html.mfc-on .ec-cart .ec-cart__checkout > .ec-form { order: -1; margin-top: 18px !important; }
html.mfc-on .ec-cart .ec-cart__checkout > .ec-cart__agreement { order: 0; }
html.mfc-on .ec-cart .ec-cart__checkout > .ec-cart__buttons { order: 2; margin-top: 8px !important; }
html.mfc-on .ec-cart .form-control__button .form-control__button-text, html.mfc-on .ec-cart .form-control__button .form-control__button-text * { -webkit-text-fill-color: currentColor !important; filter: none !important; }
html.mfc-on .ec-cart .ec-cart__button--checkout .form-control__button, html.mfc-on .ec-cart .ec-form__row--continue .form-control__button { -webkit-text-fill-color: #1a1033 !important; }
html.mfc-on .ec-store .ec-cart .form-control.mfc-valid input#ec-cart-email-input { border-color: var(--mfc-ok) !important; background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2316a34a' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7.5'/%3E%3C/svg%3E") no-repeat right 14px center / 20px !important; }
html.mfc-on .ec-store .ec-cart .form-control.mfc-invalid input#ec-cart-email-input { border-color: #ef4444 !important; }
html.mfc-on .ec-cart .ec-cart__buttons .mfc-or { order: -1; display: flex; align-items: center; gap: 10px; color: #a7a2bb; font: 600 12px "Clash Display", system-ui, sans-serif; text-transform: uppercase; letter-spacing: .06em !important; margin: 2px 0; }
html.mfc-on .ec-cart .ec-cart__buttons .mfc-or::before, html.mfc-on .ec-cart .ec-cart__buttons .mfc-or::after { content: ""; flex: 1; height: 1px; background: var(--mfc-line); }
html.mfc-on .ec-cart .ec-cart__button--stripe-express { border-radius: 14px; overflow: hidden; }

/* radio lists (delivery + payment) */
html.mfc-on .ec-cart .ec-radiogroup__items, html.mfc-on .ec-cart .ec-radiogroup__items-inner { border: 0 !important; display: flex; flex-direction: column; gap: 10px; }
html.mfc-on .ec-cart .ec-radiogroup__item { border: 1.5px solid #e6e2f0 !important; border-radius: 14px !important; padding: 14px !important; margin: 0 !important; background: #fff !important; }
html.mfc-on .ec-cart .ec-radiogroup__item--checked { border-color: var(--mfc-ink) !important; box-shadow: 0 0 0 3px rgba(20,16,43,.06) !important; }
html.mfc-on .ec-cart .ec-radiogroup__title, html.mfc-on .ec-cart .ec-radiogroup__text { white-space: normal !important; overflow: visible !important; text-overflow: clip !important; color: var(--mfc-ink) !important; font-size: 15px !important; line-height: 1.35 !important; }
html.mfc-on .ec-cart .ec-radiogroup__item--checked .ec-radiogroup__title { font-weight: 600 !important; }
html.mfc-on .ec-cart .ec-radiogroup__body { min-width: 0; padding-right: 4px; }
html.mfc-on .ec-cart .ec-radiogroup__item--Klarna .ec-radiogroup__item-wrap { padding-right: 8px; }
html.mfc-on .ec-cart .ec-radiogroup__info { flex-shrink: 0; }
html.mfc-on .ec-cart .ec-radiogroup fieldset, html.mfc-on .ec-cart .ec-radiogroup__items-inner { display: flex !important; flex-direction: column !important; gap: 10px !important; border: 0 !important; margin: 0 !important; padding: 0 !important; min-width: 0 !important; }
html.mfc-on .ec-cart .ec-radiogroup fieldset > legend { position: absolute !important; width: 1px !important; height: 1px !important; overflow: hidden !important; clip: rect(0 0 0 0) !important; }
html.mfc-on .ec-cart .ec-radiogroup .form-control__radio-view { width: 22px !important; height: 22px !important; border-radius: 50% !important; border: 2px solid #cfcae0 !important; background: #fff !important; box-shadow: none !important; display: flex !important; align-items: center !important; justify-content: center !important; }
html.mfc-on .ec-cart .ec-radiogroup .form-control__radio-view::before, html.mfc-on .ec-cart .ec-radiogroup .form-control__radio-view::after { display: none !important; content: none !important; }
html.mfc-on .ec-cart .ec-radiogroup .form-control__radio-view { position: relative !important; }
html.mfc-on .ec-cart .ec-radiogroup .form-control__radio-view-inner { position: absolute !important; top: 50% !important; left: 50% !important; margin: 0 !important; width: 8px !important; height: 8px !important; border-radius: 50% !important; background: transparent !important; transform: translate(-50%, -50%) !important; opacity: 1 !important; }
html.mfc-on .ec-cart .ec-radiogroup .form-control__radio:checked + .form-control__radio-view { border-color: var(--mfc-ink) !important; background: var(--mfc-ink) !important; }
html.mfc-on .ec-cart .ec-radiogroup .form-control__radio:checked + .form-control__radio-view .form-control__radio-view-inner { background: #fff !important; }

/* next steps list */
html.mfc-on .ec-cart .ec-cart-next__header { font-size: 15px !important; font-weight: 700 !important; color: var(--mfc-mut) !important; text-transform: uppercase; letter-spacing: .06em !important; border: 0 !important; margin-top: 26px !important; }
html.mfc-on .ec-cart .ec-cart-step--empty .ec-cart-step__wrap { padding: 12px 0 !important; border-bottom: 1px solid var(--mfc-line); }
html.mfc-on .ec-cart .ec-cart-step--empty .ec-cart-step__title { font-size: 15px !important; font-weight: 600 !important; color: var(--mfc-ink) !important; }
html.mfc-on .ec-cart .ec-cart-step--empty .ec-cart-step__body, html.mfc-on .ec-cart .ec-cart-step--empty .ec-cart-step__body * { font-size: 13px !important; }
html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__title { font-size: 13px !important; color: var(--mfc-mut) !important; }

/* sticky total bar (phones, cart page) */
.mfc-sticky { position: fixed; left: 0; right: 0; bottom: 0; z-index: 2147482000; display: none; align-items: center; gap: 12px; padding: 12px 16px calc(12px + env(safe-area-inset-bottom)); background: rgba(255,255,255,.96); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); border-top: 1px solid var(--mfc-line); box-shadow: 0 -10px 30px -20px rgba(26,16,51,.35); font-family: "Clash Display", system-ui, sans-serif; transform: translateY(12px); opacity: 0; visibility: hidden; pointer-events: none; transition: opacity .35s ease, transform .35s cubic-bezier(.2,.8,.2,1), visibility 0s linear .35s; will-change: opacity, transform; }
.mfc-sticky.on { transform: none; opacity: 1; visibility: visible; pointer-events: auto; transition: opacity .35s ease, transform .35s cubic-bezier(.2,.8,.2,1), visibility 0s; }
html.mfq-help #mfq { bottom: calc(16px + env(safe-area-inset-bottom)) !important; transition: transform .38s cubic-bezier(.2,.8,.2,1) !important; will-change: transform; }
html.mfq-help.mfc-bar-on #mfq { transform: translateY(-72px) !important; }
html.mfq-help.mfq-is-open #mfq { transform: none !important; }
/* "Next steps" list under the cart: compact cards with an icon each */
html.mfc-on .ec-cart-next__header { display: flex !important; align-items: center; gap: 10px; margin: 30px 0 12px !important; font: 700 12px/1 "Clash Display", system-ui, sans-serif !important; letter-spacing: .16em !important; text-transform: uppercase; color: #ffd76a !important; -webkit-text-fill-color: #ffd76a; }
html.mfc-on .ec-cart-next__header::after { content: ""; flex: 1; height: 1px; background: linear-gradient(90deg, rgba(255,215,106,.4), transparent); }
html.mfc-on .ec-cart-step--empty { position: relative; margin: 0 0 8px !important; padding: 13px 14px 13px 60px !important; border: 1px solid rgba(255,255,255,.08) !important; border-radius: 16px; background: linear-gradient(165deg, rgba(40,31,96,.5), rgba(17,13,44,.7)) !important; }
html.mfc-on .ec-cart-step--empty::before { position: absolute; left: 13px; top: 50%; transform: translateY(-50%); width: 34px; height: 34px; border-radius: 11px; display: grid; place-items: center; font-size: 16px; line-height: 1; background: rgba(255,215,106,.1); border: 1px solid rgba(255,215,106,.3); content: "•"; }
html.mfc-on .ec-cart-step--address::before { content: "👤"; }
html.mfc-on .ec-cart-step--delivery::before { content: "⚡"; }
html.mfc-on .ec-cart-step--payment::before { content: "💳"; }
html.mfc-on .ec-cart-step--order-confirmation::before { content: "✅"; }
html.mfc-on .ec-cart-step--empty::after { display: none !important; }
html.mfc-on .ec-cart-step--empty .ec-cart-step__anchor { display: none !important; }
html.mfc-on .ec-cart-step--empty .ec-cart-step__wrap, html.mfc-on .ec-cart-step--empty .ec-cart-step__wrap > div { padding: 0 !important; margin: 0 !important; border: 0 !important; min-height: 0 !important; }
html.mfc-on .ec-cart-step--empty .ec-cart-step__title { margin: 0 !important; font: 700 15px/1.25 "Clash Display", system-ui, sans-serif !important; color: #fff !important; -webkit-text-fill-color: #fff; }
html.mfc-on .ec-cart-step--empty .ec-cart-step__body, html.mfc-on .ec-cart-step--empty .ec-cart-step__section { margin: 3px 0 0 !important; padding: 0 !important; font-size: 12.5px !important; line-height: 1.4 !important; color: rgba(255,255,255,.55) !important; -webkit-text-fill-color: rgba(255,255,255,.55); }

.mfc-sticky .mfc-sl { flex: 1; min-width: 0; }
.mfc-sticky small { display: block; font-size: 11px; font-weight: 600; color: var(--mfc-mut); text-transform: uppercase; letter-spacing: .06em; }
.mfc-sticky b { display: block; font-size: 20px; font-weight: 700; color: var(--mfc-ink); line-height: 1.1; }
.mfc-sticky button { border: 0; cursor: pointer; height: 48px; padding: 0 22px; border-radius: 14px; background: linear-gradient(135deg, var(--mfc-gold1), var(--mfc-gold2)); color: #1a1033; font: 700 16px "Clash Display", system-ui, sans-serif; box-shadow: 0 10px 22px -12px rgba(255,159,26,.9); }
@media (max-width: 820px) { html.mfc-cart .mfc-sticky { display: flex; } }

/* progress bar above both columns */
html.mfc-on .mfc-progress { display: flex !important; align-items: center !important; gap: 6px !important; margin: 0 0 22px !important; padding: 12px 14px !important; background: var(--mfc-bg) !important; border: 1px solid var(--mfc-line) !important; border-radius: 16px !important; font-family: "Clash Display", system-ui, sans-serif !important; max-width: 720px; }
html.mfc-on .mfc-progress .mfc-st { display: flex !important; align-items: center !important; gap: 6px !important; font-size: 12px !important; font-weight: 600 !important; color: #a39fb8 !important; white-space: nowrap !important; }
html.mfc-on .mfc-progress .mfc-st i { width: 22px !important; height: 22px !important; border-radius: 50% !important; display: inline-flex !important; align-items: center !important; justify-content: center !important; font-style: normal !important; font-size: 11px !important; font-weight: 700 !important; background: #fff !important; border: 1.5px solid #d9d5e6 !important; color: #a39fb8 !important; flex-shrink: 0 !important; }
html.mfc-on .mfc-progress .mfc-st.on, html.mfc-on .mfc-progress .mfc-st.done { color: var(--mfc-ink) !important; }
html.mfc-on .mfc-progress .mfc-st.on i { background: linear-gradient(135deg, var(--mfc-gold1), var(--mfc-gold2)) !important; border-color: transparent !important; color: #1a1033 !important; }
html.mfc-on .mfc-progress .mfc-st.done i { background: var(--mfc-ink) !important; border-color: var(--mfc-ink) !important; color: #fff !important; }
html.mfc-on .mfc-progress .mfc-ln { flex: 1 !important; height: 2px !important; min-width: 8px !important; border-radius: 2px !important; background: #e2deee !important; }
html.mfc-on .mfc-progress .mfc-ln.done { background: var(--mfc-ink) !important; }
@media (max-width: 400px) { html.mfc-on .mfc-progress .mfc-st span { display: none !important; } html.mfc-on .mfc-progress .mfc-st.on span { display: inline !important; } }

/* numbered steps */
html.mfc-on .mfc-num { display: inline-flex !important; align-items: center !important; justify-content: center !important; width: 24px !important; height: 24px !important; margin: 0 9px 0 0 !important; border-radius: 50% !important; background: linear-gradient(135deg, #ffd76a, #ff8a3c) !important; color: #1a1300 !important; -webkit-text-fill-color: #1a1300 !important; font: 800 13px/1 "Clash Display", system-ui, sans-serif !important; font-style: normal !important; vertical-align: middle !important; flex: none !important; box-shadow: 0 0 0 3px rgba(255,190,80,.16) !important; transition: background .3s, box-shadow .3s, transform .3s !important; position: relative; top: -1px; }
html.mfc-on .mfc-num.ok { background: #16a34a !important; color: #fff !important; -webkit-text-fill-color: #fff !important; box-shadow: 0 0 0 3px rgba(22,163,74,.18) !important; }
html.mfc-on .mfc-num.next { animation: mfcNum 1.6s ease-in-out infinite !important; }
@keyframes mfcNum { 0%,100% { box-shadow: 0 0 0 3px rgba(255,190,80,.25), 0 0 14px rgba(255,170,60,.55); transform: scale(1); } 50% { box-shadow: 0 0 0 7px rgba(255,190,80,0), 0 0 22px rgba(255,170,60,.8); transform: scale(1.1); } }
html.mfc-on .ec-cart .mfc-next-in { border-color: #ffd76a !important; box-shadow: 0 0 0 3px rgba(255,215,106,.18), 0 0 18px -4px rgba(255,190,80,.55) !important; }
@media (prefers-reduced-motion: reduce) { html.mfc-on .mfc-num.next { animation: none !important; } }

/* trust row under the steps */
html.mfc-on .mfc-trust-top { display: flex !important; flex-wrap: wrap !important; justify-content: center !important; gap: 4px 16px !important; margin: -12px 0 20px !important; padding: 0 4px !important; font: 600 12.5px/1.3 "Clash Display", system-ui, sans-serif !important; color: rgba(255,255,255,.62) !important; letter-spacing: 0 !important; }
html.mfc-on .mfc-trust-top span { display: inline-flex !important; align-items: center !important; gap: 5px !important; white-space: nowrap !important; color: inherit !important; }
html.mfc-on .mfc-trust-top svg { width: 13px !important; height: 13px !important; color: #2bff88 !important; flex-shrink: 0 !important; }
@media (max-width: 420px) { html.mfc-on .mfc-trust-top { gap: 4px 12px !important; font-size: 11.5px !important; margin-top: -14px !important; } html.mfc-on .mfc-trust-top svg { width: 12px !important; height: 12px !important; } }

/* desktop: two tidy columns */
@media (min-width: 821px) {
  html.mfc-on .ec-cart { gap: 32px !important; align-items: flex-start !important; }
  html.mfc-on .ec-cart__sidebar { position: sticky !important; top: 24px !important; }
  html.mfc-on .ec-cart .mfc-trust { justify-content: flex-start !important; }
}

/* basket-based add-ons */
html.mfc-on .ec-cart .mfc-upsell { margin: 0 0 14px !important; padding: 12px !important; border-radius: 18px !important; border: 1.5px dashed #d6cff0 !important; background: linear-gradient(135deg, #faf8ff, #fff8ea) !important; font-family: "Clash Display", system-ui, sans-serif !important; }
html.mfc-on .ec-cart .mfc-uh { font-size: 12px !important; font-weight: 700 !important; text-transform: uppercase !important; letter-spacing: .06em !important; color: var(--mfc-mut) !important; margin: 2px 4px 8px !important; }
html.mfc-on .ec-cart .mfc-uo { display: flex !important; align-items: center !important; gap: 12px !important; padding: 8px !important; border-radius: 14px !important; background: #fff !important; border: 1px solid var(--mfc-line) !important; }
html.mfc-on .ec-cart .mfc-uo + .mfc-uo { margin-top: 8px !important; }
html.mfc-on .ec-cart .mfc-uo img { width: 48px !important; height: 48px !important; border-radius: 10px !important; object-fit: cover !important; flex-shrink: 0 !important; display: block !important; }
html.mfc-on .ec-cart .mfc-ut { flex: 1 !important; min-width: 0 !important; }
html.mfc-on .ec-cart .mfc-ut b { display: block !important; font-size: 14px !important; font-weight: 600 !important; color: var(--mfc-ink) !important; line-height: 1.25 !important; }
html.mfc-on .ec-cart .mfc-ut small { display: block !important; font-size: 12px !important; color: var(--mfc-mut) !important; margin-top: 2px !important; }
html.mfc-on .ec-cart .mfc-uo button { border: 0 !important; cursor: pointer !important; font: 700 13px "Clash Display", system-ui, sans-serif !important; padding: 9px 13px !important; border-radius: 11px !important; background: var(--mfc-ink) !important; color: #fff !important; white-space: nowrap !important; -webkit-text-fill-color: #fff !important; }
html.mfc-on .ec-cart .mfc-uo button:disabled { opacity: .7 !important; }

/* promo coupon */
html.mfc-on .ec-cart .ec-cart-coupon__wrap { display: flex !important; align-items: center !important; gap: 8px !important; }
html.mfc-on .ec-cart .ec-cart-coupon__spacer { display: none !important; }
html.mfc-on .ec-cart .ec-cart-coupon__input { flex: 1 !important; min-width: 0 !important; margin: 0 !important; }
html.mfc-on .ec-store .ec-cart .ec-cart-coupon__input input.form-control__text[type] { height: 46px !important; border-radius: 12px !important; font-size: 15px !important; text-transform: uppercase; letter-spacing: .04em !important; }
html.mfc-on .ec-cart .ec-cart-coupon__buttons { display: flex !important; gap: 6px !important; margin: 0 !important; flex-shrink: 0 !important; }
html.mfc-on .ec-cart .ec-cart-coupon__buttons .form-control { margin: 0 !important; width: auto !important; }
html.mfc-on .ec-cart .ec-cart-coupon__buttons .form-control__button { height: 46px !important; min-width: 0 !important; padding: 0 18px !important; border-radius: 12px !important; border: 0 !important; background: var(--mfc-ink) !important; color: #fff !important; font-weight: 700 !important; font-size: 14px !important; box-shadow: none !important; }
html.mfc-on .ec-cart .ec-cart-coupon__buttons .form-control__button * { color: #fff !important; -webkit-text-fill-color: #fff !important; filter: none !important; font-weight: 700 !important; }
html.mfc-on .ec-cart .ec-cart-coupon__button--cancel .form-control__button { background: transparent !important; padding: 0 8px !important; }
html.mfc-on .ec-cart .ec-cart-coupon__button--cancel .form-control__button * { color: var(--mfc-mut) !important; -webkit-text-fill-color: var(--mfc-mut) !important; }
html.mfc-on .ec-cart .ec-cart-coupon__button--apply .form-control__button { background: var(--mfc-ink) !important; }

/* completed steps: compact summary rows */
html.mfc-on .ec-cart .ec-cart-step--done { margin: 0 0 8px !important; }
html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__wrap { padding: 0 !important; border: 0 !important; }
html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__block { display: flex !important; align-items: center !important; gap: 12px !important; padding: 12px 14px !important; background: var(--mfc-bg) !important; border: 1px solid var(--mfc-line) !important; border-radius: 14px !important; }
html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__icon { width: 22px !important; height: 22px !important; min-width: 22px !important; margin: 0 !important; border-radius: 50% !important; background: var(--mfc-ink) !important; border: 0 !important; display: flex !important; align-items: center !important; justify-content: center !important; color: #fff !important; }
html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__icon svg { width: 12px !important; height: 12px !important; color: #fff !important; }
html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__icon svg * { stroke: #fff !important; }
html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__block > .ec-cart-step__wrap { flex: 1 !important; min-width: 0 !important; }
html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__title { font-size: 11px !important; font-weight: 700 !important; text-transform: uppercase !important; letter-spacing: .06em !important; color: var(--mfc-mut) !important; margin: 0 0 2px !important; }
html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__body, html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__section { display: flex !important; align-items: baseline !important; justify-content: space-between !important; gap: 10px !important; margin: 0 !important; padding: 0 !important; }
html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__body, html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__section { width: 100% !important; }
html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__change { margin-left: auto !important; }
html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__text { font-size: 15px !important; color: var(--mfc-ink) !important; overflow: hidden !important; text-overflow: ellipsis !important; white-space: nowrap !important; min-width: 0 !important; }
html.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__change { font-size: 13px !important; font-weight: 600 !important; white-space: nowrap !important; margin: 0 !important; }
html.mfc-on .ec-cart .ec-cart-step--done + .ec-cart-step--current { margin-top: 14px !important; }

/* delivery + payment options: compact rows */
html.mfc-on .ec-cart .ec-radiogroup .ec-radiogroup__item { padding: 12px 14px !important; min-height: 0 !important; display: flex !important; align-items: center !important; gap: 12px !important; border-radius: 12px !important; }
html.mfc-on .ec-cart .ec-radiogroup fieldset, html.mfc-on .ec-cart .ec-radiogroup__items-inner { gap: 8px !important; }
html.mfc-on .ec-cart .ec-radiogroup__radio { margin: 0 !important; padding: 0 !important; flex-shrink: 0 !important; width: auto !important; min-height: 0 !important; height: auto !important; align-items: center !important; }
html.mfc-on .ec-cart .ec-radiogroup__radio .form-control { margin: 0 !important; min-height: 0 !important; }
html.mfc-on .ec-cart .ec-radiogroup__item-wrap, html.mfc-on .ec-cart .ec-radiogroup__body, html.mfc-on .ec-cart .ec-radiogroup__container { margin: 0 !important; padding: 0 !important; min-height: 0 !important; flex: 1 !important; min-width: 0 !important; }
html.mfc-on .ec-cart .ec-radiogroup__text.mfc-empty { display: none !important; }
html.mfc-on .ec-cart .ec-radiogroup__title { font-size: 15px !important; line-height: 1.3 !important; margin: 0 !important; display: flex !important; align-items: center !important; gap: 8px !important; }
html.mfc-on .ec-cart .ec-radiogroup .form-control__radio-view { width: 20px !important; height: 20px !important; }
html.mfc-on .ec-cart .ec-radiogroup__item--checked { background: #fbfaff !important; }

/* delivery: brand icons, recommended badge, info cards */
html.mfc-on .ec-cart .ec-cart-step .ec-radiogroup__item .ec-radiogroup__title::before { display: none !important; content: none !important; background: none !important; width: 0 !important; height: 0 !important; }
html.mfc-on .ec-cart .mfc-dm-ico { flex: 0 0 30px; width: 30px; height: 30px; border-radius: 9px; display: inline-flex; align-items: center; justify-content: center; color: #fff; background: var(--b); box-shadow: 0 4px 12px -3px var(--g); transition: box-shadow .25s, transform .25s; }
html.mfc-on .ec-cart .mfc-dm-ico svg { width: 17px; height: 17px; display: block; }
html.mfc-on .ec-cart .ec-radiogroup__item--checked .mfc-dm-ico { box-shadow: 0 0 0 3px #fff, 0 0 16px 2px var(--g); transform: scale(1.04); }
html.mfc-on .ec-cart .mfc-dm-discord { --b: #5865F2; --g: rgba(88,101,242,.55); }
html.mfc-on .ec-cart .mfc-dm-instagram { --b: radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285AEB 90%); --g: rgba(214,36,159,.5); }
html.mfc-on .ec-cart .mfc-dm-whatsapp { --b: #25D366; --g: rgba(37,211,102,.55); }
html.mfc-on .ec-cart .mfc-dm-sms { --b: linear-gradient(180deg, #5ac8fa, #0a84ff); --g: rgba(10,132,255,.5); }
html.mfc-on .ec-cart .mfc-dm-row-discord { position: relative !important; overflow: visible !important; margin-top: 8px !important; }
html.mfc-on .ec-cart .mfc-dm-row-discord .ec-radiogroup__item-wrap, html.mfc-on .ec-cart .mfc-dm-row-discord .ec-radiogroup__body, html.mfc-on .ec-cart .mfc-dm-row-discord .ec-radiogroup__container, html.mfc-on .ec-cart .mfc-dm-row-discord .ec-radiogroup__title { position: static !important; overflow: visible !important; }
html.mfc-on .ec-cart .mfc-rec { position: absolute !important; margin: 0 !important; top: -10px; right: 14px; z-index: 2; line-height: 1 !important; font-size: 10px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: #3b2a00; background: linear-gradient(135deg, var(--mfc-gold1), var(--mfc-gold2)); padding: 4px 8px; border-radius: 999px; box-shadow: 0 3px 10px -3px rgba(255,159,26,.7); white-space: nowrap; }
html.mfc-on .ec-cart .mfc-dm-row-discord { border-color: rgba(88,101,242,.35) !important; }
html.mfc-on .ec-cart .mfc-dm-row-discord.ec-radiogroup__item--checked { border-color: #5865F2 !important; box-shadow: 0 0 0 3px rgba(88,101,242,.12), 0 8px 22px -12px rgba(88,101,242,.6) !important; }
html.mfc-on .ec-cart .mfc-dc-on > :not(.mfc-dc) { display: none !important; }
html.mfc-on .ec-cart .mfc-dc-on { margin-top: 14px !important; }
html.mfc-on .ec-cart .mfc-dc { position: relative; border-radius: 18px; padding: 1.5px; background: conic-gradient(from var(--a, 0deg), var(--c1), var(--c2), var(--c1)); box-shadow: 0 14px 40px -18px var(--g); animation: mfcSpin 6s linear infinite; isolation: isolate; }
html.mfc-on .ec-cart .mfc-dc::after { content: ""; position: absolute; inset: -6px; border-radius: 24px; background: radial-gradient(60% 60% at 50% 0%, var(--g), transparent 70%); opacity: .55; z-index: -1; filter: blur(14px); animation: mfcPulse 3.2s ease-in-out infinite; }
@property --a { syntax: '<angle>'; inherits: false; initial-value: 0deg; }
@keyframes mfcSpin { to { --a: 360deg; } }
@keyframes mfcPulse { 50% { opacity: .9; } }
@keyframes mfcShine { 0% { transform: translateX(-120%) skewX(-20deg); } 55%,100% { transform: translateX(320%) skewX(-20deg); } }
html.mfc-on .ec-cart .mfc-dc-in { position: relative; overflow: hidden; border-radius: 16.5px; background: radial-gradient(120% 80% at 100% 0%, rgba(255,255,255,.07), transparent 60%), linear-gradient(160deg, #1d1640 0%, #120d2a 100%); color: #fff; padding: 18px 18px 16px; }
html.mfc-on .ec-cart .mfc-dc-in::before { content: ""; position: absolute; top: 0; bottom: 0; left: 0; width: 35%; background: linear-gradient(90deg, transparent, rgba(255,255,255,.08), transparent); animation: mfcShine 5s ease-in-out infinite; pointer-events: none; }
html.mfc-on .ec-cart .mfc-dc-h { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; }
html.mfc-on .ec-cart .mfc-dc-h .mfc-dm-ico { flex-basis: 42px; width: 42px; height: 42px; border-radius: 12px; box-shadow: 0 0 22px -2px var(--g); }
html.mfc-on .ec-cart .mfc-dc-h .mfc-dm-ico svg { width: 23px; height: 23px; }
html.mfc-on .ec-cart .mfc-dc-t { font-size: 18px; font-weight: 700; line-height: 1.15; letter-spacing: .01em; color: #fff; }
html.mfc-on .ec-cart .mfc-dc-s { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 5px; }
html.mfc-on .ec-cart .mfc-dc-p { font-size: 11px; font-weight: 600; color: #cfc8ff; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.1); padding: 3px 8px; border-radius: 999px; }
html.mfc-on .ec-cart .mfc-dc-p.gold { color: #3b2a00; background: linear-gradient(135deg, var(--mfc-gold1), var(--mfc-gold2)); border: 0; }
html.mfc-on .ec-cart .mfc-dc ol { list-style: none; margin: 0 0 16px; padding: 0; display: flex; flex-direction: column; gap: 10px; }
html.mfc-on .ec-cart .mfc-dc li { display: flex; gap: 11px; align-items: flex-start; font-size: 14px; line-height: 1.4; color: #e9e6ff; }
html.mfc-on .ec-cart .mfc-dc li b { color: #fff; font-weight: 700; }
html.mfc-on .ec-cart .mfc-dc li > span:first-child { flex: 0 0 24px; height: 24px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; color: #3b2a00; background: linear-gradient(135deg, var(--mfc-gold1), var(--mfc-gold2)); margin-top: -1px; }
html.mfc-on .ec-cart .mfc-dc-cta { display: flex !important; align-items: center; justify-content: center; gap: 9px; width: 100%; box-sizing: border-box; padding: 13px 16px; border-radius: 12px; background: var(--b); color: #fff !important; -webkit-text-fill-color: #fff; text-decoration: none !important; font-weight: 700; font-size: 15px; box-shadow: 0 8px 22px -8px var(--g); transition: transform .15s, box-shadow .15s; }
html.mfc-on .ec-cart .mfc-dc-cta:hover { transform: translateY(-1px); box-shadow: 0 12px 26px -8px var(--g); }
html.mfc-on .ec-cart .mfc-dc-cta svg { width: 18px; height: 18px; }
html.mfc-on .ec-cart .mfc-dc-n { margin: 10px 0 0; text-align: center; font-size: 12px; color: #a59fd0; }
html.mfc-on .ec-cart .mfc-dc li, html.mfc-on .ec-cart .mfc-dc li span { color: #e9e6ff !important; -webkit-text-fill-color: #e9e6ff !important; }
html.mfc-on .ec-cart .mfc-dc li b { color: #fff !important; -webkit-text-fill-color: #fff !important; font-weight: 700 !important; }
html.mfc-on .ec-cart .mfc-dc li > span:first-child { color: #3b2a00 !important; -webkit-text-fill-color: #3b2a00 !important; }
html.mfc-on .ec-cart .mfc-dc-t { color: #fff !important; -webkit-text-fill-color: #fff !important; }
html.mfc-on .ec-cart .mfc-dc p.mfc-dc-n { margin: 10px 0 0 !important; padding: 0 !important; color: #a59fd0 !important; -webkit-text-fill-color: #a59fd0 !important; font-size: 12px !important; line-height: 1.3 !important; }
html.mfc-on .ec-cart .mfc-dc ol { margin: 0 0 16px !important; padding: 0 !important; }
html.mfc-on .ec-cart .mfc-dc li { margin: 0 !important; padding: 0 !important; }
html.mfc-on .ec-cart .mfc-dc-cta span { color: #fff !important; -webkit-text-fill-color: #fff !important; }
html.mfc-on .ec-cart .mfc-dc-cta.mfc-dm-instagram { background: linear-gradient(90deg, #f58529, #dd2a7b 45%, #8134af 78%, #515bd4) !important; }
html.mfc-on .ec-cart .mfc-dc li, html.mfc-on .ec-cart .mfc-dc li span { line-height: 1.4 !important; }
@media (prefers-reduced-motion: reduce) { html.mfc-on .ec-cart .mfc-dc, html.mfc-on .ec-cart .mfc-dc::after, html.mfc-on .ec-cart .mfc-dc-in::before { animation: none !important; } }
`;
  var st = document.createElement('style'); st.id = 'mfc-css'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  /* ---------------- helpers ---------------- */
  var H = document.documentElement, pageType = '';
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  var CHECK = '<svg width="14" height="14" style="width:14px;height:14px;flex:0 0 14px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  function stepIndex() {
    var t = pageType, p = location.pathname;
    if (/PAYMENT/.test(t) || /checkout\/payment/.test(p)) return 4;
    if (/DELIVERY|SHIPPING|PICKUP/.test(t) || /checkout\/(delivery|shipping|pickup)/.test(p)) return 3;
    if (/ADDRESS/.test(t) || /checkout\/address/.test(p)) return 2;
    if (/ORDER_CONFIRMATION/.test(t) || /checkout\/order-confirmation/.test(p)) return 5;
    return 1;
  }
  function isCheckout() { return /^(CART|CHECKOUT)/.test(pageType) || /\/products\/(cart|checkout)/i.test(location.pathname); }

  /* wording: only inside the cart/checkout */
  var REWRITE = [
    [/^-->\s*Enter Your Email To Receive Order Updates!?$/i, 'Email for order updates'],
    [/^-->\s*Instagram\s*\/\s*Discord Username$/i, 'Instagram or Discord username'],
    [/^-->\s*First and Last Name$/i, 'Full name'],
    [/^-->\s*Digital Collection options$/i, 'Contact details'],
    [/^Select how the order will be shipped to you\.?$/i, 'Your name, so we know who the order is for.'],
    [/^-->\s*Digital Pickup options$/i, 'Delivery method'],
    [/^Choose how you.ll be picking up your order\.?$/i, 'Choose where you want to receive your items.'],
    [/^Pickup method$/i, 'Delivery method'],
    [/^Select your preferred pickup method\.?$/i, 'Choose where you want to receive your order.'],
    [/^Subscribe For Updates and Exclusive Bundles!?$/i, 'Send me exclusive deals & new bundles'],
    [/^I agree with$/i, 'I agree to the'],
    [/^Next$/, 'Next steps'],
    [/^-->\s*/, '']
  ];
  function cleanText(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (node) {
      var raw = node.nodeValue; if (!raw || !raw.trim()) return;
      var t = raw.replace(/​/g, '').trim(), out = t;
      out = out.replace(/^\|\s*/, '');
      for (var i = 0; i < REWRITE.length; i++) { if (REWRITE[i][0].test(out)) { out = out.replace(REWRITE[i][0], REWRITE[i][1]); if (i < REWRITE.length - 1) break; } }
      if (out !== t) node.nodeValue = raw.replace(raw.replace(/^\s+|\s+$/g, ''), out);
    });
  }

  /* progress bar */
  function progress(cart) {
    var idx = stepIndex(), el = $('.mfc-progress');
    var labels = ['Cart', 'Details', 'Delivery', 'Payment'];
    var nx = el && el.nextElementSibling; if (nx && nx.classList.contains('mfc-trust')) nx = nx.nextElementSibling;
    if (!el || nx !== cart) { if (el) el.remove(); var ot = $('.mfc-trust'); if (ot) ot.remove(); el = document.createElement('div'); el.className = 'mfc-progress'; cart.parentNode.insertBefore(el, cart); }
    if (el.getAttribute('data-i') === String(idx)) return;
    el.setAttribute('data-i', idx);
    el.innerHTML = labels.map(function (l, i) {
      var n = i + 1, cls = n < idx ? 'done' : n === idx ? 'on' : '';
      return (i ? '<span class="mfc-ln' + (n <= idx ? ' done' : '') + '"></span>' : '') + '<span class="mfc-st ' + cls + '"><i>' + (n < idx ? '✓' : n) + '</i><span>' + l + '</span></span>';
    }).join('');
  }

  /* numbered steps: 1 email, 2 Instagram/Discord, 3 agree box. The next one to do pulses and its box glows; done ones turn into a tick */
  var NUMS = [[/^Email for order updates$/i, 'text'], [/^Instagram or Discord username$/i, 'text'], [/^I agree to the\b/i, 'checkbox']];
  function deepest(root, re) {
    var hit = null;
    $$('label, div, span, p, legend, h3, h4', root).forEach(function (x) {
      if (x.closest('.mfc-num')) return;
      var tx = (x.textContent || '').replace(/^\s*[1-3✓]\s*/, '').trim();
      if (!re.test(tx)) return;
      if (!hit || hit.contains(x)) hit = x;
    });
    return hit;
  }
  function inputFor(el, kind) {
    var p = el, i = 0, inp = null;
    if (kind === 'checkbox') { for (; p && i < 5 && !inp; i++, p = p.parentElement) inp = p.querySelector('input[type=checkbox]'); return inp; }
    var all = $$('input:not([type=hidden]):not([type=checkbox]):not([type=radio]), textarea');
    for (var k = 0; k < all.length; k++) if (el.compareDocumentPosition(all[k]) & Node.DOCUMENT_POSITION_FOLLOWING) return all[k];
    return null;
  }
  function numbers(cart) {
    var nextSet = false;
    NUMS.forEach(function (d, i) {
      var el = deepest(cart, d[0]); if (!el) return;
      var b = el.querySelector(':scope > .mfc-num');
      if (!b) { b = document.createElement('i'); b.className = 'mfc-num'; b.setAttribute('aria-hidden', 'true'); el.insertBefore(b, el.firstChild); el.classList.add('mfc-numd'); }
      var inp = inputFor(el, d[1]), v = inp ? (d[1] === 'checkbox' ? inp.checked : String(inp.value || '').trim()) : false;
      var done = d[1] === 'checkbox' ? !!v : (i === 0 ? /.+@.+\..+/.test(v) : v.length > 1);
      var isNext = !done && !nextSet; if (isNext) nextSet = true;
      var txt = done ? '✓' : String(i + 1); if (b.textContent !== txt) b.textContent = txt;
      b.classList.toggle('ok', done); b.classList.toggle('next', isNext);
      if (inp) inp.classList.toggle('mfc-next-in', isNext && d[1] !== 'checkbox');
    });
  }
  document.addEventListener('input', function (e) { if (H.classList.contains('mfc-on') && e.target.closest && e.target.closest('.ec-cart')) { var c = e.target.closest('.ec-cart'); try { numbers(c); } catch (x) {} } }, true);
  document.addEventListener('change', function (e) { if (H.classList.contains('mfc-on') && e.target.closest && e.target.closest('.ec-cart')) { var c = e.target.closest('.ec-cart'); try { numbers(c); } catch (x) {} } }, true);

  /* trust strip: one slim row right under the Cart / Details / Delivery / Payment steps */
  function trust(cart) {
    var pr = $('.mfc-progress'); if (!pr) return;
    var old = $$('.mfc-trust').filter(function (x) { return x.previousElementSibling !== pr; }); old.forEach(function (x) { x.remove(); });
    if (pr.nextElementSibling && pr.nextElementSibling.classList.contains('mfc-trust')) return;
    var t = document.createElement('div'); t.className = 'mfc-trust mfc-trust-top';
    t.innerHTML = CFG.trust.map(function (x) { return '<span>' + CHECK + x + '</span>'; }).join('');
    pr.parentNode.insertBefore(t, pr.nextSibling);
  }

  /* currency: follow the currency converter shown in the total */
  function fx() {
    var base = $('.ec-cart-summary__total'), conv = $('.ec-cart-summary__price.InApp_currency_converter_CART');
    var num = function (s) { s = (s || '').replace(/\([^)]*\)/g, '').replace(/[^\d.,]/g, ''); if (/,\d{2}$/.test(s)) s = s.replace(/\./g, '').replace(',', '.'); else s = s.replace(/,/g, ''); return parseFloat(s); };
    if (base && conv && conv.offsetParent !== null) {
      var b = num(base.firstChild ? base.firstChild.textContent : base.textContent), c = num(conv.textContent);
      var sym = (conv.textContent.match(/[^\d\s.,]+/) || ['£'])[0];
      if (b > 0 && c > 0) return { rate: c / b, sym: sym, total: conv.textContent.trim() };
    }
    var bt = base ? (base.firstChild ? base.firstChild.textContent : base.textContent).trim() : '';
    return { rate: 1, sym: '£', total: bt };
  }

  /* basket-based add-ons: the bigger the basket, the bigger the offer */
  var IMG = 'https://d2j6dbq0eux0bg.cloudfront.net/images/71178600/products/';
  var TIERS = [
    { min: 0,   offers: [ { id: 869044308, name: 'x50 Bot Trades', price: 10, img: '869044308/6528425765.jpg' }, { id: 869011220, name: '50K Coins', price: 7, img: '869011220/6301008540.jpg' }, { id: 869044315, name: '5K LTM Points', price: 5, img: '869044315/6528043203.jpg' } ] },
    { min: 25,  offers: [ { id: 869044309, name: 'x100 Bot Trades', price: 15, img: '869044309/6528436257.jpg' }, { id: 869023422, name: '250K Coins', price: 14, img: '869023422/6301009219.jpg' }, { id: 869044316, name: '12.5K LTM Points', price: 10, img: '869044316/6528043221.jpg' } ] },
    { min: 60,  offers: [ { id: 869029427, name: 'x250 Bot Trades', price: 20, img: '869029427/6528425783.jpg' }, { id: 869023424, name: '1M Coins', price: 22, img: '869023424/6301019041.jpg' }, { id: 869054759, name: '50K LTM Points', price: 17.5, img: '869054759/6528043239.jpg' } ] },
    { min: 120, offers: [ { id: 869044312, name: 'x500 Bot Trades', price: 30, img: '869044312/6528425795.jpg' }, { id: 869023426, name: '5M Coins', price: 35, img: '869023426/6301013722.jpg' }, { id: 869054761, name: '150K LTM Points', price: 30, img: '869054761/6528031483.jpg' } ] }
  ];
  var addonBusy = false, cartInfo = null;
  function refreshCartIds() {
    try { Ecwid.Cart.get(function (c) { setCart(c); queue(); }); } catch (e) {}
  }
  function setCart(c) {
    var items = (c && c.items) || [], sub = 0, ids = [];
    items.forEach(function (i) { var p = i.product || {}; ids.push(p.id); if (p.price > 0) sub += p.price * (i.quantity || 1); });
    cartInfo = { ids: ids, sub: sub };
  }
  function pickOffers() {
    var tier = TIERS[0];
    TIERS.forEach(function (t) { if (cartInfo.sub >= t.min) tier = t; });
    return tier.offers.filter(function (o) { return cartInfo.ids.indexOf(o.id) === -1; }).slice(0, 2);
  }
  var ADDON_OPTS = { '--> Super Savers:': 'No Thanks!' };
  function addon(cart) {
    var prods = $('.ec-cart__products', cart), box = $('.mfc-upsell', cart);
    var offers = (stepIndex() === 1 && prods && cartInfo && cartInfo.sub > 0) ? pickOffers() : [];
    if (!offers.length) { if (box && !addonBusy) box.remove(); return; }
    var key = offers.map(function (o) { return o.id; }).join(','), f = fx();
    if (box && box.getAttribute('data-k') === key + f.sym) return;
    if (!box) { box = document.createElement('div'); box.className = 'mfc-upsell'; prods.parentNode.insertBefore(box, prods.nextSibling); }
    box.setAttribute('data-k', key + f.sym);
    box.innerHTML = '<div class="mfc-uh">Add to your order</div>' + offers.map(function (o) {
      return '<div class="mfc-uo" data-id="' + o.id + '"><img alt="" loading="lazy" src="' + IMG + o.img + '"><div class="mfc-ut"><b></b><small>' + f.sym + (o.price * f.rate).toFixed(2) + ' • same-day delivery</small></div><button type="button">+ Add</button></div>';
    }).join('');
    $$('.mfc-uo', box).forEach(function (row, i) {
      row.querySelector('b').textContent = offers[i].name;
      row.querySelector('button').addEventListener('click', function () {
        var btn = this, id = offers[i].id; addonBusy = true; btn.disabled = true; btn.textContent = 'Adding…';
        var fail = function () { addonBusy = false; btn.disabled = false; btn.textContent = '+ Add'; try { Ecwid.openPage('product', { id: id }); } catch (e) {} };
        try {
          // every add-on product has a required "Super Savers" choice; send "No Thanks!" so the add goes through
          Ecwid.Cart.addProduct({ id: id, quantity: 1, options: ADDON_OPTS, callback: function (ok, p, c) {
            var inCart = c && c.items && c.items.some(function (it) { return it.product && it.product.id === id; });
            if (ok && inCart) { addonBusy = false; btn.textContent = 'Added ✓'; refreshCartIds(); } else fail();
          } });
        } catch (e) { fail(); }
      });
    });
  }

  /* show all items instead of the collapsed "2 items" row */
  var expanded = false;
  function expand(cart) {
    if (expanded || stepIndex() !== 1) return;
    var items = $$('.ec-cart-item:not(.ec-cart-item--summary)', cart);
    var hidden = items.length && items.every(function (i) { return i.offsetHeight === 0; });
    var toggle = $('.ec-cart-item-sum--items .form-control', cart);
    if (hidden && toggle) { expanded = true; toggle.click(); }
  }

  /* fields: helper text + live email check */
  function fields(cart) {
    var title = $('.ec-form__title', cart);
    $$('.ec-form__cell', cart).forEach(function (cell) {
      var inp = $('input[name="jphvajj"]', cell); if (!inp || $('.mfc-help', cell)) return;
      var h = document.createElement('span'); h.className = 'mfc-help'; h.textContent = 'So we can deliver your items fast. e.g. @yourname or Discord name';
      var t = $('.ec-form__title', cell); if (t) t.parentNode.insertBefore(h, t.nextSibling);
      inp.setAttribute('autocapitalize', 'off'); inp.setAttribute('autocorrect', 'off'); inp.setAttribute('spellcheck', 'false');
    });
    var em = $('#ec-cart-email-input', cart);
    if (em && !em.__mfc) {
      em.__mfc = true;
      var box = em.closest('.form-control');
      var check = function (final) {
        var v = em.value.trim(), ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
        box.classList.toggle('mfc-valid', ok);
        box.classList.toggle('mfc-invalid', !!(final && v && !ok));
        var err = box.parentNode.querySelector('.mfc-err');
        if (final && v && !ok) { if (!err) { err = document.createElement('span'); err.className = 'mfc-err'; box.parentNode.appendChild(err); } err.textContent = 'Check your email. It looks incomplete.'; }
        else if (err) err.remove();
      };
      em.__mfcCheck = check;
      em.addEventListener('input', function () { check(false); });
      em.addEventListener('blur', function () { check(true); });
      check(false);
    }
    if (em && em.__mfcCheck) em.__mfcCheck(false);
    var nm = $('#ec-full-name', cart); if (nm) nm.setAttribute('autocapitalize', 'words');
  }

  function tidy(cart) {
    $$('.ec-radiogroup__text', cart).forEach(function (t) { t.classList.toggle('mfc-empty', !t.textContent.trim() && !t.querySelector('img')); });
  }

  /* express pay first, with an "or" divider */
  function express(cart) {
    var wrap = $('.ec-cart__buttons > div', cart); if (!wrap) return;
    var stripe = $('.ec-cart__button--stripe-express', wrap);
    if (stripe && stripe.parentNode !== wrap && stripe.parentNode.parentNode === wrap) stripe.parentNode.classList.add('mfc-express');
    var hasExpress = stripe && stripe.offsetHeight > 20;
    var or = $('.mfc-or', wrap);
    if (hasExpress && !or) { or = document.createElement('div'); or.className = 'mfc-or'; or.textContent = 'or pay by card'; wrap.appendChild(or); }
    if (!hasExpress && or) or.remove();
  }

  /* sticky total + checkout bar on phones (cart step only) */
  var bar, io, target;
  function sticky(cart) {
    var on = stepIndex() === 1;
    H.classList.toggle('mfc-cart', on && isCheckout());
    if (!bar) {
      bar = document.createElement('div'); bar.className = 'mfc-sticky';
      bar.innerHTML = '<div class="mfc-sl"><small>Order total</small><b></b></div><button type="button">Checkout</button>';
      bar.querySelector('button').addEventListener('click', function () {
        var em = $('#ec-cart-email-input'), agree = $('#form-control__checkbox--agree'), user = $('input[name="jphvajj"]');
        var first = (em && !em.value.trim() && em) || (user && !user.value.trim() && user);
        var dest = first || (agree && !agree.checked && agree) || $('.ec-cart__buttons');
        if (!dest) return;
        dest.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (first) setTimeout(function () { try { first.focus({ preventScroll: true }); } catch (e) {} }, 450);
      });
      document.body.appendChild(bar);
    }
    bar.querySelector('b').textContent = fx().total;
    var btns = $('.ec-cart__buttons', cart);
    if (btns !== target) {
      target = btns; if (io) io.disconnect();
      if (btns && 'IntersectionObserver' in window) {
        io = new IntersectionObserver(function (es) { visible = es[0].isIntersecting; paint(); });
        io.observe(btns);
      }
    }
    paint();
  }
  var visible = false;
  function paint() {
    if (!bar) return;
    var y = window.scrollY, was = bar.classList.contains('on');
    var show = H.classList.contains('mfc-cart') && !visible && (was ? y > 60 : y > 160);
    clearTimeout(hideT);
    if (show === was) return;
    if (show) { bar.classList.add('on'); H.classList.add('mfc-bar-on'); }
    /* hide after a short pause, so a quick scroll past the real buttons does not make it flicker */
    else hideT = setTimeout(function () { bar.classList.remove('on'); H.classList.remove('mfc-bar-on'); }, 180);
  }
  var hideT = 0;
  window.addEventListener('scroll', paint, { passive: true });


  /* ---------------- delivery methods ---------------- */
  var ICO = {
    discord: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.3 4.4A19.6 19.6 0 0 0 15.4 3l-.6 1.3a18 18 0 0 0-5.6 0L8.6 3a19.5 19.5 0 0 0-4.9 1.4C.6 9 -.3 13.5.2 18a19.7 19.7 0 0 0 6 3l1.3-2a12.7 12.7 0 0 1-2-1l.5-.4a14 14 0 0 0 12 0l.5.4c-.6.4-1.3.7-2 1l1.3 2a19.6 19.6 0 0 0 6-3c.5-5.2-.9-9.7-3.5-13.6zM8.3 15.3c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.4c0 1.3-.9 2.4-2.1 2.4zm7.4 0c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.4c0 1.3-.9 2.4-2.1 2.4z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3z"/></svg>',
    sms: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C6.5 3 2 6.6 2 11.1c0 2.5 1.4 4.8 3.7 6.3L5 21l4-2.2c1 .3 2 .4 3 .4 5.5 0 10-3.6 10-8.1S17.5 3 12 3z"/></svg>'
  };
  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var ORDER_STEP = 'Find your <b>order number</b> in your confirmation email (e.g. <b>#4HYRA</b>).';
  var METHODS = {
    discord: { t: 'Discord pickup', c1: '#5865F2', c2: '#9aa4ff', rec: true,
      steps: [ORDER_STEP, 'Join our Discord server, <b>MadFUT Store 27</b>.', 'Go to <b>#tickets</b> and open a <b>Shop</b> ticket.', 'Send your order number and our staff will deliver it.'],
      cta: 'Join our Discord', href: 'https://discord.gg/Gkxj2jzgsv' },
    instagram: { t: 'Instagram pickup', c1: '#d6249f', c2: '#fd5949',
      steps: [ORDER_STEP, 'Message our official account, <b>@madfutstore27</b>.', 'Send your order number and our staff will deliver it.'],
      cta: 'Message @madfutstore27', href: 'https://ig.me/m/madfutstore27' },
    whatsapp: { t: 'WhatsApp pickup', c1: '#25D366', c2: '#9bf0b8',
      steps: [ORDER_STEP, 'Message us on WhatsApp at <b>+353 89 947 9063</b>.', 'Send your order number and our staff will deliver it.'],
      cta: 'WhatsApp +353 89 947 9063', href: 'https://wa.me/353899479063' },
    sms: { t: 'SMS pickup', c1: '#0a84ff', c2: '#5ac8fa',
      steps: [ORDER_STEP, 'Text your order number to <b>+353 89 947 9063</b>.', 'Our staff will reply and deliver your order.'],
      cta: 'Text +353 89 947 9063', href: 'sms:+353899479063' }
  };
  function methodOf(item) {
    var t = (item.querySelector('.ec-radiogroup__title') || item).textContent.toLowerCase();
    if (/discord/.test(t)) return 'discord'; if (/instagram/.test(t)) return 'instagram';
    if (/whatsapp/.test(t)) return 'whatsapp'; if (/\bsms\b|text us/.test(t)) return 'sms'; return '';
  }
  function delivery(cart) {
    var step = $('.ec-cart-step--current', cart);
    var items = step ? $$('.ec-radiogroup__item', step) : [];
    var any = false, picked = '';
    items.forEach(function (it) {
      var m = methodOf(it); if (!m || !it.querySelector('input[name="delivery-shipping-option"]')) return;
      any = true;
      var title = it.querySelector('.ec-radiogroup__title');
      if (title && !title.querySelector('.mfc-dm-ico')) {
        var ic = document.createElement('span'); ic.className = 'mfc-dm-ico mfc-dm-' + m; ic.innerHTML = ICO[m];
        title.insertBefore(ic, title.firstChild);
        if (METHODS[m].rec) { var r = document.createElement('span'); r.className = 'mfc-rec'; r.textContent = 'Recommended'; title.appendChild(r); }
      }
      it.classList.add('mfc-dm-row-' + m);
      var inp = it.querySelector('input'); if (inp && inp.checked) picked = m;
    });
    var desc = step && $('.ec-cart-step__section--description', step);
    if (!any || !desc) return;
    var card = $('.mfc-dc', desc);
    if (!picked) { desc.classList.remove('mfc-dc-on'); if (card) card.remove(); return; }
    if (card && card.getAttribute('data-m') === picked) { desc.classList.add('mfc-dc-on'); return; }
    if (card) card.remove();
    var M = METHODS[picked];
    card = document.createElement('div'); card.className = 'mfc-dc mfc-dm-' + picked; card.setAttribute('data-m', picked);
    card.style.setProperty('--c1', M.c1); card.style.setProperty('--c2', M.c2);
    card.innerHTML = '<div class="mfc-dc-in"><div class="mfc-dc-h"><span class="mfc-dm-ico mfc-dm-' + picked + '">' + ICO[picked] + '</span><div><div class="mfc-dc-t">' + M.t + '</div><div class="mfc-dc-s"><span class="mfc-dc-p">⚡ Less than 5 minutes</span>' + (M.rec ? '<span class="mfc-dc-p gold">★ Recommended</span>' : '') + '</div></div></div>' +
      '<ol>' + M.steps.map(function (x, i) { return '<li><span>' + (i + 1) + '</span><span>' + x + '</span></li>'; }).join('') + '</ol>' +
      '<a class="mfc-dc-cta mfc-dm-' + picked + '" href="' + M.href + '"' + (/^https/.test(M.href) ? ' target="_blank" rel="noopener"' : '') + '>' + ICO[picked] + '<span>' + M.cta + '</span>' + ARROW + '</a>' +
      '<p class="mfc-dc-n">You can open this link now or after you pay.</p></div>';
    desc.appendChild(card); desc.classList.add('mfc-dc-on');
  }

  /* ---------------- main loop ---------------- */
  var queued = false;
  var ready = false; // never touch the page until Ecwid has finished building it
  function run() {
    queued = false;
    if (!ready) return;
    var on = isCheckout(), cart = $('.ec-cart');
    H.classList.toggle('mfc-on', on && !!cart);
    if (!on || !cart) { H.classList.toggle('mfc-cart', false); if (bar) bar.classList.toggle('on', false); return; }
    if (mo) mo.disconnect();
    try {
      cleanText(cart); var foot = $('.ec-footer'); if (foot) cleanText(foot); progress(cart); trust(cart); fields(cart); try { numbers(cart); } catch (e) {} tidy(cart); express(cart); expand(cart); addon(cart); sticky(cart); delivery(cart);
    } catch (e) { if (window.console) console.warn('[mfc]', e); }
    if (mo) mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  function queue() { if (!queued) { queued = true; (window.requestAnimationFrame || setTimeout)(run); } }
  var mo = ('MutationObserver' in window) ? new MutationObserver(queue) : null;

  function hook(n) {
    if (window.Ecwid && Ecwid.OnPageLoaded && Ecwid.OnPageLoaded.add) {
      Ecwid.OnPageLoaded.add(function (p) { pageType = (p && p.type) || ''; expanded = false; refreshCartIds(); setTimeout(function () { ready = true; queue(); }, 120); });
      if (Ecwid.OnCartChanged && Ecwid.OnCartChanged.add) Ecwid.OnCartChanged.add(function (c) { setCart(c); queue(); });
    } else if (n < 60) setTimeout(function () { hook(n + 1); }, 250);
  }
  // backup start: once Ecwid's app has mounted (page fully built), it's safe to change things
  function settle(n) {
    if (ready) return;
    var host = document.getElementById('ecwid-products');
    if (host && host.__vue_app__) {
      setTimeout(function () { if (!ready) { ready = true; refreshCartIds(); queue(); } }, 400);
    } else if ((n || 0) < 120) setTimeout(function () { settle((n || 0) + 1); }, 300);
  }
  function start() { hook(0); settle(0); window.addEventListener('popstate', function () { if (!ready) settle(0); }); if (mo) mo.observe(document.body, { childList: true, subtree: true, characterData: true }); window.addEventListener('popstate', queue); }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();

})(window.__mfSI || setInterval);
} catch (e) { if (window.console) console.error("mf checkout.js", e); }

/* ==== votes.js ==== */
try {
(function (setInterval) {
/* MadFutShop codes page - "Worked for you?" votes v2
   Primary counter: countapi.mileshilliard.com (fast). Old counter (abacus) is still read and written
   as a backup. The page shows the highest number it has, and remembers the last count it saw,
   so a slow counter never leaves the count blank. */
(function () {
  if (window.__mfcVotes2) return; window.__mfcVotes2 = 1;
  var NEW = 'https://countapi.mileshilliard.com/api/v1/', OLD = 'https://abacus.jasoncameron.dev/', NS = 'madfutshop.com';
  var Q = 'Worked for you?';
  function get(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { if (v) window.localStorage.setItem(k, v); else window.localStorage.removeItem(k); } catch (e) {} }
  function req(url, ms, cb) {
    var done = false, c = ('AbortController' in window) ? new AbortController() : null;
    var t = setTimeout(function () { if (!done) { done = true; if (c) c.abort(); cb(null); } }, ms);
    try {
      fetch(url, c ? { signal: c.signal } : {}).then(function (r) { return r.status === 404 ? { value: 0 } : (r.ok ? r.json() : null); })
        .then(function (d) { if (done) return; done = true; clearTimeout(t); cb(d && typeof d.value === 'number' ? d.value : null); },
              function () { if (done) return; done = true; clearTimeout(t); cb(null); });
    } catch (e) { done = true; clearTimeout(t); cb(null); }
  }
  function newKey(code) { return 'madfutshop_up_' + String(code).replace(/[^A-Za-z0-9_-]/g, ''); }

  function build(root) {
    [].forEach.call(root.querySelectorAll('.mfc-vote'), function (r) { r.parentNode.removeChild(r); });
    [].forEach.call(root.querySelectorAll('.mfc-code'), function (cb) {
      var code = cb.getAttribute('data-c'); if (!code) return;
      var key = 'mfcv_' + code, ck = 'mfcvc_' + code, nk = 'mfcvn_' + code, ak = 'up_' + code;
      var row = document.createElement('div'); row.className = 'mfc-vote';
      var lw = document.createElement('div');
      var q = document.createElement('span'); q.className = 'mfc-vq'; q.textContent = Q;
      var tl = document.createElement('span'); tl.className = 'mfc-vt';
      lw.appendChild(q); lw.appendChild(tl);
      var bx = document.createElement('div'); bx.className = 'mfc-vb';
      var up = document.createElement('button'); up.type = 'button'; up.className = 'mfc-vbtn up'; up.setAttribute('aria-label', 'It worked');
      var ui = document.createElement('span'); ui.textContent = '👍'; var un = document.createElement('span'); un.className = 'mfc-vn';
      up.appendChild(ui); up.appendChild(un);
      var dn = document.createElement('button'); dn.type = 'button'; dn.className = 'mfc-vbtn dn'; dn.textContent = '👎'; dn.setAttribute('aria-label', 'It did not work');
      bx.appendChild(up); bx.appendChild(dn); row.appendChild(lw); row.appendChild(bx);

      var count = parseInt(get(nk), 10) || 0;
      function seen(x) { if (x !== null && x > count) { count = x; put(nk, String(count)); paint(); } }
      function paint() {
        if (count > 0) { un.textContent = String(count); tl.textContent = count + (count === 1 ? ' player says' : ' players say') + ' it worked'; }
        else { un.textContent = ''; tl.textContent = ''; }
      }
      function show(v) {
        up.classList.toggle('on', v === 'up'); dn.classList.toggle('on', v === 'dn'); row.classList.toggle('done', !!v);
        q.textContent = v === 'up' ? 'Nice! Enjoy the pack 🎉' : (v === 'dn' ? 'Thanks! Try a backup code' : Q);
      }
      function vote(v) {
        var cur = get(key), nv = cur === v ? '' : v; put(key, nv); show(nv);
        if (nv === 'up' && !get(ck)) {
          put(ck, '1'); count += 1; put(nk, String(count)); paint();
          req(NEW + 'hit/' + newKey(code), 8000, seen);
          req(OLD + 'hit/' + NS + '/' + ak, 30000, function () {});
        }
      }
      up.addEventListener('click', function (e) { e.stopPropagation(); vote('up'); });
      dn.addEventListener('click', function (e) { e.stopPropagation(); vote('dn'); });
      show(get(key)); paint();
      cb.parentNode.insertBefore(row, cb.nextSibling);
      req(NEW + 'get/' + newKey(code), 8000, seen);
      req(OLD + 'get/' + NS + '/' + ak, 30000, seen);
    });
  }

  var n = 0;
  function go() {
    var root = document.getElementById('mfc');
    if (!root || !root.dataset.ready || !root.querySelector('.mfc-code')) { if (n++ < 300) setTimeout(go, 100); return; }
    if (root.dataset.vote2) return;
    root.dataset.vote = '1'; root.dataset.vote2 = '1';
    build(root);
    // the old inline vote script may still add its rows a moment later; clean them up
    var tries = 0, iv = setInterval(function () {
      var rows = root.querySelectorAll('.mfc-vote');
      if (rows.length > root.querySelectorAll('.mfc-code').length) build(root);
      if (++tries > 20) clearInterval(iv);
    }, 250);
  }
  function boot() { n = 0; go(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  // Ecwid pages change without reloads
  var last = location.pathname;
  setInterval(function () { if (location.pathname !== last) { last = location.pathname; boot(); } }, 700);
})();

})(window.__mfSI || setInterval);
} catch (e) { if (window.console) console.error("mf votes.js", e); }

/* ==== menu.js ==== */
try {
(function (setInterval) {
/* MadFutShop menu + header upgrade v2 (LIVE)
   Turn preview on:  madfutshop.com/?menupreview=1   off: ?menupreview=0
   When PREVIEW_ONLY is false every visitor gets it. */
(function () {
  if (window.__mfmLoaded) return; window.__mfmLoaded = 1;
  var PREVIEW_ONLY = false;
  try {
    var qp = location.search.match(/[?&]menupreview=([01])/);
    if (qp) localStorage.setItem('mfm_preview', qp[1]);
    if (PREVIEW_ONLY && localStorage.getItem('mfm_preview') !== '1') return;
  } catch (e) { if (PREVIEW_ONLY) return; }

  var IMG = 'https://d2j6dbq0eux0bg.cloudfront.net/images/71178600/categories/';
  var CATS = [
    ['Season Passes', '/products/MadFut-Season-Passes-c157174016', '157174016/6523308197.png'],
    ['Packs', '/products/Madfut-27-Packs-c157166539', '157166539/6523448857.png'],
    ['Cards & Coins', '/products/Madfut-27-Cards-Coins-c156985151', '156985151/6523475003.png'],
    ['Unlimited', '/products/MadFut-Unlimited-c175792828', '175792828/6523480253.png'],
    ['Bundles', '/products/Madfut-Bundles-c158077046', '158077046/6523475008.png'],
    ['Bot Trades', '/products/Madfut-27-Bot-Trades-c162414845', '162414845/6523480269.png'],
    ['Other MadFut', '/products/Other-MadFut-Products-c156984706', '156984706/6523483509.png'],
    ['Other FUT Games', '/products/Other-FUT-Games-c176165593', '176165593/6523483513.png']
  ];
  var PIC = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@7ff3632/menu/';
  var CURS = [['GBP', 'GB', 'British Pound'], ['EUR', 'EU', 'Euro'], ['USD', 'US', 'US Dollar'], ['CAD', 'CA', 'Canadian Dollar'], ['AUD', 'AU', 'Australian Dollar'], ['SEK', 'SE', 'Swedish Krona'], ['NOK', 'NO', 'Norwegian Krone'], ['PLN', 'PL', 'Polish Zloty']];

  function svg(p, w) { return '<svg viewBox="0 0 24 24" width="' + (w || 20) + '" height="' + (w || 20) + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
  var I = {
    x: svg('<path d="M18 6 6 18M6 6l12 12"/>', 22),
    search: svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>', 18),
    chev: svg('<path d="m9 6 6 6-6 6"/>', 16),
    down: svg('<path d="m6 9 6 6 6-6"/>', 14),
    home: svg('<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v10h14V10"/>'),
    codes: svg('<rect x="3" y="7" width="18" height="10" rx="2"/><path d="M7 12h.01M11 12h6"/>'),
    wheel: svg('<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4"/>'),
    game: svg('<rect x="2" y="7" width="20" height="11" rx="4"/><path d="M7 11v3M5.5 12.5h3M15 12h.01M18 13.5h.01"/>'),
    sbc: svg('<path d="M9 3h6v4a3 3 0 0 1-6 0zM7 5H4v2a4 4 0 0 0 4 4M17 5h3v2a4 4 0 0 1-4 4M12 10v5M8 21h8M10 15h4l1 6H9z"/>'),
    evo: svg('<path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.6 7.1 18.2l.9-5.5-4-3.9 5.5-.8z"/>'),
    info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),
    truck: svg('<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>'),
    star: svg('<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>'),
    mail: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
    user: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
    chat: svg('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12z"/>'),
    bag: svg('<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/>', 18),
    check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 14)
  };
  var BRAND = {
    ig: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/></svg>',
    wa: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3z"/></svg>',
    dc: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M20.3 4.4A19.6 19.6 0 0 0 15.4 3l-.6 1.3a18 18 0 0 0-5.6 0L8.6 3a19.5 19.5 0 0 0-4.9 1.4C.6 9-.3 13.5.2 18a19.7 19.7 0 0 0 6 3l1.3-2a12.7 12.7 0 0 1-2-1l.5-.4a14 14 0 0 0 12 0l.5.4c-.6.4-1.3.7-2 1l1.3 2a19.6 19.6 0 0 0 6-3c.5-5.2-.9-9.7-3.5-13.6zM8.3 15.3c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.4c0 1.3-.9 2.4-2.1 2.4zm7.4 0c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.4c0 1.3-.9 2.4-2.1 2.4z"/></svg>'
  };

  var css = `
:root { --mfm-ink: #0f0b24; --mfm-ink2: #1b1442; --mfm-line: rgba(255,255,255,.08); --mfm-soft: rgba(255,255,255,.06); --mfm-txt: #f4f2ff; --mfm-mut: #a9a3cf; --mfm-g1: #ffcc4d; --mfm-g2: #ff9f1a; --mfm-p: #8b5cf6; }
html.mfm-open, html.mfm-open body { overflow: hidden !important; }
html.mfm-open #mfs-btn, html.mfm-open #mfq, html.mfm-open .mfc-sticky { opacity: 0 !important; pointer-events: none !important; }
#mfm-bg { position: fixed; inset: 0; z-index: 2147483600; background: rgba(8,5,22,.55); -webkit-backdrop-filter: blur(6px) saturate(120%); backdrop-filter: blur(6px) saturate(120%); opacity: 0; pointer-events: none; transition: opacity .3s ease; }
#mfm { position: fixed; top: 0; left: 0; bottom: 0; z-index: 2147483601; width: min(420px, 90vw); display: flex; flex-direction: column; color: var(--mfm-txt); background: radial-gradient(120% 50% at 0% 0%, rgba(139,92,246,.28), transparent 60%), radial-gradient(90% 40% at 100% 100%, rgba(255,159,26,.12), transparent 60%), linear-gradient(180deg, #160f36 0%, var(--mfm-ink) 100%); box-shadow: 30px 0 80px -20px rgba(0,0,0,.6); transform: translateX(-104%); transition: transform .42s cubic-bezier(.22,1,.36,1); font-family: inherit; -webkit-font-smoothing: antialiased; border-right: 1px solid var(--mfm-line); }
html.mfm-open #mfm { transform: none; }
html.mfm-open #mfm-bg { opacity: 1; pointer-events: auto; }
#mfm * { box-sizing: border-box; }
#mfm a { color: inherit; text-decoration: none; -webkit-tap-highlight-color: transparent; }
#mfm button { font: inherit; color: inherit; -webkit-tap-highlight-color: transparent; }
#mfm .mfm-top { display: flex; align-items: center; gap: 12px; padding: max(16px, env(safe-area-inset-top)) 18px 12px; }
#mfm .mfm-logo { width: 42px; height: 42px; border-radius: 50%; object-fit: cover; box-shadow: 0 0 0 2px rgba(255,255,255,.12), 0 6px 18px -6px rgba(139,92,246,.8); }
#mfm .mfm-brand { flex: 1; min-width: 0; }
#mfm .mfm-brand b { display: block; font-size: 17px; font-weight: 700; letter-spacing: .01em; }
#mfm .mfm-brand small { display: block; font-size: 12px; color: var(--mfm-mut); margin-top: 1px; }
#mfm .mfm-close { width: 42px; height: 42px; border-radius: 12px; border: 1px solid var(--mfm-line); background: var(--mfm-soft); display: grid; place-items: center; cursor: pointer; transition: background .2s, transform .2s; }
#mfm .mfm-close:hover { background: rgba(255,255,255,.12); transform: rotate(90deg); }
#mfm .mfm-scroll { flex: 1; overflow-y: auto; overscroll-behavior: contain; padding: 4px 18px 24px; -webkit-overflow-scrolling: touch; scrollbar-width: thin; scrollbar-color: rgba(255,255,255,.15) transparent; }
#mfm .mfm-search { position: relative; margin: 4px 0 14px; }
#mfm .mfm-search input { width: 100%; height: 46px; border-radius: 14px; border: 1px solid var(--mfm-line); background: rgba(255,255,255,.07); color: var(--mfm-txt); padding: 0 14px 0 42px; font: inherit; font-size: 15px; outline: none; transition: border-color .2s, background .2s, box-shadow .2s; -webkit-appearance: none; }
#mfm .mfm-search input::placeholder { color: var(--mfm-mut); }
#mfm .mfm-search input:focus { border-color: rgba(139,92,246,.7); background: rgba(255,255,255,.1); box-shadow: 0 0 0 4px rgba(139,92,246,.18); }
#mfm .mfm-search span { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: var(--mfm-mut); display: flex; }
#mfm .mfm-cta { display: flex; align-items: center; justify-content: center; gap: 8px; height: 50px; border-radius: 14px; background: linear-gradient(135deg, var(--mfm-g1), var(--mfm-g2)); color: #2a1a00 !important; font-weight: 700; font-size: 16px; box-shadow: 0 10px 26px -10px rgba(255,159,26,.75); transition: transform .15s, box-shadow .15s; }
#mfm .mfm-cta:hover { transform: translateY(-1px); box-shadow: 0 14px 30px -10px rgba(255,159,26,.85); }
#mfm .mfm-trust { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px 12px; margin: 10px 0 4px; font-size: 12px; color: var(--mfm-mut); }
#mfm .mfm-trust span { display: inline-flex; align-items: center; gap: 4px; }
#mfm .mfm-trust svg { color: #4ade80; }
#mfm .mfm-h { display: flex; align-items: center; justify-content: space-between; margin: 22px 2px 10px; font-size: 11.5px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--mfm-mut); }
#mfm .mfm-h a { font-size: 12px; letter-spacing: 0; text-transform: none; color: var(--mfm-g1); font-weight: 600; }
#mfm .mfm-cats { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
#mfm .mfm-cat { display: flex; align-items: center; gap: 10px; padding: 8px; border-radius: 14px; background: var(--mfm-soft); border: 1px solid var(--mfm-line); min-width: 0; transition: background .2s, border-color .2s, transform .2s; }
#mfm .mfm-cat:hover, #mfm .mfm-row:hover { background: rgba(255,255,255,.1); border-color: rgba(255,255,255,.16); }
#mfm .mfm-cat:active, #mfm .mfm-row:active { transform: scale(.98); }
#mfm .mfm-cat img { width: 42px; height: 42px; border-radius: 10px; object-fit: cover; flex-shrink: 0; background: #241a52; }
#mfm .mfm-cat span { font-size: 13.5px; font-weight: 600; line-height: 1.2; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
#mfm .mfm-list { display: flex; flex-direction: column; gap: 6px; }
#mfm .mfm-row { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 56px; padding: 8px 12px 8px 8px; border-radius: 14px; background: var(--mfm-soft); border: 1px solid var(--mfm-line); text-align: left; cursor: pointer; transition: background .2s, border-color .2s, transform .2s; }
#mfm .mfm-ic { width: 38px; height: 38px; border-radius: 11px; display: grid; place-items: center; flex-shrink: 0; color: #fff; background: var(--c, #3a2d7a); box-shadow: 0 6px 14px -6px var(--c, #3a2d7a); }
#mfm .mfm-t { flex: 1; min-width: 0; }
#mfm .mfm-t b { display: block; font-size: 15px; font-weight: 600; }
#mfm .mfm-t small { display: block; font-size: 12px; color: var(--mfm-mut); margin-top: 1px; }
#mfm .mfm-row > svg:last-child { color: var(--mfm-mut); flex-shrink: 0; }
#mfm .mfm-tag { font-size: 10px; font-weight: 800; letter-spacing: .06em; padding: 3px 7px; border-radius: 999px; color: #2a1a00; background: linear-gradient(135deg, var(--mfm-g1), var(--mfm-g2)); flex-shrink: 0; }
#mfm .mfm-tag.live { color: #062b14; background: #4ade80; }
#mfm .mfm-help { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; height: 48px; margin-top: 10px; border-radius: 14px; border: 1px solid rgba(139,92,246,.45); background: rgba(139,92,246,.14); font-weight: 600; font-size: 15px; cursor: pointer; transition: background .2s; }
#mfm .mfm-help:hover { background: rgba(139,92,246,.24); }
#mfm .mfm-foot { padding: 14px 18px max(14px, env(safe-area-inset-bottom)); border-top: 1px solid var(--mfm-line); display: flex; align-items: center; gap: 10px; background: rgba(10,7,26,.55); }
#mfm .mfm-soc { display: flex; gap: 8px; flex: 1; }
#mfm .mfm-soc a { width: 42px; height: 42px; border-radius: 12px; display: grid; place-items: center; color: #fff; background: var(--b); box-shadow: 0 6px 16px -6px var(--g); transition: transform .2s, box-shadow .2s; }
#mfm .mfm-soc a:hover { transform: translateY(-2px); box-shadow: 0 10px 20px -6px var(--g); }
.mfm-ig { --b: radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285AEB 90%); --g: rgba(214,36,159,.6); }
.mfm-wa { --b: #25D366; --g: rgba(37,211,102,.6); }
.mfm-dc { --b: #5865F2; --g: rgba(88,101,242,.6); }
.mfm-em { --b: linear-gradient(135deg,#f472b6,#db2777); --g: rgba(219,39,119,.6); }
#mfm .mfm-soc .mfm-em svg { width: 22px; height: 22px; }
/* currency pill (header + menu) */
.mfm-cur { display: inline-flex; align-items: center; gap: 7px; height: 38px; padding: 0 12px 0 10px; border-radius: 999px; border: 1px solid rgba(20,16,43,.14); background: #fff; color: #14102b; font: inherit; font-size: 13.5px; font-weight: 700; letter-spacing: .02em; cursor: pointer; transition: border-color .2s, box-shadow .2s; white-space: nowrap; }
.mfm-cur:hover { border-color: rgba(20,16,43,.3); box-shadow: 0 4px 14px -6px rgba(20,16,43,.3); }
.mfm-cur .fflag { width: 20px !important; height: 14px !important; border-radius: 3px; flex: 0 0 20px !important; }
.mfm-cur svg { opacity: .6; }
#mfm .mfm-cur { background: rgba(255,255,255,.08); border-color: var(--mfm-line); color: var(--mfm-txt); height: 42px; }
#mfm .mfm-foot .mfm-cur { display: none !important; }
html.mfm-on .InApp_currency_converter_header_new { position: absolute !important; width: 1px !important; height: 1px !important; overflow: hidden !important; opacity: 0 !important; pointer-events: none !important; }
html.mfm-on .ins-header__icons { display: flex !important; align-items: center !important; gap: 6px; }
html.mfm-on .ins-header__right { display: flex !important; align-items: center !important; gap: 10px; }
html.mfm-on .ins-header__icon--cart { position: relative !important; }
.mfm-badge { position: absolute; top: 2px; right: 0; min-width: 18px; height: 18px; padding: 0 5px; border-radius: 999px; background: linear-gradient(135deg, #ffcc4d, #ff9f1a); color: #2a1a00; font-size: 11px; font-weight: 800; line-height: 18px; text-align: center; box-shadow: 0 0 0 2px #fff; pointer-events: none; transform: scale(0); transition: transform .25s cubic-bezier(.34,1.56,.64,1); }
.mfm-badge.on { transform: scale(1); }
/* currency sheet */
#mfm-cs { position: fixed; z-index: 2147483602; width: 280px; max-width: calc(100vw - 24px); padding: 8px; border-radius: 18px; background: #160f36; color: #f4f2ff; border: 1px solid rgba(255,255,255,.1); box-shadow: 0 24px 60px -16px rgba(0,0,0,.6); opacity: 0; transform: translateY(-6px) scale(.98); pointer-events: none; transition: opacity .2s, transform .2s; font-family: inherit; }
#mfm-cs.on { opacity: 1; transform: none; pointer-events: auto; }
#mfm-cs .h { padding: 8px 10px 6px; font-size: 11px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: #a9a3cf; }
#mfm-cs button { display: flex; align-items: center; gap: 10px; width: 100%; height: 44px; padding: 0 10px; border: 0; border-radius: 12px; background: transparent; color: inherit; font: inherit; font-size: 14px; text-align: left; cursor: pointer; }
#mfm-cs button:hover { background: rgba(255,255,255,.08); }
#mfm-cs button.sel { background: rgba(139,92,246,.22); }
#mfm-cs button b { width: 38px; font-weight: 700; }
#mfm-cs button .nm { flex: 1; color: #cfc8ff; }
#mfm-cs button .fflag { flex: 0 0 22px !important; }
#mfm-cs button > svg { color: #4ade80; }
#mfm-cs .fflag { width: 22px !important; height: 15px !important; border-radius: 3px; flex-shrink: 0; }
#mfm-cs .more { justify-content: center; margin-top: 4px; border-top: 1px solid rgba(255,255,255,.08); border-radius: 0 0 12px 12px; color: #ffcc4d; font-weight: 600; }
/* full currency list (app modal) dark */
html.mfm-on .InApp_currency_converter_modal { background: rgba(8,5,22,.7) !important; -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); }
html.mfm-on .InApp_currency_converter_modal_header, html.mfm-on .InApp_currency_converter_modal_currencies { background: #160f36 !important; }
html.mfm-on .InApp_currency_converter_modal_search input, html.mfm-on .InApp_currency_converter_modal_search { background: rgba(255,255,255,.08) !important; color: #fff !important; border-color: rgba(255,255,255,.12) !important; border-radius: 12px !important; }
html.mfm-on .InApp_currency_converter_modal_btn { background: rgba(255,255,255,.05) !important; border: 1px solid rgba(255,255,255,.08) !important; border-radius: 12px !important; color: #f4f2ff !important; }
html.mfm-on .InApp_currency_converter_modal_btn * { color: #f4f2ff !important; }
html.mfm-cur-silent .InApp_currency_converter_modal { opacity: 0 !important; pointer-events: none !important; }
/* stagger in */
#mfm .mfm-scroll > * { opacity: 0; transform: translateX(-10px); transition: opacity .35s ease, transform .35s ease; }
html.mfm-open #mfm .mfm-scroll > * { opacity: 1; transform: none; }
${Array.from({ length: 12 }, function (_, i) { return 'html.mfm-open #mfm .mfm-scroll > *:nth-child(' + (i + 1) + ') { transition-delay: ' + (60 + i * 35) + 'ms; }'; }).join('\n')}
/* items further down fade and rise in as the menu is scrolled (same feel as the home page) */
#mfm .mfm-rv { opacity: 0; translate: 0 16px; transition: opacity .5s ease, translate .5s cubic-bezier(.2,.8,.2,1); }
#mfm .mfm-rv.mfm-rv-in { opacity: 1; translate: 0 0; }
@media (prefers-reduced-motion: reduce) { #mfm .mfm-rv { opacity: 1; translate: none; transition: none; } }

/* picture icons with glow */
#mfm .mfm-pic { position: relative; width: 44px; height: 44px; flex-shrink: 0; display: grid; place-items: center; }
#mfm .mfm-pic::before { content: ""; position: absolute; inset: 4px; border-radius: 50%; background: var(--gl); filter: blur(12px); opacity: .55; transition: opacity .25s; }
#mfm .mfm-pic img { position: relative; width: 40px; height: 40px; object-fit: contain; filter: drop-shadow(0 0 6px var(--gl)) drop-shadow(0 2px 4px rgba(0,0,0,.4)); transition: transform .25s; }
#mfm .mfm-prow:hover .mfm-pic::before { opacity: .9; }
#mfm .mfm-prow:hover .mfm-pic img { transform: scale(1.08) rotate(-4deg); }
#mfm .mfm-ic { box-shadow: 0 0 16px -2px var(--g2, rgba(139,92,246,.55)), inset 0 1px 0 rgba(255,255,255,.25) !important; }
#mfm .mfm-row:nth-child(1) .mfm-ic[style*="60a5fa"] { --g2: rgba(59,130,246,.6); }
#mfm .mfm-ic[style*="2dd4bf"] { --g2: rgba(45,212,191,.55); }
#mfm .mfm-ic[style*="ffcc4d"] { --g2: rgba(255,184,0,.6); }
#mfm .mfm-ic[style*="f472b6"] { --g2: rgba(236,72,153,.6); }
#mfm .mfm-ic[style*="60a5fa"] { --g2: rgba(59,130,246,.6); }
#mfm .mfm-ic[style*="a78bfa"] { --g2: rgba(139,92,246,.65); }
/* status pill */
#mfm .mfm-st { display: inline-flex; align-items: center; gap: 6px; flex-shrink: 0; font-size: 11px; font-weight: 600; color: #b9f5cf; padding: 4px 8px; border-radius: 999px; background: rgba(74,222,128,.1); border: 1px solid rgba(74,222,128,.28); box-shadow: 0 0 12px -2px rgba(74,222,128,.45); white-space: nowrap; }
#mfm .mfm-st i { width: 6px; height: 6px; border-radius: 50%; background: #4ade80; box-shadow: 0 0 8px 2px rgba(74,222,128,.8); animation: mfmPulse 2s ease-in-out infinite; }
@keyframes mfmPulse { 50% { opacity: .35; } }
@media (max-width: 380px) { #mfm .mfm-st { font-size: 10px; padding: 3px 7px; } #mfm .mfm-t small { display: none; } }
/* one cart badge only (hide Ecwid's own number) */
html.mfm-on .ins-header__icon--cart::after { display: none !important; content: none !important; }
html.mfm-on .ins-header__icon--cart .ins-cart-has-good { display: none !important; }
/* dark header + no white bars on iPhone */
html.mfm-on { background: #0f0b24 !important; }
html.mfm-on .ins-header { background: radial-gradient(60% 140% at 50% 0%, rgba(139,92,246,.22), transparent 70%), #0f0b24 !important; color: #fff !important; border-bottom: 1px solid rgba(255,255,255,.06); }
html.mfm-on .ins-header *:not(.mfm-badge):not(.mfm-cur):not(.mfm-cur *) { color: #fff !important; }
html.mfm-on .ins-header svg { color: #fff; }
html.mfm-on .mfm-cur.hdr { background: rgba(255,255,255,.08); border-color: rgba(255,255,255,.16); color: #fff; }
html.mfm-on .mfm-cur.hdr:hover { border-color: rgba(255,255,255,.3); }
html.mfm-on .mfm-badge { box-shadow: 0 0 0 2px #0f0b24, 0 0 10px rgba(255,184,0,.6); }
#mfm-safe-t, #mfm-safe-b { position: fixed; left: 0; right: 0; z-index: 2147483000; pointer-events: none; -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); }
#mfm-safe-t { top: 0; height: env(safe-area-inset-top, 0px); background: linear-gradient(180deg, rgba(15,11,36,.85), rgba(15,11,36,.35)); -webkit-mask-image: linear-gradient(180deg, #000 60%, transparent); mask-image: linear-gradient(180deg, #000 60%, transparent); }
#mfm-safe-b { bottom: 0; height: env(safe-area-inset-bottom, 0px); background: linear-gradient(0deg, rgba(15,11,36,.85), rgba(15,11,36,.3)); -webkit-mask-image: linear-gradient(0deg, #000 60%, transparent); mask-image: linear-gradient(0deg, #000 60%, transparent); }
/* currency sheet: readable, scrollable, glowing flags */
#mfm-cs { display: flex; flex-direction: column; width: 300px; padding: 8px 6px 6px; }
#mfm-cs .srch { padding: 2px 6px 8px; flex-shrink: 0; }
#mfm-cs .h { flex-shrink: 0; }
#mfm-cs { overflow: hidden; }
#mfm-cs .srch input { width: 100%; height: 40px; border-radius: 12px; border: 1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.07); color: #fff; padding: 0 12px; font: inherit; font-size: 16px; outline: none; -webkit-appearance: none; }
#mfm-cs .srch input::placeholder { color: #a9a3cf; }
#mfm-cs .srch input:focus { border-color: rgba(139,92,246,.7); box-shadow: 0 0 0 3px rgba(139,92,246,.2); }
#mfm-cs .lst { overflow-y: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; min-height: 0; flex: 1; padding: 0 2px; scrollbar-width: thin; scrollbar-color: rgba(255,255,255,.2) transparent; }
#mfm-cs .sub { padding: 10px 10px 4px; font-size: 10.5px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: #a9a3cf; }
#mfm-cs button b { color: #fff; }
#mfm-cs button .nm { color: #e4e0ff !important; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
#mfm-cs .fflag, .mfm-cur .fflag { box-shadow: 0 0 0 1px rgba(255,255,255,.18), 0 0 10px rgba(255,255,255,.28); }
#mfm-cs button.sel .fflag { box-shadow: 0 0 0 1px rgba(255,255,255,.3), 0 0 14px rgba(167,139,250,.9); }
#mfm-cs .fflag:not([class*="fflag-"]) { display: inline-block; width: 22px; height: 15px; border-radius: 3px; background: rgba(255,255,255,.14); }
#mfm-cs .empty { padding: 14px 10px; color: #a9a3cf; font-size: 13px; text-align: center; }
/* the app's own full list, if it ever opens: readable */
html.mfm-on .InApp_currency_converter_modal .InApp_currency_converter_modal_btn { background: rgba(255,255,255,.06) !important; background-color: rgba(255,255,255,.06) !important; border: 1px solid rgba(255,255,255,.1) !important; }
html.mfm-on .InApp_currency_converter_modal .InApp_currency_converter_modal_btn_label, html.mfm-on .InApp_currency_converter_modal .InApp_currency_converter_modal_btn_code { color: #f4f2ff !important; -webkit-text-fill-color: #f4f2ff !important; opacity: 1 !important; }
html.mfm-on .InApp_currency_converter_modal_close { color: #fff !important; background: rgba(255,255,255,.1) !important; }

@media (min-width: 768px) { #mfm { width: 440px; } #mfm .mfm-top { padding-left: 24px; padding-right: 24px; } #mfm .mfm-scroll { padding-left: 24px; padding-right: 24px; } #mfm .mfm-foot { padding-left: 24px; padding-right: 24px; } }
@media (max-width: 480px) { html.mfm-on .mfm-cur.hdr { height: 34px; padding: 0 9px 0 8px; font-size: 12.5px; gap: 5px; } html.mfm-on .mfm-cur.hdr svg { display: none; } html.mfm-on .ins-header__right { gap: 6px; } }
@media (prefers-reduced-motion: reduce) { #mfm, #mfm-bg, #mfm .mfm-scroll > * { transition: none !important; } }
`;
  var H = document.documentElement;

  function el(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function curNow() {
    var c = document.querySelector('.InApp_currency_converter_header_new .InApp_currency_converter_btn_code');
    var f = document.querySelector('.InApp_currency_converter_header_new .InApp_currency_converter_btn_flag');
    var code = c ? c.textContent.replace(/[()\s]/g, '') : 'GBP';
    var flag = f ? (String(f.className).match(/fflag-([A-Z]{2})/) || [])[1] : 'GB';
    return { code: code || 'GBP', flag: flag || 'GB' };
  }
  /* flag pictures: the currency app no longer supplies them, so they come from flagcdn */
  function flagSt(cc) { return cc ? ' style="background:url(https://flagcdn.com/w40/' + String(cc).toLowerCase() + '.png) center/cover no-repeat"' : ''; }
  function pillHTML(cls) { var c = curNow(); return '<button type="button" class="mfm-cur ' + cls + '" aria-haspopup="listbox" aria-label="Currency: ' + c.code + '"><span class="fflag fflag-' + c.flag + '"' + flagSt(c.flag) + '></span>' + c.code + I.down + '</button>'; }

  function build() {
    if (document.getElementById('mfm')) return;
    var st = document.createElement('style'); st.id = 'mfm-css'; st.textContent = css; document.head.appendChild(st);
    H.classList.add('mfm-on');
    var logo = document.querySelector('.ins-header__logo-inner img');
    var logoSrc = logo ? (logo.currentSrc || logo.src) : '';
    var row = function (href, icon, color, title, sub, tag, attrs) {
      return '<a class="mfm-row" href="' + href + '"' + (attrs || '') + '><span class="mfm-ic" style="--c:' + color + '">' + icon + '</span><span class="mfm-t"><b>' + title + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</span>' + (tag || '') + I.chev + '</a>';
    };
    var prow = function (href, img, glow, title, sub, tag, attrs) {
      return '<a class="mfm-row mfm-prow" href="' + href + '"' + (attrs || '') + ' style="--gl:' + glow + '"><span class="mfm-pic"><img alt="" src="' + PIC + img + '"></span><span class="mfm-t"><b>' + title + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</span>' + (tag || '') + I.chev + '</a>';
    };
    var st2 = function (txt, id) { return '<span class="mfm-st"' + (id ? ' id="' + id + '"' : '') + '><i></i>' + txt + '</span>'; };
    var html = '<div id="mfm-bg"></div><nav id="mfm" aria-label="Main menu" aria-hidden="true">' +
      '<div class="mfm-top">' + (logoSrc ? '<img class="mfm-logo" alt="" src="' + logoSrc + '">' : '') + '<div class="mfm-brand"><b>MadFut 27 Store</b></div><button type="button" class="mfm-close" aria-label="Close menu">' + I.x + '</button></div>' +
      '<div class="mfm-scroll">' +
        '<form class="mfm-search" role="search"><span>' + I.search + '</span><input type="search" enterkeyhint="search" placeholder="Search coins, packs, players…" aria-label="Search the shop"></form>' +
        '<div><a class="mfm-cta" href="/products">' + I.bag + 'Shop now</a><div class="mfm-trust"><span>' + I.check + '43,500+ orders</span><span>' + I.check + 'Same-day delivery</span></div></div>' +
        '<div class="mfm-h">Shop<a href="/products">View all</a></div>' +
        '<div class="mfm-cats">' + CATS.map(function (c) { return '<a class="mfm-cat" href="' + c[1] + '"><img alt="" loading="lazy" src="' + IMG + c[2] + '"><span>' + c[0] + '</span></a>'; }).join('') + '</div>' +
        '<div class="mfm-h">Free stuff</div>' +
        '<div class="mfm-list">' +
          prow('/MadFutCodes', 'codes-gift.png', 'rgba(34,211,238,.7)', 'Daily Codes', '') +
          prow('#', 'wheel.png', 'rgba(255,184,0,.7)', 'Spin the Wheel', '', '<span class="mfm-tag">FREE</span>', ' data-act="wheel"') +
          prow('/mfminigames', 'games.png', 'rgba(109,93,252,.75)', 'Daily Mini-Games', '') +
          prow('/sbcsolutions', 'sbc.png', 'rgba(232,38,214,.7)', 'SBC Solutions', '') +
          prow('/evolutions', 'evo.png', 'rgba(34,197,94,.7)', 'MadFut Evolutions', '') +
        '</div>' +
        '<div class="mfm-h">Help</div>' +
        '<div class="mfm-list">' +
          row('/HowThisWorks', I.info, 'linear-gradient(135deg,#60a5fa,#2563eb)', 'How it works', '') +
          row('/DeliveryReturns', I.truck, 'linear-gradient(135deg,#2dd4bf,#0d9488)', 'Delivery & returns', '') +
          row('/LoyaltySystem', I.star, 'linear-gradient(135deg,#ffcc4d,#ff9f1a)', 'Loyalty system', '') +
        '</div>' +
        '<div class="mfm-h">Account</div>' +
        '<div class="mfm-list">' + row('/products/account', I.user, 'linear-gradient(135deg,#a78bfa,#7c3aed)', 'My account', '') + '</div>' +
      '</div>' +
      '<div class="mfm-foot"><div class="mfm-soc">' +
        '<a class="mfm-ig" href="https://instagram.com/madfutstore27" target="_blank" rel="noopener" aria-label="Instagram">' + BRAND.ig + '</a>' +
        '<a class="mfm-wa" href="https://wa.me/353899479063" target="_blank" rel="noopener" aria-label="WhatsApp">' + BRAND.wa + '</a>' +
        '<a class="mfm-dc" href="https://discord.gg/Gkxj2jzgsv" target="_blank" rel="noopener" aria-label="Discord">' + BRAND.dc + '</a>' +
        '<a class="mfm-em" href="mailto:contact@madfutshop.com" aria-label="Email us">' + I.mail + '</a>' +
      '</div>' + pillHTML('in-menu') + '</div>' +
      '</nav>' +
      '<div id="mfm-cs" role="listbox" aria-label="Choose currency"></div>';
    var wrap = document.createElement('div'); wrap.id = 'mfm-root'; wrap.innerHTML = html; document.body.appendChild(wrap);

    var nav = document.getElementById('mfm');
    document.getElementById('mfm-bg').addEventListener('click', close);
    nav.querySelector('.mfm-close').addEventListener('click', close);
    nav.querySelector('.mfm-search').addEventListener('submit', function (e) {
      e.preventDefault(); var q = this.querySelector('input').value.trim(); if (!q) return; close();
      location.href = '/products/search?keyword=' + encodeURIComponent(q);
    });
    nav.addEventListener('click', function (e) {
      var a = e.target.closest('[data-act]');
      if (a) {
        e.preventDefault(); var act = a.getAttribute('data-act'); close();
        setTimeout(function () {
          if (act === 'wheel') { var w = document.getElementById('mfs-btn'); if (w) w.click(); else location.href = '/'; }
          if (act === 'chat') { var c = document.querySelector('#mfq .mfq-launch'); if (c) c.click(); }
        }, 380);
        return;
      }
      var link = e.target.closest('a[href]');
      if (link && !link.target) setTimeout(close, 10);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (cs.classList.contains('on')) hideSheet(); else if (H.classList.contains('mfm-open')) close(); } });
    var cs = document.getElementById('mfm-cs');
    wireSheet(cs);
    var tc = document.querySelector('meta[name="theme-color"]'); if (!tc) { tc = document.createElement('meta'); tc.name = 'theme-color'; document.head.appendChild(tc); } tc.content = '#0f0b24';
    if (!document.getElementById('mfm-safe-t')) document.body.insertAdjacentHTML('beforeend', '<div id="mfm-safe-t"></div><div id="mfm-safe-b"></div>');
    headerPill(); badge();
  }

  /* ---------- Daily Codes: real "updated" date from the codes page ---------- */
  var MONTHS = ['january','february','march','april','may','june','july','august','september','october','november','december'];
  function codesDate() {
    var paint = function (d) {
      var el = document.getElementById('mfm-codes-st'); if (!el || !d) return;
      var today = new Date(); today.setHours(0, 0, 0, 0);
      var days = Math.round((today - d) / 864e5), txt;
      if (days <= 0) txt = 'Updated today'; else if (days === 1) txt = 'Updated yesterday'; else txt = 'Updated ' + days + ' days ago';
      el.innerHTML = '<i></i>' + txt;
    };
    var parse = function (s) {
      var m = String(s).match(/(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})/); if (!m) return null;
      var mi = MONTHS.indexOf(m[2].toLowerCase()); if (mi < 0) return null;
      return new Date(+m[3], mi, +m[1]);
    };
    try { var c = JSON.parse(sessionStorage.getItem('mfm_codes_d') || 'null'); if (c && Date.now() - c.t < 30 * 60e3) return paint(new Date(c.d)); } catch (e) {}
    fetch('/MadFutCodes', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
      var m = h.match(/UPDATED[^'"<]{0,20}['"]([^'"]{6,40})['"]/i) || h.match(/UPDATED\s+([0-9]{1,2}(?:st|nd|rd|th)?\s+[A-Za-z]+\s+[0-9]{4})/i);
      var d = m && parse(m[1]); if (!d) return;
      try { sessionStorage.setItem('mfm_codes_d', JSON.stringify({ t: Date.now(), d: +d })); } catch (e) {}
      paint(d);
    }).catch(function () {});
  }

  /* ---------- scroll reveal inside the menu: items below the visible part fade in as they are scrolled to ---------- */
  var RV = null;
  function scrollReveal(nav) {
    var sc = nav.querySelector('.mfm-scroll'); if (!sc || !('IntersectionObserver' in window)) return;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (RV) RV.disconnect();
    var items = sc.querySelectorAll('.mfm-h, .mfm-cat, .mfm-row');
    var box = sc.getBoundingClientRect(), off = sc.scrollTop;
    RV = new IntersectionObserver(function (es) {
      var k = 0;
      es.forEach(function (e) { if (!e.isIntersecting) return; var el = e.target; el.style.transitionDelay = (k++ * 60) + 'ms'; el.classList.add('mfm-rv-in'); RV.unobserve(el); });
    }, { root: sc, threshold: 0.2 });
    [].forEach.call(items, function (el) {
      el.classList.remove('mfm-rv', 'mfm-rv-in'); el.style.transitionDelay = '';
      /* position inside the menu once it is open (the drawer may still be sliding in, so use offsets, not the screen) */
      var top = el.getBoundingClientRect().top - box.top;
      if (top < box.height - 10) return;   /* already visible when the menu opens */
      el.classList.add('mfm-rv'); RV.observe(el);
    });
  }
  /* ---------- open / close ---------- */
  var lastFocus = null;
  function open() {
    build(); lastFocus = document.activeElement;
    var nav = document.getElementById('mfm');
    var inMenu = nav.querySelector('.mfm-cur.in-menu'); if (inMenu) inMenu.outerHTML = pillHTML('in-menu');
    H.classList.add('mfm-open'); nav.setAttribute('aria-hidden', 'false');
    try { scrollReveal(nav); } catch (e) {}
    setTimeout(function () { try { nav.querySelector('.mfm-close').focus({ preventScroll: true }); } catch (e) {} }, 50);
  }
  function close() {
    var nav = document.getElementById('mfm'); if (!nav) return;
    H.classList.remove('mfm-open'); nav.setAttribute('aria-hidden', 'true'); hideSheet();
    if (lastFocus && lastFocus.focus) try { lastFocus.focus({ preventScroll: true }); } catch (e) {}
  }
  window.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.ins-header__icon--burger, a.ins-header__icon[href="#menu"]');
    if (!b || b.closest('#mfm')) return;
    e.preventDefault(); e.stopImmediatePropagation(); e.stopPropagation(); open();
  }, true);

  /* ---------- currency ---------- */
  var sheetFor = null, quiet = false;
  function wireSheet(cs) {
    document.addEventListener('click', function (e) {
      if (quiet) return;
      var p = e.target.closest('.mfm-cur');
      if (p) { e.preventDefault(); e.stopPropagation(); if (cs.classList.contains('on') && sheetFor === p) hideSheet(); else showSheet(p); return; }
      if (cs.classList.contains('on') && !e.target.closest('#mfm-cs')) hideSheet();
    }, true);
    cs.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-c]'); if (!b) return;
      var code = b.getAttribute('data-c'); hideSheet();
      if (code === 'more') { var ob = document.querySelector('.InApp_currency_converter_header_new .InApp_currency_converter_btn'); close(); if (ob) setTimeout(function () { ob.click(); }, 200); return; }
      setCurrency(code);
    });
    window.addEventListener('resize', function () { if (cs.classList.contains('on')) hideSheet(); });
  }
  var ALL = null;
  try { ALL = JSON.parse(localStorage.getItem('mfm_curs') || 'null'); } catch (e) {}
  function loadAll(cb) {
    if (ALL && ALL.length > 20) return cb();
    var ob = document.querySelector('.InApp_currency_converter_header_new .InApp_currency_converter_btn'); if (!ob) return cb();
    H.classList.add('mfm-cur-silent'); quiet = true; ob.click(); quiet = false;
    var n = 0; (function grab() {
      var bs = document.querySelectorAll('.InApp_currency_converter_modal_btn');
      if (bs.length > 20) {
        ALL = [].map.call(bs, function (b) {
          var c = b.querySelector('.InApp_currency_converter_modal_btn_code'), l = b.querySelector('.InApp_currency_converter_modal_btn_label'), f = b.querySelector('.fflag');
          return [c ? c.textContent.replace(/[()\s]/g, '') : '', f ? ((String(f.className).match(/fflag-([A-Z]{2})/) || [])[1] || '') : '', l ? l.textContent.trim() : ''];
        }).filter(function (x) { return x[0]; });
        try { localStorage.setItem('mfm_curs', JSON.stringify(ALL)); } catch (e) {}
        var m = document.querySelector('.InApp_currency_converter_modal_close'); quiet = true; if (m) m.click(); quiet = false;
        setTimeout(function () { H.classList.remove('mfm-cur-silent'); }, 200); cb();
      } else if (n++ < 30) setTimeout(grab, 100); else { H.classList.remove('mfm-cur-silent'); cb(); }
    })();
  }
  function curBtn(c, now) { return '<button type="button" role="option" data-c="' + c[0] + '" data-s="' + (c[0] + ' ' + c[2]).toLowerCase() + '"' + (c[0] === now ? ' class="sel" aria-selected="true"' : '') + '><span class="fflag' + (c[1] ? ' fflag-' + c[1] : '') + '"' + flagSt(c[1]) + '></span><b>' + c[0] + '</b><span class="nm">' + c[2] + '</span>' + (c[0] === now ? I.check : '') + '</button>'; }
  function showSheet(p) {
    var cs = document.getElementById('mfm-cs'), now = curNow().code; sheetFor = p;
    var pop = CURS.map(function (c) { return c[0]; });
    var rest = (ALL || []).filter(function (c) { return pop.indexOf(c[0]) === -1; });
    cs.innerHTML = '<div class="h">Show prices in</div><div class="srch"><input type="search" placeholder="Search currency" aria-label="Search currency" autocomplete="off"></div>' +
      '<div class="lst"><div class="sub">Popular</div>' + CURS.map(function (c) { return curBtn(c, now); }).join('') +
      '<div class="sub">All currencies</div><div class="rest">' + (rest.length ? rest.map(function (c) { return curBtn(c, now); }).join('') : '<div class="empty">Loading…</div>') + '</div><div class="empty nores" hidden>No currency found</div></div>';
    var r = p.getBoundingClientRect(), w = Math.min(300, innerWidth - 24);
    cs.style.width = w + 'px';
    var left = Math.min(Math.max(12, r.right - w), innerWidth - w - 12);
    cs.style.left = left + 'px';
    var spaceBelow = innerHeight - r.bottom - 20, spaceAbove = r.top - 20;
    if (spaceBelow < 320 && spaceAbove > spaceBelow) { cs.style.top = 'auto'; cs.style.bottom = (innerHeight - r.top + 8) + 'px'; cs.style.maxHeight = Math.min(560, spaceAbove) + 'px'; }
    else { cs.style.bottom = 'auto'; cs.style.top = (r.bottom + 8) + 'px'; cs.style.maxHeight = Math.min(560, spaceBelow) + 'px'; }
    cs.classList.add('on');
    var inp = cs.querySelector('input');
    inp.addEventListener('input', function () {
      var q = inp.value.trim().toLowerCase(), any = false;
      [].forEach.call(cs.querySelectorAll('.lst button'), function (b) { var m = !q || b.getAttribute('data-s').indexOf(q) > -1; b.style.display = m ? '' : 'none'; if (m) any = true; });
      [].forEach.call(cs.querySelectorAll('.sub'), function (s) { s.style.display = q ? 'none' : ''; });
      cs.querySelector('.nores').hidden = any;
    });
    if (!rest.length) loadAll(function () {
      if (!cs.classList.contains('on')) return;
      var rs = (ALL || []).filter(function (c) { return pop.indexOf(c[0]) === -1; });
      cs.querySelector('.rest').innerHTML = rs.length ? rs.map(function (c) { return curBtn(c, now); }).join('') : '<div class="empty">Could not load the full list</div>';
    });
  }
  function hideSheet() { var cs = document.getElementById('mfm-cs'); if (cs) cs.classList.remove('on'); }
  function setCurrency(code) {
    if (code === curNow().code) return;
    var ob = document.querySelector('.InApp_currency_converter_header_new .InApp_currency_converter_btn'); if (!ob) return;
    H.classList.add('mfm-cur-silent'); ob.click();
    var n = 0; (function pick() {
      var btn = [].slice.call(document.querySelectorAll('.InApp_currency_converter_modal_btn')).filter(function (b) { var c = b.querySelector('.InApp_currency_converter_modal_btn_code'); return c && c.textContent.replace(/[()\s]/g, '') === code; })[0];
      if (btn) { btn.click(); setTimeout(function () { var m = document.querySelector('.InApp_currency_converter_modal-visible .InApp_currency_converter_modal_close'); if (m) m.click(); H.classList.remove('mfm-cur-silent'); refreshPills(); }, 250); }
      else if (n++ < 30) setTimeout(pick, 100); else H.classList.remove('mfm-cur-silent');
    })();
  }
  function refreshPills() { [].forEach.call(document.querySelectorAll('.mfm-cur'), function (p) { var cls = p.classList.contains('hdr') ? 'hdr' : 'in-menu'; p.outerHTML = pillHTML(cls); }); }
  function headerPill() {
    var right = document.querySelector('.ins-header__right'); if (!right) return;
    var p = right.querySelector('.mfm-cur.hdr');
    var c = curNow().code;
    if (p && p.textContent.indexOf(c) === 0) return;
    if (p) p.remove();
    right.insertAdjacentHTML('beforeend', pillHTML('hdr'));
  }
  /* ---------- cart badge ---------- */
  var count = 0;
  function badge() {
    var cart = document.querySelector('.ins-header__icon--cart'); if (!cart) return;
    var b = cart.querySelector('.mfm-badge'); if (!b) { b = document.createElement('span'); b.className = 'mfm-badge'; cart.appendChild(b); }
    b.textContent = count > 99 ? '99+' : String(count); b.classList.toggle('on', count > 0);
  }
  function hookCart(n) {
    /* SBC card bundles are added as one item per card (e.g. qty 146): count each bundle as 1 */
    var SBC_IDS = { 883341349: 1, 883338380: 1, 883338381: 1, 883338382: 1, 883341351: 1, 883341904: 1, 883341352: 1, 883341821: 1 };
    function cartCount(c) { return (c.items || []).reduce(function (s, i) { var p = i.product || {}; var b = SBC_IDS[p.id] || /^SBC/i.test(p.sku || '') || /SBC\b.*Card Bundle/i.test(p.name || ''); return s + (b ? 1 : (i.quantity || 1)); }, 0); }
    if (window.Ecwid && Ecwid.OnCartChanged && Ecwid.Cart) {
      try { Ecwid.Cart.get(function (c) { count = cartCount(c); badge(); }); } catch (e) {}
      Ecwid.OnCartChanged.add(function (c) { count = cartCount(c); badge(); });
      if (Ecwid.OnPageLoaded) Ecwid.OnPageLoaded.add(function () { setTimeout(function () { headerPill(); badge(); }, 300); });
    } else if (n < 80) setTimeout(function () { hookCart(n + 1); }, 250);
  }

  /* ---------- boot: wait for Ecwid to finish hydrating the header ---------- */
  function boot(n) {
    var hdr = document.querySelector('.ins-header__right');
    var hydrated = document.getElementById('ecwid-products') ? !!document.getElementById('ecwid-products').__vue_app__ : true;
    if (hdr && (hydrated || n > 40)) { setTimeout(function () { build(); hookCart(0); }, 300); }
    else if (n < 120) setTimeout(function () { boot(n + 1); }, 250);
  }
  // keep header pill in sync (currency app re-renders its button)
  var mo = new MutationObserver(function () { if (H.classList.contains('mfm-on')) { var c = curNow().code, p = document.querySelector('.mfm-cur.hdr'); if (!p || p.textContent.indexOf(c) !== 0) headerPill(); var cart = document.querySelector('.ins-header__icon--cart'); if (cart && !cart.querySelector('.mfm-badge')) badge(); } });
  function start() { boot(0); mo.observe(document.body, { childList: true, subtree: true }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

})(window.__mfSI || setInterval);
} catch (e) { if (window.console) console.error("mf menu.js", e); }

/* ==== hero.js ==== */
try {
(function (setInterval) {
/* MadFutShop homepage hero v4 (LIVE) + quick links
   Preview on: madfutshop.com/?heropreview=1   off: ?heropreview=0
   Replaces the flat Christmas cover picture with an animated version:
   cards slide out from behind the MF card, snow falls, background blends into the header. */
(function () {
  if (window.__mfhLoaded) return; window.__mfhLoaded = 1;
  var PREVIEW_ONLY = false;
  try {
    var qp = location.search.match(/[?&]heropreview=([01])/);
    if (qp) localStorage.setItem('mfh_preview', qp[1]);
    if (PREVIEW_ONLY && localStorage.getItem('mfh_preview') !== '1') return;
  } catch (e) { if (PREVIEW_ONLY) return; }

  var IMG = window.MFH_IMG || 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@2ead21a/hero/';
  var SHOP = '/products';

  var STARS = '<span class="mfh-stars" aria-label="5 stars">★★★★★</span>';

  var css = `
.ins-tile--cover.mfh-on { position: relative; }
.ins-tile--cover.mfh-on > *:not(#mfh) { visibility: hidden !important; }
#mfh { position: absolute; inset: 0; z-index: 2; overflow: hidden; display: flex; align-items: center; justify-content: center; font-family: inherit; -webkit-font-smoothing: antialiased;
  background:
    radial-gradient(38% 55% at 10% 70%, rgba(210,32,58,.30), transparent 70%),
    radial-gradient(38% 55% at 90% 35%, rgba(46,98,230,.30), transparent 70%),
    radial-gradient(26% 40% at 52% 95%, rgba(210,32,58,.16), transparent 70%),
    radial-gradient(60% 30% at 50% 0%, rgba(139,92,246,.22), transparent 70%),
    linear-gradient(180deg, #0f0b24 0%, #0d0a1f 30%, #08071a 70%, #07060f 100%); }
#mfh * { box-sizing: border-box; }
#mfh canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; }
#mfh .bk { position: absolute; border-radius: 50%; filter: blur(28px); opacity: .45; z-index: 0; animation: mfhDrift 14s ease-in-out infinite alternate; }
#mfh .row { position: relative; z-index: 3; width: min(1320px, 94%); display: flex; align-items: center; justify-content: center; padding: 0; }
#mfh .midw { position: relative; flex: 0 0 min(470px, 38%); display: flex; flex-direction: column; align-items: center; }
#mfh .ord { position: absolute; left: 0; right: 0; bottom: 100%; margin-bottom: 12px; z-index: 5; display: flex; align-items: center; justify-content: center; gap: 10px; color: #fff; white-space: nowrap; text-shadow: 0 2px 12px rgba(0,0,0,.55); opacity: 0; transform: translateY(-26px); transition: opacity .6s ease .15s, transform .8s cubic-bezier(.34,1.45,.64,1) .15s; }
#mfh.go .ord { opacity: 1; transform: none; }
#mfh .ord b { font-size: clamp(14px, 1.25vw, 18px); font-weight: 800; letter-spacing: .01em; }
#mfh .ord .mfh-stars { display: inline; font-size: clamp(13px, 1.15vw, 17px); letter-spacing: 3px; color: #fff; }
#mfh .bx { position: relative; width: 100%; padding: 5px; border-radius: 28px; background: linear-gradient(135deg, #f2b23a 0%, #e0573a 45%, #d21f3c 100%); box-shadow: 0 18px 50px -18px rgba(0,0,0,.8), 0 0 46px -10px rgba(210,32,58,.6); }
#mfh .in { background: radial-gradient(120% 100% at 50% 0%, #ffffff 40%, #f1f1f4 100%); border-radius: 24px; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 22px 14px 16px; text-align: center; }
#mfh .mid { z-index: 3; transform: scale(.94); opacity: 0; transition: opacity .6s ease, transform .7s cubic-bezier(.34,1.4,.64,1); }
#mfh.go .mid { opacity: 1; transform: none; }
#mfh .stage { position: relative; width: 100%; height: clamp(170px, 19vw, 270px); display: flex; align-items: center; justify-content: center; }
#mfh .stage img { position: absolute; height: 100%; width: auto; user-select: none; -webkit-user-drag: none; }
#mfh .stage .mf { z-index: 3; filter: drop-shadow(0 10px 18px rgba(0,0,0,.35)); animation: mfhFloat 5s ease-in-out 1.6s infinite; }
#mfh .stage .pk, #mfh .stage .gd { height: 80%; z-index: 2; opacity: 0; transform: translateX(0) rotate(0) scale(.85); transition: transform 1s cubic-bezier(.22,1.2,.36,1), opacity .5s ease; filter: drop-shadow(0 8px 14px rgba(0,0,0,.35)); }
#mfh.go2 .stage .pk { opacity: 1; transform: translateX(-68%) rotate(-9deg) scale(1); }
#mfh.go2 .stage .gd { opacity: 1; transform: translateX(68%) rotate(9deg) scale(1); }
#mfh.go3 .stage .pk { animation: mfhSwayL 6s ease-in-out infinite; }
#mfh.go3 .stage .gd { animation: mfhSwayR 6s ease-in-out .6s infinite; }
#mfh .cap { margin-top: 12px; font-size: clamp(14px, 1.35vw, 20px); font-weight: 800; color: #111; display: flex; align-items: center; gap: 12px; }
#mfh .cap i { font-style: normal; font-size: .7em; }
/* falling MF items behind the box */
#mfh-top { position: absolute; left: 0; width: 100%; z-index: 9; pointer-events: none; overflow: hidden; background: radial-gradient(60% 140% at 50% 0%, rgba(139,92,246,.22), transparent 70%), #0f0b24; }
html.mfh-top-on.mfh-top-on body .ins-header, html.mfh-top-on.mfh-top-on body .ins-tile--header .ins-header { background: transparent !important; background-color: transparent !important; }
#mfh-top .in { position: absolute; inset: 0; opacity: .32; -webkit-mask-image: linear-gradient(180deg, rgba(0,0,0,.35), #000); mask-image: linear-gradient(180deg, rgba(0,0,0,.35), #000); }
#mfh-top canvas { position: absolute; left: 0; top: 0; width: 100%; height: 100%; }
#mfh-top .fall { position: absolute; z-index: 0; pointer-events: none; will-change: transform; display: flex; flex-direction: column; align-items: center; }
#mfh-top .fall .tr { width: 46%; height: var(--tl); margin-bottom: -6px; border-radius: 999px; background: linear-gradient(180deg, transparent, var(--tc)); filter: blur(3px); opacity: .75; }
#mfh-top .fall img { display: block; width: auto; animation: mfhSpin var(--sd) linear infinite; }
@media (prefers-reduced-motion: reduce) { #mfh-top .in { display: none; } }
#mfh .fall { position: absolute; top: -110px; z-index: 2; pointer-events: none; will-change: transform; display: flex; flex-direction: column; align-items: center; }
#mfh .fall .tr { width: 46%; height: var(--tl); margin-bottom: -6px; border-radius: 999px; background: linear-gradient(180deg, transparent, var(--tc)); filter: blur(3px); opacity: .75; }
#mfh .fall img { display: block; width: auto; filter: drop-shadow(0 0 8px var(--tc)) drop-shadow(0 4px 8px rgba(0,0,0,.45)); animation: mfhSpin var(--sd) linear infinite; }
@keyframes mfhSpin { from { transform: rotate(var(--r0)); } to { transform: rotate(var(--r1)); } }
@keyframes mfhFall { from { transform: translate3d(0, 0, 0); } to { transform: translate3d(var(--dx), var(--dy), 0); } }
@keyframes mfhFloat { 50% { transform: translateY(-6px); } }
@keyframes mfhSwayL { 0%,100% { transform: translateX(-68%) rotate(-9deg); } 50% { transform: translateX(-71%) rotate(-11deg) translateY(-4px); } }
@keyframes mfhSwayR { 0%,100% { transform: translateX(68%) rotate(9deg); } 50% { transform: translateX(71%) rotate(11deg) translateY(-4px); } }
@keyframes mfhDrift { to { transform: translate(30px, -20px) scale(1.15); } }
/* scrolling promise bar (replaces the "Christmas has arrived" strip) */
.mfh-mq-on { position: relative; min-height: 0 !important; height: 58px !important; padding: 0 !important; overflow: hidden !important; background: #0b0820 !important; }
.mfh-mq-on > *:not(#mfh-mq) { display: none !important; }
#mfh-mq { position: absolute; inset: 0; display: flex; align-items: center; overflow: hidden; font-family: inherit;
  background: linear-gradient(90deg, #0b0820, #1a1240 30%, #22124a 50%, #1a1240 70%, #0b0820);
  border-top: 1px solid rgba(255,204,77,.28); border-bottom: 1px solid rgba(255,204,77,.28);
  box-shadow: inset 0 0 24px rgba(139,92,246,.25);
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent); mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent); }
#mfh-mq .tr { display: flex; flex-shrink: 0; align-items: center; animation: mfhMq 60s linear infinite; will-change: transform; }
#mfh-mq:hover .tr { animation-play-state: paused; }
#mfh-mq .it { display: inline-flex; align-items: center; gap: 10px; padding: 0 26px; white-space: nowrap; font-size: 15px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: #fff; text-shadow: 0 0 12px rgba(255,204,77,.55), 0 0 2px rgba(255,255,255,.6); }
#mfh-mq .it svg { width: 20px; height: 20px; color: #ffcc4d; filter: drop-shadow(0 0 6px rgba(255,184,0,.8)); flex-shrink: 0; }
#mfh-mq .sep { color: #ffcc4d; font-size: 12px; opacity: .85; text-shadow: 0 0 10px rgba(255,184,0,.9); }
@keyframes mfhMq { to { transform: translateX(-50%); } }
/* phone */
@media (max-width: 700px) {
  .ins-tile--cover.mfh-on { min-height: var(--mfh-h, 480px) !important; height: var(--mfh-h, 480px) !important; }
  #mfh .row { width: 92%; padding: 44px 0 26px; }
  #mfh .midw { flex: 0 0 86%; }
  #mfh .stage { height: 200px; }
  #mfh-mq .it { font-size: 12.5px; padding: 0 18px; letter-spacing: .12em; }
  #mfh-mq .tr { animation-duration: 45s; }
  .mfh-mq-on { height: 48px !important; }
}
@media (min-width: 701px) and (max-width: 1100px) { #mfh .midw { flex: 0 0 min(520px, 58%); } #mfh .stage { height: clamp(230px, 30vw, 300px); } #mfh .cap { font-size: 18px; } }
@media (prefers-reduced-motion: reduce) { #mfh *, #mfh { animation: none !important; transition: none !important; } #mfh .ord, #mfh .mid { opacity: 1 !important; transform: none !important; } #mfh .stage .pk { opacity: 1; transform: translateX(-68%) rotate(-9deg); } #mfh .stage .gd { opacity: 1; transform: translateX(68%) rotate(9deg); } #mfh .fall { display: none; } #mfh-mq .tr { animation: none !important; } }
`;

  /* header strip that the snow and items fall through, faded, before they reach the hero */
  function topLayer(host) {
    var hd = document.querySelector('.ins-tile--header');
    if (!hd) return null;
    var wrap = document.getElementById('mfh-top');
    if (!wrap) { wrap = document.createElement('div'); wrap.id = 'mfh-top'; wrap.setAttribute('aria-hidden', 'true'); wrap.innerHTML = '<div class="in"><canvas></canvas></div>'; document.body.appendChild(wrap); document.documentElement.classList.add('mfh-top-on'); }
    var r = hd.getBoundingClientRect(), y = Math.round(r.top + window.scrollY), h = Math.round(host.getBoundingClientRect().top - r.top);
    wrap.style.top = y + 'px'; wrap.style.height = Math.max(0, h) + 'px';
    return wrap.querySelector('.in');
  }
  function topH(host) { var hd = document.querySelector('.ins-tile--header'); if (!hd) return 0; var d = host.getBoundingClientRect().top - hd.getBoundingClientRect().top; return d > 20 && d < 400 ? d : 0; }
  function snow(cv, host) {
    var ctx = cv.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1), W = 0, H = 0, T = 0, flakes = [], run = true, last = 0, tl = null, tc = null, tctx = null;
    function size() { W = host.clientWidth; H = host.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      tl = topLayer(host); T = tl ? topH(host) : 0; tc = tl && tl.querySelector('canvas'); tctx = null;
      if (tc && T) { tc.width = W * dpr; tc.height = T * dpr; tctx = tc.getContext('2d'); tctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
      var n = Math.round(Math.min(170, W * (H + T) / 9000)); flakes = []; for (var i = 0; i < n; i++) flakes.push(mk(true)); }
    function mk(any) { var r = Math.random(); return { x: Math.random() * W, y: any ? Math.random() * (H + T) : -6, r: 0.8 + r * 2, s: 0.55 + r * 0.3, w: Math.random() * 6.28, a: 0.4 + r * 0.45 }; }
    function tick(t) {
      if (!run) return; var dt = Math.min(50, t - (last || t)) / 16.7; last = t;
      if (tl && !tl.isConnected) size();
      ctx.clearRect(0, 0, W, H); if (tctx) tctx.clearRect(0, 0, W, T);
      for (var i = 0; i < flakes.length; i++) { var f = flakes[i]; f.y += f.s * dt; f.w += 0.012 * dt; f.x += Math.sin(f.w) * 0.25 * dt;
        if (f.y > H + T + 6) { flakes[i] = mk(false); continue; }
        if (tctx && f.y < T + 6) { tctx.beginPath(); tctx.arc(f.x, f.y, f.r, 0, 6.283); tctx.fillStyle = 'rgba(255,255,255,' + f.a + ')'; tctx.fill(); }
        if (f.y > T - 6) { ctx.beginPath(); ctx.arc(f.x, f.y - T, f.r, 0, 6.283); ctx.fillStyle = 'rgba(255,255,255,' + f.a + ')'; ctx.fill(); } }
      requestAnimationFrame(tick);
    }
    size(); window.addEventListener('resize', size);
    var lt = setInterval(function () { if (!host.isConnected) { clearInterval(lt); var w = document.getElementById('mfh-top'); if (w) w.remove(); document.documentElement.classList.remove('mfh-top-on'); return; } topLayer(host); }, 1000);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { var v = es[0].isIntersecting; if (v && !run) { run = true; last = 0; requestAnimationFrame(tick); } else if (!v) run = false; }).observe(host);
    if (!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) requestAnimationFrame(tick); else { run = false; tick(0); }
  }


  /* MadFut cards, packs, coins and LTM points falling behind the box, each with a glowing trail */
  var FIMG = window.MFH_IMG ? IMG.replace(/hero\/$/, 'fall/') : 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@9ccb750/fall/';
  var FALL = [
    ['coins', 'c', 'rgba(255,196,0,.8)'], ['ltm', 'c', 'rgba(255,140,0,.8)'], ['coins', 'c', 'rgba(255,196,0,.8)'], ['ltm', 'c', 'rgba(255,140,0,.8)'],
    ['p91', 'k', 'rgba(255,60,140,.75)'], ['p92', 'k', 'rgba(110,240,170,.75)'], ['p94', 'k', 'rgba(110,240,170,.75)'],
    ['x1', 'k', 'rgba(255,214,0,.75)'], ['x6', 'k', 'rgba(255,214,0,.75)'], ['x7', 'k', 'rgba(255,214,0,.75)'],
    ['bronze', 'k', 'rgba(230,140,80,.7)'], ['silver', 'k', 'rgba(220,230,255,.75)'], ['goldc', 'k', 'rgba(255,204,77,.8)'],
    ['flash', 'k', 'rgba(80,200,255,.8)'], ['tots', 'k', 'rgba(60,220,200,.75)'], ['icon', 'k', 'rgba(255,235,210,.75)']
  ];
  function faller(host) {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var live = 0, visible = true, MAX = 6, n = 0, deck = [];
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(host);
    FALL.forEach(function (f) { var i = new Image(); i.src = FIMG + f[0] + '.webp'; });
    function pick() { if (!deck.length) { deck = FALL.slice(); for (var k = deck.length - 1; k > 0; k--) { var m = Math.floor(Math.random() * (k + 1)), x = deck[k]; deck[k] = deck[m]; deck[m] = x; } } return deck.pop(); }
    function make(f, h, coin) { var wrap = document.createElement('span'); wrap.className = 'fall';
      wrap.innerHTML = '<span class="tr"></span><img alt="" src="' + FIMG + f[0] + '.webp">'; wrap.querySelector('img').style.height = Math.round(h) + 'px'; return wrap; }
    function drop() {
      if (!host.isConnected) return;
      var W = host.clientWidth, H = host.clientHeight, phone = W < 700;
      if (visible && !document.hidden && live < MAX) {
        var tl = topLayer(host), T = tl ? topH(host) : 0;
        var f = pick(), coin = f[1] === 'c';
        var h = coin ? (phone ? 20 : 24) : (phone ? 30 : 38) + Math.random() * 4;
        var lane = n++ % 2, side = lane ? 0.7 + Math.random() * 0.26 : 0.04 + Math.random() * 0.26;
        var dist = T + H + 230, speed = phone ? 85 : 95, dur = dist / speed;
        var r0 = (Math.random() * 40 - 20) | 0, r1 = r0 + (lane ? 1 : -1) * 240, sd = (dur * 1.1).toFixed(1) + 's';
        var dx = ((Math.random() * 40 - 20) | 0) + 'px', made = [];
        [[host, -110 - T], [tl, -110]].forEach(function (p) {
          if (!p[0] || (p[0] === tl && !T)) return;
          var w = make(f, h, coin), im = w.querySelector('img');
          w.style.left = Math.round(side * W) + 'px'; w.style.top = p[1] + 'px';
          w.style.setProperty('--tc', f[2]); w.style.setProperty('--tl', Math.round(h * (coin ? 2.4 : 1.9)) + 'px');
          im.style.setProperty('--r0', r0 + 'deg'); im.style.setProperty('--r1', r1 + 'deg'); im.style.setProperty('--sd', sd);
          w.style.setProperty('--dx', dx); w.style.setProperty('--dy', dist + 'px');
          w.style.animation = 'mfhFall ' + dur.toFixed(2) + 's linear forwards';
          made.push(w);
        });
        made.forEach(function (w, k) { (k ? tl : host).appendChild(w); });
        live++;
        setTimeout(function () { made.forEach(function (w) { w.remove(); }); live--; }, dur * 1000 + 200);
        setTimeout(drop, (dur * 1000) / MAX);
        return;
      }
      setTimeout(drop, 600);
    }
    setTimeout(drop, 1200);
  }

  /* the strip under the hero becomes a sliding promise bar */
  var Q_SHIELD = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>';
  var Q_BOLT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>';
  function marquee(cover) {
    var t = cover.nextElementSibling;
    if (!t || !/ins-tile/.test(t.className) || t.offsetHeight > 220 || t.querySelector('#mfh-mq')) return;
    var one = '<span class="it">' + Q_SHIELD + '100% Safe &amp; Secure</span><span class="sep">✦</span><span class="it">' + Q_BOLT + 'Same-Day Delivery</span><span class="sep">✦</span>';
    var half = ''; for (var i = 0; i < 6; i++) half += one;
    var mq = document.createElement('div'); mq.id = 'mfh-mq'; mq.setAttribute('aria-label', '100% Safe and Secure. Same-Day Delivery.');
    mq.innerHTML = '<div class="tr">' + half + half + '</div>';
    t.classList.add('mfh-mq-on'); t.appendChild(mq);
    quick(t);
  }

  /* three glowing shortcuts under the strip: Daily Codes, SBC Solutions, Spin the Wheel */
  var QPIC = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@7ff3632/menu/';
  window.__mfQuick = function (t) { return quick(t); };
  function quick(t) {
    if (document.getElementById('mfh-ql')) return;
    if (!document.getElementById('mfh-ql-css')) {
      var st = document.createElement('style'); st.id = 'mfh-ql-css';
      st.textContent =
        '#mfh-ql .in{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}' +
        '#mfh-ql{position:relative;z-index:1;max-width:980px;margin:0 auto;padding:30px 20px 10px;background:#000;box-shadow:0 0 0 100vmax #000;clip-path:inset(0 -100vmax);font-family:"Clash Display",Poppins,system-ui,sans-serif;transition:opacity .35s,transform .35s}' +
        'html.mfm-open #mfh-ql,html.mfq-hide #mfh-ql,body:has(.ins-tile--open-menu) #mfh-ql{opacity:0;transform:translateY(12px);pointer-events:none}' +
        '#mfh-ql a{--c:#fff;position:relative;display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:20px;text-decoration:none;color:#fff;background:linear-gradient(160deg,#1d1742,#100c27);border:1px solid color-mix(in srgb,var(--c) 45%,transparent);box-shadow:0 0 24px -8px var(--c),inset 0 1px 0 rgba(255,255,255,.08);overflow:hidden;transition:transform .25s,box-shadow .25s;opacity:0;animation:mfqlIn .6s cubic-bezier(.2,.8,.2,1) forwards}' +
        '#mfh-ql a:nth-child(2){animation-delay:.1s}#mfh-ql a:nth-child(3){animation-delay:.2s}' +
        '#mfh-ql a:hover{transform:translateY(-3px);box-shadow:0 0 34px -6px var(--c),inset 0 1px 0 rgba(255,255,255,.1)}' +
        '#mfh-ql a::before{content:"";position:absolute;inset:0;background:radial-gradient(120% 90% at 0% 50%,color-mix(in srgb,var(--c) 28%,transparent),transparent 60%);pointer-events:none}' +
        '#mfh-ql a::after{content:"";position:absolute;top:-30%;left:-60%;width:40%;height:160%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.22),transparent);transform:skewX(-18deg);animation:mfqlShine 5s ease-in-out infinite;animation-delay:var(--d,0s);pointer-events:none}' +
        '#mfh-ql .ic{position:relative;flex:0 0 52px;height:52px;display:flex;align-items:center;justify-content:center}' +
        '#mfh-ql .ic img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 0 10px var(--c));animation:mfqlFl 3.4s ease-in-out infinite;animation-delay:var(--d,0s)}' +
        '#mfh-ql b{position:relative;display:block;font-size:17px;font-weight:600;line-height:1.15;letter-spacing:.01em}' +
        '#mfh-ql small{position:relative;display:block;font-size:12.5px;color:rgba(255,255,255,.62);margin-top:3px}' +
        '#mfh-ql .tg{position:absolute;top:9px;right:10px;font:700 10px/1 system-ui,sans-serif;letter-spacing:.08em;padding:4px 7px;border-radius:999px;color:#1a1300;background:linear-gradient(135deg,#ffe27a,#ffb800);box-shadow:0 0 12px rgba(255,190,0,.6)}' +
        '@keyframes mfqlIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}' +
        '@keyframes mfqlShine{0%,60%{left:-60%}90%,100%{left:140%}}' +
        '@keyframes mfqlFl{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-4px) rotate(3deg)}}' +
        '@media (max-width:640px){#mfh-ql{padding:18px 12px 6px}' +
        '#mfh-ql .in{gap:0;border-radius:22px;background:linear-gradient(180deg,#1b1544,#0e0b26);border:1px solid rgba(255,255,255,.1);box-shadow:0 12px 32px -14px rgba(124,58,237,.55);overflow:hidden}' +
        '#mfh-ql a{flex-direction:column;text-align:center;gap:7px;padding:15px 4px 13px;border:0;border-radius:0;background:none;box-shadow:inset 0 -2px 0 color-mix(in srgb,var(--c) 75%,transparent)}' +
        '#mfh-ql a+a{border-left:1px solid rgba(255,255,255,.08)}' +
        '#mfh-ql a:hover{transform:none;box-shadow:inset 0 -2px 0 var(--c)}' +
        '#mfh-ql a::before{background:radial-gradient(60% 55% at 50% 32%,color-mix(in srgb,var(--c) 30%,transparent),transparent 70%)}' +
        '#mfh-ql .ic{flex:0 0 auto;width:38px;height:38px}#mfh-ql b{font-size:12.5px;font-weight:600;white-space:nowrap}#mfh-ql small{display:none}}' +
        '@media (prefers-reduced-motion:reduce){#mfh-ql a,#mfh-ql a::after,#mfh-ql .ic img{animation:none!important;opacity:1}}';
      document.head.appendChild(st);
    }
    var q = document.createElement('div'); q.id = 'mfh-ql';
    function card(href, img, c, d, title, sub, tag, act) {
      return '<a href="' + href + '"' + (act ? ' data-act="' + act + '"' : '') + ' style="--c:' + c + ';--d:' + d + '">' + (tag ? '<span class="tg">' + tag + '</span>' : '') +
        '<span class="ic"><img alt="" src="' + (/^https?:/.test(img) ? img : QPIC + img) + '"></span><span><b>' + title + '</b><small>' + sub + '</small></span></a>';
    }
    q.innerHTML = '<div class="in">' +
      card('/MadFutCodes', 'codes-gift.png', '#22d3ee', '0s', 'Daily Codes', 'Fresh free codes every day') +
      card('/sbcsolutions', 'sbc.png', '#e826d6', '-1.6s', 'SBC Solutions', 'Every group solved') +
      card('#', 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@197e2ca/menu/mf27.png', '#ffb800', '-3.2s', 'Spin the Wheel', 'Win prizes every day', '', 'wheel') + '</div>';
    q.addEventListener('click', function (e) {
      var a = e.target.closest('a[data-act="wheel"]'); if (!a) return;
      e.preventDefault(); var w = document.getElementById('mfs-btn'); if (w) w.click();
    });
    t.parentNode.insertBefore(q, t.nextSibling);
  }

  function build(tile) {
    if (tile.querySelector('#mfh')) return;
    if (!document.getElementById('mfh-css')) { var st = document.createElement('style'); st.id = 'mfh-css'; st.textContent = css; document.head.appendChild(st); }
    var el = document.createElement('div'); el.id = 'mfh';
    el.innerHTML =
      '<span class="bk" style="width:240px;height:240px;left:4%;top:40%;background:#d21f3c"></span>' +
      '<span class="bk" style="width:200px;height:200px;right:6%;top:12%;background:#2e62e6;animation-delay:-5s"></span>' +
      '<span class="bk" style="width:140px;height:140px;left:44%;bottom:6%;background:#d21f3c;opacity:.25;animation-delay:-9s"></span>' +
      '<span class="bk" style="width:120px;height:120px;left:28%;top:8%;background:#1f9d55;opacity:.18;animation-delay:-3s"></span>' +
      '<canvas aria-hidden="true"></canvas>' +
      '<div class="row"><div class="midw">' +
        '<div class="ord"><b>Over 43,500 Orders</b>' + STARS + '</div>' +
        '<div class="bx mid"><div class="in">' +
          '<div class="stage"><img class="pk" alt="" src="' + IMG + 'pack.webp"><img class="gd" alt="" src="' + IMG + 'gold.webp"><img class="mf" alt="MadFutShop card" src="' + IMG + 'mf.webp"></div>' +
          '<div class="cap"><i>▼</i>Christmas Is Here!<i>▼</i></div></div></div>' +
      '</div></div>';
    tile.classList.add('mfh-on'); tile.appendChild(el);
    var mf = el.querySelector('.mf');
    var setH = function () { if (innerWidth <= 700) tile.style.setProperty('--mfh-h', (el.querySelector('.row').scrollHeight + 6) + 'px'); };
    var start = function () {
      setH();
      requestAnimationFrame(function () { el.classList.add('go'); setTimeout(function () { el.classList.add('go2'); }, 550); setTimeout(function () { el.classList.add('go3'); }, 1700); });
    };
    var imgs = el.querySelectorAll('.stage img'), left = imgs.length, done = false;
    var fire = function () { if (done) return; done = true; start(); };
    [].forEach.call(imgs, function (im) { if (im.complete) { if (--left === 0) fire(); } else im.addEventListener('load', function () { if (--left === 0) fire(); }, { once: true }); });
    setTimeout(fire, 2500);
    window.addEventListener('resize', setH);
    snow(el.querySelector('canvas'), el);
    faller(el);
    marquee(tile);
  }

  function find(n) {
    var isHome = location.pathname === '/' || location.pathname === '' || window.MFH_FORCE;
    var tile = isHome && document.querySelector('.ins-tile--cover');
    var hydrated = document.getElementById('ecwid-products') ? !!document.getElementById('ecwid-products').__vue_app__ : true;
    if (tile && (hydrated || n > 30)) { setTimeout(function () { build(tile); }, 150); return; }
    if (n < 120) setTimeout(function () { find(n + 1); }, 150);
  }
  function boot() { find(0); }
  // Ecwid can re-draw the cover section after we've built (happens on phones); rebuild it if it disappears
  var pend = false;
  var mo = new MutationObserver(function () {
    if (pend) return; pend = true;
    setTimeout(function () {
      pend = false;
      if (!(location.pathname === '/' || location.pathname === '' || window.MFH_FORCE)) { var oq = document.getElementById('mfh-ql'); if (oq && !oq.classList.contains('pl')) oq.remove(); var ot = document.getElementById('mfh-top'); if (ot) ot.remove(); document.documentElement.classList.remove('mfh-top-on'); return; }
      var tile = document.querySelector('.ins-tile--cover');
      if (tile && !tile.querySelector('#mfh')) build(tile);
      else if (tile && tile.nextElementSibling && !tile.nextElementSibling.querySelector('#mfh-mq')) marquee(tile);
      else if (tile && tile.nextElementSibling && tile.nextElementSibling.querySelector('#mfh-mq') && !document.getElementById('mfh-ql')) quick(tile.nextElementSibling);
    }, 120);
  });
  function go() { boot(); mo.observe(document.body, { childList: true, subtree: true }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  window.addEventListener('popstate', function () { setTimeout(boot, 300); });
})();

})(window.__mfSI || setInterval);
} catch (e) { if (window.console) console.error("mf hero.js", e); }

/* ==== sbc.js ==== */
try {
(function (setInterval) {
/* MadFutShop SBC page upgrade v1
   Runs on /sbcsolutions only. Reads the SBC list from the page's own "ADD NEW SBCs HERE" script,
   so adding an SBC stays the same. Extra optional fields per SBC:
     cat:'madfut'|'leagues'|'standard'|'live'   cards: number of cards needed   cost: coin cost
     ends:'2026-12-31'   added:'2026-12-15'
   Preview on: madfutshop.com/sbcsolutions?sbcpreview=1   off: ?sbcpreview=0 */
(function () {
  if (window.__mfsbc) return; window.__mfsbc = 1;
  var PREVIEW_ONLY = false;
  try {
    var qp = location.search.match(/[?&]sbcpreview=([01])/);
    if (qp) localStorage.setItem('mfsbc_preview', qp[1]);
    if (PREVIEW_ONLY && localStorage.getItem('mfsbc_preview') !== '1') return;
  } catch (e) { if (PREVIEW_ONLY) return; }

  var IMG = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@60f23e9/sbc/';
  var PER_CARD = 0.15, CUR = '£';
  var BUNDLE_ID = 883341821; /* generic "SBC Card Bundle" (fallback) */
  var PIDS = { 'malen-world-potm': 883341349, 'konsa-world-potm': 883338380, 'kane-world-potm': 883338381, varane: 883338382, zola: 883341351, blaszczykowski: 883341904, zabiri: 883341352, 'chloe-kelly': 883341975, sinayoko: 883338437, calo: 883341978, fullkrug: 883338442, 'michael-olise': 883338444, 'claudia-pina': 883498561, 'nicolas-jackson': 883497571, 'pascal-gross': 883497572, 'mbappe': 883498562, 'raphinha': 883497573, 'malen-serie-a': 883498563, 'ainhoa-marin': 883498564, 'ferran-torres': 883503553, 'austrian-bundesliga': 883497574 };
  var BUNDLE_OPT = 'SBC';
  var API = 'https://countapi.mileshilliard.com/api/v1/';
  /* extra info for SBCs already on the page */
  var META = { zabiri: { cat: 'standard', groupNames: ['Morocco', 'Málaga CF', 'Real Sociedad', 'Levante', 'La Liga'] } };
  /* SBCs hosted with this script (newest first). These show above the ones in the page's own list. */
  var KX = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@8da2429/sbc/';
  var KX2 = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@d5e6ad1/sbc/';
  var KX3 = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@9f35226/sbc/';
  var KX4 = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@ed2e861/sbc/';
  var KX5 = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@618d92b/sbc/';
  var BDG = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@dc24e9f/sbc/badges/';
  var SOON = [
    { id: 'squad-foundations', name: "Squad Foundations", cat: 'live', card: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@b9f40da/sbc/badges/squadFoundations.png', images: ['https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@b9f40da/sbc/badges/squadFoundations.png'], soon: true },
    { id: 'otw-upgrade', name: "Ones To Watch Upgrade", cat: 'live', card: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@b9f40da/sbc/badges/otwUpgrade.png', images: ['https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@b9f40da/sbc/badges/otwUpgrade.png'], soon: true },
    { id: 'totw-upgrade', name: "TOTW Upgrade", cat: 'live', card: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@b9f40da/sbc/badges/totwUpgrade.png', images: ['https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@b9f40da/sbc/badges/totwUpgrade.png'], soon: true },
    { id: 'lpf', name: "LPF", cat: 'leagues', card: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/rossiGroup.png', images: ['https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/rossiGroup.png'], soon: true },
    { id: 'indian-league', name: "Indian League", cat: 'leagues', card: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/wadooGroup.png', images: ['https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/wadooGroup.png'], soon: true },
    { id: 'swiss-super-league', name: "Swiss Super League", cat: 'leagues', card: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/wolfliGroup.png', images: ['https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/wolfliGroup.png'], soon: true },
    { id: 'k-league-1', name: "K League 1", cat: 'leagues', card: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/dongGookGroup.png', images: ['https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/dongGookGroup.png'], soon: true },
    { id: 'scottish-premiership', name: "Scottish Premiership", cat: 'leagues', card: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/johnstoneGroup.png', images: ['https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/johnstoneGroup.png'], soon: true },
    { id: 'romanian-superliga', name: "Romanian Superliga", cat: 'leagues', card: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/dobrinGroup.png', images: ['https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/dobrinGroup.png'], soon: true },
  ];
  var EXTRA = [
    { id: 'austrian-bundesliga', name: "Austrian Bundesliga (Sara)", tag: 'New', cat: 'leagues', added: '2026-12-16',
      card: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/prohaskaGroup.png',
      images: ['https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/prohaskaGroup.png'].concat([1,2,3,4,5,6,7,8,9,10,11,12].map(function (n) { return 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@7f28581/sbc/austria/g' + n + '.jpg'; })),
      groupNames: ["Squad 1", "Austria Wien", "Squad 3", "Squad 4", "LASK", "RB Salzburg", "Rapid Wien", "Squad 8", "Squad 9", "Sturm Graz", "Squad 11", "Squad 12"] },
    { id: 'ferran-torres', name: "Ferran Torres POTM", rating: 85, tag: 'New', cat: 'standard', added: '2026-12-16',
      card: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/ligue1Group.png',
      images: ['https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/ligue1Group.png'].concat([1,2,3,4,5].map(function (n) { return 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@7f28581/sbc/ferran/g' + n + '.jpg'; })),
      groupNames: ["Spain","Rennes","Brest","Marseille","Ferran's Hybrid"] },
    { id: 'ainhoa-marin', name: "Ainhoa Marín POTM", rating: 85, tag: 'New', cat: 'standard', added: '2026-12-16',
      card: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/ligaFGroup.png',
      images: ['https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/ligaFGroup.png'].concat([1,2,3,4,5].map(function (n) { return 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@7f28581/sbc/ainhoa/g' + n + '.jpg'; })),
      groupNames: ["Spain","Valencia","Barcelona","Espanyol","Ainhoa's Hybrid"] },
    { id: 'malen-serie-a', name: "Donyell Malen POTM (Serie A)", rating: 85, tag: 'New', cat: 'standard', added: '2026-12-16',
      card: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/serieAGroup.png',
      images: ['https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/serieAGroup.png'].concat([1,2,3,4,5].map(function (n) { return 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@7f28581/sbc/malen-sa/g' + n + '.jpg'; })),
      groupNames: ["Netherlands","Fiorentina","Lecce","Torino","Malen's Hybrid"] },
    { id: 'raphinha', name: "Raphinha POTM", rating: 89, tag: 'New', cat: 'standard', added: '2026-12-16',
      card: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/laLigaGroup.png',
      images: ['https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/laLigaGroup.png'].concat([1,2,3,4,5].map(function (n) { return 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@7f28581/sbc/raphinha/g' + n + '.jpg'; })),
      groupNames: ["Brazil", "Levante", "Racing Santander", "Sevilla", "Raphinha's Hybrid"] },
    { id: 'mbappe', name: "Kylian Mbappé POTM", rating: 92, tag: 'New', cat: 'standard', added: '2026-12-16',
      card: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/laLigaGroup.png',
      images: ['https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/laLigaGroup.png'].concat([1,2,3,4,5].map(function (n) { return 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@7f28581/sbc/mbappe/g' + n + '.jpg'; })),
      groupNames: ["France", "Villarreal", "Sevilla", "Barcelona", "Mbappé's Hybrid"] },
    { id: 'pascal-gross', name: "Pascal Groß POTM", rating: 84, tag: 'New', cat: 'standard', added: '2026-12-16',
      card: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/bundesligaGroup.png',
      images: ['https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/bundesligaGroup.png'].concat([1,2,3,4,5,6].map(function (n) { return 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@7f28581/sbc/gross/g' + n + '.jpg'; })),
      groupNames: ["Germany", "Aston Villa", "Chelsea", "Coventry City", "Arsenal", "Groß's Hybrid"] },
    { id: 'nicolas-jackson', name: "Nicolas Jackson POTM", rating: 85, tag: 'New', cat: 'standard', added: '2026-12-16',
      card: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/premierLeague.png',
      images: ['https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/premierLeague.png'].concat([1,2,3,4,5].map(function (n) { return 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@35fd8b0/sbc/jackson/g' + n + '.jpg'; })),
      groupNames: ["Senegal", "Brentford", "Manchester City", "Fulham", "Jackson's Hybrid"] },
    { id: 'claudia-pina', name: "Claudia Pina POTM", rating: 89, tag: 'New', cat: 'standard', added: '2026-12-16',
      card: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/ligaFGroup.png',
      images: ['https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/ligaFGroup.png'].concat([1,2,3,4,5].map(function (n) { return 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@35fd8b0/sbc/pina/g' + n + '.jpg'; })),
      groupNames: ["Spain", "Sevilla", "Atlético Madrid", "Alavés", "Pina's Hybrid"] },
    { id: 'michael-olise', name: 'Michael Olise', rating: 91, tag: 'New', cat: 'standard', added: '2026-12-16',
      card: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/bundesligaGroup.png',
      images: ['https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/bundesligaGroup.png'].concat([1,2,3,4,5].map(function (n) { return 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@f2fbd6a/sbc/olise/g' + n + '.jpg'; })),
      groupNames: ['France', 'Stuttgart', 'Elversberg', 'Union Berlin', "Olise's Hybrid"] },
    { id: 'fullkrug', name: 'Niclas Füllkrug POTM', rating: 85, tag: 'New', cat: 'standard', added: '2026-12-16',
      card: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/bundesligaGroup.png',
      images: ['https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/bundesligaGroup.png'].concat([1,2,3,4,5,6].map(function (n) { return 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@f2fbd6a/sbc/fullkrug/g' + n + '.jpg'; })),
      groupNames: ['Germany', 'Dortmund', 'Paderborn', 'Mainz', 'Hoffenheim', "Füllkrug's Hybrid"] },
    { id: 'calo', name: 'Giacomo Calò POTM', rating: 85, tag: 'New', cat: 'standard', added: '2026-12-16',
      card: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/serieAGroup.png',
      images: ['https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/serieAGroup.png'].concat([1, 2, 3, 4, 5].map(function (n) { return 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@f2fbd6a/sbc/calo/g' + n + '.jpg'; })),
      groupNames: ['Italy', 'Sassuolo', 'Atalanta', 'Lecce', "Calò's Hybrid"] },
    { id: 'chloe-kelly', name: 'Chloe Kelly', rating: 88, tag: 'New', cat: 'standard', added: '2026-12-16',
      card: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/flashbackGroup.png',
      images: ['https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/flashbackGroup.png'].concat([1,2,3,4,5].map(function (n) { return 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@bf2b222/sbc/kelly/g' + n + '.jpg'; })),
      groupNames: ['England', 'Everton', 'Manchester City', 'Arsenal', "Kelly's Hybrid"],
      credit: 'u/tm4p29 on r/MADFUT' },
    { id: 'sinayoko', name: 'Lassine Sinayoko POTM', rating: 86, tag: 'New', cat: 'standard', added: '2026-12-16',
      card: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/ligue1Group.png',
      images: ['https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@30d344d/sbc/badges/ligue1Group.png'].concat([1,2,3,4,5].map(function (n) { return 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@bf2b222/sbc/sinayoko/g' + n + '.jpg'; })),
      groupNames: ['Mali', 'Lorient', 'Rennes', 'Lens', "Sinayoko's Hybrid"] },
    { id: 'varane', name: 'Raphaël Varane', tag: 'New', cat: 'madfut', added: '2026-12-15',
      card: BDG + 'varane.webp',
      images: [BDG + 'varane.webp'].concat([1,2,3,4,5,6,7,8].map(function (n) { return KX5 + 'varane/g' + n + '.jpg'; })),
      groupNames: ['France', 'Lens', 'Real Madrid', 'Manchester United', '3x La Liga Champion', '13-14 Champions League', '2018 World Cup', "Varane's Hybrid"],
      credit: 'u/biko_nellic on r/MADFUT' },
    { id: 'zola', name: 'Gianfranco Zola', tag: 'New', cat: 'madfut', added: '2026-12-15',
      card: BDG + 'zola.webp',
      images: [BDG + 'zola.webp'].concat([1,2,3,4,5,6,7].map(function (n) { return KX4 + 'zola/g' + n + '.jpg'; })),
      groupNames: ['Italy', 'Napoli', 'Parma', 'Chelsea', 'Serie A Champion', '1994 World Cup', "Zola's Hybrid"],
      credit: 'u/biko_nellic on r/MADFUT' },
    { id: 'blaszczykowski', name: 'Jakub Błaszczykowski', tag: 'New', cat: 'madfut', added: '2026-12-15',
      card: BDG + 'kuba.webp',
      images: [BDG + 'kuba.webp'].concat([1,2,3,4,5].map(function (n) { return KX4 + 'kuba/g' + n + '.jpg'; })),
      groupNames: ['Poland', 'Borussia Dortmund', '11-12 Bundesliga', '12-13 Champions League', "Błaszczykowski's Hybrid"],
      credit: 'u/biko_nellic on r/MADFUT' },
    { id: 'malen-world-potm', name: 'Malen World POTM', rating: 94, tag: 'New', cat: 'madfut', added: '2026-12-15',
      card: KX3 + 'malen/card.webp', cards: 146,
      images: [KX3 + 'malen/card.webp'].concat([1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(function (n) { return KX3 + 'malen/g' + n + '.jpg'; })),
      groupNames: ['Netherlands', 'Manchester United', 'Sassuolo', 'Greece', 'Germany', 'Parma', 'PSG', 'Monza', '23-24 Champions League', '25-26 Europa League', 'EURO 2024', '2026 World Cup', 'World POTM Nominee', "Malen's Hybrid"],
      credit: 'u/tm4p29 on r/MADFUT' },
    { id: 'konsa-world-potm', name: 'Konsa World POTM', rating: 94, tag: 'New', cat: 'madfut', added: '2026-12-15',
      card: KX2 + 'konsa/card.webp', cards: 135,
      images: [KX2 + 'konsa/card.webp'].concat([1,2,3,4,5,6,7,8,9,10,11,12,13].map(function (n) { return KX2 + 'konsa/g' + n + '.jpg'; })),
      groupNames: ['England', 'Croatia', 'Leeds United', 'Lille', 'Nottingham Forest', 'Bayern München', 'Everton', '2025-26 Europa League',
        '2017 U-20 World Cup', 'EURO 2024', '2026 World Cup', 'World POTM Nominee', "Konsa's Hybrid"],
      credit: 'u/tm4p29 on r/MADFUT' },
    { id: 'kane-world-potm', name: 'Kane World POTM', rating: 97, tag: 'New', cat: 'madfut', added: '2026-12-15',
      card: KX + 'kane/card.webp', cards: 146,
      images: [KX + 'kane/player.jpg'].concat([1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(function (n) { return KX + 'kane/g' + n + '.jpg'; })),
      groupNames: ['England', 'Croatia', 'Czech Republic', 'Augsburg', 'Viking', 'RB Leipzig', 'Arsenal', 'Borussia Dortmund',
        '18-19 Champions League', 'EURO 2024', '2026 World Cup', "2026 Ballon d'Or", 'World POTM Nominee', "Kane's Hybrid"],
      reqs: [
        ['England: 11', 'Leagues: min 6', 'Card types: min 4', 'Team rating: min 83', 'Chemistry: 33', 'Players: 11'],
        ['Croatia: 11', 'Leagues: min 6', 'Team rating: min 79', 'Chemistry: min 30', 'Players: 11'],
        ['Czech Republic: 11', 'Leagues: min 6', 'Team rating: min 76', 'Chemistry: min 30', 'Players: 11'],
        ['Augsburg: 11', 'Nations: min 9', 'Card types: min 3', 'Chemistry: min 30', 'Players: 11'],
        ['Viking: 11', 'Nations: min 6', 'Card types: min 3', 'Chemistry: min 30', 'Players: 11'],
        ['RB Leipzig: 11', 'Nations: min 8', 'Card types: min 4', 'Team rating: min 79', 'Chemistry: min 30', 'Players: 11'],
        ['Arsenal: 11', 'Nations: min 7', 'Special cards: min 2', 'Team rating: min 83', 'Chemistry: min 30', 'Players: 11'],
        ['Borussia Dortmund: 11', 'Nations: min 9', 'Card types: min 4', 'Chemistry: min 30', 'Players: 11'],
        ['Liverpool: min 1', 'Borussia Dortmund: min 1', 'Lombardia FC: min 1', 'Barcelona: min 1', 'Nations: min 5', 'Special cards: min 1', 'Icons & Heroes: max 1', 'Chemistry: 33', 'Players: 11'],
        ['Spain: min 1', 'Netherlands: min 1', 'Switzerland: min 1', 'Slovakia: min 1', 'Leagues: min 4', 'Icons & Heroes: max 1', 'Chemistry: min 31', 'Players: 11'],
        ['Norway: min 1', 'Mexico: min 1', 'Argentina: min 1', 'France: min 1', 'Croatia: min 1', 'Leagues: min 4', 'Icons & Heroes: max 1', 'Chemistry: 33', 'Players: 11'],
        ['C. Ronaldo: min 1', 'Messi: min 1', 'Rodri: min 1', 'Charlton: min 1', 'Card types: min 6', 'Leagues: min 4', 'Nations: min 4', 'Icons & Heroes: max 1'],
        ['Kane: min 1', 'Olise: min 1', 'Lamine Yamal: min 1', 'World POTM Nominee: 3', 'Players: 3'],
        ['England: min 1', 'Bayern München: min 1', 'Spurs: min 1', 'Special cards: min 2', 'Icons & Heroes: max 1', 'Leagues: min 5', 'Nations: min 5', 'Team rating: min 85', 'Chemistry: 33', 'Players: 11']
      ],
      note: 'Hybrid groups: no icons, except Charlton, who you need.',
      credit: 'u/michelhallal10 on r/MADFUT' }
  ];

  var CATS = [
    { id: 'madfut', name: 'Madfut', b: ['m2', 'm1', 'm3'], c1: '#ffb547', c2: '#ff5e3a', live: false },
    { id: 'leagues', name: 'Leagues', b: ['l1', 'l2', 'l3'], c1: '#ff4fd8', c2: '#8a5cff', live: false },
    { id: 'standard', name: 'Standard', b: ['s2', 's1', 's3'], c1: '#5aa8ff', c2: '#a35cff', live: false },
    { id: 'live', name: 'Live', b: ['v1', 'v2', 'v3'], c1: '#35f0d0', c2: '#2f8bff', live: true }
  ];

  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function money(n) { return CUR + n.toFixed(2); }
  function req(url, cb) {
    var done = false, t = setTimeout(function () { if (!done) { done = true; cb(null); } }, 8000);
    try { fetch(url).then(function (r) { return r.status === 404 ? { value: 0 } : (r.ok ? r.json() : null); }).then(function (d) { if (done) return; done = true; clearTimeout(t); cb(d && typeof d.value === 'number' ? d.value : null); }, function () { if (!done) { done = true; clearTimeout(t); cb(null); } }); } catch (e) { cb(null); }
  }

  /* ---------- state saved on this device ---------- */
  var DONE = {}; try { DONE = JSON.parse(ls('mfsbc_done') || '{}') || {}; } catch (e) { DONE = {}; }
  function setDone(id, v) { if (v) DONE[id] = 1; else delete DONE[id]; ls('mfsbc_done', JSON.stringify(DONE)); }
  function votes(id) { return parseInt(ls('mfsbc_n_' + id), 10) || 0; }

  function readList(root) {
    var s = root.querySelector('script'); if (!s) return [];
    var t = s.textContent, a = t.indexOf('var CDN'), b = t.indexOf('];', a);
    if (a < 0 || b < 0) return [];
    try { return new Function(t.slice(a, b + 2) + '; return SBCS;')() || []; } catch (e) { return []; }
  }
  var PLAYERS = {"calo": "Girelli,Zaccagni,Berardi,Bonansea,Caruso,Calafiori,Salvai,Buongiorno,Linari,Kayode,Palmisani,Esposito,Laurienté,Koné,Matić,Thorstvedt,Rafael Obrador,Odenthal,Idzes,Van der Brempt,Zacchi,Krstović,De Ketelaere,Zalewski,Pašalić,Éderson,Rowe,Zappacosta,Kolašinac,Kossounou,Bellanova,Sportiello,Geubbels,Bleve,N'Dri,Ilić,Ngom,Kovač,Gallo,Tiago Gabriel,Gaspar,Pierotti,Falcone,Lautaro Martínez,Pedro Gonçalves,Pulisic,Rodrigo Mora,Çalhanoğlu,Modrić,Carlos Augusto,Rrahmani,Akanji,Di Lorenzo,De Gea", "fullkrug": "Cerci,Nankishi,Adeyemi,Mahmoud,Senß,Wirtz,Raum,Minge,Koch,Gwinn,Baumann,Beier,Guirassy,Fábio Silva,Karetsas,dos Santos,Sabitzer,Svensson,Bensebaini,Emre Can,Ryerson,Meyer,Zeitler,Batista Meier,Đurić,Vidović,Philippe,Castañeda,Lippmann,ter Horst,Awortwie-Grant,Obermair,Schubert,Strickler,Becker,Caci,Amiri,Sano,Lee Jae Sung,Widmer,Kohr,Posch,Mwene,Zentner,Kramarić,Hložek,Wimmer,Avdullahu,Prass,Lemperle,Bernardo,Kabak,Machida,Coufal,Kofane,Gnabry,Engelhardt,Dinkçi,Davies,Tah,Anton,Laimer,Kobel", "michael-olise": "Mandron,Coman,Cascarino,Zaïre-Emery,Thomasson,Lebeau,Baltimore,Konaté,Renard,Koundé,Picaud-Inconnu,Pejčinović,Billa,Tiago Tomás,Achcińska,El Khannouss,Leweling,Mittelstädt,Chabot,Hendriks,Assignon,Giuliani,Futkeu,Mokwa,Zimmerschied,Schmahl,Poręba,Adam,Petkov,Rohr,Seifert,Mickelson,Boss,Ilić,Friedrich,Weidauer,Gräwe,Pawollek,Khedira,Köhn,Steuerwald,Van den Bosch,Trimmel,Böhi,Dallinga,Schick,Svensson,Banzuzi,Diaby,Davies,Lukeba,Orbán,Ryerson,Neuer", "malen-world-potm": "Malen,Summerville,van Koppen,Reijnders,Gravenberch,Kuyt,Bakker,Spitse,de Vrij,Timber,van Domselaar,Šeško,Tielemans,Mount,Matheus Cunha,Awujo,Mbeumo,León,Janssen,Le Tissier,Mazraoui,Tullis-Joyce,Koné,Esposito,Laurienté,Thorstvedt,Matić,Berardi,Rafael Obrador,Idzes,Odenthal,Van der Brempt,Murić,Kostoulas,Masouras,Konstantelias,Kyziridis,Giakoumakis,Karetsas,Giannoulis,Mavropanos,Koulierakis,Vagiannidis,Barkas,Schüller,Undav,Anyomi,Huth,Senß,Wirtz,Mittelstädt,Tah,Rüdiger,Gwinn,Baumann,Touré,Frigan,Adrián Bernabé,Carboni,Almqvist,Keita,Caviglia,Ndiaye,Delprato,Diego Carlos,Valeri,Leuchter,Feller,Ajibade,Fabián Ruiz,Doué,Zaïre-Emery,Olga Carmona,Marquinhos,Dudek,Hakimi,Safonov,Robinson,Zeballos,Colpani,Ngonge,Akinsanmiro,Pessina,Kouadio,Ziółkowski,Birindelli,Törnqvist,Thuram,David,Lee Kang In,Akliouche,Hjulmand,Toletti,Camavinga,Pavard,Mbock,Pubill,Musso,Piccoli,Shankland,Hrošovský,Sanson,Schweinsteiger,Moro,McCrorie,Vitík,Vavro,Clauss,Skorupski,Birligea,Morissaint,Malard,Schmid,Zieliński,Spence,Lacroix,Palmisani,Jansson,Diop,Berghuis,Minamino,Camara,Klaassen,Abdi,Blind,Nusa,Guirassy,Brugts,Nwaneri,de Jong,de Roon,Maatsen,Schlotterbeck,Anton,Wilms,Kobel", "konsa-world-potm": "Konsa,Toney,White,Eze,Foden,Walsh,Rogers,Greenwood,Godwin-Malifé,Cooper,Scott,Pickford,Petković,Budimir,Vlašić,Kramarić,Kovačić,Stanišić,Smolčić,Vušković,Šutalo,Gvardiol,Kahlina,Okafor,Nmecha,Bahoya,Tanaka,Stach,Wilson,Gudmundsson,Bijol,Muharemović,Justin,Trafford,Igamane,Ueda,Haraldsson,Mukau,Bentaleb,Perrin,Perraud,Ngoy,Alexsandro,Tiago Santos,Özer,Wood,Gibbs-White,Kalimuendo,Ndoye,Schlager,Savona,Williams,Diomande,Milenković,Muñoz,Sels,Edna Imade,Gnabry,Dallmann,Saibari,Laimer,Bischof,Davies,Kim Min Jae,Viggósdóttir,Gwinn,Mahmutovic,Barry,Mykolenko,Dewsbury-Hall,Ornella Vignola,Nørgaard,Kramžar,Pacheco,Galli,Ishikawa,O'Brien,Piccoli,Riise,Pobega,André,Jair Cunha,Murillo,Beste,Backhaus,Berterame,Son Heung Min,Segovia,Akliouche,Raposo,Bright,Camavinga,Toletti,Mbock,Samoura,Chevalier,Šeško,Samu,Rashford,Moncayola,Moi Gómez,Gabri Veiga,Dorgu,Gerard Martín,Laia Aleixandri,Juanlu Sánchez,Petrović,Schade,Rosier,Leroy Sané,Gündoğan,Janelt,Iñaki Williams,Doorsoun,Koch,Diego Rico,Alex Padilla,Grimaldo,Verbruggen,Mayulu,Gyökeres,Tzolis,Saka,Kamara,Karchaoui,Deslandes,Konaté,Tchouaméni,David Raya", "kane-world-potm": "Kane,Toney,Oates,Greenwood,Walsh,Rogers,Stanway,Lewis-Potter,Cooper,Bronze,Pickford,Matanović,Beljo,Pašalić,Baturina,Perišić,Kovačić,Sučić,Stanišić,Šutalo,Vušković,Livaković,Šulc,Hložek,Svitková,Cahynová,Černý,Bucha,Jemelka,Holeš,Krejčí,Coufal,Kovář,Rodrigo Ribeiro,Gregoritsch,Ibrahimović,Küçükşahin,Jakić,Rieder,Suso,Matsima,Gouweleeuw,Banks,Dahmen,Christiansen,Frimpong,Tripić,Bjørdal,Bell,Hansen,Vevatne,Stensness,Belko,Bjørshol,Jacobsen,Ramsak,Banzuzi,Baumgartner,Raum,Seiwald,Bakayoko,Lukeba,Orbán,Veefkind,Nusa,Herzog,Mikel Merino,Tzolis,Reuteler,Blackstenius,Ødegaard,Little,Calafiori,Catley,Hincapié,Timber,van Domselaar,Fábio Silva,Konstantelias,Chukwuemeka,Nwaneri,Guirassy,Kaba,Svensson,Bensebaini,Emre Can,Ryerson,Meyer,Gabriel Jesus,Adeyemi,Ngumoha,Bellingham,de Jong,Spence,Stones,Christensen,Miley,Keating,Inma Gabarro,Berenguer,Clara Pinedo,Irene Oguiza,Beñat Prados,Ornella Vignola,Bard,van Hecke,Elvedi,Pedro Porro,Dúbravka,Oršić,Vargas,Sørloth,Mendy,Gvardiol,Lejeune,Smolčić,Musso,João Félix,Cristiano Ronaldo,Messi,Rodri,Charlton,Marc Bernal,Sara Ortega,Luján,Marina Artero,Pope,Lamine Yamal,Olise,Saibari,Holdt,Maddison,Harder,Gallagher,Patri Guijarro,Davies,Irene Paredes,Upamecano,Sombath,Cata Coll", "varane": "Becho,Hatchi,Mateo,Kanté,Dali,Cherki,Fleury,Ganiou,Sarr,Mellot,Restes,Édouard,Ivanović,Hazard,Haidara,Abdulhamid,Udol,Gradit,Todibo,Aguilar,Jourdren,Carlos Espí,Rodrygo,Endrick,Senß,Güler,Angeldahl,Levels,Asencio,Andersson,Antônia Silva,Lunin,Mbeumo,Matheus Cunha,Bizet,Mount,Tielemans,Zigiotti,Shaw,Yoro,Janssen,Amad,Tullis-Joyce,Gabriel Jesus,Cucho Hernández,Diomande,Berenguer,Rodríguez,Moleiro,Gerard Martín,Laporte,Natan,Mandi,Dmitrović,Gio Garbelini,Hack,Henrichs,Bischof,Douglas Luiz,Gabriel Sara,Gosens,Ito,Kohr,Weiser,Urbig,Raúl De Tomás,Swedberg,Sučić,Elliott,David Otorbi,Mangala,Starfelt,Muriqi,Diakhaby,Vandevoordt,Šeško,Mittelstädt,Stiller,Engelhardt,Diogo Dalot,Raum,Lakrar,Darlow", "zola": "Kean,Girelli,Caruso,Serturini,Kayode,Cristante,Locatelli,Lenzini,Vescovi,Adorni,Di Gregorio,Lucca,Højlund,Lang,Gilmour,Zieliński,Diego Moreira,Olivera,Beukema,Rafa Marín,Badiashile,Provedel,Frigan,Romero,Carboni,Caviglia,Keita,Almqvist,Valeri,Diego Carlos,Delprato,Britschgi,Adrián Bernabé,Malard,Kaptein,Beever-Jones,Gittens,Lavia,Palestra,Pep Chavarría,Björn,Bronze,James,Penders,Malen,Rowe,Diao,Yıldız,Sučić,Colpani,Akanji,Molina,Svilar,Rodríguez,Enciso,Matheus Cunha,Gruev,Nico González,Konsa,Riad,Aina,Maatsen,Sharman-Lowe,Dimarco,Honorat,Gusto,Tonali,Mwene,Ginter,Fofana,Urbig", "chloe-kelly": "Kelly,Crouch,White,Grealish,James,Clarke,Garner,Charles,Stones,Maguire,Alexander-Arnold,Johnstone,Mouchon,Momiki,Inma Gabarro,Jones,Hayashi,Ornella Vignola,Pacheco,Galli,Mace,Blundell,Brosnan,Miedema,Hemp,Fowler,Blindkilde Brown,Lohmann,Coffey,Rose,Knaak,Shimizu,Yamashita,Cerci,Foord,Smith,Blackstenius,Little,Reuteler,Hinds,Catley,De Almeida,Holmberg,Damm,Gordon,Gnabry,Brand,Adeyemi,Senß,Brandt,Balde,Ginter,Koch,Kett,Szczęsny", "sinayoko": "Sinayoko,Traoré,Nene,Doumbia,Sangaré,Doucouré,Camara,Dembele,Diawara,Tosin,Faye,Daniel Semedo,Avom Ebong,Le Bris,Mbamba,Kouassi,Talbi,Mendy,Katseris,Mvogo,Soumaré,Embolo,Al Tamari,Blas,Szymański,Cissé,Merlin,Rouault,Cresswell,Reynolds,Samba,Ivanović,Éloissaint,Aggoune,Hazard,Thauvin,Haidara,Chávez,Baidoo,Ganiou,Abdulhamid,Risser,João Neves,Doué,Zaddy,Fabián Ruiz,Arcus,Tagliafico,Niakhaté,Marquinhos,Tiago Santos,Safonov", "blaszczykowski": "Błaszczykowski,Kuba,Milik,Krezyman,Jedlińska,Zalewski,Achcińska,Szymański,Kamiński,Zawistowska,Dudek,Frankowski,Skorupski,Inácio,Fábio Silva,Karetsas,Konstantelias,Kaba,Bellingham,Svensson,Bensebaini,Nwaneri,Mwene,Rønnow,Guirassy,Asllani,Grifo,Tillman,Baku,Kabak,Medina,Laimer,Nicolas,Alara,Millene Cabral,Fred,Guilherme,Angelina,Vanderson,Pedro Henrique,Vitor Reis,Vitor Carvalho,Antônia Silva,Lucas Perri,Petermann,Hack,Henrichs,Engelhardt,Serdar,Adeyemi,Balde,Anton,Wedemeyer,Koundé,Szczęsny", "claudia-pina": "Hugo Duro,Guruzeta,Balde,Moleiro,Gavi,Oihane Hernández,Mika Mármol,Iñigo Martínez,Jana,Pedro Porro,Lola Gallardo,Alvarez,Kanteh Cham,Raquel Morcillo,Laura Pérez,Rosa Márquez,Cortés,Blom,Alice Marques,Eva Llamas,Clau Blanco,Esther Sullastres,Amaiur Sarriegi,Gio Garbelini,Jensen,Kühl,Csiszár,Luany,Poljak,Lucía Rodríguez,Calligaris,Fernández,Andrea Gómez,Ane Azkona,Brasero,Aït El Haj,Falfán,Laia Parera,Holmgaard,Sofía Fuente,Elene Viles,Polozen,Schröder,Brugts,Beerensteyn,Paula Fernández,Vicky López,Fiamma Benítez,Sara Ortega,Ainhoa Moraza,Lauren Leal,Eva Navarro,Frohms", "nicolas-jackson": "Jackson,Diao,Mané,Dia,Sarr,Gueye,Ismail Jakobs,Koulibaly,Niakhaté,Niang,Mendy,Igor Thiago,Damsgaard,Jensen,Anthony,Janelt,Sangaré,Lewis-Potter,Ajer,van den Berg,Kayode,Kelleher,Fowler,Doku,Ndiaye,Coffey,Anderson,Bouaddi,Gvardiol,Guéhi,Greenwood,Matheus Nunes,Yamashita,Rodrigo Muniz,Gonzalo,Kevin,Larsson,Iwobi,Bobb,Robinson,Andersen,Affengruber,Tete,Leno,Kostoulas,Rashford,Wharton,McGinn,Kulusevski,León,Schär,Diomande,Araujo,Mamardashvili", "pascal-gross": "Gnabry,Leroy Sané,Adeyemi,Mukhtar,Havertz,Senß,Raum,Rüdiger,Minge,Linder,Frohms,Jackson,Garnacho,Mbaye,Kielland,Buendia,Manzambi,Ruggeri,Cissé,Lindelöf,Wilms,Suzuki,Welbeck,Kaptein,Geovany Quenda,Rogers,Henderson,Palestra,Pep Chavarria,Buchanan,Lacroix,Bronze,Penders,Thomas-Asante,Gboho,Mason-Clark,Rudoni,Onyeka,van Ewijk,Dasilva,Yirenkyi,Pinnock,Amenda,Rushworth,Blackstenius,Tzolis,Zubimendi,Mikel Merino,White,Lewis-Skelly,Calafiori,Catley,Reid,Fox,van Domselaar,Fofana,Victor Muñoz,Schlager,Tavernier,Miley,Chilwell,Jorge Cuenca,Dunk,Amad,Tzolakis", "mbappe": "Nkunku,Barcola,Doué,Cherki,Sissako,Dumets,Bacha,Lacroix,Ganiou,Koundé,Maignan,Gerard Moreno,Ayoze,Moleiro,Carlos Macià,Diatta,Pépé,Carlos Romero,Foyth,Renato Veiga,Mouriño,Gulácsi,Ure,Vargas,Ejuke,Rosa Márquez,Laura Pérez,Fofana,Suazo,Kike Salas,Carmona,Juan Iglesias,Vlachodimos,Vicky López,Gordon,Adeyemi,Gavi,Laia Aleixandri,Kika Nazareth,Brugts,Christensen,João Cancelo,Cata Coll,Alvarez,Sørloth,Rodrygo,Lee Kang In,de Jong,Moi Gómez,Álvaro Carreras,Hancko,Konaté,Boselli,Joan García", "raphinha": "Endrick,Matheus Cunha,Rodrygo,Marta,Casemiro,Fabinho,Mauro Júnior,Carlos Augusto,Éder Militão,Ibañez,Ederson,Iván Romero,Etta Eyong,Paco Cortés,Dani Requena,Ratkov,Xavi Grande,Manu Sánchez,Tape,Mandi,Víctor García,Ryan,Guliashvili,Iván Martín,André Almeida,Iñigo Vicente,Sergio Canales,Andrés Martín,Belocian,González,Pedro Felipe,Eriksson,Agirrezabala,Álvarez,Félix Correia,Ejuke,Laura Pérez,Gemma Gili,Agoumé,Vargas,Carmona,Kike Salas,Juan Iglesias,Vlachodimos,Hugo Duro,Sørloth,Nico Williams,Güler,Gavi,Hjulmand,Suazo,Rüdiger,Romero,Dumfries,Musso", "malen-serie-a": "Gakpo,Ravensbergen,Beerensteyn,Simons,Banzuzi,Mijnans,Brugts,Spitse,de Vrij,Dumfries,van Domselaar,Beto,Pedro Gonçalves,Parisi,Atta,Dodô,Fagioli,Mastantuono,Drăgușin,Ranieri,Alex Jiménez,De Gea,Bleve,Banda,N'Dri,Ilić,Kovač,Coulibaly,Gallo,Pérez,Gaspar,Pierotti,Falcone,Adams,Simeone,Biraghi,Casadei,Daniel Bragança,Aboukhlal,Zapata,Ismajli,Saúl Coco,Patterson,Lucas Perri,Kean,Frattesi,Lobotka,Ederson,Carlos Augusto,Ndicka,Mario Hermoso,Di Lorenzo,Palmisani", "ainhoa-marin": "Edna Imade,Miguel Gutiérrez,Pedro Porro,Marco Asensio,Aleix García,Isco,Álvaro Carreras,Mika Mármol,Iñigo Martínez,Vivian,Misa,Carol Marín,Tere Morató,Elloh,Marcano,Mbadi,Mrabet,Pauleta Sancho,Lena Pérez,Sáez,Sara Tamarit,Jana Xin,Kerolin Nicoli,Patri Guijarro,Vicky López,Clara Serrajordi,Schertenleib,Kika Nazareth,Brugts,Laia Aleixandri,Irene Paredes,Marta Torrejón,Cata Coll,Anita Marcos,Browne,Laura Martínez,Ana Velázquez,Naima García,Anna Torrodà,Lucía Vallejo,Raquel García,Paula Coba,Patri Ojeda,Salvador,Schröder,Beerensteyn,Elena Julve,Senß,Caruso,Lauren Leal,Lakrar,Eva Navarro,Frohms", "ferran-torres": "Ferran Torres,Sancet,Vicky López,Fiamma Benítez,Zubimendi,Dani Olmo,Mika Mármol,Álvaro Carreras,Laporte,Eric García,De Gea,Soumaré,Embolo,Al Tamari,Reynolds,Blas,Thomasson,Merlin,Rouault,Cresswell,Frankowski,Samba,Mboup,Mama Baldé,Doumbia,Nonge,Zogbé,Magnetti,Locko,Lloris,Chardonnet,Lala,Selvik,Bourdieu,Gouiri,Abdelli,Igor Paixão,Garbino,Højbjerg,Emerson Palmieri,Egan-Riley,Aguerd,Weah,Burns,Balogun,Lepaul,Camara,Thauvin,Tagliafico,Ganiou,Zakaria,Zaïre-Emery,Safonov", "austrian-bundesliga": "Akbulut,Afrifa,Gashi,Weixelbraun,Grabher,Kacuri,Danilo,Voisine,Pertlwieser,Gmeiner,Böhm,Eggestein,Kanté,Mörth,Schablas,Ranftl,Maybach,Saljic,Wiesinger,Jusic,Buhari,Wedl,Italiano,Hofleitner,Smits,Guerti,Michorl,Koch,Gragger,Markovic,Sollbauer,Trummer,Nicht,Fridrikas,Onuoha,Karner,Markuš,Diarra,Gerstl,Urrutia,Schopp,Wilfinger,Dalpiaz,Maric,Usor,Adeniran,Kalajdžić,Dibango,Smakaj,Elfadli,Bello,Kébé,Andrade,Jørgensen,Schützenauer,Tabakovic,Konaté,Vertessen,Baidoo,Tohumcu,Mazurek,Schmid,Boma,Mellberg,Krätzig,Früchtl,Kara,Haidara,Adamsen,Dahl,Seidl,Tilio,Horn,Marcelin,Vincze,Schöller,Orgler,Nakano,Diawara,Cosgun,Scherf,Yalcin,Jäger,Eisschill,Milojevic,Rahmani,Henrique Bell,Piffer,Sissoko,Boguo,Sorg,Schwab,Scholl,Aisowieren,Rossdorfer,Kirnbauer,Chukwudi,Malicsek,Wimmer,Diakité,Mamageishvili,Weiper,Matoshi,Kiteishvili,Balbo,Heil,Geyrhofer,Malic,Kayombo,Sabitzer,Neuner,Wels,Satin,Goiginger,Falkner,Gschösser,Boras,Celic,Oswald,Eckmayr,Vrioni,Schwarz,Vukojevic,Agyemang,Fitz,Diabaté,Piesinger,Wohlmuth,Skubl"};
  function fold(t) { t = String(t || '').toLowerCase().replace(/ł/g, 'l').replace(/ø/g, 'o').replace(/ß/g, 'ss').replace(/đ/g, 'd').replace(/ı/g, 'i'); try { t = t.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) {} return t; }
  function norm(x, i) {
    var m = META[x.id] || {}, o = {};
    for (var k in x) o[k] = x[k]; for (var k2 in m) if (o[k2] == null) o[k2] = m[k2];
    o.cat = o.cat || 'standard';
    o.plist = (PLAYERS[o.id] || '').split(',').filter(Boolean); o.hay = fold([o.name, o.cat, o.tag || '', (o.groupNames || []).join(' | '), o.plist.join(' | ')].join(' | '));
    o.groups = Math.max(1, (o.images || []).length - 1);
    o.cards = o.cards || o.groups * 11;
    o.price = Math.round(o.cards * PER_CARD * 100) / 100;
    o.order = i;
    o.endsT = o.ends ? new Date(o.ends + 'T23:59:59').getTime() : 0;
    o.isNew = /new/i.test(o.tag || '') || (o.added && (Date.now() - new Date(o.added).getTime()) < 4 * 864e5);
    return o;
  }
  function left(t) {
    var d = t - Date.now(); if (d <= 0) return 'Ended';
    var h = Math.floor(d / 36e5); return h >= 48 ? Math.floor(h / 24) + 'd left' : (h >= 1 ? h + 'h left' : '<1h left');
  }

  var CSS = [
    '#mfsx{--bg:#0f0b24;--gl:rgba(255,255,255,.06);--ln:rgba(255,255,255,.12);--mut:rgba(255,255,255,.62);color:#fff;font-family:"Clash Display",sans-serif;position:relative;margin:-56px -20px -64px;padding:96px 20px 70px;background:var(--bg);box-shadow:0 0 0 100vmax var(--bg);clip-path:inset(0 -100vmax)}',
    '#mfsx *{box-sizing:border-box}',
    '#mfsx .pc.rwc{position:relative;padding:16px 8px 18px;background:linear-gradient(160deg,#fff1b8 0%,#f2c14e 30%,#c98a12 70%,#7a4f08 100%);clip-path:polygon(50% 0,92% 6%,100% 16%,100% 84%,50% 100%,0 84%,0 16%,8% 6%);border-radius:0;filter:drop-shadow(0 8px 14px rgba(0,0,0,.45))}#mfsx .pc.rwc.mf{background:linear-gradient(160deg,#f1d9ff 0%,#a66bff 35%,#5b21b6 75%,#2a0f5c 100%)}#mfsx .pc.rwc::after{content:"";position:absolute;inset:3px;clip-path:inherit;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.35) 45%,transparent 60%);pointer-events:none}',
    '#mfsx .pc.rwc img{width:66%;height:auto;margin-top:0;margin-bottom:8px;filter:drop-shadow(0 4px 6px rgba(0,0,0,.35))}#mfsx .pc.rwc .r{position:absolute;left:12%;top:9%;font:800 17px/1 "Clash Display",sans-serif;color:#3a2600}#mfsx .pc.rwc.mf .r,#mfsx .pc.rwc.mf .n{color:#fff}#mfsx .pc.rwc .n{position:absolute;left:4px;right:4px;bottom:11%;text-align:center;font:700 10px/1 "Clash Display",sans-serif;color:#3a2600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;letter-spacing:.02em}',

    '#mfsx .inc{margin:8px 0 2px;padding:6px 10px;border-radius:10px;background:rgba(255,215,106,.1);border:1px solid rgba(255,215,106,.3);font-size:12.5px;color:rgba(255,255,255,.8);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#mfsx .inc b{color:#ffd76a;font-weight:600}',
    '#mfsx .h{font-size:clamp(28px,4.4vw,46px);font-weight:600;letter-spacing:-.02em;margin:0 0 6px;line-height:1.05}',
    '#mfsx .sub{color:var(--mut);font-size:15px;margin:0 0 26px}',
    /* tiles */
    '#mfsx .tl{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:34px}',
    '#mfsx .t{--c1:#fff;--c2:#fff;position:relative;border-radius:22px;padding:2px;background:linear-gradient(140deg,var(--c1),transparent 45%,transparent 60%,var(--c2));cursor:pointer;transition:transform .25s,box-shadow .25s;box-shadow:0 0 22px -6px var(--c1),0 0 30px -10px var(--c2);text-align:left;border:0;font:inherit;color:inherit}',
    '#mfsx .t:hover{transform:translateY(-4px);box-shadow:0 0 30px -4px var(--c1),0 0 40px -8px var(--c2)}',
    '#mfsx .t.on{box-shadow:0 0 0 2px #fff,0 0 36px -2px var(--c1)}',
    '#mfsx .ti{position:relative;border-radius:20px;height:100%;min-height:230px;overflow:hidden;background:radial-gradient(120% 90% at 50% 100%,color-mix(in srgb,var(--c2) 35%,transparent),transparent 60%),linear-gradient(180deg,#1c1640,#120d2c);padding:14px 14px 12px;display:flex;flex-direction:column}',
    '#mfsx .ti:before{content:"";position:absolute;inset:0;opacity:.18;background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2740%27 height=%2735%27%3E%3Cpath d=%27M0 35L20 0L40 35M0 35H40M10 17.5H30%27 fill=%27none%27 stroke=%27white%27 stroke-width=%27.7%27/%3E%3C/svg%3E");-webkit-mask:linear-gradient(180deg,#000,transparent 85%);mask:linear-gradient(180deg,#000,transparent 85%)}',
    '#mfsx .ti:after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.14) 50%,transparent 65%);transform:translateX(-120%);animation:mfsxSh 5s ease-in-out infinite}',
    '@keyframes mfsxSh{0%,60%{transform:translateX(-120%)}85%,100%{transform:translateX(120%)}}',
    '#mfsx .tn{position:relative;z-index:1;font-size:20px;font-weight:600;letter-spacing:.01em;text-shadow:0 0 14px var(--c1)}',
    '#mfsx .bd{position:relative;z-index:1;flex:1;display:flex;align-items:center;justify-content:center;margin:6px 0 8px;min-height:120px}',
    '#mfsx .bd img{display:block;height:auto;filter:drop-shadow(0 8px 14px rgba(0,0,0,.5));transition:transform .3s}',
    '#mfsx .bd .s{width:30%;margin:0 -7%;transform:translateY(8px);opacity:.92}',
    '#mfsx .bd .c{width:44%;position:relative;z-index:2;filter:drop-shadow(0 0 16px color-mix(in srgb,var(--c1) 70%,transparent)) drop-shadow(0 10px 16px rgba(0,0,0,.55))}',
    '#mfsx .t:hover .bd .c{transform:translateY(-4px) scale(1.04)}',
    '#mfsx .ct{position:relative;z-index:1;align-self:center;font-size:13px;font-weight:600;padding:6px 14px;border-radius:999px;background:rgba(0,0,0,.35);border:1px solid var(--ln);letter-spacing:.02em}',
    '#mfsx .ct b{color:var(--c1)}',
    /* toolbar */
    '#mfsx .bar{position:sticky;top:8px;z-index:5;display:flex;flex-direction:column;gap:12px;margin-bottom:22px;padding:12px;border-radius:20px;background:rgba(15,11,36,.82);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid var(--ln)}',
    '#mfsx .sr{position:relative}',
    '#mfsx .sr svg{position:absolute;left:14px;top:50%;transform:translateY(-50%);opacity:.6}',
    '#mfsx .sr input{width:100%;height:46px;border-radius:14px;border:1px solid var(--ln);background:var(--gl);color:#fff;font:500 15px "Clash Display",sans-serif;padding:0 14px 0 42px;outline:none;-webkit-appearance:none}',
    '#mfsx .sr input::placeholder{color:rgba(255,255,255,.45)}',
    '#mfsx .sr input:focus{border-color:#ffd34d;box-shadow:0 0 0 3px rgba(255,211,77,.18)}',
    '#mfsx .ch{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}',
    '#mfsx .ch::-webkit-scrollbar{display:none}',
    '#mfsx .cp{flex:0 0 auto;height:36px;padding:0 14px;border-radius:999px;border:1px solid var(--ln);background:var(--gl);color:#fff;font:600 13px "Clash Display",sans-serif;cursor:pointer;white-space:nowrap;transition:background .2s,border-color .2s}',
    '#mfsx .cp:hover{border-color:rgba(255,255,255,.3)}',
    '#mfsx .cp.on{background:#ffd34d;border-color:#ffd34d;color:#1a1300;box-shadow:0 0 14px -2px rgba(255,211,77,.7)}',
    '#mfsx .cp.k{border-color:color-mix(in srgb,var(--c1) 55%,transparent)}',
    '#mfsx .cp.k.on{background:var(--c1);border-color:var(--c1);color:#120d2c;box-shadow:0 0 14px -2px var(--c1)}',
    /* cards */
    '#mfsx .cnt{color:var(--mut);font-size:13px;margin:0 0 12px}',
    '#mfsx .gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:16px}',
    '#mfsx .cd{position:relative;border-radius:20px;background:linear-gradient(180deg,#1d1742,#140f31);border:1px solid var(--ln);padding:14px;display:flex;flex-direction:column;gap:12px;transition:transform .2s,border-color .2s,box-shadow .2s;cursor:pointer}',
    '#mfsx .cd:hover{transform:translateY(-3px);border-color:rgba(255,255,255,.25);box-shadow:0 14px 30px -14px rgba(0,0,0,.7)}',
    '#mfsx .cd.dn{border-color:rgba(61,220,132,.55)}',
    '#mfsx .tp{display:flex;gap:12px;align-items:center}',
    '#mfsx .pc{width:84px;flex:0 0 84px;aspect-ratio:3/4;border-radius:12px;background:radial-gradient(circle at 50% 40%,rgba(255,255,255,.12),transparent 70%);display:flex;align-items:center;justify-content:center}',
    '#mfsx .pc img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 6px 10px rgba(0,0,0,.5))}',
    '#mfsx .nm{font-size:19px;font-weight:600;line-height:1.1;margin:0 0 6px}',
    '#mfsx .tg{display:flex;flex-wrap:wrap;gap:5px}',
    '#mfsx .tg span{font-size:11px;font-weight:600;padding:3px 8px;border-radius:999px;background:rgba(255,255,255,.08);color:rgba(255,255,255,.85);white-space:nowrap}',
    '#mfsx .tg .nw{background:#ff3b5c;color:#fff;box-shadow:0 0 10px -2px #ff3b5c}',
    '#mfsx .tg .rt{background:#ffd34d;color:#1a1300}',
    '#mfsx .tg .en{background:rgba(255,140,60,.18);color:#ffb070}',
    '#mfsx .rw{display:flex;align-items:center;justify-content:space-between;gap:8px}',
    '#mfsx .ok{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 12px;border-radius:999px;border:1px solid var(--ln);background:transparent;color:#fff;font:600 12.5px "Clash Display",sans-serif;cursor:pointer}',
    '#mfsx .ok i{width:16px;height:16px;border-radius:50%;border:2px solid rgba(255,255,255,.5);display:inline-flex;align-items:center;justify-content:center;font-style:normal;font-size:10px}',
    '#mfsx .ok.on{background:rgba(61,220,132,.16);border-color:#3ddc84;color:#3ddc84}',
    '#mfsx .ok.on i{background:#3ddc84;border-color:#3ddc84;color:#0f0b24}',
    '#mfsx .lk{font-size:13px;font-weight:600;color:var(--mut)}',
    '#mfsx .by{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:44px;border:0;border-radius:14px;cursor:pointer;font:600 14px "Clash Display",sans-serif;color:#1a1300;background:linear-gradient(135deg,#ffe27a,#ffb800);box-shadow:0 6px 18px -6px rgba(255,190,0,.7);position:relative;overflow:hidden}',
    '#mfsx .by:after,#mfsv .by:after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.55) 50%,transparent 70%);transform:translateX(-120%);animation:mfsxSh 3.6s ease-in-out infinite}',
    '#mfsx .by small{font-weight:500;opacity:.75}',
    '#mfsx .em{grid-column:1/-1;text-align:center;color:var(--mut);padding:40px 10px;border:1px dashed var(--ln);border-radius:20px}',
    '#mfsx .h{text-align:center}#mfsx .sub{text-align:center;max-width:560px;margin-left:auto;margin-right:auto}@media (max-width:599px){#mfsx .h{margin:10px 0 26px!important}#mfsx .tl{margin-top:4px}}',
    '#mfsx .pick{grid-column:1/-1;position:relative;margin-bottom:28px;text-align:center;padding:30px 18px 28px;border-radius:22px;background:radial-gradient(60% 90% at 50% 0%,rgba(255,215,106,.12),transparent 70%),linear-gradient(165deg,rgba(40,31,96,.55),rgba(17,13,44,.7));border:1px solid rgba(255,255,255,.1);color:#fff}#mfsx .pick .ar{display:inline-block;font-size:30px;line-height:1;animation:mfsxUp 1.6s ease-in-out infinite;filter:drop-shadow(0 0 12px rgba(255,215,106,.7))}#mfsx .pick b{display:block;margin:10px 0 4px;font-size:clamp(17px,2.2vw,22px);font-weight:700}#mfsx .pick span{display:block;color:var(--mut);font-size:14px}@keyframes mfsxUp{50%{transform:translateY(-8px)}}@media (prefers-reduced-motion:reduce){#mfsx .pick .ar{animation:none}}',
    'html .mfduo-gone{display:none!important}html .ins-tile--cta.mfcta.mfduo-host .ins-tile__body-inner.ins-tile__body-inner{background:none!important;border:0!important;box-shadow:none!important;padding:0!important;max-width:880px!important;margin:34px auto 46px!important;overflow:visible!important}html .ins-tile--cta.mfduo-host .ins-tile__body-inner::before{display:none!important}html .ins-tile--cta.mfduo-host .ins-tile__body-inner>*:not(#mfduo){display:none!important}',
    '#mfduo{font-family:"Clash Display",sans-serif;text-align:center}#mfduo .hd{margin:0 0 16px;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.55)}#mfduo .row{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:22px}',
    '#mfduo .dc{--ac:#22d3ee;position:relative;display:block;border-radius:26px;padding:2px;overflow:hidden;isolation:isolate;text-decoration:none!important;transition:transform .3s cubic-bezier(.2,.8,.2,1),box-shadow .3s;box-shadow:0 20px 50px -28px var(--ac),0 0 26px -12px var(--ac)}#mfduo .dc.evo{--ac:#a855f7}#mfduo .dc:hover{transform:translateY(-5px);box-shadow:0 26px 60px -26px var(--ac),0 0 40px -8px var(--ac)}#mfduo .dc:active{transform:scale(.98)}',
    '#mfduo .dc:before{content:"";position:absolute;left:50%;top:50%;width:220%;aspect-ratio:1;margin:-110% 0 0 -110%;background:conic-gradient(from 0deg,transparent 0 52%,var(--ac) 68%,#ffd76a 80%,transparent 94%);animation:mfduoSpin 4.5s linear infinite;z-index:-2}#mfduo .dc.evo:before{animation-delay:-2.25s}#mfduo .dc:after{content:"";position:absolute;inset:2px;border-radius:24px;background:radial-gradient(90% 60% at 50% 0%,color-mix(in srgb,var(--ac) 26%,transparent),transparent 70%),linear-gradient(165deg,#251c5c,#120d2c 70%);z-index:-1}@keyframes mfduoSpin{to{transform:rotate(360deg)}}',
    '#mfduo .in{display:flex;flex-direction:column;align-items:center;gap:6px;padding:24px 16px 20px}#mfduo .in img{width:84px;height:84px;object-fit:contain;filter:drop-shadow(0 10px 22px var(--ac));animation:mfduoFl 4s ease-in-out infinite}#mfduo .dc.evo .in img{animation-delay:-2s}@keyframes mfduoFl{50%{transform:translateY(-7px) rotate(-3deg)}}',
    '#mfduo .in b{display:block;margin-top:4px;font-size:clamp(17px,2.2vw,25px);font-weight:800;line-height:1.1;color:#fff;-webkit-text-fill-color:#fff}#mfduo .in small{display:block;font-size:13.5px;line-height:1.35;color:rgba(255,255,255,.7)}#mfduo .in i{position:relative;overflow:hidden;display:inline-flex;align-items:center;gap:6px;margin-top:10px;padding:11px 20px;border-radius:999px;font-style:normal;font-weight:800;font-size:14.5px;color:#1a1300;background:linear-gradient(135deg,#ffd76a,#ff8a3c);box-shadow:0 10px 26px -12px rgba(255,138,60,.95)}#mfduo .in i:after{content:"";position:absolute;top:0;bottom:0;width:45%;left:-70%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.6),transparent);transform:skewX(-20deg);animation:mfShine 3.2s ease-in-out infinite}#mfduo .dc.evo .in i:after{animation-delay:1.6s}',
    '#mfduo .mid{position:absolute;left:50%;top:50%;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;z-index:3;pointer-events:none;display:flex;align-items:center;justify-content:center;font-size:16px;color:#1a1300;background:radial-gradient(circle,#fff6d6 0,#ffd76a 45%,#ff8a3c 100%);box-shadow:0 0 0 4px #0f0b24,0 0 22px 4px rgba(255,200,100,.65);animation:mfduoPulse 2.4s ease-in-out infinite}#mfduo .mid:before{content:"";position:absolute;left:50%;width:2px;top:-70px;bottom:-70px;margin-left:-1px;background:linear-gradient(180deg,transparent,rgba(255,215,106,.55),transparent);z-index:-1}@keyframes mfduoPulse{50%{box-shadow:0 0 0 4px #0f0b24,0 0 34px 10px rgba(255,200,100,.85);transform:scale(1.08)}}',
    '@media (max-width:768px){html .ins-tile--cta.mfcta.mfduo-host .ins-tile__body-inner.ins-tile__body-inner{margin:26px 12px 34px!important}#mfduo .hd{font-size:11.5px;margin-bottom:12px}#mfduo .row{gap:12px}#mfduo .dc{border-radius:20px}#mfduo .dc:after{border-radius:18px}#mfduo .in{padding:18px 8px 14px;gap:4px}#mfduo .in img{width:58px;height:58px}#mfduo .in b{font-size:16px}#mfduo .in small{font-size:11.5px}#mfduo .in i{margin-top:8px;padding:9px 12px;font-size:12.5px}#mfduo .mid{width:30px;height:30px;margin:-15px 0 0 -15px;font-size:12px}#mfduo .mid:before{top:-50px;bottom:-50px}}',
    '@media (prefers-reduced-motion:reduce){#mfduo .dc:before,#mfduo .in img,#mfduo .in i:after,#mfduo .mid{animation:none}}',
    '@media(max-width:900px){#mfsx .tl{grid-template-columns:repeat(2,1fr);gap:12px}#mfsx .ti{min-height:200px}}',
    '@media(max-width:560px){#mfsx{margin:-56px -20px -64px;padding:72px 14px 56px}#mfsx .tl{gap:10px}#mfsx .ti{min-height:170px;padding:10px 10px 10px;border-radius:18px}#mfsx .t{border-radius:20px}#mfsx .tn{font-size:16px}#mfsx .bd{min-height:90px}#mfsx .ct{font-size:11.5px;padding:5px 10px}#mfsx .gr{grid-template-columns:1fr}#mfsx .bar{top:4px;padding:10px}}',
    /* viewer */
    '#mfsv{position:fixed;inset:0;z-index:2147483000;background:rgba(8,6,20,.8);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;align-items:flex-end;justify-content:center;opacity:0;transition:opacity .25s;font-family:"Clash Display",sans-serif;color:#fff}',
    '#mfsv.on{opacity:1}',
    '#mfsv *{box-sizing:border-box}',
    '#mfsv .sh{position:relative;width:100%;height:94vh;height:94dvh;background:linear-gradient(180deg,#1d1742,#0f0b24);border:1px solid rgba(255,255,255,.12);border-bottom:0;border-radius:22px 22px 0 0;display:flex;flex-direction:column;transform:translateY(40px);transition:transform .3s cubic-bezier(.2,.8,.2,1);padding-bottom:env(safe-area-inset-bottom);overflow:hidden}',
    '#mfsv.on .sh{transform:none}',
    '#mfsv .hd{display:flex;align-items:center;gap:10px;padding:12px 12px 8px 14px;flex:0 0 auto}',
    '#mfsv .hd img{width:38px;height:50px;object-fit:contain}',
    '#mfsv .hd .tt{flex:1;min-width:0}',
    '#mfsv .hd b{display:block;font-size:17px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '#mfsv .hd small{color:rgba(255,255,255,.6);font-size:12px}',
    '#mfsv .x{flex:0 0 auto;width:36px;height:36px;border-radius:50%;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.06);color:#fff;font-size:20px;line-height:1;cursor:pointer}',
    '#mfsv .gt{flex:0 0 auto;display:flex;gap:6px;overflow-x:auto;padding:0 12px 8px;scrollbar-width:none;-webkit-overflow-scrolling:touch}',
    '#mfsv .gt::-webkit-scrollbar{display:none}',
    '#mfsv .gt button{flex:0 0 auto;height:30px;padding:0 12px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:#fff;font:600 12px "Clash Display",sans-serif;cursor:pointer;white-space:nowrap}',
    '#mfsv .gt button.on{background:#fff;color:#120d2c}',
    '#mfsv .bd{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}',
    '#mfsv .sd{display:contents}',
    '#mfsv .rq{order:1;flex:0 0 auto;display:flex;gap:5px;overflow-x:auto;padding:0 12px 8px;scrollbar-width:none;-webkit-overflow-scrolling:touch}',
    '#mfsv .rq::-webkit-scrollbar{display:none}',
    '#mfsv .rq b{display:none}',
    '#mfsv .rq span{flex:0 0 auto;white-space:nowrap;font-size:11px;font-weight:500;padding:4px 9px;border-radius:999px;background:rgba(138,92,255,.16);border:1px solid rgba(138,92,255,.35);color:#e6dcff}',
    '#mfsv .im{order:2;position:relative;flex:1 1 auto;min-height:0;display:flex;align-items:center;justify-content:center;padding:4px 10px 8px;touch-action:pan-y;overflow:hidden}',
    '#mfsv .im:before{content:"";position:absolute;left:50%;top:50%;width:70%;height:80%;transform:translate(-50%,-50%);background:radial-gradient(closest-side,rgba(138,92,255,.45),rgba(53,240,208,.12) 60%,transparent);filter:blur(30px);pointer-events:none}',
    '#mfsv .st{position:relative;z-index:1;height:100%;width:100%;display:flex;align-items:center;justify-content:center}',
    '#mfsv .ph{position:relative;height:100%;max-height:100%;max-width:100%;aspect-ratio:624/1114;border-radius:18px;overflow:hidden;background:#05140c;box-shadow:0 0 0 1px rgba(255,255,255,.16),0 0 26px -4px rgba(138,92,255,.75),0 0 56px -10px rgba(53,240,208,.45),0 20px 44px -12px rgba(0,0,0,.85);animation:mfsvIn .35s cubic-bezier(.2,.8,.2,1)}',
    '#mfsv .ph img{position:absolute;width:173%;height:121.2%;left:-36.5%;top:-10.55%;max-width:none}',
    '#mfsv .ph.raw img{width:100%;height:100%;left:0;top:0;object-fit:cover}',
    '#mfsv .ph:after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,.16) 50%,transparent 60%);transform:translateX(-130%);animation:mfsxSh 4.5s ease-in-out infinite;pointer-events:none}',
    '#mfsv .pl{display:block;height:88%;max-height:440px;max-width:100%;object-fit:contain;filter:drop-shadow(0 0 22px rgba(255,90,90,.5)) drop-shadow(0 0 50px rgba(138,92,255,.45)) drop-shadow(0 18px 30px rgba(0,0,0,.6));animation:mfsvIn .35s cubic-bezier(.2,.8,.2,1),mfsvFl 4s ease-in-out .4s infinite}',
    '@keyframes mfsvIn{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:none}}',
    '@keyframes mfsvFl{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}',
    '#mfsv .nv{position:absolute;z-index:2;top:50%;transform:translateY(-50%);width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.15);background:rgba(15,11,36,.75);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);color:#fff;font-size:18px;cursor:pointer}',
    '#mfsv .nv.p{left:6px}#mfsv .nv.n{right:6px}',
    '#mfsv .nt{order:3;flex:0 0 auto;margin:0 12px 6px;padding:6px 10px;border-radius:10px;background:rgba(255,211,77,.1);border:1px solid rgba(255,211,77,.28);color:#ffe9a6;font-size:11.5px;line-height:1.3}',
    '#mfsv .ft{order:4;flex:0 0 auto;padding:4px 12px 12px;display:flex;flex-direction:column;gap:8px}',
    '#mfsv .fr{display:flex;align-items:center;justify-content:space-between;gap:8px}',
    '#mfsv .vt{display:flex;align-items:center;gap:6px}',
    '#mfsv .vq{font-size:12px;color:rgba(255,255,255,.7);white-space:nowrap}',
    '#mfsv .vb{display:flex;gap:6px}',
    '#mfsv .vb button{height:34px;min-width:42px;padding:0 10px;border-radius:999px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.05);color:#fff;font:600 13px "Clash Display",sans-serif;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:5px}',
    '#mfsv .vb button.on{background:rgba(255,211,77,.18);border-color:#ffd34d}',
    '#mfsv .ok{flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 12px;border-radius:999px;border:1px solid rgba(255,255,255,.15);background:transparent;color:#fff;font:600 12.5px "Clash Display",sans-serif;cursor:pointer;white-space:nowrap}',
    '#mfsv .ok.on{background:rgba(61,220,132,.16);border-color:#3ddc84;color:#3ddc84}',
    '#mfsv .by{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:46px;border:0;border-radius:14px;cursor:pointer;font:600 14.5px "Clash Display",sans-serif;color:#1a1300;background:linear-gradient(135deg,#ffe27a,#ffb800);box-shadow:0 8px 22px -8px rgba(255,190,0,.8);position:relative;overflow:hidden}',
    '#mfsv .bn{font-size:11px;line-height:1.35;color:rgba(255,255,255,.5);text-align:center}',
    '@media(max-width:380px){#mfsv .vq{display:none}}',
    '#mfsv .gt i{font-style:normal;display:none}#mfsv .gt em{font-style:normal}',
    '#mfsv .gb,#mfsv .pg{display:none}',
    /* iPhone / small screens: one group at a time */
    '@media(max-width:599px){'+
      '#mfsv .hd{padding:10px 10px 6px 12px}#mfsv .hd img{width:30px;height:40px}#mfsv .hd b{font-size:15.5px}#mfsv .hd small{font-size:11px}#mfsv .x{width:32px;height:32px;font-size:18px}'+
      '#mfsv .gb{display:flex;align-items:center;gap:8px;margin:0 10px 8px;padding:6px;border-radius:14px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1)}'+
      '#mfsv .gp,#mfsv .gn{flex:0 0 auto;width:34px;height:34px;border-radius:10px;border:0;background:rgba(255,255,255,.08);color:#fff;font-size:20px;line-height:1;cursor:pointer}'+
      '#mfsv .gl{flex:1;min-width:0}#mfsv .gl b{display:block;font-size:15px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#mfsv .gl small{display:block;font-size:11px;color:rgba(255,255,255,.55)}'+
      '#mfsv .rt{flex:0 0 auto;height:34px;padding:0 10px;border-radius:10px;border:1px solid rgba(138,92,255,.5);background:rgba(138,92,255,.18);color:#e6dcff;font:600 11.5px "Clash Display",sans-serif;cursor:pointer;white-space:nowrap}'+
      '#mfsv .rt span{display:inline-flex;align-items:center;justify-content:center;min-width:17px;height:17px;margin-left:4px;border-radius:9px;background:#8a5cff;color:#fff;font-size:10px}'+
      '#mfsv .rqo .rt{background:#8a5cff;color:#fff}'+
      '#mfsv .gt{gap:5px;padding:0 10px 6px}#mfsv .gt button{width:28px;height:28px;padding:0;border-radius:50%;font-size:11px;display:inline-flex;align-items:center;justify-content:center}#mfsv .gt i{display:inline}#mfsv .gt em{display:none}'+
      '#mfsv .pg{display:block;height:3px;margin:0 10px 8px;border-radius:3px;background:rgba(255,255,255,.08);overflow:hidden}#mfsv .pg span{display:block;height:100%;border-radius:3px;background:linear-gradient(90deg,#8a5cff,#35f0d0);transition:width .3s}'+
      '#mfsv .rq,#mfsv .nt{display:none!important}'+
      '#mfsv .rqo .rq{display:flex!important;flex-wrap:wrap;overflow:visible;margin:0 10px 8px;padding:10px;border-radius:14px;background:rgba(138,92,255,.1);border:1px solid rgba(138,92,255,.3)}'+
      '#mfsv .rqo .nt{display:block!important;margin:0 10px 8px}'+
      '#mfsv .rqo .rq.none{display:none!important}'+
      '#mfsv .nv{display:none}#mfsv .im{padding:2px 10px 6px}'+
      '#mfsv .ft{padding:2px 10px 10px;gap:6px}#mfsv .vq{display:none}#mfsv .ok{height:32px;padding:0 11px;font-size:12px}#mfsv .vb button{height:32px;min-width:40px;font-size:12px}'+
      '#mfsv .by{height:44px;font-size:14px;border-radius:13px}#mfsv .bn{font-size:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
    '}',
    '@media(min-width:600px) and (max-width:999px){#mfsv{align-items:center}#mfsv .sh{width:min(640px,94vw);height:min(92vh,980px);height:min(92dvh,980px);border-radius:24px;border-bottom:1px solid rgba(255,255,255,.12)}}',
    /* laptop / iPad landscape: image left, info right */
    '@media(min-width:1000px){#mfsv{align-items:center}#mfsv .sh{width:min(1040px,94vw);height:min(88vh,820px);border-radius:24px;border-bottom:1px solid rgba(255,255,255,.12)}#mfsv .hd{padding:16px 16px 10px 20px}#mfsv .hd img{width:46px;height:60px}#mfsv .hd b{font-size:21px}#mfsv .gt{padding:0 20px 12px}#mfsv .gt button{height:34px;font-size:13px;padding:0 14px}#mfsv .bd{flex-direction:row;gap:22px;padding:0 20px 20px}#mfsv .im{order:0;flex:1 1 55%;padding:6px 40px;border-radius:20px;background:rgba(0,0,0,.18)}#mfsv .nv{width:40px;height:40px;font-size:20px}#mfsv .nv.p{left:10px}#mfsv .nv.n{right:10px}#mfsv .sd{display:flex;flex-direction:column;flex:0 0 340px;min-height:0;overflow-y:auto;gap:12px}#mfsv .rq{order:0;flex-wrap:wrap;overflow:visible;padding:14px;border-radius:16px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08)}#mfsv .rq b{display:block;width:100%;font-size:14px;font-weight:600;margin-bottom:4px}#mfsv .rq span{font-size:12px;padding:5px 10px}#mfsv .nt{order:0;margin:0;font-size:12.5px;padding:10px 12px}#mfsv .ft{order:0;margin-top:auto;padding:0;gap:10px}#mfsv .by{height:52px;font-size:15px}#mfsv .bn{font-size:12px}}',
    'html.mfsv-lock,html.mfsv-lock body{overflow:hidden!important}',
    'html.mfsx-pg,html.mfsx-pg body,html.mfsx-pg #ec-instantsite{background:#0f0b24!important;background-color:#0f0b24!important}@media (max-width:1024px){html.mfsx-pg #mfq{right:0!important;left:auto!important;top:auto!important;bottom:16px!important}html.mfsx-pg #mfq .mfq-launch{width:36px;height:56px;border-radius:14px 0 0 14px;padding:2px 0 2px 2px;animation:none}html.mfsx-pg #mfq .mfq-launch-in{border-radius:12px 0 0 12px}html.mfsx-pg #mfq .mfq-launch svg{width:20px;height:20px}html.mfsx-pg #mfq .mfq-launch:hover{transform:translateX(-3px)}html.mfsx-pg #mfq .mfq-badge{display:none}html.mfsx-pg #mfq .mfq-panel{position:fixed;right:16px;bottom:16px}html.mfsx-pg #mfs-btn{left:0!important;right:auto!important;top:auto!important;bottom:16px!important;width:36px!important;height:56px!important;border-radius:0 14px 14px 0!important;border-left:0!important;font-size:19px!important;animation:none!important}html.mfsx-pg #mfs-btn:hover{transform:translateX(3px)!important}html.mfsx-pg #mfs-btn .dot{display:none!important}}@media (max-width:520px){html.mfsx-pg #mfq .mfq-panel{right:0;bottom:auto}}#mfsx{isolation:isolate}#mfsx>:not(#mfsx-fall):not(.bar){position:relative}#mfsx>:not(#mfsx-fall):not(.bar){z-index:1}#mfsx-fall{position:absolute;inset:0;pointer-events:none;z-index:0;overflow:hidden}#mfsx-fall .f{position:absolute;top:-130px;display:flex;flex-direction:column;align-items:center;will-change:transform}#mfsx-fall .f i{width:42%;height:var(--tl);margin-bottom:-8px;border-radius:999px;background:linear-gradient(180deg,transparent,rgba(214,60,255,.85));filter:blur(3px);opacity:.8}#mfsx-fall .f img{display:block;filter:drop-shadow(0 0 10px rgba(214,60,255,.9)) drop-shadow(0 4px 8px rgba(0,0,0,.45));animation:mfsxSpin var(--sd) linear infinite}@keyframes mfsxDrop{from{transform:translate3d(0,0,0)}to{transform:translate3d(var(--dx),var(--dy),0)}}@keyframes mfsxSpin{from{transform:rotate(var(--r0))}to{transform:rotate(var(--r1))}}@media (prefers-reduced-motion:reduce){#mfsx-fall{display:none}}#mfsx .cd.soon{cursor:default}#mfsx .cd.soon:hover{transform:none}#mfsx .tg span.sn{background:rgba(255,204,77,.14);color:#ffd76a;border:1px solid rgba(255,204,77,.35)}#mfsx .sbn{display:flex;align-items:center;justify-content:center;height:40px;border-radius:12px;border:1px dashed rgba(255,255,255,.18);color:rgba(255,255,255,.6);font:600 13px \"Clash Display\",sans-serif}#mfsx .tg span.lv{background:rgba(61,220,132,.14);color:#7cf0b0;border:1px solid rgba(61,220,132,.35)}#mfsx .cnt .clr{margin-left:8px;padding:3px 10px;border-radius:999px;border:1px solid var(--ln);background:var(--gl);color:#fff;font:600 12px "Clash Display",sans-serif;cursor:pointer}#mfsx .ch{flex-wrap:wrap;overflow:visible}@media (max-width:599px){#mfsx .h{font-size:28px;margin-bottom:14px}#mfsx .sub{display:none}#mfsx .bar{gap:8px;padding:8px;margin-bottom:14px;border-radius:16px}#mfsx .sr input{height:40px}#mfsx .ch{flex-wrap:nowrap;gap:6px}#mfsx .cp{height:32px;padding:0 11px;font-size:12px;flex:1 1 auto}#mfsx .cnt{margin-bottom:8px}#mfsx .gr{gap:10px}#mfsx .cd{padding:12px;gap:10px;border-radius:18px}#mfsx .pc{width:58px;flex:0 0 58px}#mfsx .nm{font-size:16.5px;padding-right:38px;margin-bottom:5px}#mfsx .rw{display:contents}#mfsx .lk{display:none}#mfsx .ok{position:absolute;top:10px;right:10px;width:32px;height:32px;padding:0;gap:0;justify-content:center;font-size:0;border-radius:50%;z-index:2}#mfsx .ok i{width:18px;height:18px;font-size:11px}#mfsx .by{height:40px;font-size:13.5px;border-radius:12px}}'
  ].join('\n');

  var ICON_S = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';

  var LIST = [], st = { q: '', f: '', cat: '' }, root, ui = {};

  function build() {
    root = document.getElementById('mfs-sbc');
    if (!root || root.querySelector('#mfsx')) return;
    LIST = EXTRA.concat(readList(root)).concat(SOON).map(norm); window.__mfsbcList = LIST;
    if (!LIST.length) return;
    if (!document.getElementById('mfsx-css')) { var s = el('style'); s.id = 'mfsx-css'; s.textContent = CSS; document.head.appendChild(s); }
    [].forEach.call(root.children, function (c) { if (/^mfs-(hero|h|sub|tabs|panel-wrap)$/.test(c.className)) c.style.display = 'none'; });

    var w = el('div'); w.id = 'mfsx';
    w.appendChild(el('h2', 'h', 'Choose Your SBC.'));
    w.appendChild(el('p', 'sub', 'Pick a section, find your player, and tap to see every group solved in order.'));

    var tl = el('div', 'tl'); ui.tiles = {};
    CATS.forEach(function (c) {
      var b = el('button', 't'); b.type = 'button'; b.style.setProperty('--c1', c.c1); b.style.setProperty('--c2', c.c2);
      b.innerHTML = '<div class="ti"><div class="tn">' + c.name + '</div><div class="bd">' +
        '<img class="s" src="' + IMG + c.b[0] + '.webp" alt="" loading="lazy">' +
        '<img class="c" src="' + IMG + c.b[1] + '.webp" alt="" loading="lazy">' +
        '<img class="s" src="' + IMG + c.b[2] + '.webp" alt="" loading="lazy"></div><div class="ct"></div></div>';
      b.addEventListener('click', function () { st.cat = st.cat === c.id ? '' : c.id; paint(); if (st.cat) ui.bar.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
      ui.tiles[c.id] = b; tl.appendChild(b);
    });
    w.appendChild(tl);

    var bar = el('div', 'bar'); ui.bar = bar;
    var sr = el('div', 'sr', ICON_S + '<input type="search" placeholder="Search SBCs, players or clubs" aria-label="Search SBCs, players or clubs" autocomplete="off">');
    ui.q = sr.querySelector('input');
    ui.q.addEventListener('input', function () { st.q = fold(ui.q.value.trim()); paint(); });
    var ch = el('div', 'ch'); ui.chips = [];
    [['all', 'All'], ['new', '🔥 New'], ['pop', '👍 Popular'], ['todo', 'Not done']].forEach(function (f) {
      var b = el('button', 'cp', f[1]); b.type = 'button'; b.dataset.f = f[0];
      b.addEventListener('click', function () { st.f = f[0]; paint(); }); ch.appendChild(b); ui.chips.push(b);
    });
    bar.appendChild(sr); bar.appendChild(ch); w.appendChild(bar);

    ui.cnt = el('p', 'cnt'); w.appendChild(ui.cnt);
    ui.cnt.addEventListener('click', function (e) { if (e.target.closest('.clr')) { st.cat = ''; st.f = 'all'; paint(); } });
    ui.gr = el('div', 'gr'); w.appendChild(ui.gr);

    var h = root.querySelector('.mfs-h');
    root.insertBefore(w, h || root.firstChild);
    paint();
    LIST.forEach(function (x) { if (x.soon) return; req(API + 'get/madfutshop_sbc_up_' + x.id, function (v) { if (v !== null && v > votes(x.id)) { ls('mfsbc_n_' + x.id, String(v)); paint(); } }); });
    try { var hid = location.hash.match(/sbc=([\w-]+)/); if (hid) { var f = LIST.filter(function (x) { return x.id === hid[1]; })[0]; if (f) open(f); } } catch (e) {}
  }

  function paint() {
    CATS.forEach(function (c) {
      var all = LIST.filter(function (x) { return x.cat === c.id && !(x.endsT && x.endsT < Date.now()); });
      var dn = all.filter(function (x) { return DONE[x.id]; }).length;
      ui.tiles[c.id].querySelector('.ct').innerHTML = c.live ? 'Available: <b>' + all.length + '</b>' : '<b>' + dn + '</b> / ' + all.length;
      ui.tiles[c.id].classList.toggle('on', st.cat === c.id);
    });
    ui.chips.forEach(function (b) { b.classList.toggle('on', b.dataset.f ? b.dataset.f === st.f : b.dataset.k === st.cat); });

    var r = LIST.filter(function (x) {
      if (st.cat && x.cat !== st.cat) return false;
      if (st.q && (x.hay || fold(x.name)).indexOf(st.q) < 0) return false;
      if (st.f === 'new' && !x.isNew) return false;
      if (st.f === 'end' && !x.endsT) return false;
      if (st.f === 'todo' && DONE[x.id]) return false;
      return true;
    });
    r.sort(function (a, b) {
      if (st.f === 'pop') return votes(b.id) - votes(a.id) || a.order - b.order;
      if (st.f === 'end') return a.endsT - b.endsT;
      if (st.f === 'cheap') return (a.cost || a.cards * 1e4) - (b.cost || b.cards * 1e4) || a.order - b.order;
      return a.order - b.order;
    });
    if (!st.cat && !st.q && !st.f) { ui.cnt.innerHTML = ''; ui.gr.innerHTML = '<div class="pick"><span class="ar">👆</span><b>Pick a section to see its SBCs</b><span>Or search for a player or club above.</span></div>'; return; }
    ui.cnt.innerHTML = r.length + (r.length === 1 ? ' SBC' : ' SBCs') + (st.cat ? ' in ' + CATS.filter(function (c) { return c.id === st.cat; })[0].name + ' <button type="button" class="clr">Show all ✕</button>' : '');
    ui.gr.innerHTML = '';
    if (!r.length) { ui.gr.appendChild(el('div', 'em', st.f === 'end' ? 'No SBCs with an end date right now.' : 'No SBCs match that yet. New ones are added daily.')); return; }
    r.forEach(function (x) { ui.gr.appendChild(card(x)); });
  }

  function tags(x) {
    var t = '';
    if (x.isNew) t += '<span class="nw">NEW</span>';
    if (x.rating) t += '<span class="rt">' + esc(x.rating) + '</span>';
    if (x.soon) return t + '<span class="sn">Coming soon</span>';
    t += '<span>' + x.groups + (x.groups === 1 ? ' group' : ' groups') + '</span>';
    t += '<span class="lv">👍 ' + votes(x.id) + '</span>';
    if (x.cost) t += '<span>🪙 ' + Number(x.cost).toLocaleString() + '</span>';
    if (x.endsT) t += '<span class="en">⏳ ' + left(x.endsT) + '</span>';
    return t;
  }

  function pcHTML(x) {
    var real = /\/card\.(webp|png|jpg)/i.test(x.card || '');
    if (true) return '<div class="pc"><img src="' + esc(x.card) + '" alt="' + esc(x.name) + '" loading="lazy"></div>';
    var short = String(x.name).replace(/\s+(World\s+)?POTM$/i, '').split(/\s+/).pop();
    return '<div class="pc rwc' + (x.cat === 'madfut' ? ' mf' : '') + '" title="Reward: ' + esc(x.name) + '"><span class="r">' + esc(x.rating) + '</span><img src="' + esc(x.card) + '" alt="' + esc(x.name) + ' reward" loading="lazy"><span class="n">' + esc(short) + '</span></div>';
  }
  function incl(x) {
    if (!st.q || fold(x.name).indexOf(st.q) >= 0) return '';
    var g = (x.groupNames || []).filter(function (n) { return fold(n).indexOf(st.q) >= 0; })[0];
    if (g) return '<div class="inc">🏟️ Group: <b>' + esc(g) + '</b></div>';
    var p = (x.plist || []).filter(function (n) { return fold(n).indexOf(st.q) >= 0; });
    return p.length ? '<div class="inc">🔎 Uses <b>' + esc(p.slice(0, 3).join(', ')) + '</b>' + (p.length > 3 ? ' +' + (p.length - 3) : '') + '</div>' : '';
  }
  function card(x) {
    if (x.soon) {
      var cs = el('div', 'cd soon');
      cs.innerHTML = '<div class="tp"><div class="pc"><img src="' + esc(x.card) + '" alt="' + esc(x.name) + '" loading="lazy"></div><div><div class="nm">' + esc(x.name) + '</div><div class="tg">' + tags(x) + '</div></div></div>' +
        '<div class="sbn">⏳ Solutions coming soon</div>';
      return cs;
    }
    var c = el('div', 'cd' + (DONE[x.id] ? ' dn' : '')); c.dataset.id = x.id;
    var n = votes(x.id);
    c.innerHTML = '<div class="tp">' + pcHTML(x) + '<div><div class="nm">' + esc(x.name) + '</div><div class="tg">' + tags(x) + '</div></div></div>' +
      incl(x) + '<div class="rw"><button type="button" class="ok' + (DONE[x.id] ? ' on' : '') + '"><i>' + (DONE[x.id] ? '✓' : '') + '</i>' + (DONE[x.id] ? 'Completed' : 'Mark done') + '</button><span class="lk">' + (n ? '👍 ' + n + ' worked' : 'View solution →') + '</span></div>' +
      '<button type="button" class="by">⚡ Get all ' + x.cards + ' cards <small>' + money(x.price) + '</small></button>';
    c.querySelector('.ok').addEventListener('click', function (e) { e.stopPropagation(); setDone(x.id, !DONE[x.id]); paint(); });
    c.querySelector('.by').addEventListener('click', function (e) { e.stopPropagation(); buy(x, this); });
    c.addEventListener('click', function () { open(x); });
    return c;
  }

  /* ---------- bundle ---------- */
  function buy(x, btn) {
    if (!BUNDLE_ID || !window.Ecwid || !Ecwid.Cart) { var q = document.querySelector('#mfq .mfq-launch'); if (q) q.click(); return; }
    var PID = PIDS[x.id] || BUNDLE_ID;
    var old = btn.innerHTML; btn.innerHTML = 'Adding…'; btn.disabled = true;
    var opts = {}; opts[BUNDLE_OPT] = x.name + (x.rating ? ' ' + x.rating : '') + ' SBC';
    function fin(ok) {
      btn.disabled = false; btn.innerHTML = ok ? '✓ Added — going to cart' : old;
      if (ok) setTimeout(function () { closeV(); Ecwid.openPage('cart'); }, 500); else Ecwid.openPage('product', { id: PID });
    }
    function unitPrice(cb) {
      if (PID === BUNDLE_ID) return cb(PER_CARD);
      if (buy._p && buy._p[PID] != null) return cb(buy._p[PID]);
      var done = false, t = setTimeout(function () { if (!done) { done = true; cb(PER_CARD); } }, 4000);
      fetch('/products/p-p' + PID, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
        var m = h.match(/"price"\s*:\s*"?([0-9]+(?:\.[0-9]+)?)/); var v = m ? parseFloat(m[1]) : PER_CARD;
        (buy._p = buy._p || {})[PID] = v; if (!done) { done = true; clearTimeout(t); cb(v); }
      }).catch(function () { if (!done) { done = true; clearTimeout(t); cb(PER_CARD); } });
    }
    unitPrice(function (u) { var qty = u >= 1 ? 1 : x.cards;
    try {
      Ecwid.Cart.addProduct({ id: PID, quantity: qty, options: opts, callback: function (s, p, cart) {
        var ok = cart && cart.items && cart.items.some(function (i) { return i.product && i.product.id === PID; }); fin(!!ok);
      } });
    } catch (e) { fin(false); }
    });
  }

  /* ---------- solution viewer ---------- */
  var V, cur, idx = 0;
  function closeV() { if (!V) return; V.classList.remove('on'); document.documentElement.classList.remove('mfsv-lock'); var v = V; V = null; setTimeout(function () { v.remove(); }, 260); try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }
  function open(x) {
    cur = x; idx = x.images.length > 1 ? 1 : 0;
    if (V) V.remove();
    V = el('div'); V.id = 'mfsv';
    var gn = x.groupNames || [], labels = x.images.map(function (_, i) { return i === 0 ? 'Player' : '#' + i + (gn[i - 1] ? ' – ' + gn[i - 1] : ''); });
    V.innerHTML = '<div class="sh" role="dialog" aria-label="' + esc(x.name) + ' solution"><div class="hd"><img src="' + esc(x.card) + '" alt=""><div class="tt"><b>' + esc(x.name) + (x.rating ? ' · ' + esc(x.rating) : '') + '</b><small>' + x.groups + ' groups · ' + x.cards + ' cards</small></div><button type="button" class="x" aria-label="Close">×</button></div>' +
      '<div class="gb"><button type="button" class="gp" aria-label="Previous group">‹</button><div class="gl"><b></b><small></small></div><button type="button" class="rt"></button><button type="button" class="gn" aria-label="Next group">›</button></div>' +
      '<div class="gt">' + labels.map(function (l, i) { return '<button type="button" data-i="' + i + '"><i>' + (i === 0 ? '★' : i) + '</i><em>' + l + '</em></button>'; }).join('') + '</div><div class="pg"><span></span></div>' +
      '<div class="bd"><div class="im"><button type="button" class="nv p" aria-label="Previous">‹</button><div class="st"></div><button type="button" class="nv n" aria-label="Next">›</button></div>' +
      '<div class="sd"><div class="rq"></div>' + (x.note ? '<div class="nt">💡 ' + esc(x.note) + '</div>' : '') +
      '<div class="ft"><div class="fr"><button type="button" class="ok"></button><div class="vt"><span class="vq"></span><div class="vb"><button type="button" class="up">👍 <span></span></button><button type="button" class="dn">👎</button></div></div></div>' +
      '<button type="button" class="by">⚡ Get all ' + x.cards + ' cards · ' + money(x.price) + '</button><div class="bn">Cards of your choice, delivered same day · ' + money(PER_CARD) + ' per card' + (x.credit ? ' · Solution credit: ' + esc(x.credit) : '') + '</div></div></div></div></div>';
    document.body.appendChild(V); document.documentElement.classList.add('mfsv-lock');
    requestAnimationFrame(function () { V.classList.add('on'); });
    try { history.replaceState(null, '', '#sbc=' + x.id); } catch (e) {}
    V.addEventListener('click', function (e) { if (e.target === V) closeV(); });
    V.querySelector('.x').addEventListener('click', closeV);
    [].forEach.call(V.querySelectorAll('.gt button'), function (b) { b.addEventListener('click', function () { show(+b.dataset.i); }); });
    V.querySelector('.p').addEventListener('click', function () { show(idx - 1); });
    V.querySelector('.gp').addEventListener('click', function () { show(idx - 1); });
    V.querySelector('.gn').addEventListener('click', function () { show(idx + 1); });
    V.querySelector('.rt').addEventListener('click', function () { V.querySelector('.sh').classList.toggle('rqo'); });
    V.querySelector('.n').addEventListener('click', function () { show(idx + 1); });
    var im = V.querySelector('.im'), sx = null;
    im.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    im.addEventListener('touchend', function (e) { if (sx === null) return; var d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 45) show(idx + (d < 0 ? 1 : -1)); sx = null; });
    V.querySelector('.ok').addEventListener('click', function () { setDone(x.id, !DONE[x.id]); foot(); paint(); if (DONE[x.id]) celebrate(true); });
    V.querySelector('.up').addEventListener('click', function () { vote('up'); });
    V.querySelector('.dn').addEventListener('click', function () { vote('dn'); });
    V.querySelector('.by').addEventListener('click', function () { buy(x, this); });
    show(idx); foot();
  }
  function show(i) {
    var n = cur.images.length; idx = (i + n) % n;
    var st = V.querySelector('.im .st'), src = cur.images[idx]; st.innerHTML = '';
    if (idx === 0 && cur.card) { var pl = el('img', 'pl'); pl.src = cur.card; pl.alt = cur.name; st.appendChild(pl); }
    else {
      var ph = el('div', 'ph'), im2 = el('img'); im2.alt = cur.name + ' group ' + idx; ph.appendChild(im2); st.appendChild(ph);
      im2.onload = function () { var r = im2.naturalWidth / im2.naturalHeight; if (Math.abs(r - 0.8) > 0.02) { ph.classList.add('raw'); ph.style.aspectRatio = im2.naturalWidth + '/' + im2.naturalHeight; } };
      im2.src = src;
    }
    var rq = V.querySelector('.rq'), rl = idx > 0 && cur.reqs && cur.reqs[idx - 1];
    rq.innerHTML = rl ? '<b>' + esc('#' + idx + (cur.groupNames && cur.groupNames[idx - 1] ? ' – ' + cur.groupNames[idx - 1] : '') + ' requirements') + '</b>' + rl.map(function (r) { return '<span>' + esc(r) + '</span>'; }).join('') : '';
    rq.style.display = rl ? '' : 'none'; rq.classList.toggle('none', !rl);
    var gnm = cur.groupNames && cur.groupNames[idx - 1];
    V.querySelector('.gl b').textContent = idx === 0 ? cur.name : '#' + idx + (gnm ? ' ' + gnm : '');
    V.querySelector('.gl small').textContent = idx === 0 ? 'The reward' : 'Group ' + idx + ' of ' + (n - 1);
    var rt = V.querySelector('.rt'); rt.style.display = rl ? '' : 'none'; rt.innerHTML = rl ? 'Requirements <span>' + rl.length + '</span>' : '';
    V.querySelector('.pg span').style.width = (idx / (n - 1) * 100) + '%';

    [].forEach.call(V.querySelectorAll('.gt button'), function (b) { var on = +b.dataset.i === idx; b.classList.toggle('on', on); if (on && b.scrollIntoView) b.scrollIntoView({ block: 'nearest', inline: 'center' }); });
    var nx = cur.images[(idx + 1) % n]; (new Image()).src = nx;
    if (n > 2 && idx === n - 1 && !V._cf) { V._cf = 1; setTimeout(function () { celebrate(false); }, 250); }
  }
  function celebrate(big) {
    if (!V) return;
    if (!document.getElementById('mfcf-css')) { var cs = el('style'); cs.id = 'mfcf-css';
      cs.textContent = '#mfsv .mfcf{position:absolute;inset:0;pointer-events:none;z-index:50}#mfsv .im .ph.mffin,#mfsv .im .pl.mffin{animation:mfFinGlow 1.6s ease-out 1}' +
        '@keyframes mfFinGlow{0%{box-shadow:0 0 0 0 rgba(255,215,106,0);filter:brightness(1)}25%{box-shadow:0 0 0 3px #ffd76a,0 0 60px 10px rgba(255,190,80,.75);filter:brightness(1.15)}100%{box-shadow:0 0 0 0 rgba(255,215,106,0);filter:brightness(1)}}' +
        '#mfsv .mffint{position:absolute;left:50%;top:14px;transform:translate(-50%,-10px);opacity:0;z-index:51;padding:9px 16px;border-radius:999px;background:linear-gradient(135deg,#ffd76a,#ff8a3c);color:#1a1300;font:800 14px/1.2 "Clash Display",sans-serif;white-space:nowrap;box-shadow:0 12px 30px -10px rgba(255,138,60,.9);animation:mfFinT 3.2s cubic-bezier(.2,.8,.2,1) forwards;pointer-events:none}' +
        '@keyframes mfFinT{12%{opacity:1;transform:translate(-50%,0)}80%{opacity:1;transform:translate(-50%,0)}100%{opacity:0;transform:translate(-50%,-6px)}}';
      document.head.appendChild(cs); }
    var sh = V.querySelector('.sh'), box = V.querySelector('.im');
    var t = box.querySelector('.mffint'); if (t) t.remove(); t = el('div', 'mffint'); t.textContent = big ? '🏆 SBC complete, legend!' : '🎉 Final group, nearly there!'; box.appendChild(t);
    var p = box.querySelector('.ph,.pl'); if (p) { p.classList.remove('mffin'); void p.offsetWidth; p.classList.add('mffin'); }
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var cv = el('canvas', 'mfcf'); sh.appendChild(cv); var r = sh.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = r.width * dpr; cv.height = r.height * dpr; var cx = cv.getContext('2d'); cx.scale(dpr, dpr);
    var C = ['#ffd76a', '#ff8a3c', '#8a5cff', '#e826d6', '#22d3ee', '#ffffff'], P = [], N = big ? 170 : 110, ox = r.width / 2, oy = Math.min(r.height * .35, 260);
    for (var k = 0; k < N; k++) { var an = Math.random() * Math.PI * 2, sp = 4 + Math.random() * (big ? 9 : 7);
      P.push({ x: ox, y: oy, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp - 4, w: 5 + Math.random() * 6, h: 3 + Math.random() * 4, r: Math.random() * 6.3, vr: Math.random() * .3 - .15, c: C[k % C.length], g: Math.random() < .25 }); }
    var t0 = 0; (function fr(ts) { if (!t0) t0 = ts; var e = (ts - t0) / 1000; cx.clearRect(0, 0, r.width, r.height);
      var al = Math.max(0, 1 - Math.max(0, e - 1.6) / .9); cx.globalAlpha = al;
      for (var q = 0; q < P.length; q++) { var o = P[q]; o.vy += .22; o.vx *= .985; o.vy *= .985; o.x += o.vx; o.y += o.vy; o.r += o.vr;
        cx.save(); cx.translate(o.x, o.y); cx.rotate(o.r); if (o.g) { cx.shadowColor = o.c; cx.shadowBlur = 12; } cx.fillStyle = o.c;
        if (o.g) { cx.beginPath(); cx.arc(0, 0, o.h * .7, 0, 6.3); cx.fill(); } else cx.fillRect(-o.w / 2, -o.h / 2, o.w, o.h); cx.restore(); }
      if (al > 0 && cv.isConnected) requestAnimationFrame(fr); else cv.remove(); })(performance.now());
  }
  function foot() {
    var x = cur, d = !!DONE[x.id], v = ls('mfsbc_v_' + x.id) || '', n = votes(x.id);
    var ok = V.querySelector('.ok'); ok.classList.toggle('on', d); ok.textContent = d ? '✓ Completed' : 'Mark as done';
    V.querySelector('.up').classList.toggle('on', v === 'up'); V.querySelector('.dn').classList.toggle('on', v === 'dn');
    V.querySelector('.up span').textContent = n ? n : '';
    V.querySelector('.vq').textContent = v === 'up' ? 'Nice one! 🎉' : (v === 'dn' ? 'Thanks, we’ll check it' : 'Worked for you?');
  }
  function vote(v) {
    var x = cur, k = 'mfsbc_v_' + x.id, was = ls(k) || '', nv = was === v ? '' : v; ls(k, nv || null);
    if (nv === 'up' && !ls('mfsbc_c_' + x.id)) {
      ls('mfsbc_c_' + x.id, '1'); ls('mfsbc_n_' + x.id, String(votes(x.id) + 1));
      req(API + 'hit/madfutshop_sbc_up_' + x.id, function (val) { if (val !== null && val > votes(x.id)) ls('mfsbc_n_' + x.id, String(val)); if (V) foot(); paint(); });
    }
    foot(); paint();
  }
  document.addEventListener('keydown', function (e) { if (!V) return; if (e.key === 'Escape') closeV(); if (e.key === 'ArrowRight') show(idx + 1); if (e.key === 'ArrowLeft') show(idx - 1); });

  /* ---------- boot (Ecwid is a single-page app) ---------- */
  function onPage() { var on = /\/sbcsolutions\/?$/i.test(location.pathname); document.documentElement.classList.toggle('mfsx-pg', on); return on; }
  var tries = 0;
  function go() { if (!onPage()) return; if (document.getElementById('mfs-sbc') && document.querySelector('#mfs-sbc script')) { build(); return; } if (tries++ < 200) setTimeout(go, 100); }


  /* ---------- site-wide polish (CSS only, never moves Ecwid's sections) ---------- */
  (function () {
    if (document.getElementById('mfpol-css')) return;
    var st = document.createElement('style'); st.id = 'mfpol-css';
    var hideP = [883341349, 883338380, 883338381, 883338382, 883341351, 883341904, 883341352, 883341821, 883341975, 883338437, 883341978, 883338442, 883338444, 883498561, 883497571, 883497572, 883498562, 883497573, 883498563, 883498564, 883503553, 883497574].map(function (i) { return '.grid-product--id-' + i; }).join(',');
    var T = ['kBZfsj', 'ZM5vyk', 'ygazAm', 'Zz5kFb', 'iqkbC9', 'xqXRCM'].map(function (k) { return '#tile-customer-review-' + k; });
    st.textContent =
      hideP + '{display:none!important}' +
      '#tile-location-jduRQw a[aria-label="Facebook Messenger"]{display:none!important}' +
      '#tile-customer-review-Pw3gwM{display:none!important}' +
      T.join(',') + '{background:#0b0820!important;background-image:linear-gradient(90deg,transparent,rgba(138,92,255,.18),transparent)!important;border-top:1px solid rgba(255,255,255,.06)!important;border-bottom:1px solid rgba(255,255,255,.06)!important}' +
      T.map(function (t) { return t + ' .ins-tile__text,' + t + ' .ins-tile__text *'; }).join(',') + '{color:#ffd76a!important;letter-spacing:.04em}';
    (document.head || document.documentElement).appendChild(st);
  })();

  /* ---------- homepage categories: dark style, gold-purple frames, hover + entrance animations (CSS only + one class on <html>) ---------- */
  (function () {
    var ID = 'tile-category-collection-4gi64W', T = '#' + ID;
    if (!document.getElementById('mfcat-css')) {
      var cols = ['#ffd76a', '#ff5fa2', '#ff9a3c', '#a77bff', '#5ee7a0', '#ffc94d', '#35d6f0', '#5ab8ff'];
      var st = document.createElement('style'); st.id = 'mfcat-css';
      st.textContent =
        T + '{background:radial-gradient(55% 45% at 12% 8%,rgba(138,92,255,.28),transparent 70%),radial-gradient(50% 45% at 95% 85%,rgba(255,138,60,.16),transparent 70%),#0b0820!important;position:relative;overflow:hidden}' +
        T + '::before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px);background-size:44px 44px;-webkit-mask-image:radial-gradient(70% 60% at 50% 40%,#000,transparent);mask-image:radial-gradient(70% 60% at 50% 40%,#000,transparent);pointer-events:none}' +
        T + ' .ins-tile__title{position:relative;font-family:"Clash Display",sans-serif!important;font-weight:700!important;letter-spacing:-.02em;color:#fff!important}' +
        T + ' .ins-tile__title span{font-size:0!important;line-height:0!important}' +
        T + ' .ins-tile__title::before{content:"Shop by ";color:#fff}' +
        T + ' .ins-tile__title::after{content:"category";background:linear-gradient(100deg,#ffd76a,#ff8a3c);-webkit-background-clip:text;background-clip:text;color:transparent}' +
        T + ' .ins-tile__category-item{--c:#ffd76a}' +
        cols.map(function (c, i) { return T + ' .ins-tile__category-item:nth-child(' + (i + 1) + '){--c:' + c + ';--i:' + i + '}'; }).join('') +
        T + ' .ins-tile__category-link{display:block;position:relative;padding:10px 10px 16px;border-radius:26px;border:1.5px solid transparent;background:linear-gradient(170deg,#1d174a,#110d2c) padding-box,linear-gradient(140deg,rgba(255,215,106,.75),rgba(138,92,255,.55) 55%,rgba(255,255,255,.06)) border-box;box-shadow:0 18px 40px -22px rgba(0,0,0,.85);text-decoration:none!important;transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s;-webkit-tap-highlight-color:transparent}' +
        T + ' .ins-tile__category-link::before{content:"";position:absolute;inset:-1.5px;border-radius:inherit;padding:1.5px;background:linear-gradient(140deg,var(--c),transparent 60%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;opacity:.0;transition:opacity .35s;pointer-events:none}' +
        T + ' .ins-tile__category-image{position:relative;border-radius:19px;overflow:hidden;isolation:isolate}' +
        T + ' .ins-tile__category-image .ins-picture--thumb{display:none!important}' +
        T + ' .ins-tile__category-image img{transform:scale(1.085);transition:transform .6s cubic-bezier(.2,.8,.2,1)}' +
        T + ' .ins-tile__category-image::after{content:"";position:absolute;top:0;left:-70%;width:45%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);transform:skewX(-18deg);pointer-events:none;z-index:2;opacity:0}' +
        T + ' .ins-tile__category-content{padding-top:12px!important}' +
        T + ' .ins-tile__category-name{font-family:"Clash Display",sans-serif!important;color:#fff!important;font-size:15.5px!important;font-weight:600!important;line-height:1.25!important;margin:0!important}' +
        T + ' .ins-tile__category-name::after{content:"Shop now →";display:block;margin-top:5px;font-size:12.5px;font-weight:600;color:var(--c);letter-spacing:.02em;transition:letter-spacing .3s}' +
        '@media (hover:hover){' + T + ' .ins-tile__category-link:hover{transform:translateY(-8px);box-shadow:0 24px 50px -20px rgba(0,0,0,.9),0 0 46px -10px var(--c)}' + T + ' .ins-tile__category-link:hover::before{opacity:1}' + T + ' .ins-tile__category-link:hover .ins-tile__category-image img{transform:scale(1.15)}' + T + ' .ins-tile__category-link:hover .ins-tile__category-image::after{animation:mfcatShine .9s ease forwards}' + T + ' .ins-tile__category-link:hover .ins-tile__category-name::after{letter-spacing:.08em}}' +
        T + ' .ins-tile__category-link:active{transform:scale(.97)}' +
        /* entrance: cards rise in one by one; idle: soft glow breathing on the edge */
        'html.mfcat-on ' + T + ' .ins-tile__category-item{opacity:0;transform:translateY(28px) scale(.95);transition:opacity .7s ease,transform .8s cubic-bezier(.2,.8,.2,1);transition-delay:calc(var(--i) * 90ms)}' +
        'html.mfcat-on.mfcat-in ' + T + ' .ins-tile__category-item{opacity:1;transform:none}' +
        'html.mfcat-on ' + T + ' .ins-tile__title{opacity:0;transform:translateY(16px);transition:opacity .6s ease,transform .7s cubic-bezier(.2,.8,.2,1)}html.mfcat-on.mfcat-in ' + T + ' .ins-tile__title{opacity:1;transform:none}' +
        'html.mfcat-in ' + T + ' .ins-tile__category-link::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:0 0 26px -6px var(--c);opacity:0;animation:mfcatGlow 5s ease-in-out infinite;animation-delay:calc(var(--i) * .6s);pointer-events:none}' +
        '@keyframes mfcatShine{0%{left:-70%;opacity:1}100%{left:130%;opacity:1}}@keyframes mfcatGlow{0%,100%{opacity:0}50%{opacity:.55}}' +
        '@media (max-width:640px){' + T + ' .ins-tile__category-collection{grid-template-columns:1fr 1fr!important;gap:12px 10px!important}' + T + ' .ins-tile__category-item{width:auto!important;max-width:none!important;margin:0!important}' + T + ' .ins-tile__category-link{padding:6px 6px 11px;border-radius:18px}' + T + ' .ins-tile__category-image{border-radius:13px}' + T + ' .ins-tile__category-content{padding-top:8px!important}' + T + ' .ins-tile__category-name{font-size:13px!important}' + T + ' .ins-tile__category-name::after{font-size:11px;margin-top:3px}}' +
        '@media (prefers-reduced-motion:reduce){html.mfcat-on ' + T + ' .ins-tile__category-item,html.mfcat-on ' + T + ' .ins-tile__title{opacity:1!important;transform:none!important}' + T + ' *,' + T + ' *::after{animation:none!important;transition:none!important}}';
      (document.head || document.documentElement).appendChild(st);
    }
    /* entrance trigger: watch the section; if it never appears within 8s, show everything */
    var tries = 0;
    (function watch() {
      var t = document.getElementById(ID);
      if (!t) { if (++tries < 16) setTimeout(watch, 500); return; }
      var H = document.documentElement;
      if (!('IntersectionObserver' in window)) return;
      H.classList.add('mfcat-on');
      var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { H.classList.add('mfcat-in'); io.disconnect(); } }, { threshold: 0.12 });
      io.observe(t);
      var n = 0, iv = setInterval(function () {
        if (H.classList.contains('mfcat-in')) return clearInterval(iv);
        var c = document.getElementById(ID), r = c && c.getBoundingClientRect();
        if (!c || ++n > 30 || (r.top < innerHeight && r.bottom > 0)) { H.classList.add('mfcat-in'); clearInterval(iv); }
      }, 700);
    })();
  })();
  /* ---------- homepage: "Latest SBC Solutions" row (replaces the Mini-Games tiles) ---------- */
  var HOME_EXTRA = [{ id: 'zabiri', name: 'Zabiri', cat: 'standard', card: 'https://d2gt4h1eeousrn.cloudfront.net/71178600/image-gallery-gjfVY5/qgYG1Um-2000x2000.png', images: [0, 1, 2, 3, 4, 5] }];
  function homeOn() { return location.pathname === '/' || location.pathname === ''; }
  function homeCss() {
    if (document.getElementById('mfsh-css')) return;
    var st = document.createElement('style'); st.id = 'mfsh-css';
    st.textContent =
      '#mfsh{position:relative;z-index:1;color:#fff;font-family:"Clash Display",sans-serif;background:radial-gradient(90% 120% at 15% 0%,rgba(124,58,237,.28),transparent 60%),radial-gradient(70% 100% at 100% 100%,rgba(255,94,58,.16),transparent 60%),#0b0820;padding:46px 0 40px;transition:opacity .3s,transform .3s}' +
      'html.mfm-open #mfsh,html.mfq-hide #mfsh{opacity:0;pointer-events:none}' +
      '#mfsh .w{max-width:1120px;margin:0 auto;padding:0 20px}' +
      '#mfsh .hd{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:20px}' +
      '#mfsh h2{margin:0;font-size:34px;font-weight:700;line-height:1.05;letter-spacing:-.01em;color:#fff}' +
      '#mfsh .sb{margin:8px 0 0;font-size:15px;color:rgba(255,255,255,.62)}' +
      '#mfsh .all{flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 16px;border-radius:999px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);color:#fff;text-decoration:none;font-weight:600;font-size:14px;transition:background .2s}' +
      '#mfsh .all:hover{background:rgba(255,255,255,.12)}' +
      '#mfsh .rwp{position:relative}' +
      '#mfsh .rw{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 20px;padding:6px 20px 14px;margin:0 -20px;scrollbar-width:none;-webkit-overflow-scrolling:touch}' +
      '#mfsh .rw::-webkit-scrollbar{display:none}' +
      '#mfsh .c{position:relative;flex:0 0 200px;scroll-snap-align:start;display:flex;flex-direction:column;align-items:center;text-align:center;padding:16px 14px 14px;border-radius:22px;text-decoration:none;color:#fff;background:linear-gradient(170deg,#1f1850,#120e30);border:1px solid rgba(255,255,255,.1);box-shadow:0 14px 30px -18px rgba(0,0,0,.8);transition:transform .25s,box-shadow .25s,border-color .25s}' +
      '#mfsh .c:hover{transform:translateY(-4px);border-color:rgba(255,181,71,.5);box-shadow:0 0 34px -8px rgba(255,140,60,.55)}' +
      '#mfsh .c::before{content:"";position:absolute;inset:0;border-radius:inherit;background:radial-gradient(70% 45% at 50% 28%,rgba(255,181,71,.22),transparent 70%);pointer-events:none}' +
      '#mfsh .im{position:relative;width:118px;height:132px;display:flex;align-items:center;justify-content:center;margin-bottom:10px}' +
      '#mfsh .im img{max-width:100%;max-height:100%;object-fit:contain;filter:drop-shadow(0 8px 16px rgba(0,0,0,.55))}' +
      '#mfsh .nw{position:absolute;top:10px;left:10px;font:700 10px/1 system-ui,sans-serif;letter-spacing:.08em;padding:4px 7px;border-radius:999px;color:#1a1300;background:linear-gradient(135deg,#ffd76a,#ff9a3c)}' +
      '#mfsh .nm{position:relative;font-size:16.5px;font-weight:600;line-height:1.15;min-height:38px;display:flex;align-items:center}' +
      '#mfsh .mt{position:relative;font-size:12.5px;color:rgba(255,255,255,.58);margin:4px 0 12px}' +
      '#mfsh .pr{position:relative;margin-top:auto;width:100%;height:40px;display:flex;align-items:center;justify-content:center;text-align:center;gap:0;border-radius:13px;font-weight:600;font-size:14px;color:#1a1300;background:linear-gradient(135deg,#ffd76a,#ff9a3c);box-shadow:0 6px 18px -6px rgba(255,154,60,.7)}' +
      '#mfsh .ar{position:absolute;top:50%;width:42px;height:42px;margin-top:-28px;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:rgba(15,11,36,.85);color:#fff;font-size:20px;cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:2;backdrop-filter:blur(6px);transition:opacity .2s}' +
      '#mfsh .ar.l{left:-14px}#mfsh .ar.r{right:-14px}#mfsh .ar[disabled]{opacity:0;pointer-events:none}' +
      '@media (max-width:640px){#mfsh{padding:30px 0 26px}#mfsh .w{padding:0 14px}#mfsh h2{font-size:25px}#mfsh .sb{font-size:13px}#mfsh .all{height:34px;padding:0 12px;font-size:12.5px}#mfsh .rw{gap:10px;padding:4px 14px 10px;margin:0 -14px;scroll-padding:0 14px}#mfsh .c{flex-basis:150px;padding:12px 10px 10px;border-radius:18px}#mfsh .im{width:92px;height:102px;margin-bottom:8px}#mfsh .nm{font-size:14px;min-height:34px}#mfsh .mt{font-size:11.5px;margin:3px 0 10px}#mfsh .pr{height:36px;font-size:12.5px;border-radius:11px}#mfsh .ar{display:none}}' +
      '@media (prefers-reduced-motion:reduce){#mfsh .c{transition:none}}' +
      'body:has(#mfsh) #' + HOME_HIDE[0] + '{display:none!important}#' + HOME_HIDE[1] + ':has(>#mfsh)>:not(#mfsh):not(style){display:none!important}#' + HOME_HIDE[1] + ':has(>#mfsh){padding:0!important;margin:0!important;background:none!important}';
    document.head.appendChild(st);
  }
  var HOME_HIDE = ['tile-customer-review-ehiac2', 'tile-call-to-action-XVepaR'];
  var HOME_SEC = null, HOME_OBS = null;
  /* keep the row inside the Mini-Games section: if Ecwid re-renders that one section, put the row back (watches only that section) */
  function attach(anchor) {
    if (HOME_SEC.parentNode !== anchor) anchor.appendChild(HOME_SEC);
    if (HOME_OBS && HOME_OBS.__t === anchor) return;
    if (HOME_OBS) HOME_OBS.disconnect();
    HOME_OBS = new MutationObserver(function () { if (homeOn() && HOME_SEC.parentNode !== anchor && document.contains(anchor)) anchor.appendChild(HOME_SEC); });
    HOME_OBS.__t = anchor; HOME_OBS.observe(anchor, { childList: true });
  }
  function homeRow() {
    if (!homeOn()) return true;
    var anchor = document.getElementById(HOME_HIDE[1]);
    if (!anchor) return false;
    homeCss();
    if (HOME_SEC) { attach(anchor); return true; }
    var L = EXTRA.concat(HOME_EXTRA).map(norm);
    var sec = HOME_SEC = el('section'); sec.id = 'mfsh';
    var h = '<div class="w"><div class="hd"><div><h2>🔥 Latest SBC Solutions</h2><p class="sb">Every group solved. Grab all the cards in one go.</p></div><a class="all" href="/sbcsolutions">See all →</a></div><div class="rwp"><button class="ar l" aria-label="Scroll left" disabled>‹</button><div class="rw">';
    L.forEach(function (x) {
      h += '<a class="c" href="/sbcsolutions#sbc=' + esc(x.id) + '">' + (x.isNew ? '<span class="nw">NEW</span>' : '') +
        '<div class="im"><img src="' + esc(x.card) + '" alt="' + esc(x.name) + '" loading="lazy"></div>' +
        '<div class="nm">' + esc(x.name) + '</div><div class="mt">' + x.groups + (x.groups === 1 ? ' group' : ' groups') + ' · ' + x.cards + ' cards</div>' +
        '<div class="pr">Claim for ' + money(x.price) + '</div></a>';
    });
    h += '</div><button class="ar r" aria-label="Scroll right">›</button></div></div>';
    sec.innerHTML = h;
    attach(anchor);
    var rw = sec.querySelector('.rw'), bl = sec.querySelector('.ar.l'), br = sec.querySelector('.ar.r');
    function upd() { bl.disabled = rw.scrollLeft < 8; br.disabled = rw.scrollLeft + rw.clientWidth > rw.scrollWidth - 8; }
    bl.onclick = function () { rw.scrollBy({ left: -rw.clientWidth * .8, behavior: 'smooth' }); };
    br.onclick = function () { rw.scrollBy({ left: rw.clientWidth * .8, behavior: 'smooth' }); };
    rw.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); setTimeout(upd, 50);
    return true;
  }

  /* ---------- homepage: "Why we're #1" redesign (built inside Ecwid's image-text section, never between sections) ---------- */
  var WHY_TILE = 'tile-image-text-XBQkCA', WHY_SEC = null, WHY_OBS = null;
  var WHY_IMG = 'https://d2gt4h1eeousrn.cloudfront.net/71178600/image-text-XBQkCA/SVd4voL-2000x2000.webp';
  var WI = {
    star: '<svg viewBox="0 0 24 24"><path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.3L12 17.1l-5.6 3 1.1-6.3L2.9 9.4l6.3-.9z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24"><path d="M13.5 2L4 13.5h6.5L9.5 22 20 10h-6.6z"/></svg>',
    gift: '<svg viewBox="0 0 24 24"><path d="M20 7h-2.2A3 3 0 0 0 12 4.2 3 3 0 0 0 6.2 7H4a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h.5v7.5A1.5 1.5 0 0 0 6 21h12a1.5 1.5 0 0 0 1.5-1.5V12h.5a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1zM15 5.5A1.5 1.5 0 1 1 15 7h-1.7c.3-.9.8-1.5 1.7-1.5zM9 5.5c.9 0 1.4.6 1.7 1.5H9a1.5 1.5 0 0 1 0-3zM11 19H6.5v-7H11zm0-9H5V9h6zm6.5 9H13v-7h4.5zM19 10h-6V9h6z"/></svg>',
    globe: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6h-3a15.7 15.7 0 0 0-1.4-3.6A8 8 0 0 1 18.9 8zM12 4c.8 1.2 1.5 2.5 1.9 4h-3.8c.4-1.5 1.1-2.8 1.9-4zM4.3 14a8.2 8.2 0 0 1 0-4h3.4a16.5 16.5 0 0 0 0 4zm.8 2h3a15.7 15.7 0 0 0 1.4 3.6A8 8 0 0 1 5.1 16zm3-8h-3a8 8 0 0 1 4.4-3.6C8.9 5.5 8.4 6.7 8.1 8zM12 20c-.8-1.2-1.5-2.5-1.9-4h3.8c-.4 1.5-1.1 2.8-1.9 4zm2.3-6H9.7a14.7 14.7 0 0 1 0-4h4.6a14.7 14.7 0 0 1 0 4zm.2 5.6c.6-1.1 1.1-2.3 1.4-3.6h3a8 8 0 0 1-4.4 3.6zM16.3 14a16.5 16.5 0 0 0 0-4h3.4a8.2 8.2 0 0 1 0 4z"/></svg>',
    disc: '<svg viewBox="0 0 24 24"><path d="M19.6 5.3A17 17 0 0 0 15.4 4l-.5 1.1a15.7 15.7 0 0 0-5.8 0L8.6 4a17 17 0 0 0-4.2 1.3C1.7 9.3 1 13.2 1.3 17a17 17 0 0 0 5.2 2.6l1.1-1.8a11 11 0 0 1-1.7-.8l.4-.3a12.2 12.2 0 0 0 11.4 0l.4.3-1.7.8 1.1 1.8a17 17 0 0 0 5.2-2.6c.4-4.4-.7-8.3-3.1-11.7zM8.5 14.7c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1zm7 0c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1z"/></svg>'
  };
  function whyCss() {
    if (document.getElementById('mfwy-css')) return;
    var st = document.createElement('style'); st.id = 'mfwy-css';
    st.textContent =
      '#' + WHY_TILE + ':has(>#mfwy)>:not(#mfwy):not(style){display:none!important}#' + WHY_TILE + ':has(>#mfwy){padding:0!important;margin:0!important;background:none!important}' +
      '#mfwy{--o1:#ffd76a;--o2:#ff8a3c;--p:#8a5cff;position:relative;overflow:hidden;color:#fff;font-family:"Clash Display",sans-serif;background:radial-gradient(60% 70% at 85% 20%,rgba(138,92,255,.30),transparent 65%),radial-gradient(55% 60% at 5% 90%,rgba(255,138,60,.18),transparent 65%),#0b0820;padding:84px 0 90px}' +
      '#mfwy::before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:44px 44px;-webkit-mask-image:radial-gradient(70% 60% at 50% 40%,#000,transparent);mask-image:radial-gradient(70% 60% at 50% 40%,#000,transparent);pointer-events:none}' +
      '#mfwy .w{position:relative;z-index:1;max-width:1160px;margin:0 auto;padding:0 24px}' +
      '#mfwy .sk{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden}' +
      '#mfwy .sk i{position:absolute;top:0;display:flex;flex-direction:column;align-items:center;will-change:transform;animation:mfwyRain var(--d) linear infinite}' +
      '#mfwy .sk s{display:block;width:calc(var(--z) * .45);height:var(--t);margin-bottom:-4px;border-radius:999px;background:linear-gradient(180deg,transparent,rgba(255,200,80,.55));filter:blur(2.5px)}' +
      '#mfwy .sk u{display:block;text-decoration:none;font-size:var(--z);line-height:1;color:#ffd76a;text-shadow:0 0 8px rgba(255,200,80,.95),0 0 18px rgba(255,150,60,.7);animation:mfwyTw 1.6s ease-in-out infinite alternate}' +
      '@keyframes mfwyRain{0%{transform:translate3d(0,-30%,0);opacity:0}8%{opacity:.85}90%{opacity:.85}100%{transform:translate3d(-20px,var(--h,2600px),0);opacity:0}}@keyframes mfwyTw{from{transform:scale(.85) rotate(-10deg)}to{transform:scale(1.1) rotate(10deg)}}' +
      '@media (prefers-reduced-motion:reduce){#mfwy .sk{display:none}}' +
      '#mfwy .top{display:grid;grid-template-columns:1.15fr .85fr;gap:56px;align-items:center}' +
      '#mfwy .ey{display:inline-flex;align-items:center;gap:8px;height:32px;padding:0 14px;border-radius:999px;border:1px solid rgba(255,215,106,.35);background:rgba(255,215,106,.08);color:var(--o1);font-weight:600;font-size:12.5px;letter-spacing:.12em;text-transform:uppercase}' +
      '#mfwy .ey i{width:7px;height:7px;border-radius:50%;background:var(--o1);box-shadow:0 0 10px var(--o1);animation:mfwyPulse 2s ease-in-out infinite}' +
      '#mfwy h2{margin:0;font-size:clamp(34px,4.6vw,58px);font-weight:700;line-height:1.02;letter-spacing:-.02em;color:#fff}' +
      '#mfwy h2 em{font-style:normal;background:linear-gradient(100deg,var(--o1),var(--o2));-webkit-background-clip:text;background-clip:text;color:transparent}' +
      '#mfwy .lead{margin:20px 0 0;max-width:540px;font-size:17px;line-height:1.6;color:rgba(255,255,255,.72)}' +
      '#mfwy .lead b{color:#fff;font-weight:600}' +
      '#mfwy .st{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px}' +
      '#mfwy .st div{display:flex;flex-direction:column;gap:2px;padding:12px 16px;border-radius:16px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.05);backdrop-filter:blur(6px)}' +
      '#mfwy .st b{font-size:21px;font-weight:700;line-height:1.1}#mfwy .st b span{background:linear-gradient(100deg,var(--o1),var(--o2));-webkit-background-clip:text;background-clip:text;color:transparent}' +
      '#mfwy .st small{font-size:12.5px;color:rgba(255,255,255,.58)}' +
      '#mfwy .lg{position:relative;justify-self:center;width:min(100%,400px);aspect-ratio:1}' +
      '#mfwy .lg::before{content:"";position:absolute;inset:-12%;border-radius:50%;background:conic-gradient(from 0deg,transparent,rgba(138,92,255,.55),transparent 40%,rgba(255,138,60,.45),transparent 75%);filter:blur(30px);animation:mfwySpin 14s linear infinite}' +
      '#mfwy .lg .fr{position:relative;width:100%;height:100%;border-radius:32px;padding:2px;background:linear-gradient(140deg,rgba(255,215,106,.8),rgba(138,92,255,.6) 45%,rgba(255,255,255,.08));box-shadow:0 30px 60px -20px rgba(0,0,0,.8),0 0 60px -10px rgba(138,92,255,.6);animation:mfwyFloat 6s ease-in-out infinite}' +
      '#mfwy .lg img{display:block;width:100%;height:100%;object-fit:cover;border-radius:30px}' +
      '#mfwy .lg .bd{position:absolute;left:-18px;bottom:28px;display:flex;align-items:center;gap:8px;padding:10px 14px;border-radius:14px;background:rgba(15,11,36,.9);border:1px solid rgba(255,255,255,.14);backdrop-filter:blur(8px);font-weight:600;font-size:13.5px;box-shadow:0 12px 30px -10px rgba(0,0,0,.7);animation:mfwyFloat 6s ease-in-out infinite reverse}' +
      '#mfwy .lg .bd i{color:var(--o1);font-style:normal;letter-spacing:1px}' +
      '#mfwy .ft{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:64px}' +
      '#mfwy .f{--c:var(--o1);position:relative;padding:24px 20px 22px;border-radius:22px;background:linear-gradient(170deg,#1d174a,#110d2c);border:1px solid rgba(255,255,255,.09);transition:transform .3s,border-color .3s,box-shadow .3s;overflow:hidden}' +
      '#mfwy .f::before{content:"";position:absolute;inset:0;background:radial-gradient(80% 60% at 0% 0%,color-mix(in srgb,var(--c) 22%,transparent),transparent 70%);pointer-events:none}' +
      '#mfwy .f:hover{transform:translateY(-5px);border-color:color-mix(in srgb,var(--c) 55%,transparent);box-shadow:0 0 40px -12px var(--c)}' +
      '#mfwy .f .ic{position:relative;width:46px;height:46px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--c) 16%,transparent);border:1px solid color-mix(in srgb,var(--c) 40%,transparent);margin-bottom:16px}' +
      '#mfwy .f .ic svg{width:22px;height:22px;fill:var(--c);filter:drop-shadow(0 0 6px var(--c))}' +
      '#mfwy .f h3{position:relative;margin:0 0 8px;font-size:18px;font-weight:600;line-height:1.2;color:#fff}' +
      '#mfwy .f p{position:relative;margin:0;font-size:14.5px;line-height:1.55;color:rgba(255,255,255,.64)}' +
      '#mfwy .f p b{color:#fff;font-weight:600}' +
      '#mfwy .f:nth-child(2){--c:#ff8a3c}#mfwy .f:nth-child(3){--c:#c77dff}#mfwy .f:nth-child(4){--c:#35d6f0}' +
      '#mfwy .cta{position:relative;margin-top:22px;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:28px 32px;border-radius:26px;background:linear-gradient(110deg,rgba(255,215,106,.14),rgba(138,92,255,.18));border:1px solid rgba(255,215,106,.25);overflow:hidden}' +
      '#mfwy .cta::after{content:"";position:absolute;top:0;left:-40%;width:30%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.12),transparent);transform:skewX(-18deg);animation:mfwyShine 6s ease-in-out infinite}' +
      '#mfwy .cta small{display:block;font-size:13px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--o1);margin-bottom:6px}' +
      '#mfwy .cta strong{display:block;font-size:clamp(22px,2.6vw,32px);font-weight:700;line-height:1.1}' +
      '#mfwy .cta span.s{display:block;margin-top:6px;font-size:14.5px;color:rgba(255,255,255,.66)}' +
      '#mfwy .bt{position:relative;z-index:1;display:flex;gap:10px;flex:0 0 auto}' +
      '#mfwy .bt a{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:48px;padding:0 22px;border-radius:14px;font-weight:600;font-size:15px;text-decoration:none;transition:transform .2s,box-shadow .2s}' +
      '#mfwy .bt a:hover{transform:translateY(-2px)}' +
      '#mfwy .bt .p1{color:#1a1300;background:linear-gradient(135deg,var(--o1),var(--o2));box-shadow:0 8px 24px -8px rgba(255,138,60,.8)}' +
      '#mfwy .bt .p2{color:#fff;background:#5865f2;box-shadow:0 8px 24px -8px rgba(88,101,242,.8)}#mfwy .bt .p2 svg{width:20px;height:20px;fill:#fff}' +
      '#mfwy [data-r]{opacity:0;transform:translateY(22px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.8,.2,1)}#mfwy [data-r].in{opacity:1;transform:none}' +
      '@keyframes mfwyFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}@keyframes mfwySpin{to{transform:rotate(360deg)}}@keyframes mfwyPulse{50%{opacity:.4}}@keyframes mfwyShine{0%,55%{left:-40%}100%{left:130%}}' +
      '@media (max-width:980px){#mfwy .ft{grid-template-columns:repeat(2,1fr)}}' +
      '@media (max-width:760px){#mfwy{padding:52px 0 56px}#mfwy .w{padding:0 16px}#mfwy .top{grid-template-columns:1fr;gap:34px;text-align:center}#mfwy .lead{margin-left:auto;margin-right:auto;font-size:15.5px}#mfwy .st{justify-content:center}#mfwy .st div{flex:1 1 0;min-width:0;padding:10px 8px;align-items:center}#mfwy .st b{font-size:16px;white-space:nowrap}#mfwy .st small{font-size:11px;white-space:nowrap}#mfwy .lg{width:min(78%,300px);order:-1}#mfwy .lg .bd{left:50%;transform:translateX(-50%);bottom:-16px;animation:none;white-space:nowrap}#mfwy .ft{grid-template-columns:1fr 1fr;gap:10px;margin-top:40px}#mfwy .f{padding:16px 14px;border-radius:18px}#mfwy .f .ic{width:38px;height:38px;border-radius:12px;margin-bottom:10px}#mfwy .f .ic svg{width:18px;height:18px}#mfwy .f h3{font-size:15px}#mfwy .f p{font-size:12.5px}#mfwy .cta{flex-direction:column;text-align:center;padding:24px 18px}#mfwy .bt{width:100%;flex-direction:column}#mfwy .bt a{width:100%}}' +
      '@media (prefers-reduced-motion:reduce){#mfwy *,#mfwy *::before,#mfwy *::after{animation:none!important}#mfwy [data-r]{opacity:1;transform:none}}';
    document.head.appendChild(st);
  }
  function whyBuild() {
    var sec = el('section'); sec.id = 'mfwy';
    sec.innerHTML = '<div class="w"><div class="top"><div data-r>' +
            '<h2>Why we’re the <em>#1 MadFut shop</em> in the community</h2>' +
      '<p class="lead">For years, MADFUT players worldwide have trusted us for <b>premium cards, packs and exclusive content.</b> With MADFUT 27 here, we’re taking it to another level.</p>' +
      '<div class="st"><div><b><span>43,500+</span></b><small>Orders delivered</small></div><div><b><span>Same-day</span></b><small>Delivery</small></div><div><b><span>3</span> socials</b><small>TikTok · IG · YT</small></div></div>' +
      '</div><div class="lg" data-r><div class="fr"><img src="' + WHY_IMG + '" alt="MadFut Shop" loading="lazy"></div><div class="bd"><i>★★★★★</i> Trusted by thousands</div></div></div>' +
      '<div class="ft">' +
      '<div class="f" data-r><div class="ic">' + WI.star + '</div><h3>Trusted by thousands</h3><p>A recognised name across TikTok, Instagram and YouTube, backed by thousands of orders and returning customers.</p></div>' +
      '<div class="f" data-r><div class="ic">' + WI.bolt + '</div><h3>Fast & reliable delivery</h3><p>Quick, simple and reliable fulfilment, so you get your MADFUT 27 products without the unnecessary wait.</p></div>' +
      '<div class="f" data-r><div class="ic">' + WI.gift + '</div><h3>Exclusive MADFUT 27 products</h3><p>Cards, packs, bundles, limited drops and event specials, with new products added all season.</p></div>' +
      '<div class="f" data-r><div class="ic">' + WI.globe + '</div><h3>Trusted worldwide</h3><p>Players everywhere choose us for one reason: <b>quality products and service they can rely on.</b></p></div>' +
      '</div>' +
      '<div class="cta" data-r><div><small>🔥 MADFUT 27 starts here</small><strong>Nobody does MADFUT like we do.</strong><span class="s">New game. New cards. New packs. Bigger season.</span></div>' +
      '<div class="bt"><a class="p1" href="/products">Shop now →</a><a class="p2" href="https://discord.gg/sxtbRPu2Yx" target="_blank" rel="noopener">' + WI.disc + 'Join our Discord</a></div></div>' +
      '</div>';
    var sk = document.createElement('div'); sk.className = 'sk'; sk.setAttribute('aria-hidden', 'true');
    for (var k = 0; k < 11; k++) { var d = document.createElement('i'); var sz = 10 + Math.random() * 12;
      d.style.left = (4 + Math.random() * 92).toFixed(1) + '%'; d.style.setProperty('--z', sz.toFixed(0) + 'px');
      d.style.setProperty('--t', (60 + sz * 6).toFixed(0) + 'px'); d.style.setProperty('--d', (7 + Math.random() * 7).toFixed(1) + 's');
      d.style.animationDelay = (-Math.random() * 14).toFixed(1) + 's'; d.innerHTML = '<s></s><u>\u2605</u>'; sk.appendChild(d); }
    sec.insertBefore(sk, sec.firstChild);
    var items = sec.querySelectorAll('[data-r]');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .15 });
      [].forEach.call(items, function (n, i) { n.style.transitionDelay = (i > 1 ? (i - 2) * 0.08 : i * 0.12) + 's'; io.observe(n); });
    } else [].forEach.call(items, function (n) { n.classList.add('in'); });
    return sec;
  }
  function whyRow() {
    if (!homeOn()) return true;
    var t = document.getElementById(WHY_TILE); if (!t) return false;
    whyCss();
    if (!WHY_SEC) WHY_SEC = whyBuild();
    if (WHY_SEC.parentNode !== t) t.appendChild(WHY_SEC);
    if (!WHY_OBS || WHY_OBS.__t !== t) {
      if (WHY_OBS) WHY_OBS.disconnect();
      WHY_OBS = new MutationObserver(function () { if (homeOn() && WHY_SEC.parentNode !== t && document.contains(t)) t.appendChild(WHY_SEC); });
      WHY_OBS.__t = t; WHY_OBS.observe(t, { childList: true });
    }
    return true;
  }

  /* ---------- account page: dark MadFut style, falling items, "Your MadFut stats" (built inside the store section, never between sections) ---------- */
  var AC_TILE = 'tile-product-details', AC_SEC = null, AC_FALL = null, AC_OBS = null, AC_T = null;
  var AC_FIMG = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@9ccb750/fall/';
  var AC_ITEMS = [['coins', 1, 'rgba(255,196,0,.8)'], ['ltm', 1, 'rgba(255,140,0,.8)'], ['p91', 0, 'rgba(255,60,140,.75)'], ['p92', 0, 'rgba(110,240,170,.75)'], ['p94', 0, 'rgba(110,240,170,.75)'], ['x1', 0, 'rgba(255,214,0,.75)'], ['x6', 0, 'rgba(255,214,0,.75)'], ['goldc', 0, 'rgba(255,204,77,.8)'], ['flash', 0, 'rgba(80,200,255,.8)'], ['tots', 0, 'rgba(60,220,200,.75)'], ['icon', 0, 'rgba(255,235,210,.75)'], ['silver', 0, 'rgba(220,230,255,.75)']];
  function acOn() { return /\/account\/?$/i.test(location.pathname) || !!document.querySelector('.ec-store__account-page'); }
  function acCss() {
    if (document.getElementById('mfac-css')) return;
    var P = 'html.mfac-pg ', A = P + '.ec-store__account-page ';
    var st = document.createElement('style'); st.id = 'mfac-css';
    st.textContent =
      P + ',' + P + 'body,' + P + '#ec-instantsite{background:#0f0b24!important}' +
      P + '#' + AC_TILE + '{position:relative!important;background:radial-gradient(60% 50% at 10% 0%,rgba(138,92,255,.28),transparent 70%),radial-gradient(50% 45% at 100% 60%,rgba(255,138,60,.14),transparent 70%),#0f0b24!important;overflow:hidden}' +
      P + '#' + AC_TILE + '>:not(#mfac-fall){position:relative;z-index:1}' +
      P + '.ecwid-productBrowser{background:transparent!important}' +
      '#mfac-fall{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden}' +
      '#mfac-fall .f{position:absolute;top:-140px;display:flex;flex-direction:column;align-items:center;will-change:transform}' +
      '#mfac-fall .f i{width:44%;height:var(--tl);margin-bottom:-6px;border-radius:999px;background:linear-gradient(180deg,transparent,var(--tc));filter:blur(3px);opacity:.75}' +
      '#mfac-fall .f img{display:block;width:auto;filter:drop-shadow(0 0 8px var(--tc)) drop-shadow(0 4px 8px rgba(0,0,0,.45));animation:mfacSpin var(--sd) linear infinite}' +
      '@keyframes mfacFall{from{transform:translate3d(0,0,0)}to{transform:translate3d(var(--dx),var(--dy),0)}}@keyframes mfacSpin{from{transform:rotate(var(--r0))}to{transform:rotate(var(--r1))}}' +
      /* Ecwid account content */
      A + '{color:#fff!important;font-family:"Clash Display",sans-serif}' +
      A + '.ec-cart{gap:24px}' +
      A + '.ec-cart__sidebar-inner,' + A + '.ec-cart__body-inner,' + A + '.ec-cart__body>div:first-child{background:linear-gradient(170deg,rgba(32,25,78,.82),rgba(17,13,44,.88))!important;border:1px solid rgba(255,255,255,.1)!important;border-radius:26px!important;padding:30px 28px!important;box-shadow:0 24px 50px -24px rgba(0,0,0,.8);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}' +
      A + '.ec-cart__body{border:0!important}' + A + '.ec-cart__sidebar{border:0!important}' + A + '.ec-cart__sidebar::after,' + A + '.ec-cart__body::before{display:none!important}' +
      A + 'h1,' + A + 'h2,' + A + 'h3,' + A + '.ec-header-h1,' + A + '.ec-header-h2,' + A + '.ec-header-h3,' + A + '.ec-header-h4,' + A + '.ec-header-h5,' + A + '.ec-header-h6,' + A + '.ec-cart-step__title{color:#fff!important}' +
      A + 'p,' + A + '.ec-cart-step__text,' + A + '.ec-text-muted,' + A + '.ec-cart-step__text *,' + A + '.ec-cart__message,' + A + 'span,' + A + 'li,' + A + 'label{color:rgba(255,255,255,.72)!important}' +
      A + 'a,' + A + '.ec-link,' + A + 'a span{color:#ffd76a!important;text-decoration:none!important}' + A + 'a:hover{color:#ffb547!important}' +
      A + 'b,' + A + 'strong{color:#fff!important}' +
      A + '.ec-cart-step__icon svg,' + A + '.ec-cart-step__icon *{color:#ffb547!important;stroke:#ffb547!important}' +
      A + '.ec-cart-step{border-color:rgba(255,255,255,.1)!important}' +
      A + 'input.form-control__text,' + A + 'input[type=email],' + A + 'input[type=text]{background:rgba(255,255,255,.06)!important;border:1px solid rgba(255,255,255,.16)!important;color:#fff!important;border-radius:14px!important}' +
      A + '.form-control,' + A + '.form-control__text{background:transparent!important;border-color:rgba(255,255,255,.16)!important}' + A + '.form-control__placeholder,' + A + '.form-control__placeholder-inner{color:rgba(255,255,255,.45)!important}' +
      A + 'input:focus{border-color:#ffb547!important;box-shadow:0 0 0 3px rgba(255,181,71,.25)!important}' +
      A + '.form-control--button .form-control__button,' + A + 'button.form-control__button{background:linear-gradient(135deg,#ffd76a,#ff8a3c)!important;border:0!important;border-radius:14px!important;box-shadow:0 10px 26px -10px rgba(255,138,60,.85)!important}' +
      A + '.form-control__button-text,' + A + '.form-control__button *{color:#1a1300!important;font-weight:700!important}' +
      A + 'iframe{border-radius:12px}' +
      A + '.ec-vertical-line{display:none!important}' +
      A + '.ec-cart__body-inner *:not(a):not(a *):not(button):not(button *):not(input),' + A + '.ec-cart__sidebar-inner *:not(a):not(a *):not(button):not(button *):not(input){color:rgba(255,255,255,.75)!important}' +
      A + '.ec-cart__body-inner h1,' + A + '.ec-cart__body-inner h2,' + A + '.ec-cart__body-inner h3,' + A + '.ec-cart__body-inner [class*=title],' + A + '.ec-cart__body-inner [class*=header-h],' + A + '.ec-cart__body-inner b,' + A + '.ec-cart__body-inner strong,' + A + '.ec-cart__sidebar-inner h1,' + A + '.ec-cart__sidebar-inner h2,' + A + '.ec-cart__sidebar-inner h3,' + A + '.ec-cart__sidebar-inner [class*=title],' + A + '.ec-cart__sidebar-inner [class*=header-h],' + A + '.ec-cart__sidebar-inner b,' + A + '.ec-cart__sidebar-inner strong{color:#fff!important}' +
      A + '.ec-cart__body-inner .form-control__button-text,' + A + '.ec-cart__body-inner button *{color:#1a1300!important}' +
      P + '.ec-footer a,' + P + '.ec-footer__link{color:#fff!important}' +
      P + '.ec-footer__row{gap:12px}' + P + '.ec-footer__cell a,' + P + '.ec-footer__link{display:inline-flex;flex-direction:column;align-items:center;gap:6px;padding:12px 18px;border-radius:16px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);color:#fff!important;text-decoration:none!important;transition:background .2s,border-color .2s}' + P + '.ec-footer__cell a:hover,' + P + '.ec-footer__link:hover{background:rgba(255,181,71,.12);border-color:rgba(255,181,71,.45)}' + P + '.ec-footer svg,' + P + '.ec-footer svg *{color:#ffd76a!important;stroke:#ffd76a!important}' +
      /* stats panel */
      '#mfac{max-width:1168px;margin:0 auto;padding:40px 24px 8px;color:#fff;font-family:"Clash Display",sans-serif}' +
      '#mfac .hd{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;margin-bottom:18px}' +
      '#mfac h2{margin:0;font-size:clamp(28px,3.4vw,40px);font-weight:700;line-height:1.05;color:#fff}#mfac h2 em{font-style:normal;background:linear-gradient(100deg,#ffd76a,#ff8a3c);-webkit-background-clip:text;background-clip:text;color:transparent}' +
      '#mfac .hd p{margin:6px 0 0;font-size:14.5px;color:rgba(255,255,255,.6)}' +
      '#mfac .nt{flex:0 0 auto;font-size:12px;color:rgba(255,255,255,.45)}' +
      '#mfac .g{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}' +
      '#mfac .s{--c:#ffd76a;position:relative;display:flex;flex-direction:column;gap:4px;padding:18px 18px 16px;border-radius:22px;text-decoration:none;color:#fff;background:linear-gradient(170deg,rgba(32,25,78,.85),rgba(17,13,44,.9));border:1px solid rgba(255,255,255,.1);overflow:hidden;transition:transform .25s,border-color .25s,box-shadow .25s;cursor:pointer}' +
      '#mfac .s::before{content:"";position:absolute;inset:0;background:radial-gradient(80% 70% at 0% 0%,color-mix(in srgb,var(--c) 22%,transparent),transparent 70%);pointer-events:none}' +
      '#mfac .s:hover{transform:translateY(-4px);border-color:color-mix(in srgb,var(--c) 55%,transparent);box-shadow:0 0 34px -12px var(--c)}' +
      '#mfac .s .k{position:relative;display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--c)}' +
      '#mfac .s .v{position:relative;font-size:28px;font-weight:700;line-height:1.1;margin-top:6px}#mfac .s .v small{font-size:15px;color:rgba(255,255,255,.55);font-weight:600}' +
      '#mfac .s .d{position:relative;font-size:13px;color:rgba(255,255,255,.6)}' +
      '#mfac .s .bar{position:relative;height:6px;border-radius:999px;background:rgba(255,255,255,.1);margin-top:8px;overflow:hidden}#mfac .s .bar i{position:absolute;inset:0 auto 0 0;border-radius:inherit;background:linear-gradient(90deg,var(--c),#ff8a3c)}' +
      '#mfac .s .go{position:relative;margin-top:10px;font-size:13px;font-weight:600;color:var(--c)}' +
      '#mfac .s:nth-child(2){--c:#c77dff}#mfac .s:nth-child(3){--c:#5ee7a0}#mfac .s:nth-child(4){--c:#5ab8ff}' +
      '#mfac .s.rdy .v{background:linear-gradient(100deg,#ffd76a,#ff8a3c);-webkit-background-clip:text;background-clip:text;color:transparent}' +
      '@media (max-width:980px){#mfac .g{grid-template-columns:repeat(2,1fr)}}' +
      '@media (max-width:640px){#mfac{padding:26px 14px 4px}#mfac .hd{flex-direction:column;align-items:flex-start}#mfac .g{gap:10px}#mfac .s{padding:14px 13px 12px;border-radius:18px}#mfac .s .k{font-size:10.5px}#mfac .s .v{font-size:22px}#mfac .s .d{font-size:11.5px}' + A + '.ec-cart__sidebar-inner,' + A + '.ec-cart__body-inner,' + A + '.ec-cart__body>div:first-child{padding:22px 18px!important;border-radius:20px!important}}' +
      '#mfac .s{-webkit-tap-highlight-color:transparent}#mfac .s .v small{white-space:nowrap}' +
      '@media (max-width:640px){#mfac .s[data-s=spin] .v small{display:block;font-size:11.5px;margin-top:2px}#mfac .s .v small{font-size:12px}#mfac .s:hover{transform:none}' + A + 'input,' + A + 'input.form-control__text{font-size:16px!important}' + A + '.ec-footer__row{display:grid!important;grid-template-columns:1fr 1fr;gap:8px;padding:0 4px;width:100%!important;max-width:none!important;margin:0!important}' + A + '.ec-footer__cell{width:auto!important;max-width:none!important;min-width:0!important;margin:0!important;padding:0!important;flex:none!important}' + P + '.ec-footer__cell a,' + P + '.ec-footer__link{box-sizing:border-box;width:100%!important;max-width:none!important;flex-direction:row!important;justify-content:center;gap:8px!important;padding:12px 8px!important;font-size:13px;white-space:nowrap;word-break:normal!important}' + P + '.ec-footer__link *{white-space:nowrap;word-break:normal!important}' + P + '#' + AC_TILE + '{padding-bottom:calc(16px + env(safe-area-inset-bottom))}}' +
      '@media (max-width:360px){#mfac .g{grid-template-columns:1fr}}' +
      '@media (prefers-reduced-motion:reduce){#mfac-fall{display:none}#mfac .s{transition:none}}';
    document.head.appendChild(st);
  }
  function acStats() {
    var sec = AC_SEC; if (!sec) return;
    var sp = {}; try { sp = JSON.parse(localStorage.getItem('mfSpinV4') || '{}') || {}; } catch (e) {}
    var DAY = 864e5, now = Date.now(), left = sp.last ? sp.last + DAY - now : 0, streak = sp.last && now - sp.last < 2 * DAY ? (sp.streak || 1) : 0;
    var s1 = sec.querySelector('[data-s=spin]');
    if (left <= 0) { s1.classList.add('rdy'); s1.querySelector('.v').textContent = 'Ready!'; s1.querySelector('.d').textContent = streak ? '🔥 ' + streak + '-day streak, keep it going' : 'Spin the wheel for a free prize'; s1.querySelector('.go').textContent = 'Spin now →'; }
    else { s1.classList.remove('rdy'); var h = Math.floor(left / 36e5), m = Math.floor(left % 36e5 / 6e4); s1.querySelector('.v').innerHTML = h + 'h ' + m + 'm <small>to next spin</small>'; s1.querySelector('.d').textContent = streak ? '🔥 ' + streak + '-day streak' : 'Come back tomorrow'; s1.querySelector('.go').textContent = sp.prize ? 'Last prize: ' + String(sp.prize).slice(0, 28) : 'Open the wheel →'; }
    var all = EXTRA.length + HOME_EXTRA.length, dn = 0; EXTRA.concat(HOME_EXTRA).forEach(function (x) { if (DONE[x.id]) dn++; });
    var s2 = sec.querySelector('[data-s=sbc]'); s2.querySelector('.v').innerHTML = dn + ' <small>/ ' + all + '</small>'; s2.querySelector('.bar i').style.width = Math.round(dn / all * 100) + '%';
    s2.querySelector('.d').textContent = dn === all ? 'Every SBC done, legend!' : (all - dn) + ' SBC' + (all - dn === 1 ? '' : 's') + ' left to complete';
    var votesN = 0; try { for (var i = 0; i < localStorage.length; i++) if (/^mfcv_/.test(localStorage.key(i))) votesN++; } catch (e) {}
    var s4 = sec.querySelector('[data-s=codes]'); s4.querySelector('.v').innerHTML = votesN + ' <small>rated</small>'; s4.querySelector('.d').textContent = votesN ? 'Thanks for helping the community' : 'Rate today’s free codes';
    var s3 = sec.querySelector('[data-s=cart]');
    if (window.Ecwid && Ecwid.Cart && Ecwid.Cart.get) {
      try { Ecwid.Cart.get(function (c) {
        var n = (c.items || []).reduce(function (t, it) { var p = it.product || {}; return t + ((PIDS_ALL[p.id] || /^SBC/i.test(p.sku || '')) ? 1 : (it.quantity || 1)); }, 0);
        s3.querySelector('.v').innerHTML = n + ' <small>item' + (n === 1 ? '' : 's') + '</small>';
        s3.querySelector('.d').textContent = n ? 'Ready when you are' : 'Your cart is empty';
        s3.querySelector('.go').textContent = n ? 'Go to checkout →' : 'Start shopping →';
        s3.setAttribute('href', n ? '/products/cart' : '/products');
        if (n && Ecwid.Cart.calculateTotal) Ecwid.Cart.calculateTotal(function (o) { if (o && typeof o.total === 'number') s3.querySelector('.d').textContent = money(o.total) + ' total, ready when you are'; });
      }); } catch (e) {}
    }
  }
  var PIDS_ALL = {}; for (var pk in PIDS) PIDS_ALL[PIDS[pk]] = 1; PIDS_ALL[BUNDLE_ID] = 1;
  function acBuild() {
    var old = document.getElementById('mfac'); if (old) old.remove();
    var sec = el('section'); sec.id = 'mfac';
    sec.innerHTML = '<div class="hd"><div><h2>Your <em>MadFut</em> stats</h2><p>Spins, SBCs and your cart, all in one place.</p></div><span class="nt">Saved on this device</span></div><div class="g">' +
      '<div class="s" data-s="spin" role="button" tabindex="0"><span class="k">🎡 Daily spin</span><span class="v">–</span><span class="d"></span><span class="go"></span></div>' +
      '<a class="s" data-s="sbc" href="/sbcsolutions"><span class="k">✅ SBCs completed</span><span class="v">–</span><div class="bar"><i style="width:0"></i></div><span class="d"></span><span class="go">View solutions →</span></a>' +
      '<a class="s" data-s="cart" href="/products/cart"><span class="k">🛒 Your cart</span><span class="v">–</span><span class="d"></span><span class="go"></span></a>' +
      '<a class="s" data-s="codes" href="/MadFutCodes"><span class="k">🎁 Codes rated</span><span class="v">–</span><span class="d"></span><span class="go">Today’s free codes →</span></a>' +
      '</div>';
    var sp = sec.querySelector('[data-s=spin]');
    function spin() { var b = document.getElementById('mfs-btn'); if (b) b.click(); }
    sp.addEventListener('click', spin); sp.addEventListener('keydown', function (e) { if (e.key === 'Enter') spin(); });
    return sec;
  }
  function acFall(host) {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var live = 0;
    AC_ITEMS.forEach(function (f) { new Image().src = AC_FIMG + f[0] + '.webp'; });
    (function drop() {
      if (!AC_FALL || !AC_FALL.isConnected || !acOn()) return;
      if (!document.hidden && live < (host.clientWidth < 700 ? 2 : 4)) {
        var W = host.clientWidth, H = host.clientHeight, phone = W < 700, f = AC_ITEMS[Math.floor(Math.random() * AC_ITEMS.length)], coin = f[1];
        var h = coin ? (phone ? 18 : 22) + Math.random() * 6 : (phone ? 26 : 34) + Math.random() * 10;
        var w = document.createElement('span'); w.className = 'f'; w.innerHTML = '<i></i><img alt="" src="' + AC_FIMG + f[0] + '.webp">';
        var im = w.querySelector('img'); im.style.height = Math.round(h) + 'px';
        var x = Math.random() < .5 ? .01 + Math.random() * .17 : .82 + Math.random() * .16;
        var dur = 9 + Math.random() * 5, r0 = (Math.random() * 50 - 25) | 0, r1 = r0 + ((Math.random() < .5 ? -1 : 1) * (120 + Math.random() * 180) | 0);
        w.style.left = Math.round(x * W) + 'px'; w.style.setProperty('--tc', f[2]); w.style.setProperty('--tl', Math.round(h * (coin ? 2.6 : 2)) + 'px');
        im.style.setProperty('--r0', r0 + 'deg'); im.style.setProperty('--r1', r1 + 'deg'); im.style.setProperty('--sd', (dur * .9).toFixed(1) + 's');
        w.style.setProperty('--dx', ((Math.random() * 50 - 25) | 0) + 'px'); w.style.setProperty('--dy', (H + 280) + 'px');
        w.style.animation = 'mfacFall ' + dur.toFixed(1) + 's linear forwards';
        AC_FALL.appendChild(w); live++; setTimeout(function () { w.remove(); live--; }, dur * 1000 + 200);
      }
      setTimeout(drop, 1800 + Math.random() * 1800);
    })();
  }
  function acRow() {
    var on = acOn() && !!document.querySelector('.ec-store__account-page');
    document.documentElement.classList.toggle('mfac-pg', on);
    if (!on) { if (AC_SEC && AC_SEC.parentNode) AC_SEC.remove(); if (AC_FALL && AC_FALL.parentNode) AC_FALL.remove(); if (AC_OBS) { AC_OBS.disconnect(); AC_OBS = null; } return /\/account/i.test(location.pathname) ? false : true; }
    var t = document.getElementById(AC_TILE); if (!t) return false;
    acCss();
    if (!AC_SEC) AC_SEC = acBuild();
    var fresh = !AC_FALL; if (!AC_FALL) { var of = document.getElementById('mfac-fall'); if (of) of.remove(); AC_FALL = el('div'); AC_FALL.id = 'mfac-fall'; }
    if (AC_SEC.parentNode !== t) t.insertBefore(AC_SEC, t.firstChild);
    if (AC_FALL.parentNode !== t) t.insertBefore(AC_FALL, t.firstChild);
    if (!AC_OBS || AC_OBS.__t !== t) {
      if (AC_OBS) AC_OBS.disconnect();
      AC_OBS = new MutationObserver(function () { if (!acOn()) return; if (AC_SEC.parentNode !== t) t.insertBefore(AC_SEC, t.firstChild); if (AC_FALL.parentNode !== t) t.insertBefore(AC_FALL, t.firstChild); });
      AC_OBS.__t = t; AC_OBS.observe(t, { childList: true });
    }
    acStats(); if (!AC_T) AC_T = setInterval(function () { if (document.documentElement.classList.contains('mfac-pg')) acStats(); }, 30000);
    if (fresh) acFall(t);
    return true;
  }
  function acStart() { var n = 0; (function t() { if (acRow() || ++n > 10) return; setTimeout(t, 800); })(); }
  if (document.readyState === 'complete') setTimeout(acStart, 600); else addEventListener('load', function () { setTimeout(acStart, 600); });
  try { if (window.Ecwid && Ecwid.OnPageLoaded) Ecwid.OnPageLoaded.add(function () { setTimeout(acStart, 300); }); } catch (e) {}
  /* runs once after the page has fully loaded; retries at most 8 times if the section isn't there yet */
  function homeStart() {
    if (!homeOn()) return; var n = 0;
    (function t() { var a = homeRow(), b = whyRow(); if ((a && b) || ++n > 8) return; setTimeout(t, 1000); })();
    [3000, 6000, 12000].forEach(function (ms) { setTimeout(function () { if (HOME_SEC) homeRow(); if (WHY_SEC) whyRow(); }, ms); });
  }
  window.__mfsbcHome = homeStart;
  /* build the home sections as soon as the page structure is there (not after every image has loaded, which can take 5s+ on phones
     and let Ecwid's original sections show); run again after load as a safety net */
  try { homeStart(); } catch (e) {} if (document.readyState !== 'complete') addEventListener('load', function () { setTimeout(homeStart, 300); });

  function boot() { tries = 0; go(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  /* an SBC badge now and then drifts down the screen edges with a glowing slipstream */
  var FALL_IMG = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@84fbc19/sbc/fall-sbc.png';
  (function () {
    if (window.__mfsxFall) return; window.__mfsxFall = 1;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    new Image().src = FALL_IMG;
    function drop() {
      var html = document.documentElement, layer = document.getElementById('mfsx-fall');
      if (onPage() && document.getElementById('mfsx') && !document.hidden && !html.classList.contains('mfsv-lock') && !html.classList.contains('mfq-is-open') && !(layer && layer.children.length)) {
        var host = document.getElementById('mfsx'); if (!layer || layer.parentNode !== host) { if (layer) layer.remove(); layer = document.createElement('div'); layer.id = 'mfsx-fall'; host.insertBefore(layer, host.firstChild); }
        var W = innerWidth, H = innerHeight, phone = W < 700, sz = Math.round((phone ? 34 : 46) + Math.random() * 10);
        var f = document.createElement('span'); f.className = 'f';
        f.innerHTML = '<i></i><img alt="" src="' + FALL_IMG + '">';
        var im = f.lastChild; im.style.width = im.style.height = sz + 'px';
        var x = 0.06 + Math.random() * 0.88;
        f.style.left = Math.round(x * W - sz / 2) + 'px'; f.style.top = Math.round(Math.max(0, -host.getBoundingClientRect().top) - sz * 3.4) + 'px';
        var dur = (phone ? 7 : 9) + Math.random() * 3, r0 = (Math.random() * 40 - 20) | 0;
        f.style.setProperty('--tl', Math.round(sz * 2.2) + 'px');
        im.style.setProperty('--r0', r0 + 'deg'); im.style.setProperty('--r1', (r0 + (Math.random() < .5 ? -1 : 1) * (90 + Math.random() * 120)) + 'deg'); im.style.setProperty('--sd', (dur * 1.1).toFixed(1) + 's');
        f.style.setProperty('--dx', ((Math.random() * 40 - 20) | 0) + 'px'); f.style.setProperty('--dy', (H + 280) + 'px');
        f.style.animation = 'mfsxDrop ' + dur.toFixed(1) + 's linear forwards';
        layer.appendChild(f);
        setTimeout(function () { f.remove(); }, dur * 1000 + 200);
      }
      setTimeout(drop, 9000 + Math.random() * 7000);
    }
    setTimeout(drop, 3500);
  })();
  /* ===== Add-to-bag celebration: fly to bag, bag bounce, toast ===== */
  (function () {
    if (window.__mfAtb) return; window.__mfAtb = 1;
    var css = '#mfatb-fly{position:fixed;z-index:2147483600;pointer-events:none;border-radius:14px;object-fit:cover;box-shadow:0 0 0 2px rgba(255,215,106,.9),0 12px 30px rgba(0,0,0,.5),0 0 30px rgba(255,190,80,.7)}' +
      '.mfatb-pop{animation:mfatbPop .7s cubic-bezier(.3,1.6,.5,1)}@keyframes mfatbPop{0%{transform:scale(1)}30%{transform:scale(1.38) rotate(-8deg)}60%{transform:scale(.92) rotate(4deg)}100%{transform:scale(1)}}' +
      '.mfatb-ring{position:fixed;z-index:2147483599;pointer-events:none;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;border:2px solid #ffd76a;box-shadow:0 0 14px rgba(255,190,80,.9);animation:mfatbRing .7s ease-out forwards}@keyframes mfatbRing{to{transform:scale(6);opacity:0}}' +
      '.mfatb-sp{position:fixed;z-index:2147483599;pointer-events:none;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:var(--c);box-shadow:0 0 8px var(--c);animation:mfatbSp .75s cubic-bezier(.2,.8,.3,1) forwards}@keyframes mfatbSp{to{transform:translate(var(--x),var(--y)) scale(.3);opacity:0}}' +
      '#mfatb-toast{position:fixed;z-index:2147483601;right:22px;top:92px;display:flex;align-items:center;gap:12px;padding:10px 12px 10px 10px;min-width:260px;max-width:calc(100vw - 24px);border-radius:18px;background:linear-gradient(165deg,rgba(40,31,96,.96),rgba(17,13,44,.97));border:1px solid rgba(255,215,106,.35);box-shadow:0 24px 50px -20px rgba(0,0,0,.9),0 0 30px -10px rgba(255,190,80,.6);color:#fff;font-family:"Clash Display",sans-serif;transform:translateY(-14px) scale(.96);opacity:0;transition:transform .45s cubic-bezier(.2,1.2,.3,1),opacity .3s;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}' +
      '#mfatb-toast.on{transform:none;opacity:1}#mfatb-toast img{width:46px;height:46px;border-radius:12px;object-fit:cover;flex:none;background:#1c1640}' +
      '#mfatb-toast .tx{flex:1;min-width:0}#mfatb-toast b{display:flex;align-items:center;gap:6px;font-size:14.5px;font-weight:700}#mfatb-toast b i{display:inline-grid;place-items:center;width:18px;height:18px;border-radius:50%;background:#2ee59d;color:#062;font-style:normal;font-size:11px;font-weight:900}' +
      '#mfatb-toast small{display:block;margin-top:2px;color:rgba(255,255,255,.6);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '#mfatb-toast button{flex:none;border:0;cursor:pointer;padding:10px 14px;border-radius:12px;background:linear-gradient(135deg,#ffd76a,#ff8a3c);color:#1a1300;font:800 13px/1 "Clash Display",sans-serif;box-shadow:0 8px 20px -10px rgba(255,138,60,.95)}' +
      '#mfatb-toast .bar{position:absolute;left:14px;right:14px;bottom:5px;height:2px;border-radius:2px;background:rgba(255,255,255,.08);overflow:hidden}#mfatb-toast .bar::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#ffd76a,#ff8a3c);transform-origin:left;animation:mfatbBar 3.4s linear forwards}@keyframes mfatbBar{from{transform:scaleX(1)}to{transform:scaleX(0)}}' +
      '@media (max-width:768px){#mfatb-toast{left:12px;right:12px;top:auto;bottom:calc(18px + env(safe-area-inset-bottom));min-width:0;transform:translateY(20px) scale(.97)}html:has(.InApp_sticky-add-to-cart.is-visible) #mfatb-toast{bottom:calc(96px + env(safe-area-inset-bottom))}}';
    var lastSrc = null, lastRect = null, lastName = '', base = null;
    function rm() { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; }
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('button, a, [role=button]'); if (!b) return;
      var tx = (b.textContent || '').trim();
      if (!/add to (bag|cart)|buy now|^buy$|get all|claim/i.test(tx) && !b.closest('.details-product-purchase__add-to-bag, .InApp_satc-btn, .grid-product__button, .ins-tile__product-card')) return;
      var host = b.closest('.ins-tile__product-card, .grid-product, .mfsb, #mfsv, .ec-store__product-page') || document;
      var im = host.querySelector('.details-gallery__image img, .details-gallery__picture, .ins-tile__product-image img, .grid-product__image img, img');
      if (host === document) im = null;
      lastSrc = im ? (im.currentSrc || im.src) : null; lastRect = im ? im.getBoundingClientRect() : b.getBoundingClientRect();
      var nm = host.querySelector && host.querySelector('.product-details__product-title, .ins-tile__product-name, .grid-product__title-inner, .tt b');
      lastName = nm ? nm.textContent.trim() : '';
    }, true);
    function cartEl() { var c = document.querySelector('.ins-header__icon--cart'); if (c && c.getBoundingClientRect().width) return c; c = document.querySelector('.ec-minicart, .ec-cart-widget'); return c && c.getBoundingClientRect().width ? c : null; }
    function burst(x, y) {
      var C = ['#ffd76a', '#ff8a3c', '#8a5cff', '#22d3ee', '#fff'];
      var r = document.createElement('div'); r.className = 'mfatb-ring'; r.style.left = x + 'px'; r.style.top = y + 'px'; document.body.appendChild(r); setTimeout(function () { r.remove(); }, 800);
      for (var i = 0; i < 12; i++) { var a = i / 12 * 6.283, d = 26 + Math.random() * 22, p = document.createElement('div'); p.className = 'mfatb-sp';
        p.style.left = x + 'px'; p.style.top = y + 'px'; p.style.setProperty('--c', C[i % C.length]); p.style.setProperty('--x', (Math.cos(a) * d).toFixed(0) + 'px'); p.style.setProperty('--y', (Math.sin(a) * d).toFixed(0) + 'px');
        document.body.appendChild(p); (function (q) { setTimeout(function () { q.remove(); }, 800); })(p); }
    }
    function popCart(c) { if (!c) return; c.classList.remove('mfatb-pop'); void c.offsetWidth; c.classList.add('mfatb-pop'); var r = c.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2); }
    function toast(src, name, count) {
      var t = document.getElementById('mfatb-toast'); if (t) t.remove();
      t = document.createElement('div'); t.id = 'mfatb-toast'; t.setAttribute('role', 'status');
      t.innerHTML = (src ? '<img alt="" src="' + src + '">' : '') + '<div class="tx"><b><i>✓</i>Added to your bag</b><small></small></div><button type="button">View bag →</button><span class="bar"></span>';
      t.querySelector('small').textContent = (name ? name + ' · ' : '') + count + ' item' + (count === 1 ? '' : 's') + ' in bag';
      t.querySelector('button').onclick = function () { t.remove(); try { Ecwid.openPage('cart'); } catch (e) { location.href = '/cart'; } };
      document.body.appendChild(t); requestAnimationFrame(function () { requestAnimationFrame(function () { t.classList.add('on'); }); });
      clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove('on'); setTimeout(function () { t.remove(); }, 400); }, 3400);
    }
    function celebrate(count) {
      if (!document.getElementById('mfatb-css')) { var st = document.createElement('style'); st.id = 'mfatb-css'; st.textContent = css; document.head.appendChild(st); }
      var c = cartEl(), src = lastSrc, from = lastRect, name = lastName; lastSrc = null; lastRect = null; lastName = '';
      if (/^\/cart|checkout/i.test(location.pathname + location.hash) ) return;
      if (rm() || !c || !from || !from.width) { popCart(c); toast(src, name, count); return; }
      var cr = c.getBoundingClientRect(), sz = Math.min(110, Math.max(54, from.width * .45)), x0 = from.left + from.width / 2 - sz / 2, y0 = from.top + from.height / 2 - sz / 2, x1 = cr.left + cr.width / 2 - sz / 2, y1 = cr.top + cr.height / 2 - sz / 2;
      var f = document.createElement(src ? 'img' : 'div'); f.id = 'mfatb-fly'; if (src) f.src = src; else f.style.background = 'radial-gradient(circle,#ffd76a,#ff8a3c)';
      f.style.width = f.style.height = sz + 'px'; f.style.left = x0 + 'px'; f.style.top = y0 + 'px'; document.body.appendChild(f);
      var dx = x1 - x0, dy = y1 - y0, kf = [];
      for (var i = 0; i <= 12; i++) { var t = i / 12, e = t * t * (3 - 2 * t), arc = -Math.sin(t * Math.PI) * Math.min(160, 60 + Math.abs(dx) * .18);
        kf.push({ transform: 'translate(' + (dx * e).toFixed(1) + 'px,' + (dy * e + arc).toFixed(1) + 'px) scale(' + (1 - .8 * e).toFixed(3) + ') rotate(' + (-18 * e).toFixed(1) + 'deg)', opacity: t > .9 ? 1 - (t - .9) * 8 : 1, offset: t }); }
      var an = f.animate ? f.animate(kf, { duration: 780, easing: 'linear', fill: 'forwards' }) : null;
      var done = function () { f.remove(); popCart(c); toast(src, name, count); };
      if (an) an.onfinish = done; else setTimeout(done, 780);
    }
    (function hook(n) {
      if (window.Ecwid && Ecwid.OnCartChanged && Ecwid.OnCartChanged.add) {
        Ecwid.OnCartChanged.add(function (cart) { var q = cart && (cart.productsQuantity != null ? cart.productsQuantity : (cart.items || []).reduce(function (a, i) { return a + (i.quantity || 0); }, 0)); if (q == null) return;
          if (base !== null && q > base) celebrate(q); base = q; });
        return; }
      if (n < 80) setTimeout(function () { hook(n + 1); }, 400);
    })(0);
  })();

  /* ===== Polish 2: product rows, CTA buttons, dark store pages, footer shortcuts ===== */
  (function () {
    if (document.getElementById('mfp2-css')) return;
    var R = '[id^=tile-category-products] ', C = R + '.ins-tile__product-card';
    var S = 'html.mfst-pg ';
    var GOLD = 'background:linear-gradient(135deg,#ffd76a,#ff8a3c)!important;border:0!important;color:#1a1300!important;box-shadow:0 10px 26px -12px rgba(255,138,60,.9)!important';
    var st = document.createElement('style'); st.id = 'mfp2-css';
    st.textContent =
      /* 1. homepage product rows */
      C + '{background:linear-gradient(170deg,rgba(36,28,86,.92),rgba(17,13,44,.96))!important;border:1px solid rgba(255,255,255,.1)!important;border-radius:20px!important;overflow:hidden;box-shadow:0 18px 40px -22px rgba(0,0,0,.9);transition:transform .25s,border-color .25s,box-shadow .25s}' +
      '@media (hover:hover){' + C + ':hover{transform:translateY(-5px);border-color:rgba(255,181,71,.55)!important;box-shadow:0 0 34px -10px rgba(255,170,60,.55),0 18px 40px -22px rgba(0,0,0,.9)}}' +
      C + ' .ins-tile__product-image{border-radius:20px 20px 0 0!important}' +
      C + ' .ins-tile__product-name{color:#fff!important;font-weight:600}' +
      C + ' .ins-tile__product-price,' + C + ' .ins-tile__product-price *{color:#ffd76a!important;font-weight:700}' +
      C + ' .ins-control--button{' + GOLD + ';border-radius:999px!important;font-weight:700}' +
      C + ' .ins-control--button *{color:#1a1300!important;border:0!important;background:transparent!important;box-shadow:none!important}' +
      C + ':hover .ins-control--button{filter:brightness(1.06)}' +
      /* 2. snowy banner CTA buttons */
      '[id^=tile-call-to-action] .ins-control--button{' + GOLD + ';border-radius:999px!important;padding-left:8px!important;padding-right:8px!important;font-weight:700!important;transition:transform .2s,filter .2s,box-shadow .2s!important}' +
      '[id^=tile-call-to-action] .ins-control--button *{color:#1a1300!important;border:0!important;box-shadow:none!important;background:transparent!important}' +
      '[id^=tile-call-to-action] .ins-control--button:hover{transform:translateY(-2px);filter:brightness(1.07);box-shadow:0 14px 32px -12px rgba(255,138,60,1)!important}' +
      /* 3. dark search / category / product / catalog pages */
      S + '{background:#0f0b24!important}' + S + '#ec-instantsite{background:transparent!important}' +
      S + '{background:radial-gradient(60% 45% at 8% 0%,rgba(138,92,255,.25),transparent 70%),radial-gradient(50% 40% at 100% 60%,rgba(255,138,60,.12),transparent 70%),#0f0b24!important;background-attachment:fixed!important}' + S + 'body{background:transparent!important}' + S + '#tile-product-details,' + S + '.ins-tiles--main{background:transparent!important}' +'#mfst-bg{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}' +'#mfst-bg span{position:absolute;left:0;display:block;will-change:transform;animation:mfstDrift var(--d) linear infinite;animation-delay:var(--dl)}' +'#mfst-bg img{display:block;width:var(--s);height:auto;opacity:var(--o);filter:drop-shadow(0 0 26px rgba(60,255,180,.45));animation:mfstBob var(--b) ease-in-out infinite alternate}' +'@keyframes mfstDrift{from{transform:translate3d(-40vw,0,0)}to{transform:translate3d(140vw,0,0)}}@keyframes mfstBob{from{transform:translateY(-22px) rotate(-7deg)}to{transform:translateY(22px) rotate(7deg)}}' +'@media (prefers-reduced-motion:reduce){#mfst-bg span,#mfst-bg img{animation:none}#mfst-bg span{transform:translate3d(40vw,0,0)}}' +'.grid-product--id-883210040,.grid-product--id-883206527,.grid-product--id-883211048,.grid-product--id-883206518,.grid-product--id-883206511,.grid-product--id-883211029,.grid-product--id-883211052,.grid-product--id-883211051,.grid-product--id-883210022,.grid-product--id-883211050,.grid-product--id-883211030,.grid-product--id-883206512,.grid-product--id-883211028,.mf-freehide{display:none!important}' +'#ecwid_body .ec-filters .form-control--prepend input.form-control__text{padding-left:46px!important}' +'html.mf-freepg .details-product-purchase,html.mf-freepg .product-details__action-panel,html.mf-freepg .details-product-purchase__place,html.mf-freepg .product-details-module.details-product-purchase{display:none!important}' +'#mf-freenote{margin:18px 0;padding:18px 20px;border-radius:18px;background:linear-gradient(160deg,rgba(255,181,71,.14),rgba(138,92,255,.14));border:1px solid rgba(255,181,71,.45);color:#fff;font-family:"Clash Display",sans-serif}#mf-freenote b{display:block;font-size:17px;margin-bottom:6px;color:#ffd76a}#mf-freenote p{margin:0 0 14px;font-size:14px;color:rgba(255,255,255,.75)}#mf-freenote button{border:0;cursor:pointer;padding:12px 22px;border-radius:999px;font-weight:700;font-size:15px;color:#1a1300;background:linear-gradient(135deg,#ffd76a,#ff8a3c);box-shadow:0 10px 26px -12px rgba(255,138,60,.9)}' +'[id^=tile-category-products]{position:relative;z-index:6;overflow:visible!important}' +'[id^=tile-category-products] .ins-tile__body-inner{position:relative;z-index:2;scrollbar-width:none!important}[id^=tile-category-products] .ins-tile__body-inner::-webkit-scrollbar{display:none!important;height:0!important}' +'.mfsg{position:absolute;height:6px;pointer-events:none;z-index:1}.mfsg .tr{position:absolute;inset:0;border-radius:99px;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1px rgba(255,255,255,.05)}' +'.mfsg .th{position:absolute;left:0;top:0;height:6px;border-radius:99px;background:linear-gradient(90deg,#8a5cff,#ffd76a 55%,#ff8a3c);box-shadow:0 0 8px rgba(255,190,90,.6),0 0 18px rgba(138,92,255,.4);transition:box-shadow .35s,filter .35s;will-change:transform}' +'.mfsg .th b{position:absolute;left:50%;top:50%;width:240%;height:170px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(closest-side,rgba(255,200,110,.42),rgba(138,92,255,.22) 55%,transparent 100%);opacity:.3;transition:opacity .4s;mix-blend-mode:screen;filter:blur(4px)}' +'.mfsg.on .th{box-shadow:0 0 10px rgba(255,210,120,.95),0 0 26px rgba(255,150,60,.7),0 0 44px rgba(138,92,255,.55);filter:brightness(1.2)}.mfsg.on .th b{opacity:1}' +'@media (min-width:769px){.mfsg .th b{width:150%;height:90px;filter:blur(8px)}.mfsg.on .th{box-shadow:0 0 8px rgba(255,210,120,.9),0 0 18px rgba(255,150,60,.55),0 0 30px rgba(138,92,255,.4)}}' +'@media (prefers-reduced-motion:reduce){.mfsg .th,.mfsg .th b{transition:none}}' +'html.mfst-prod #mfst-bg img{opacity:calc(var(--o) * .35)!important}' +'#ecwid_body .form-control__button-text{filter:none!important}' +'html.mfst-prod .product-details__sidebar{background:linear-gradient(165deg,rgba(40,31,96,.9),rgba(17,13,44,.94))!important;border:1px solid rgba(255,255,255,.12)!important;border-radius:26px!important;padding:24px 22px 22px!important;box-shadow:0 30px 60px -28px rgba(0,0,0,.9),0 0 0 1px rgba(255,215,106,.05) inset;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}' +'html.mfst-prod .product-details__product-title{color:#fff!important;-webkit-text-fill-color:#fff;font-size:clamp(26px,3.4vw,36px)!important;line-height:1.1!important;letter-spacing:-.01em}' +'html.mfst-prod .details-product-price__value,html.mfst-prod .product-details__product-price .ec-price-item{color:#ffd76a!important;-webkit-text-fill-color:#ffd76a!important;font-size:32px!important;font-weight:700!important;text-shadow:0 0 24px rgba(255,190,80,.35)}' +'html.mfst-prod .product-details__subtitle .product-details-module__content{display:inline-flex!important;align-items:center;gap:6px;padding:7px 14px;border-radius:999px;background:rgba(255,120,60,.14);border:1px solid rgba(255,138,60,.5);color:#ffb071!important;font-weight:600!important;font-size:14px!important}' +'html.mfst-prod .product-details__subtitle .product-details-module__content *{color:#ffb071!important;margin:0!important}' +'html.mfst-prod #ecwid_body .product-details__subtitle .product-details-module__content,html.mfst-prod #ecwid_body .product-details__subtitle .product-details-module__content *{color:#ffb071!important;-webkit-text-fill-color:#ffb071!important}' +'html.mfst-prod .details-product-option__title,html.mfst-prod .product-details-module__title,html.mfst-prod .product-details-module__title *,html.mfst-prod .details-product-purchase__qty,html.mfst-prod .details-product-purchase__qty *:not(input),html.mfst-prod .form-control__inline-label{color:#fff!important;-webkit-text-fill-color:#fff;font-weight:600!important}' +'html.mfst-prod .details-product-purchase__place,html.mfst-prod .details-product-purchase__place *{color:#7dffb0!important;-webkit-text-fill-color:#7dffb0;font-size:14px!important}' +'html.mfst-prod .form-control__select,html.mfst-prod .form-control--select{background:rgba(255,255,255,.07)!important;color:#fff!important;border-radius:14px!important}' +'html.mfst-prod .form-control--select{border:1px solid rgba(255,215,106,.45)!important}html.mfst-prod .form-control__select-text{color:#fff!important}' +'html.mfst-prod .details-product-purchase__add-to-bag .form-control__button{min-height:58px!important;font-size:17px!important;border-radius:16px!important;position:relative;overflow:hidden}' +'html.mfst-prod .details-product-purchase__add-to-bag .form-control__button::after{content:"";position:absolute;top:0;bottom:0;width:40%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-20deg);animation:mfShine 3.2s ease-in-out infinite}@keyframes mfShine{0%,55%{left:-60%}100%{left:130%}}' +'html.mfst-prod .details-product-purchase__add-to-bag .form-control__button-text{color:#1a1300!important;-webkit-text-fill-color:#1a1300!important;font-weight:800!important;font-size:17px!important}' +'#mf-trust{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 4px}#mf-trust span{display:inline-flex;align-items:center;gap:6px;padding:7px 11px;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);color:rgba(255,255,255,.85);font-size:12.5px;font-weight:600;font-family:"Clash Display",sans-serif}' +'html.mfst-prod .product-details__description details,html.mfst-prod .product-details__product-description details{border-bottom:1px solid rgba(255,255,255,.12)!important}' +'html.mfst-prod .product-details__product-description summary{color:#fff!important;-webkit-text-fill-color:#fff;font-weight:700!important;cursor:pointer}' +'html.mfst-prod .product-details__product-description summary *{color:#fff!important;-webkit-text-fill-color:#fff}' +'html.mfst-prod .product-details__product-description svg,html.mfst-prod .product-details__product-description svg *{color:#ffd76a!important;stroke:#ffd76a!important}' +'html.mfst-prod .product-details__product-description p,html.mfst-prod .product-details__product-description li{color:rgba(255,255,255,.82)!important}' +'html.mfst-prod .review-block *,html.mfst-prod [class*=review] *{color:rgba(255,255,255,.8)!important}html.mfst-prod [class*=review] [class*=title],html.mfst-prod [class*=review] h2,html.mfst-prod [class*=review] h3{color:#fff!important;-webkit-text-fill-color:#fff}' +'.InApp_satc-inner{background:rgba(15,11,36,.94)!important;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-top:1px solid rgba(255,215,106,.25)!important}' +'.InApp_satc-btn{background:linear-gradient(135deg,#ffd76a,#ff8a3c)!important;border:0!important;border-radius:14px!important;box-shadow:0 10px 26px -12px rgba(255,138,60,.95)!important}.InApp_satc-btn,.InApp_satc-btn *{color:#1a1300!important;-webkit-text-fill-color:#1a1300!important;font-weight:800!important}.InApp_satc-btn svg,.InApp_satc-btn svg *{stroke:#1a1300!important}' +'@media (max-width:768px){html:has(.InApp_sticky-add-to-cart.is-visible) #mfs-btn,html:has(.InApp_sticky-add-to-cart.is-visible) #mfq{bottom:calc(96px + env(safe-area-inset-bottom))!important}' +S + '.ec-footer__row{display:grid!important;grid-template-columns:1fr 1fr;gap:10px!important;max-width:440px;margin:0 auto!important;padding:0 16px}' + S + '.ec-footer__cell{width:100%!important;margin:0!important;padding:0!important}' + S + '.ec-footer__cell a,' + S + '.ec-footer__link{width:100%!important;box-sizing:border-box;justify-content:center;min-height:84px}}' +'.mf-norev{display:none!important}' +'#mf-rec{margin:16px 0 4px;padding:14px;border-radius:20px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);font-family:"Clash Display",sans-serif}#mf-rec .hd{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:10px}#mf-rec .hd b{color:#fff;font-size:15px;font-weight:700}#mf-rec .hd small{color:rgba(255,255,255,.5);font-size:11.5px}#mf-rec .ls{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}#mf-rec .it{display:flex;flex-direction:column;gap:6px;padding:8px;border-radius:14px;background:linear-gradient(165deg,rgba(40,31,96,.7),rgba(17,13,44,.85));border:1px solid rgba(255,255,255,.1);text-decoration:none!important;transition:transform .25s,border-color .25s,box-shadow .25s;min-width:0}#mf-rec .it:hover{transform:translateY(-3px);border-color:rgba(255,215,106,.5);box-shadow:0 14px 26px -16px rgba(255,170,60,.7)}#mf-rec .ph{display:block;aspect-ratio:1;border-radius:10px;overflow:hidden;background:rgba(255,255,255,.05)}#mf-rec .ph img{width:100%;height:100%;object-fit:cover;display:block;animation:mfRecIn .5s ease both}@keyframes mfRecIn{from{opacity:0}}#mf-rec .tg{font-size:10.5px;font-weight:700;color:#ffd76a!important;letter-spacing:.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#mf-rec .nm{font-size:12.5px;line-height:1.25;color:#fff!important;font-weight:600;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.5em}#mf-rec .go{margin-top:auto;font-size:12px;font-weight:700;color:#1a1300!important;text-align:center;padding:7px 6px;border-radius:10px;background:linear-gradient(135deg,#ffd76a,#ff8a3c)}@media (max-width:420px){#mf-rec .ls{gap:7px}#mf-rec .it{padding:6px}#mf-rec .nm{font-size:11.5px}}' +'@media (max-width:768px){#mfs-btn{width:48px!important;height:48px!important;font-size:22px!important;left:12px!important;bottom:calc(12px + env(safe-area-inset-bottom))!important;border-radius:14px!important}html:not(.mfq-tabs) #mfq .mfq-launch{width:48px!important;height:48px!important;border-radius:14px!important}html:not(.mfq-tabs) #mfq .mfq-launch-in{border-radius:12px!important}html:not(.mfq-tabs) #mfq .mfq-launch svg{width:22px!important;height:22px!important}#mfs-btn,#mfq .mfq-launch{transition:transform .35s cubic-bezier(.2,.8,.2,1),opacity .3s!important}html.mf-fab-off #mfs-btn{transform:translateY(90px)!important;opacity:0!important;pointer-events:none}html.mf-fab-off:not(.mfq-is-open):not(.mfq-tabs) #mfq .mfq-launch{transform:translateY(90px)!important;opacity:0!important;pointer-events:none}html.mfcp [id^=tile-contact-us] .section__content>.section__grid>div:last-child{order:9!important;margin:18px auto 0!important}.mfgift{height:230px!important}}@media (min-width:600px) and (max-width:1024px){#mfsx .tl{grid-template-columns:repeat(4,1fr)!important;gap:12px!important}#mfsx .ti{min-height:180px!important}#mfsx .bd{min-height:90px!important}}@media (min-width:769px) and (max-width:999px){html.mfst-prod .product-details__sidebar{position:sticky!important;top:24px;align-self:flex-start}}.ins-tile__title,.ins-tile h1,.ins-tile h2,#mfsx .h,#mfsh h2,#mfwy h2{text-wrap:balance}.mf-off,.mf-off *,.mf-off::before,.mf-off::after{animation-play-state:paused!important}html.mf-rv .ins-tile.mfrv:not(.mfrv-in){opacity:0;transform:translateY(14px)}html.mf-rv .ins-tile.mfrv{transition:opacity .25s ease-out,transform .3s cubic-bezier(.2,.8,.2,1)}html.mf-rv .ins-tile.mfrv-done{transition:none;transform:none}html.mf-rv .mfrv-in .ins-tile__product-card{animation:mfCardIn .3s ease-out both;animation-delay:calc(var(--i,0) * 35ms)}@keyframes mfCardIn{from{opacity:0;filter:blur(6px)}to{opacity:1;filter:none}}img.mfimg-wait{opacity:0}img.mfimg-on{transition:opacity .25s ease}@media (prefers-reduced-motion:reduce){html.mf-rv .ins-tile.mfrv{opacity:1!important;transform:none!important;transition:none!important}html.mf-rv .mfrv-in .ins-tile__product-card{animation:none!important}img.mfimg-wait{opacity:1}}#mfrvw{position:relative;margin:4px 0 6px;border-radius:26px;overflow:hidden;min-height:150px;display:flex;align-items:center;gap:18px;padding:22px 26px;background:radial-gradient(60% 120% at 10% 50%,rgba(46,230,160,.22),transparent 60%),radial-gradient(50% 120% at 90% 30%,rgba(138,92,255,.35),transparent 65%),linear-gradient(120deg,#160f38,#0d0a24 55%,#1a1040);border:1px solid rgba(255,255,255,.12);box-shadow:0 30px 60px -35px rgba(0,0,0,.9);font-family:"Clash Display",sans-serif;color:#fff}#mfrvw::before{content:"";position:absolute;inset:-40% -10%;background:repeating-linear-gradient(115deg,transparent 0 60px,rgba(46,230,160,.10) 60px 90px,transparent 90px 170px);pointer-events:none}#mfrvw .bg{-webkit-text-fill-color:transparent!important;color:transparent!important;font-size:clamp(54px,9vw,96px)!important;line-height:1!important;font-weight:800!important;position:absolute;left:18px;top:50%;transform:translateY(-50%);font:800 clamp(54px,9vw,96px)/1 "Clash Display",sans-serif;color:transparent;-webkit-text-stroke:1.5px rgba(255,255,255,.14);letter-spacing:.02em;white-space:nowrap;pointer-events:none}#mfrvw .tx{position:relative;flex:1;min-width:0}#mfrvw .tx small{display:block;font-size:12px!important;line-height:1.2!important;-webkit-text-fill-color:#7dffb0!important;letter-spacing:.16em;text-transform:uppercase;color:#7dffb0;font-weight:700;margin-bottom:6px}#mfrvw .tx b{display:block;font-size:clamp(22px,3.2vw,34px)!important;color:#fff!important;-webkit-text-fill-color:#fff!important;font-weight:800!important;line-height:1.05!important;letter-spacing:-.01em}#mfrvw .tx b span{-webkit-text-fill-color:transparent!important;color:transparent!important;background:linear-gradient(90deg,#ffd76a,#ff8a3c);-webkit-background-clip:text;background-clip:text;color:transparent}#mfrvw .tx i{display:block;margin-top:8px;font-style:normal;color:#ffd76a!important;-webkit-text-fill-color:#ffd76a!important;font-size:15px!important;letter-spacing:3px;font-size:15px}#mfrvw .lg{position:relative;flex:none;width:clamp(70px,12vw,108px);aspect-ratio:1;border-radius:50%;padding-left:18px;border-left:1px solid rgba(255,255,255,.22)}#mfrvw .lg img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 0 18px rgba(138,92,255,.6))}@media (max-width:600px){#mfrvw{padding:18px;min-height:120px;border-radius:20px}}' +'@media (max-width:1024px){html,body{overflow-x:hidden!important;max-width:100%!important}@supports (overflow:clip){html,body{overflow-x:clip!important}}#mfwy,#mfwy *{max-width:100%}}' +'html.mfcp [id^=tile-contact-us] .section__content>.section__grid>div:last-child>*:not(.mfgift){display:none!important}html.mfcp [id^=tile-contact-us] .section__content>.section__grid>div:last-child{display:flex;align-items:center;justify-content:center}.mfgift{position:relative;width:100%;max-width:400px;height:440px;margin:0 auto;border-radius:28px;overflow:hidden;-webkit-mask-image:linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent);mask-image:linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent)}.mfgift .fl{position:absolute;inset:0}.mfgift .f{position:absolute;top:-120px;display:flex;flex-direction:column;align-items:center;opacity:.55;animation:mfgFall linear forwards}.mfgift .f i{display:block;width:44%;height:calc(var(--s) * 2.2);margin-bottom:-6px;border-radius:99px;background:linear-gradient(180deg,transparent,rgba(255,60,80,.75));filter:blur(3px)}.mfgift .f img{width:var(--s);height:auto;animation:mfgSpin 6s linear infinite;filter:drop-shadow(0 0 8px rgba(255,60,80,.6))}@keyframes mfgFall{to{transform:translate3d(0,var(--dy),0)}}@keyframes mfgSpin{to{transform:rotate(var(--r,240deg))}}.mfgift .halo{position:absolute;left:50%;top:50%;width:300px;height:300px;margin:-160px 0 0 -150px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,60,80,.42),rgba(138,92,255,.18) 60%,transparent);filter:blur(18px);animation:mfgHalo 5s ease-in-out infinite}.mfgift .big{position:absolute;left:50%;top:50%;width:230px;height:auto;margin:-125px 0 0 -115px;filter:drop-shadow(0 18px 30px rgba(0,0,0,.55)) drop-shadow(0 0 22px rgba(255,50,70,.45));animation:mfgLev 5s ease-in-out infinite}.mfgift .shd{position:absolute;left:50%;top:50%;width:170px;height:22px;margin:118px 0 0 -85px;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.6),transparent);animation:mfgShd 5s ease-in-out infinite}@keyframes mfgLev{0%,100%{transform:translateY(6px) rotate(-3deg)}50%{transform:translateY(-16px) rotate(3deg)}}@keyframes mfgShd{0%,100%{transform:scale(1);opacity:.75}50%{transform:scale(.72);opacity:.4}}@keyframes mfgHalo{50%{transform:scale(1.12);opacity:.7}}@media (max-width:768px){.mfgift{height:280px;max-width:320px}.mfgift .big{width:160px;margin:-88px 0 0 -80px}.mfgift .shd{width:120px;margin:80px 0 0 -60px}.mfgift .halo{width:220px;height:220px;margin:-115px 0 0 -110px}}@media (prefers-reduced-motion:reduce){.mfgift .big,.mfgift .shd,.mfgift .halo{animation:none}}@media (min-width:769px){html .ins-tile--cta.mfcta .ins-tile__body-inner.ins-tile__body-inner{max-width:640px!important;margin:40px auto!important;padding:32px 34px 30px!important}html .ins-tile--cta.mfcta .ins-tile__title,html .ins-tile--cta.mfcta .ins-tile__title *{font-size:clamp(26px,2.6vw,38px)!important;line-height:1.15!important}html .mfcta-ic.mfcta-ic{width:70px;height:70px;margin-bottom:12px}html .ins-tile--cta.mfcta .ins-tile__description,html .ins-tile--cta.mfcta .ins-tile__description *{font-size:15px!important}html .ins-tile--cta.mfcta .ins-control__button{min-height:48px}}' +'@media (max-width:768px){[id^=tile-category-products] .ins-tile__product-card{transform-origin:50% 60%;will-change:transform}}@media (prefers-reduced-motion:reduce){[id^=tile-category-products] .ins-tile__product-card{transform:none!important;transition:none!important}}' +'html.mfcp [id^=tile-contact-us]{background:radial-gradient(45% 55% at 88% 45%,rgba(255,60,70,.18),transparent 70%),radial-gradient(45% 45% at 8% 8%,rgba(138,92,255,.25),transparent 70%),#0b0820!important}html.mfcp [id^=tile-contact-us] h1{background:linear-gradient(90deg,#fff 10%,#ffd76a 65%,#ff8a3c);-webkit-background-clip:text;background-clip:text;color:transparent!important;-webkit-text-fill-color:transparent!important;padding-bottom:4px}html.mfcp [id^=tile-contact-us] .section__grid>div:first-child p{color:rgba(255,255,255,.72)!important;-webkit-text-fill-color:rgba(255,255,255,.72)}.mfcu-k{display:inline-flex;align-items:center;gap:6px;margin-bottom:12px;padding:6px 12px;border-radius:999px;background:rgba(34,211,238,.12);border:1px solid rgba(34,211,238,.4);color:#7fe9ff;font:700 12px/1 "Clash Display",sans-serif;letter-spacing:.08em;text-transform:uppercase}.mfchips{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.mfchips span{display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);color:rgba(255,255,255,.88);font:600 13px/1.2 "Clash Display",sans-serif}html.mfcp [id^=tile-contact-us] form{padding:28px 26px 24px;border-radius:26px;background:linear-gradient(165deg,rgba(40,31,96,.72),rgba(17,13,44,.85));border:1px solid rgba(255,255,255,.1);box-shadow:0 40px 80px -40px rgba(0,0,0,.9),0 0 0 1px rgba(255,215,106,.04) inset}html.mfcp [id^=tile-contact-us] label{color:#fff!important;-webkit-text-fill-color:#fff;font-weight:700!important;font-size:14px!important}html.mfcp [id^=tile-contact-us] form .flex>span{font-size:11px!important;color:#ffd76a!important;-webkit-text-fill-color:#ffd76a;background:rgba(255,215,106,.1);border:1px solid rgba(255,215,106,.3);padding:3px 9px;border-radius:99px;line-height:1.3}html.mfcp [id^=tile-contact-us] input,html.mfcp [id^=tile-contact-us] textarea{background:rgba(255,255,255,.06)!important;border:1px solid rgba(255,255,255,.14)!important;border-radius:14px!important;color:#fff!important;-webkit-text-fill-color:#fff;padding:14px 16px!important;font-style:normal!important;transition:border-color .25s,box-shadow .25s,background .25s;outline:none!important}html.mfcp [id^=tile-contact-us] input::placeholder,html.mfcp [id^=tile-contact-us] textarea::placeholder{color:rgba(255,255,255,.38)!important;-webkit-text-fill-color:rgba(255,255,255,.38);font-style:normal!important}html.mfcp [id^=tile-contact-us] input:focus,html.mfcp [id^=tile-contact-us] textarea:focus{border-color:#ffd76a!important;background:rgba(255,255,255,.09)!important;box-shadow:0 0 0 4px rgba(255,215,106,.14)}html.mfcp [id^=tile-contact-us] input[id$=additionalNote]{border-color:rgba(255,215,106,.45)!important;font-weight:700!important;letter-spacing:.06em}html.mfcp [id^=tile-contact-us] form p,html.mfcp [id^=tile-contact-us] form .mt-2{color:rgba(255,255,255,.55)!important;-webkit-text-fill-color:rgba(255,255,255,.55)}html.mfcp [id^=tile-contact-us] form button{background:linear-gradient(135deg,#ffd76a,#ff8a3c)!important;border:0!important;border-radius:14px!important;min-height:54px;box-shadow:0 14px 30px -14px rgba(255,138,60,.95);transition:transform .2s,box-shadow .2s}html.mfcp [id^=tile-contact-us] form button:hover{transform:translateY(-2px);box-shadow:0 18px 36px -14px rgba(255,138,60,1)}html.mfcp [id^=tile-contact-us] form button,html.mfcp [id^=tile-contact-us] form button *{color:#1a1300!important;-webkit-text-fill-color:#1a1300;font-weight:800!important}html.mfcp [id^=tile-contact-us] form button~*,html.mfcp [id^=tile-contact-us] form button~* *{color:rgba(255,255,255,.45)!important;-webkit-text-fill-color:rgba(255,255,255,.45)}html.mfcp [id^=tile-contact-us] form a{color:#ffd76a!important;-webkit-text-fill-color:#ffd76a}html.mfcp [id^=tile-contact-us] .section__content>.section__grid>div:last-child{position:relative}html.mfcp [id^=tile-contact-us] .section__content>.section__grid>div:last-child picture,html.mfcp [id^=tile-contact-us] .section__content>.section__grid>div:last-child>div{border-radius:28px;overflow:hidden}html.mfcp [id^=tile-contact-us] .section__content>.section__grid>div:last-child::before{content:"";position:absolute;inset:12% 12%;border-radius:50%;background:radial-gradient(closest-side,rgba(255,70,70,.35),transparent);filter:blur(30px);z-index:-1;animation:mfcuPulse 4s ease-in-out infinite}@keyframes mfcuPulse{50%{opacity:.55;transform:scale(1.08)}}html .ins-tile--cta.mfcta{background:radial-gradient(40% 70% at 50% 50%,color-mix(in srgb,var(--ac,#8a5cff) 22%,transparent),transparent 75%),radial-gradient(30% 40% at 12% 20%,rgba(138,92,255,.18),transparent 70%),#0b0820!important;min-height:0!important}html .ins-tile--cta.mfcta .ins-tile__picture{display:none!important}html .ins-tile--cta.mfcta .ins-tile__body-inner{position:relative;max-width:820px;margin:56px auto!important;padding:44px 40px 40px!important;border-radius:30px;background:linear-gradient(165deg,rgba(40,31,96,.78),rgba(17,13,44,.88));border:1px solid rgba(255,255,255,.1);box-shadow:0 40px 90px -45px var(--ac,#8a5cff),0 0 0 1px rgba(255,255,255,.03) inset;overflow:hidden;text-align:center}html .ins-tile--cta.mfcta .ins-tile__body-inner::before{content:"";position:absolute;left:10%;right:10%;top:0;height:2px;background:linear-gradient(90deg,transparent,var(--ac,#8a5cff),#ffd76a,transparent);box-shadow:0 0 18px var(--ac,#8a5cff)}.mfcta-ic{display:block;width:92px;height:92px;object-fit:contain;margin:0 auto 16px;filter:drop-shadow(0 12px 26px var(--ac,#8a5cff));animation:mfctaFloat 4.5s ease-in-out infinite}@keyframes mfctaFloat{50%{transform:translateY(-8px) rotate(-3deg)}}html .ins-tile--cta.mfcta .ins-tile__title,html .ins-tile--cta.mfcta .ins-tile__title *{background:linear-gradient(90deg,#fff 20%,#ffd76a 70%,#ff8a3c);-webkit-background-clip:text;background-clip:text;color:transparent!important;-webkit-text-fill-color:transparent!important}html .ins-tile--cta.mfcta .ins-tile__description,html .ins-tile--cta.mfcta .ins-tile__description *{color:rgba(255,255,255,.74)!important;-webkit-text-fill-color:rgba(255,255,255,.74)}html .ins-tile--cta.mfcta .mfchips{justify-content:center;margin:2px 0 22px}html .ins-tile--cta.mfcta .ins-control__button{min-height:54px}html .ins-tile--cta.mfcta .ins-control__button *{color:#1a1300!important;-webkit-text-fill-color:#1a1300!important;font-weight:800!important}html .ins-tile--cta.mfcta .ins-tile__description{max-width:600px!important;width:100%;margin-left:auto!important;margin-right:auto!important}html .mfcta-evo{--ac:#22d3ee}html .mfcta-codes{--ac:#22d3ee}html .mfcta-wheel{--ac:#ffb800}html .mfcta-sbc{--ac:#e826d6}@media (max-width:768px){html.mfcp [id^=tile-contact-us] .section__content>.section__grid>div:last-child{max-width:340px;margin:0 auto 10px!important;width:100%}.mfchips{gap:6px}.mfchips span{font-size:12px;padding:6px 10px}html .ins-tile--cta.mfcta .ins-tile__body-inner{margin:34px 14px!important;padding:32px 20px 28px!important;border-radius:24px}.mfcta-ic{width:72px;height:72px}html.mfcp [id^=tile-contact-us] form{padding:22px 16px 18px}}@media (prefers-reduced-motion:reduce){.mfcta-ic,html.mfcp [id^=tile-contact-us] .section__content>.section__grid>div:last-child::before{animation:none}}' +'@media (min-width:1000px){html.mfst-prod .mfdg{display:flex;gap:16px;align-items:flex-start;max-width:none;position:relative;z-index:1}html.mfst-prod .mfdg .mfdc{flex:1 1 0;min-width:0}html.mfst-prod .mfdg summary{font-size:clamp(16px,1.5vw,21px)!important}}' +'html.mfst-prod .product-details__product-description details>section{overflow:hidden;border-radius:18px}' +'html.mfst-prod .product-details__product-description details img{display:block;width:112.6%!important;max-width:none!important;height:auto!important;margin:-1.6% -6.3% -1.6%!important;clip-path:inset(1.4% 5.6% 1.4% 5.6% round 3.4% / 2.7%);background:transparent!important}' +'html.mfst-prod .product-details__product-description details{position:relative;border:1px solid rgba(255,255,255,.08)!important;border-radius:18px;margin:10px 0!important;padding:0 14px!important;background:linear-gradient(165deg,rgba(40,31,96,.55),rgba(17,13,44,.6));transition:border-color .35s,box-shadow .35s;overflow:hidden}' +'html.mfst-prod .product-details__product-description details[open]{border-color:rgba(255,215,106,.4)!important;box-shadow:0 0 0 1px rgba(255,215,106,.08) inset,0 18px 40px -24px rgba(255,170,60,.45)}' +'html.mfst-prod .product-details__product-description details::before{content:"";position:absolute;left:0;top:14px;bottom:14px;width:3px;border-radius:3px;background:linear-gradient(180deg,#ffd76a,#ff8a3c);opacity:0;transition:opacity .35s}html.mfst-prod .product-details__product-description details[open]::before{opacity:1}' +'html.mfst-prod .product-details__product-description summary{list-style:none;padding:16px 4px!important;transition:color .25s}html.mfst-prod .product-details__product-description summary::-webkit-details-marker{display:none}html.mfst-prod .product-details__product-description summary:hover{color:#ffd76a!important}' +'html.mfst-prod .product-details__product-description summary svg{transition:transform .35s cubic-bezier(.2,.8,.2,1)}html.mfst-prod .product-details__product-description details[open] summary svg{transform:rotate(180deg)}' +'html.mfst-prod .product-details__product-description details>br{display:none}' +'html.mfst-prod .product-details__product-description details[open]>section{animation:mfDescIn .6s cubic-bezier(.2,.8,.2,1) both;padding-bottom:14px}' +'@keyframes mfDescIn{from{opacity:0;transform:translateY(-10px);clip-path:inset(0 0 100% 0)}to{opacity:1;transform:none;clip-path:inset(0 0 0 0)}}@keyframes mfDescOut{from{opacity:1;clip-path:inset(0 0 0 0)}to{opacity:0;transform:translateY(-8px);clip-path:inset(0 0 100% 0)}}' +'html.mfst-prod .product-details__product-description details::after{content:"";position:absolute;left:-10%;right:-10%;height:90px;top:-90px;pointer-events:none;background:linear-gradient(180deg,transparent,rgba(255,200,100,.28) 45%,rgba(255,240,200,.55) 50%,rgba(138,92,255,.25) 55%,transparent);filter:blur(6px);opacity:0}' +'html.mfst-prod .product-details__product-description details.mf-sweep::after{animation:mfSweep .8s cubic-bezier(.3,.6,.3,1) both}html.mfst-prod .product-details__product-description details.mf-sweep-up::after{animation:mfSweepUp .45s cubic-bezier(.4,0,.6,1) both}' +'@keyframes mfSweep{0%{top:-90px;opacity:0}15%{opacity:1}100%{top:100%;opacity:0}}@keyframes mfSweepUp{0%{top:100%;opacity:0}20%{opacity:1}100%{top:-90px;opacity:0}}' +'html.mfst-prod .details-gallery__thumbs--preview .details-gallery__thumb{transition:transform .18s ease-out,opacity .18s ease-out,filter .18s;will-change:transform;transform-origin:center}' +'html.mfst-prod .details-gallery__scroll-dot{width:8px!important;height:8px!important;border-radius:99px!important;background:rgba(255,255,255,.28)!important;opacity:1!important;transition:width .35s cubic-bezier(.2,.8,.2,1),background .35s}' +'html.mfst-prod .details-gallery__scroll-dot--active{width:24px!important;background:linear-gradient(90deg,#ffd76a,#ff8a3c)!important;box-shadow:0 0 10px rgba(255,190,80,.7)}' +'html.mfst-prod .details-gallery__images.mfg-swap{animation:mfGal .55s cubic-bezier(.2,.8,.2,1)}@keyframes mfGal{from{opacity:.25;transform:scale(.965);filter:blur(4px) brightness(1.3)}to{opacity:1;transform:none;filter:none}}' +'@media (prefers-reduced-motion:reduce){html.mfst-prod .product-details__product-description details>section,html.mfst-prod .product-details__product-description details::after,html.mfst-prod .details-gallery__images{animation:none!important}}' +'html.ec-has-filters-popup #tile-product-details{z-index:2147483000!important}' + '.ec-filters .ec-pill{background:rgba(255,181,71,.16)!important;border:1px solid rgba(255,181,71,.45)!important}.ec-filters .ec-pill,.ec-filters .ec-pill *{color:#ffd76a!important}' + 'html.ec-has-filters-popup #mfs-btn,html.ec-has-filters-popup #mfq,html.mfst-search #mfs-btn,html.mfst-search #mfq{display:none!important}' +'.ec-filters--popup{z-index:2147483100!important;background:radial-gradient(70% 40% at 0% 0%,rgba(138,92,255,.3),transparent 70%),#0f0b24!important;color:#fff!important}' +'.ec-filters--popup .ec-openable-block{background:#0f0b24!important}' +'.ec-filters--popup *:not(button):not(button *):not(input){color:rgba(255,255,255,.82)!important;border-color:rgba(255,255,255,.12)!important}' +'.ec-filters--popup h1,.ec-filters--popup h2,.ec-filters--popup [class*=title],.ec-filters--popup [class*=header-h]{color:#fff!important}' +'.ec-filters--popup a,.ec-filters--popup [class*=clear]{color:#ffd76a!important}' +'#ecwid_body .ec-filters input.form-control__text,#ecwid_body .ec-filters .form-control__text{background:rgba(255,255,255,.07)!important;border:1px solid rgba(255,255,255,.18)!important;color:#fff!important;border-radius:14px!important}' +'.ec-filters--popup .ec-range__slider,.ec-filters--popup .ec-range__runner{background:#ffb547!important}.ec-filters--popup .ec-range__track-line{background:rgba(255,255,255,.18)!important}' +'.ec-filters--popup svg,.ec-filters--popup svg *{color:#fff!important}' +'.ec-filters--popup .form-control__checkbox-view,.ec-filters--popup .form-control__radio-view{background:rgba(255,255,255,.08)!important;border-color:rgba(255,255,255,.3)!important}' +'.ec-filters--popup .form-control__button,.filters-sticky-bar .form-control__button{' + GOLD + ';border-radius:14px!important}' +'.ec-filters--popup .form-control__button *,.filters-sticky-bar .form-control__button *{color:#1a1300!important;font-weight:700!important}' +'.filters-sticky-bar::before{background:#0f0b24!important;box-shadow:0 -10px 24px rgba(0,0,0,.45)!important}.filters-sticky-bar>*:not(.form-control):not(button){background:transparent!important}.filters-sticky-bar{z-index:2147483200!important;background:#0f0b24!important;border-top:1px solid rgba(255,255,255,.08)!important}' +
      S + '.ecwid-productBrowser{background:transparent!important;color:rgba(255,255,255,.78)!important}' +
      S + '.ec-page-title,' + S + 'h1,' + S + 'h2,' + S + 'h3,' + S + '.product-details__product-title,' + S + '[class*=ec-header-h]{color:#fff!important}' +
      S + '.grid-product__wrap-inner{background:linear-gradient(170deg,rgba(36,28,86,.92),rgba(17,13,44,.96))!important;border:1px solid rgba(255,255,255,.1)!important;border-radius:18px!important;overflow:hidden;transition:transform .25s,border-color .25s}' +
      '@media (hover:hover){' + S + '.grid-product__wrap-inner:hover{transform:translateY(-4px);border-color:rgba(255,181,71,.5)!important}}' +
      S + '.grid-product__title,' + S + '.grid-product__title-inner,' + S + '.grid-product__title *{color:#fff!important}' +
      S + '.grid-product__price,' + S + '.grid-product__price *,' + S + '.details-product-price__value,' + S + '.product-details__product-price *{color:#ffd76a!important}' +
      S + '.grid-product__button .form-control__button,' + S + '.details-product-purchase__add-to-bag .form-control__button,' + S + '.details-product-purchase__checkout .form-control__button{' + GOLD + ';border-radius:999px!important}' +
      S + '.grid-product__button .form-control__button *,' + S + '.details-product-purchase .form-control__button *{color:#1a1300!important;font-weight:700!important}' +
      S + '.grid-category__title,' + S + '.grid-category__title-inner{color:#fff!important}' +
      S + '.ec-filters,' + S + '.ec-filters *:not(input):not(button):not(svg):not(path),' + S + '.ec-filter__head,' + S + '.ec-grid__sort *,' + S + '.ec-breadcrumbs *,' + S + '.product-details__description,' + S + '.product-details__description *:not(a),' + S + '.product-details-module__title,' + S + '.details-product-option__title,' + S + '.form-control__inline-label,' + S + '.ec-label,' + S + '.ec-label *{color:rgba(255,255,255,.75)!important}' +
      S + '.ec-filters a,' + S + '.ec-breadcrumbs a,' + S + '.ec-link,' + S + '.product-details__description a{color:#ffd76a!important}' +
      S + '.ec-filter__head,' + S + '.ec-filters__section,' + S + '.ec-filter{border-color:rgba(255,255,255,.1)!important}' +
      S + '.form-control__text,' + S + '.form-control__select,' + S + '.form-control__textarea,' + S + '.ecwid-productBrowser input[type=text],' + S + '.ecwid-productBrowser input[type=number]{background:rgba(255,255,255,.06)!important;border-color:rgba(255,255,255,.16)!important;color:#fff!important}' +
      S + '.form-control__placeholder,' + S + '.form-control__placeholder-inner{color:rgba(255,255,255,.45)!important}' +
      S + '.ec-filter-tag{background:rgba(255,255,255,.08)!important;color:#fff!important}' +
      S + '.form-control__radio-view,' + S + '.form-control__checkbox-view{background:rgba(255,255,255,.08)!important;border-color:rgba(255,255,255,.25)!important}' +
      S + '.details-product-option .form-control__radio:checked+.form-control__radio-view,' + S + '.form-control--checkbox-button input:checked+.form-control__inline-label{border-color:#ffb547!important}' +
      S + '.ec-store__product-page .product-details__sidebar *:not(button):not(button *):not(input):not(.details-product-price__value):not(.product-details__product-title),' + S + '.ec-store__product-page .product-details__description *:not(a){color:rgba(255,255,255,.75)!important}' +S + '.ec-store__product-page .product-details__product-title,' + S + '.ec-store__product-page [class*=header-h],' + S + '.ec-store__product-page .product-details-module__title{color:#fff!important}' +S + '.ec-store__product-page .details-product-price__value,' + S + '.ec-store__product-page .product-details__product-price *{color:#ffd76a!important}' +S + '.details-product-purchase__qty input,' + S + '.form-control--select .form-control__select{background:rgba(255,255,255,.07)!important;color:#fff!important;border-color:rgba(255,255,255,.18)!important}' +S + '.pager__count-pages,' + S + '.pager *{color:rgba(255,255,255,.75)!important}' +
      S + '.ec-footer a,' + S + '.ec-footer__link{color:#fff!important}' +
      S + '.ec-footer__row{gap:12px}' + S + '.ec-footer__cell a,' + S + '.ec-footer__link{display:inline-flex;flex-direction:column;align-items:center;gap:6px;padding:12px 18px;border-radius:16px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);text-decoration:none!important}' + S + '.ec-footer__cell a:hover,' + S + '.ec-footer__link:hover{background:rgba(255,181,71,.12);border-color:rgba(255,181,71,.45)}' + S + '.ec-footer svg,' + S + '.ec-footer svg *{color:#ffd76a!important;stroke:#ffd76a!important}';
    (document.head || document.documentElement).appendChild(st);
    function stOn() {
      var p = location.pathname;
      if (/\/(cart|checkout|account)/i.test(p)) return false;
      return !!document.querySelector('.ec-store__search-page,.ec-store__category-page,.ec-store__product-page');
    }
    function fixFooter() {
      [].forEach.call(document.querySelectorAll('.ins-tile--footer .ins-tile__link'), function (a) { if (/^\s*Private Policy\s*$/.test(a.textContent)) a.textContent = 'Privacy Policy'; });
      var ls = document.querySelectorAll('.ec-footer a, .ec-footer__link');
      for (var i = 0; i < ls.length; i++) {
        var w = document.createTreeWalker(ls[i], NodeFilter.SHOW_TEXT, null), n;
        while ((n = w.nextNode())) { if (/-->/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/[​\s]*-->\s*/g, ''); }
      }
    }
    var LOGO = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@197e2ca/menu/mf27.png';
    function bg(on) {
      var b = document.getElementById('mfst-bg');
      if (!on) { if (b) b.remove(); return; }
      if (b) return;
      b = document.createElement('div'); b.id = 'mfst-bg'; b.setAttribute('aria-hidden', 'true');
      var sm = innerWidth < 700;
      [[sm ? 150 : 230, 14, 80, -10, .2, 7], [sm ? 95 : 140, 52, 110, -62, .14, 9], [sm ? 120 : 170, 78, 95, -35, .17, 8]].forEach(function (L) {
        var sp = document.createElement('span'); sp.style.top = L[1] + '%';
        sp.style.setProperty('--d', L[2] + 's'); sp.style.setProperty('--dl', L[3] + 's');
        var im = document.createElement('img'); im.src = LOGO; im.alt = '';
        im.style.setProperty('--s', L[0] + 'px'); im.style.setProperty('--o', L[4]); im.style.setProperty('--b', L[5] + 's');
        sp.appendChild(im); b.appendChild(sp);
      });
      document.body.insertBefore(b, document.body.firstChild);
    }
    var FREE_IDS = [883210040, 883206527, 883211048, 883206518, 883206511, 883211029, 883211052, 883211051, 883210022, 883211050, 883211030, 883206512, 883211028];
    function freeHide() {
      var cards = document.querySelectorAll('.grid-product:not(.mf-freehide), .ins-tile__product-card:not(.mf-freehide)');
      for (var i = 0; i < cards.length; i++) { var t = cards[i].querySelector('.grid-product__title-inner, .ins-tile__product-name'); if (t && /^\s*FREE Spin Prize/i.test(t.textContent)) cards[i].classList.add('mf-freehide'); }
      var pp = document.querySelector('.ec-store__product-page'), tt = pp && pp.querySelector('.product-details__product-title');
      var isFree = !!(tt && /^\s*FREE Spin Prize/i.test(tt.textContent));
      document.documentElement.classList.toggle('mf-freepg', isFree);
      var n = document.getElementById('mf-freenote');
      if (!isFree) { if (n) n.remove(); return; }
      if (n && document.body.contains(n)) return;
      n = document.createElement('div'); n.id = 'mf-freenote';
      n.innerHTML = '<b>\ud83c\udfa1 Spin the Wheel prize</b><p>This item can\u2019t be bought. Win it on the daily Spin the Wheel and it\u2019s added free to orders of \u00a325 or more.</p><button type="button">Spin the wheel</button>';
      n.querySelector('button').onclick = function () { if (window.MFSpin && MFSpin.open) MFSpin.open(); else location.href = '/'; };
      tt.parentNode.insertBefore(n, tt.nextSibling);
    }
    function rowGlow() {
      var tiles = document.querySelectorAll('[id^=tile-category-products]');
      for (var i = 0; i < tiles.length; i++) (function (tile) {
        var sc = tile.querySelector('.ins-tile__body-inner'); if (!sc) return;
        var g = tile.querySelector(':scope > .mfsg');
        if (sc.scrollWidth <= sc.clientWidth + 5) { if (g) g.style.display = 'none'; return; }
        if (!g || g._sc !== sc) {
          if (g) g.remove();
          g = document.createElement('div'); g.className = 'mfsg'; g.innerHTML = '<i class="tr"></i><i class="th"><b></b></i>'; g._sc = sc; tile.appendChild(g);
          var th = g.querySelector('.th');
          g._u = function () {
            var tr = tile.getBoundingClientRect(), r = sc.getBoundingClientRect(), W = sc.clientWidth;
            g.style.display = ''; g.style.left = (r.left - tr.left) + 'px'; g.style.top = (r.bottom - tr.top + 14) + 'px'; g.style.width = W + 'px';
            var tw = Math.max(48, W * W / sc.scrollWidth), max = sc.scrollWidth - W, x = max > 0 ? sc.scrollLeft / max * (W - tw) : 0;
            th.style.width = tw + 'px'; th.style.transform = 'translate3d(' + x + 'px,0,0)';
          };
          var lastX = sc.scrollLeft, lastT = 0, lean = 0, raf = 0, moving = false, rest = 0;
          var flow = function () { raf = 0;
            var cs = sc.querySelectorAll('.ins-tile__product-card:not(.mf-freehide)');
            if (innerWidth > 768) { if (sc._mff) { sc._mff = 0; for (var q = 0; q < cs.length; q++) { cs[q].style.transform = ''; cs[q].style.opacity = ''; cs[q].style.transition = ''; cs[q].classList.remove('mfc-on'); } } return; }
            sc._mff = 1; var r = sc.getBoundingClientRect(), cx = r.left + r.width / 2, best = null, bd = 1e9;
            for (var k = 0; k < cs.length; k++) { var c = cs[k], b = c.getBoundingClientRect(); if (!b.width) continue;
              var p = (b.left + b.width / 2 - cx) / r.width, a = Math.min(Math.abs(p), 1.2);
              c.style.transition = moving ? 'transform .12s linear, opacity .12s linear' : 'transform .55s cubic-bezier(.2,.9,.25,1.25), opacity .4s ease';
              c.style.transform = 'perspective(900px) translateY(' + (a * 10).toFixed(1) + 'px) rotateY(' + (-p * 16 + lean).toFixed(2) + 'deg) scale(' + (1 - a * .09).toFixed(3) + ')';
              c.style.opacity = (1 - Math.min(a, 1) * .3).toFixed(3);
              if (Math.abs(p) < bd) { bd = Math.abs(p); best = c; } }
            for (var m = 0; m < cs.length; m++) cs[m].classList.toggle('mfc-on', cs[m] === best && !moving);
          };
          var kick = function () { if (!raf) raf = requestAnimationFrame(flow); };
          sc.addEventListener('scroll', function () {
            var now = performance.now(), dx = sc.scrollLeft - lastX, dt = Math.max(16, now - (lastT || now)); lastX = sc.scrollLeft; lastT = now;
            lean = Math.max(-9, Math.min(9, -dx / dt * 9)); moving = true; kick();
            clearTimeout(rest); rest = setTimeout(function () { moving = false; lean = 0; kick(); }, 140);
          }, { passive: true });
          addEventListener('resize', kick); setTimeout(kick, 300);
          sc.addEventListener('scroll', function () { g._u(); g.classList.add('on'); clearTimeout(g._t); g._t = setTimeout(function () { g.classList.remove('on'); }, 650); }, { passive: true });
        }
        g._u();
      })(tiles[i]);
    }
    addEventListener('resize', function () { try { rowGlow(); } catch (e) {} });
    setTimeout(function () { try { rowGlow(); } catch (e) {} }, 1500);
    function prodBits() {
      var pp = document.querySelector('.ec-store__product-page');
      document.documentElement.classList.toggle('mfst-prod', !!pp);
      if (!pp) return;
      var ts = pp.querySelectorAll('.details-product-option__title, .product-details-module__title, .details-product-option__title *');
      for (var i = 0; i < ts.length; i++) { var w = document.createTreeWalker(ts[i], NodeFilter.SHOW_TEXT, null), n; while ((n = w.nextNode())) { if (/-->/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/[\u200b\s]*-->\s*/g, ''); } }
      if (document.documentElement.classList.contains('mf-freepg')) { var o = document.getElementById('mf-trust'); if (o) o.remove(); return; }
      var ap = pp.querySelector('.product-details__action-panel'); if (!ap) return;
      var t = document.getElementById('mf-trust');
      if (t && t.previousElementSibling === ap) return;
      if (t) t.remove();
      t = document.createElement('div'); t.id = 'mf-trust';
      t.innerHTML = '<span>\u26a1 Same-day delivery</span><span>\ud83d\udd12 Secure checkout</span><span>\u2b50 43,500+ orders</span>';
      ap.parentNode.insertBefore(t, ap.nextSibling);
    }
    function descBits() {
      var pp = document.querySelector('.ec-store__product-page'); if (!pp) return;
      var rv = pp.querySelectorAll('.review-block');
      for (var i = 0; i < rv.length; i++) rv[i].classList.toggle('mf-norev', /No reviews yet/i.test(rv[i].textContent));
      var ds = pp.querySelectorAll('.product-details__product-description details:not([data-mfd])');
      for (var j = 0; j < ds.length; j++) (function (dt) {
        dt.setAttribute('data-mfd', '1');
        var was = dt.open;
        new MutationObserver(function () { if (dt.open === was) return; was = dt.open; if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
          dt.classList.remove('mf-sweep', 'mf-sweep-up'); void dt.offsetWidth; dt.classList.add(was ? 'mf-sweep' : 'mf-sweep-up');
          clearTimeout(dt._mft); dt._mft = setTimeout(function () { dt.classList.remove('mf-sweep', 'mf-sweep-up'); }, 900); }).observe(dt, { attributes: true, attributeFilter: ['open'] });
      })(ds[j]);
      var dps = pp.querySelectorAll('.product-details__product-description details');
      var par = dps.length > 2 ? dps[0].parentElement : null;
      if (par && !par.querySelector('.mfdg')) {
        var all = [], ch = par.children; for (var q = 0; q < ch.length; q++) if (ch[q].tagName === 'DETAILS') all.push(ch[q]);
        if (all.length > 2 && all.length === ch.length) {
          var g = document.createElement('div'); g.className = 'mfdg'; var c1 = document.createElement('div'), c2 = document.createElement('div'); c1.className = c2.className = 'mfdc';
          var half = Math.floor(all.length / 2); for (var z = 0; z < all.length; z++) (z < half ? c1 : c2).appendChild(all[z]);
          g.appendChild(c1); g.appendChild(c2); par.appendChild(g);
        }
      }
      var dg = pp.querySelector('.mfdg'), sb = pp.querySelector('.product-details__sidebar');
      if (dg) { var w = ''; if (innerWidth >= 1000 && sb && sb.offsetHeight) { var gr = dg.getBoundingClientRect(), sr = sb.getBoundingClientRect(); var wide = dg.style.width !== ''; if ((gr.top > sr.bottom + 16 || (wide && gr.top > sr.bottom - 40)) && sr.right > gr.left + 200) w = Math.round(sr.right - gr.left) + 'px'; } if (dg.style.width !== w) dg.style.width = w; }
      var th = pp.querySelector('.details-gallery__thumbs--preview');
      if (th && !th._mfg && th.scrollWidth > th.clientWidth + 5) {
        th._mfg = 1; var raf = 0;
        var upd = function () { raf = 0; var r = th.getBoundingClientRect(), cx = r.left + r.width / 2, ks = th.children;
          for (var k = 0; k < ks.length; k++) { var b = ks[k].getBoundingClientRect(); var p = (b.left + b.width / 2 - cx) / r.width; var a = Math.min(Math.abs(p), 1);
            ks[k].style.transform = 'perspective(900px) rotateY(' + (-p * 14).toFixed(2) + 'deg) scale(' + (1 - a * .1).toFixed(3) + ')'; ks[k].style.opacity = (1 - a * .45).toFixed(3); } };
        th.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true }); upd();
      }
      var gal = pp.querySelector('.details-gallery');
      if (gal && !gal._mfo && window.MutationObserver) {
        gal._mfo = new MutationObserver(function (ms) { for (var m = 0; m < ms.length; m++) { var t = ms[m].target; if (t.classList && t.classList.contains('details-gallery__thumb--active') && !(th && th.scrollWidth > th.clientWidth + 5)) { var im = pp.querySelector('.details-gallery__images'); if (im) { im.classList.remove('mfg-swap'); void im.offsetWidth; im.classList.add('mfg-swap'); } return; } } });
        gal._mfo.observe(gal, { subtree: true, attributes: true, attributeFilter: ['class'] });
      }
    }
    function codesBits() {
      var on = /^\/madfutcodes\/?$/i.test(location.pathname); document.documentElement.classList.toggle('mfcp', on); if (!on) return;
      var Q = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@7ff3632/menu/';
      var cu = document.querySelector('[id^=tile-contact-us] .section__grid');
      if (cu && !cu.querySelector('.mfchips')) { var hc = cu.children[0], h1 = hc && hc.querySelector('h1');
        if (h1) { var ch = document.createElement('div'); ch.className = 'mfchips'; ch.innerHTML = '<span>✅ Checked by us</span><span>⚡ Posted same day</span><span>🎁 Shared with everyone</span>'; hc.appendChild(ch); } }
      var gc = document.querySelector('[id^=tile-contact-us] .section__content>.section__grid>div:last-child');
      if (gc && !gc.querySelector('.mfgift')) {
        var G = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@0fde42c/codesimg/';
        var st = document.createElement('div'); st.className = 'mfgift'; st.setAttribute('aria-hidden', 'true');
        st.innerHTML = '<div class="fl"></div><div class="halo"></div><img class="big" alt="" src="' + G + 'gift.png"><div class="shd"></div>'; gc.appendChild(st);
        if (!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
          var fl = st.querySelector('.fl'), lane = 0;
          (function drop() { if (!st.isConnected) return;
            if (!document.hidden && fl.childElementCount < 7) { var W = st.clientWidth, H = st.clientHeight, sz = 26 + Math.random() * 16, side = lane++ % 2 ? .62 + Math.random() * .3 : .05 + Math.random() * .3, dur = (H + 160) / 70;
              var f = document.createElement('span'); f.className = 'f'; f.innerHTML = '<i></i><img alt="" src="' + G + 'gift-s.png">';
              f.style.left = Math.round(side * W) + 'px'; f.style.setProperty('--s', sz.toFixed(0) + 'px'); f.style.setProperty('--dy', (H + 160) + 'px'); f.style.setProperty('--r', ((Math.random() < .5 ? -1 : 1) * (160 + Math.random() * 160)).toFixed(0) + 'deg');
              f.style.animationDuration = dur.toFixed(2) + 's'; fl.appendChild(f); setTimeout(function () { f.remove(); }, dur * 1000 + 100); }
            setTimeout(drop, 1100); })();
        }
      }
    }

    function sbcDuo() {
      if (!document.documentElement.classList.contains('mfsx-pg') || document.getElementById('mfduo')) return;
      var ts = [].slice.call(document.querySelectorAll('.ins-tile--cta'));
      function ttl(t) { var x = t.querySelector('.ins-tile__title'); return x ? x.textContent : ''; }
      var c = ts.filter(function (t) { return /code/i.test(ttl(t)); })[0], e = ts.filter(function (t) { return /evolution/i.test(ttl(t)); })[0];
      if (!c || !e) return;
      var bi = c.querySelector('.ins-tile__body-inner'); if (!bi) return;
      function hrefOf(t, d) { var a = t.querySelector('a[href]'); return a ? a.getAttribute('href') : d; }
      var Q = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@7ff3632/menu/';
      var d = document.createElement('div'); d.id = 'mfduo';
      d.innerHTML = '<p class="hd">Keep levelling up</p><div class="row">' +
        '<a class="dc codes" href="' + hrefOf(c, '/MadFutCodes') + '"><span class="in"><img src="' + Q + 'codes-gift.png" alt=""><b>MadFut Codes</b><small>Share and use codes daily</small><i>Share codes →</i></span></a>' +
        '<span class="mid" aria-hidden="true">✦</span>' +
        '<a class="dc evo" href="' + hrefOf(e, '/evolutions') + '"><span class="in"><img src="' + Q + 'evo.png" alt=""><b>Evolutions</b><small>Best picks for every evo</small><i>See evos →</i></span></a></div>';
      bi.appendChild(d); c.classList.add('mfduo-host'); e.classList.add('mfduo-gone');
    }
    function ctaAll() {
      var Q = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@7ff3632/menu/';
      var ts = document.querySelectorAll('.ins-tile--cta:not([data-mfcta])');
      for (var i = 0; i < ts.length; i++) { var t = ts[i], bi = t.querySelector('.ins-tile__body-inner'), ti = t.querySelector('.ins-tile__title'); if (!bi || !ti) continue;
        t.setAttribute('data-mfcta', '1');
        var tx = ti.textContent, k = /evolution/i.test(tx) ? 'evo' : /sbc/i.test(tx) ? 'sbc' : /code/i.test(tx) ? 'codes' : /spin|wheel/i.test(tx) ? 'wheel' : '';
        t.classList.add('mfcta'); if (k) t.classList.add('mfcta-' + k);
        var ic = { evo: Q + 'evo.png', sbc: Q + 'sbc.png', codes: Q + 'codes-gift.png', wheel: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@197e2ca/menu/mf27.png' }[k];
        if (ic && !bi.querySelector('.mfcta-ic')) { var im = document.createElement('img'); im.className = 'mfcta-ic'; im.alt = ''; im.src = ic; bi.insertBefore(im, bi.firstChild); }
        var chips = { evo: ['🧬 Best picks for every evo', '📈 Biggest upgrades', '🔄 Updated often'], sbc: ['🧩 Every group solved', '💸 Cheapest squads', '🆕 New SBCs added fast'], codes: ['🎁 New codes daily', '✅ Checked by us', '⚡ Tap to copy'] }[k];
        if (chips && !bi.querySelector('.mfchips')) { var c2 = document.createElement('div'); c2.className = 'mfchips'; c2.innerHTML = chips.map(function (c) { return '<span>' + c + '</span>'; }).join('');
          var de = t.querySelector('.ins-tile__description'); if (de && de.nextSibling) bi.insertBefore(c2, de.nextSibling); else bi.appendChild(c2); } }
    }
    function revFix() {
      var pp = document.querySelector('.ec-store__product-page'); if (!pp) return;
      var ims = pp.querySelectorAll('.product-details__product-description img:not([data-mfrv])');
      for (var i = 0; i < ims.length; i++) { var im = ims[i], src = im.currentSrc || im.src || ''; im.setAttribute('data-mfrv', '1');
        if (!/REVIEWS_/i.test(src) || im.closest('details')) continue;
        var lg = document.querySelector('.ins-header__logo-inner img'), w = document.createElement('div'); w.id = 'mfrvw';
        w.innerHTML = '<span class="bg">REVIEWS!</span><div class="tx"><small>Trusted by the community</small><b><span>43,500+</span> orders delivered</b><i>★★★★★</i></div>' + (lg ? '<span class="lg"><img alt="MadFutShop" src="' + (lg.currentSrc || lg.src) + '"></span>' : '');
        var host = im.parentElement; im.style.display = 'none'; host.insertBefore(w, im); }
    }
    var RV = null, FAB = { y: 0, t: 0 };
    function reveal() {
      var de = document.documentElement;
      if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (!('IntersectionObserver' in window)) return;
      if (!RV) { de.classList.add('mf-rv');
        RV = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; var t = e.target; t.classList.add('mfrv-in'); RV.unobserve(t); setTimeout(function () { t.classList.add('mfrv-done'); }, 400); }); }, { rootMargin: '0px 0px 18% 0px', threshold: 0 });
        var PO = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('mf-off', !e.isIntersecting); }); }, { rootMargin: '120px' });
        RV._po = PO;
        addEventListener('scroll', function () { var y = scrollY, d = y - FAB.y; FAB.y = y;
          if (innerWidth > 768) return;
          var off = de.classList.contains('mf-fab-off');
          if (d > 6 && y > 240) { if (!off) de.classList.add('mf-fab-off'); } else if (d < -6 && off) de.classList.remove('mf-fab-off');
          clearTimeout(FAB.t); FAB.t = setTimeout(function () { if (de.classList.contains('mf-fab-off')) de.classList.remove('mf-fab-off'); }, 1100); }, { passive: true });
      }
      var tiles = document.querySelectorAll('.ins-tile:not([data-mfrv])');
      for (var i = 0; i < tiles.length; i++) { var t = tiles[i]; t.setAttribute('data-mfrv', '1');
        if (/ins-tile--header|ins-tile--cover/.test(t.className)) continue;
        var r = t.getBoundingClientRect(); if (r.top < innerHeight * 0.92) continue;
        t.classList.add('mfrv'); var cs = t.querySelectorAll('.ins-tile__product-card'); for (var k = 0; k < cs.length && k < 8; k++) cs[k].style.setProperty('--i', k);
        RV.observe(t); }
      ['#mfwy', '#mfsh', '.mfgift', '#mfh-ql'].forEach(function (q) { var e = document.querySelector(q); if (e && !e._mfpo) { e._mfpo = 1; RV._po.observe(e); } });
      var ims = document.querySelectorAll('.ins-tile__product-image img:not([data-mfi]), .grid-product__image img:not([data-mfi])');
      for (var j = 0; j < ims.length; j++) (function (im) { im.setAttribute('data-mfi', '1'); if (im.complete && im.naturalWidth) return;
        im.classList.add('mfimg-wait'); var on = function () { im.classList.add('mfimg-on'); im.classList.remove('mfimg-wait'); };
        im.addEventListener('load', on, { once: true }); im.addEventListener('error', on, { once: true }); setTimeout(on, 4000); })(ims[j]);
    }
    var REC = { deals: [882694381, 882694382, 882694384, 882725310, 882694385, 882694386, 882682445, 882694387, 882725313], bundles: [882830267, 882830266, 882830265, 882831511], unl: [882725346, 882725342] };
    function recMeta(id, cb) {
      var k = 'mfrec_' + id, c = null; try { c = JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) {}
      if (c && c.t > Date.now() - 864e5) return cb(c);
      fetch('/products/p-p' + id).then(function (r) { return r.text(); }).then(function (h) {
        var t = (h.match(/<meta[^>]+property="og:title"[^>]+content="([^"]+)"/i) || [])[1] || '', im = (h.match(/<meta[^>]+property="og:image"[^>]+content="([^"]+)"/i) || [])[1] || '';
        var ta = document.createElement('textarea'); ta.innerHTML = t; t = ta.value.replace(/\s*[|–-]\s*MadFut.*$/i, '').trim();
        var o = { t: Date.now(), n: t, i: im }; if (t) { try { localStorage.setItem(k, JSON.stringify(o)); } catch (e) {} } cb(o);
      }).catch(function () { cb({ n: '', i: '' }); });
    }
    function recBits() {
      var pp = document.querySelector('.ec-store__product-page'), trust = document.getElementById('mf-trust');
      if (!pp || !trust || document.documentElement.classList.contains('mf-freepg')) return;
      var m = location.pathname.match(/-p(\d+)(?:$|[/?#])/) || location.pathname.match(/-p(\d+)/); var id = m ? +m[1] : 0; if (!id) return;
      var box = document.getElementById('mf-rec'); if (box && box._id === id && box.isConnected) return; if (box) box.remove();
      var di = REC.deals.indexOf(id), picks = [], tags = [];
      if (di >= 0 && di < REC.deals.length - 1) { picks.push(REC.deals[di + 1]); tags.push('⬆️ Level up'); }
      else if (di < 0) { picks.push(REC.deals[2]); tags.push('🔥 Top deal'); }
      var bs = REC.bundles.filter(function (b) { return b !== id; }); picks.push(bs[id % bs.length]); tags.push('🎁 Bundle');
      var us = REC.unl.filter(function (u) { return u !== id; }); if (us.length) { picks.push(us[id % us.length]); tags.push('♾️ Unlimited'); }
      if (picks.length < 3) { var b2 = bs[(id + 1) % bs.length]; if (picks.indexOf(b2) < 0) { picks.push(b2); tags.push('🎁 Bundle'); } }
      box = document.createElement('div'); box.id = 'mf-rec'; box._id = id;
      box.innerHTML = '<div class="hd"><b>Customers also bought</b></div><div class="ls"></div>';
      var ls = box.querySelector('.ls');
      picks.slice(0, 3).forEach(function (pid, k) {
        var a = document.createElement('a'); a.className = 'it'; a.href = '/products/p-p' + pid;
        a.innerHTML = '<span class="ph"></span><span class="tg">' + tags[k] + '</span><span class="nm">Loading…</span><span class="go">View</span>';
        ls.appendChild(a);
        recMeta(pid, function (o) { if (!o.n) { a.remove(); return; } a.querySelector('.nm').textContent = o.n; if (o.i) { var im = new Image(); im.alt = ''; im.loading = 'lazy'; im.src = o.i; a.querySelector('.ph').appendChild(im); } });
        a.addEventListener('click', function (e) { if (window.Ecwid && Ecwid.openPage) { e.preventDefault(); Ecwid.openPage('product', { id: pid }); } });
      });
      trust.parentNode.insertBefore(box, trust.nextSibling);
    }

    /* ===== Polish 3: UX review fixes ===== */
    var P3CSS = document.createElement('style'); P3CSS.id = 'mfp3-css';
    P3CSS.textContent =
      '@media (max-width:768px){#mfs-btn{width:44px!important;height:44px!important;font-size:20px!important}html:not(.mfq-tabs) #mfq .mfq-launch{width:44px!important;height:44px!important}html:not(.mfq-tabs) #mfq .mfq-launch svg{width:22px!important;height:22px!important}body{padding-bottom:64px!important}}' +
      'html.mfst-prod #mfs-btn,html.mfc-on #mfs-btn{display:none!important}' +
      '.mf-lowrev{display:none!important}' +
      '#mf-srch{position:fixed;z-index:9990;width:40px;height:40px;border-radius:12px;display:none;align-items:center;justify-content:center;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);color:#fff;cursor:pointer;padding:0;transition:background .2s,opacity .2s}#mf-srch.on{display:flex}#mf-srch:hover{background:rgba(255,255,255,.14)}#mf-srch svg{width:19px;height:19px}#mf-srch.off{opacity:0;pointer-events:none}html.mfc-on #mf-srch{display:none}#mf-srch.st{position:relative!important;z-index:2;flex:none;box-sizing:border-box}.ins-header__left:has(>#mf-srch){display:flex!important;align-items:center}.ins-header__left>#mf-srch{margin-left:8px}' +
      'html .mf-dtag{position:absolute!important;top:10px;left:10px;z-index:5;padding:6px 11px!important;border-radius:999px!important;font:800 12px/1 "Clash Display",system-ui,sans-serif!important;letter-spacing:.02em;color:#1a1300!important;-webkit-text-fill-color:#1a1300!important;background:linear-gradient(135deg,#ffd76a,#ff8a3c)!important;box-shadow:0 6px 16px -6px rgba(255,138,60,.9);pointer-events:none;white-space:nowrap}html .mf-dtag.val{color:#04210f!important;-webkit-text-fill-color:#04210f!important;background:linear-gradient(135deg,#6ef5a8,#22c55e)!important;box-shadow:0 6px 16px -6px rgba(34,197,94,.9)}html .mf-dtag.mf-dtag-pp{position:static!important;display:inline-block!important;margin:0 0 10px!important}' +
      '.details-product-option.mf-bonus-src{display:none!important}#mf-bonus{margin:4px 0 18px}#mf-bonus .t{font:700 15px/1.2 "Clash Display",system-ui,sans-serif;color:#fff;margin:0 0 10px}#mf-bonus .t small{font-weight:500;color:rgba(255,255,255,.55);margin-left:4px}#mf-bonus .g{display:grid;grid-template-columns:1fr 1fr;gap:8px}#mf-bonus button{display:flex;flex-direction:column;align-items:flex-start;gap:3px;min-height:52px;padding:10px 12px;border-radius:14px;border:1.5px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:#fff;font:600 13px/1.25 "Clash Display",system-ui,sans-serif;text-align:left;cursor:pointer;transition:border-color .2s,background .2s}#mf-bonus button b{font-weight:700;color:#ffd76a;font-size:12.5px}#mf-bonus button.on{border-color:#ffb547;background:rgba(255,181,71,.12);box-shadow:0 0 0 3px rgba(255,181,71,.15)}#mf-bonus button.no{grid-column:1/-1;min-height:44px;align-items:center;flex-direction:row;justify-content:center}' +
      'html #mf-trust{display:flex!important;flex-wrap:wrap;gap:6px 16px!important;margin:12px 0 0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important}html #mf-trust span{padding:0!important;border:0!important;background:none!important;box-shadow:none!important;font-size:13px!important;color:rgba(255,255,255,.72)!important;pointer-events:none}' +
      '#mf-how{margin:16px 0 4px;padding:14px 16px;border-radius:16px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1)}#mf-how .h{font:700 14px/1.2 "Clash Display",system-ui,sans-serif;color:#fff;margin:0 0 10px}#mf-how ol{list-style:none;margin:0;padding:0;display:grid;gap:10px}#mf-how li{display:flex;gap:10px;align-items:flex-start;font-size:13px;line-height:1.35;color:rgba(255,255,255,.72)}#mf-how li b{display:block;color:#fff;font-weight:700}#mf-how li i{flex:0 0 24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:800 12px/1 system-ui,sans-serif;font-style:normal;color:#1a1300;background:linear-gradient(135deg,#ffd76a,#ff8a3c)}' +
      '#mf-rec .go{white-space:nowrap}' +
      '.mfc-bk .mfc-chip.mf-x{display:none!important}.mfc-bk .mf-more{display:inline-flex;align-items:center;margin:3px;padding:6px 10px;border-radius:9px;border:1px dashed rgba(255,255,255,.3);background:none;color:#ffd76a;font:700 12px/1 system-ui,sans-serif;cursor:pointer}@media (max-width:600px){.mfc-pn{font-size:12.5px!important;line-height:1.25!important}}' +
      'html.mf-cartempty .mfc-sticky{display:none!important}' +
      'html .review-block .review-item{background:linear-gradient(165deg,rgba(40,31,96,.78),rgba(17,13,44,.92))!important;border:1px solid rgba(255,255,255,.12)!important;border-radius:18px!important;box-shadow:0 20px 40px -26px rgba(0,0,0,.9)!important}html .review-block .review-item__name,html .review-block .review-item__name *{color:#fff!important;-webkit-text-fill-color:#fff!important}html .review-block .review-item__country,html .review-block [class*=review-item__date]{color:rgba(255,255,255,.55)!important;-webkit-text-fill-color:rgba(255,255,255,.55)!important}html .review-block [class*=review-item__text],html .review-block [class*=review-item__text] *{color:rgba(255,255,255,.88)!important;-webkit-text-fill-color:rgba(255,255,255,.88)!important}html .review-block .star-rating__item--foreground,html .review-block .star-rating__item--foreground *{color:#ffd76a!important;fill:#ffd76a!important}html .review-block .star-rating__item--background,html .review-block .star-rating__item--background *{color:rgba(255,255,255,.18)!important;fill:rgba(255,255,255,.18)!important}html .review-block .review-block__show-reviews{color:#ffd76a!important;-webkit-text-fill-color:#ffd76a!important}' +
      'html .ec-footer .ec-footer__link{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;text-align:center!important;gap:8px;padding-top:12px!important;padding-bottom:12px!important;box-sizing:border-box}html .ec-footer .ec-footer__link .svg-icon{position:static!important;margin:0!important;transform:none!important;top:auto!important;left:auto!important}html .ec-footer .ec-footer__row{align-items:stretch!important}html .ec-footer .ec-footer__cell{display:flex!important}html .ec-footer .ec-footer__cell>a{flex:1 1 auto;height:auto!important}' +
      'html.mfc-on{background:radial-gradient(60% 45% at 8% 0%,rgba(138,92,255,.25),transparent 70%),radial-gradient(50% 40% at 100% 60%,rgba(255,138,60,.12),transparent 70%),#0f0b24!important;background-attachment:fixed!important}html.mfc-on body,html.mfc-on #ec-instantsite,html.mfc-on .ins-tiles--main,html.mfc-on .ins-tile--store,html.mfc-on .ins-tile--product-browser,html.mfc-on .ins-tile--product-browser .ins-tile__wrap,html.mfc-on .ecwid-productBrowser{background:transparent!important}html.mfc-on .ec-cart-step,html.mfc-on .ec-cart-step *{color:inherit}html.mfc-on .ec-page-title,html.mfc-on .ec-page-title *{color:#fff!important}html.mfc-on .ec-cart.ec-cart--empty{background:#fff;border-radius:24px;padding:18px 16px!important;box-shadow:0 24px 60px -30px rgba(0,0,0,.8);box-sizing:border-box}html.mfc-on .ec-footer a,html.mfc-on .ec-footer__link,html.mfc-on .ec-footer *{color:rgba(255,255,255,.78)!important}html.mfc-on .ec-footer svg{color:rgba(255,255,255,.78)!important}' +
      '#mf-cerec{margin:22px 0 4px;text-align:left}#mf-cerec .h{font:700 16px/1.2 "Clash Display",system-ui,sans-serif;color:#14102b;margin:0 0 12px;text-align:center}#mf-cerec .ls{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}#mf-cerec a{display:flex;flex-direction:column;gap:6px;padding:8px;border-radius:14px;border:1px solid #ebe8f3;background:#f7f6fb;text-decoration:none!important;color:#14102b!important;font:600 12.5px/1.25 system-ui,sans-serif}#mf-cerec a .ph{display:block;aspect-ratio:1;border-radius:10px;overflow:hidden;background:#e9e6f3}#mf-cerec a img{width:100%;height:100%;object-fit:cover;display:block}#mf-cerec a .nm{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.5em}#mf-cerec a .go{margin-top:auto;text-align:center;padding:7px 4px;border-radius:10px;font-weight:700;color:#1a1300;background:linear-gradient(135deg,#ffd76a,#ff8a3c)}#mf-cerec .all{display:block;margin:14px auto 0;width:max-content;padding:12px 22px;border-radius:999px;font:700 14px/1 system-ui,sans-serif;color:#1a1300!important;text-decoration:none!important;background:linear-gradient(135deg,#ffd76a,#ff8a3c);box-shadow:0 10px 26px -12px rgba(255,138,60,.95)}';
    P3CSS.textContent += "html.mfc-on.mfc-on{--mfc-ink:#fff;--mfc-mut:rgba(255,255,255,.62);--mfc-line:rgba(255,255,255,.12);--mfc-bg:rgba(255,255,255,.06)}html.mfc-on .ec-cart{color:#fff}html.mfc-on.mfc-on .ec-cart .ec-cart__products,html.mfc-on.mfc-on .ec-cart .ec-cart__summary,html.mfc-on.mfc-on .ec-cart .ec-cart-step--current>.ec-cart-step__wrap,html.mfc-on.mfc-on .ec-cart .ec-cart__credits-and-coupons,html.mfc-on.mfc-on .ec-cart .ec-cart-step--email.ec-cart-step--current,html.mfc-on.mfc-on .mfc-progress,html.mfc-on.mfc-on .ec-cart .mfc-progress,html.mfc-on.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__block,html.mfc-on.mfc-on .ec-cart.ec-cart--empty{background:linear-gradient(165deg,rgba(40,31,96,.82),rgba(17,13,44,.94))!important;border:1px solid rgba(255,255,255,.12)!important;box-shadow:0 24px 50px -30px rgba(0,0,0,.9)!important}html.mfc-on.mfc-on .ec-cart .ec-cart-step--email.ec-cart-step--current .ec-cart__credits-and-coupons{background:rgba(255,255,255,.05)!important;box-shadow:none!important}html.mfc-on.mfc-on .ec-cart .mfc-uo,html.mfc-on.mfc-on .ec-cart .ec-radiogroup__item{background:rgba(255,255,255,.05)!important;border-color:rgba(255,255,255,.14)!important}html.mfc-on.mfc-on .ec-cart .ec-radiogroup__item--checked{border-color:#ffd76a!important;box-shadow:0 0 0 3px rgba(255,215,106,.14)!important}html.mfc-on.mfc-on .ec-cart .mfc-upsell{background:linear-gradient(135deg,rgba(138,92,255,.12),rgba(255,181,71,.08))!important;border-color:rgba(255,215,106,.35)!important}html.mfc-on #ecwid_body .ec-cart input.form-control__text,html.mfc-on #ecwid_body .ec-cart textarea,html.mfc-on #ecwid_body .ec-cart select,html.mfc-on #ecwid_body .ec-cart .form-control input#ec-cart-email-input{background-color:rgba(255,255,255,.07)!important;border-color:rgba(255,255,255,.2)!important;color:#fff!important;-webkit-text-fill-color:#fff!important}html.mfc-on #ecwid_body .ec-cart .form-control.mfc-valid input.form-control__text,html.mfc-on #ecwid_body .ec-cart .form-control.mfc-valid input#ec-cart-email-input{border-color:#22c55e!important}html.mfc-on.mfc-on .ec-cart input::placeholder{color:rgba(255,255,255,.4)!important;-webkit-text-fill-color:rgba(255,255,255,.4)!important}html.mfc-on.mfc-on .ec-cart .form-control__placeholder,html.mfc-on.mfc-on .ec-cart .form-control__placeholder-inner{color:rgba(255,255,255,.45)!important}html.mfc-on.mfc-on .ec-cart .form-control__checkbox-view{background-color:rgba(255,255,255,.06);border-color:rgba(255,255,255,.3)!important}html.mfc-on.mfc-on .ec-cart .ec-radiogroup .form-control__radio-view{background:rgba(255,255,255,.06)!important;border-color:rgba(255,255,255,.3)!important}html.mfc-on.mfc-on .ec-cart .ec-radiogroup .form-control__radio:checked+.form-control__radio-view{background:#ffd76a!important;border-color:#ffd76a!important}html.mfc-on.mfc-on .ec-cart .ec-radiogroup .form-control__radio:checked+.form-control__radio-view .form-control__radio-view-inner{background:#1a1300!important}html.mfc-on.mfc-on .mfc-progress .mfc-st.done i,html.mfc-on.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__icon,html.mfc-on.mfc-on .mfc-progress .mfc-ln.done{background:linear-gradient(135deg,#ffd76a,#ff8a3c)!important;border-color:#ffb547!important;color:#1a1300!important}html.mfc-on.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__icon svg,html.mfc-on.mfc-on .ec-cart .ec-cart-step--done .ec-cart-step__icon svg *{color:#1a1300!important;stroke:#1a1300!important}html.mfc-on.mfc-on .ec-cart .mfc-uo button,html.mfc-on.mfc-on .ec-cart .ec-cart-coupon__button--apply .form-control__button,html.mfc-on.mfc-on .ec-cart .ec-cart-coupon__buttons .form-control__button{background:linear-gradient(135deg,#ffd76a,#ff8a3c)!important}html.mfc-on.mfc-on .ec-cart .mfc-uo button,html.mfc-on.mfc-on .ec-cart .mfc-uo button *,html.mfc-on.mfc-on .ec-cart .ec-cart-coupon__buttons .form-control__button,html.mfc-on.mfc-on .ec-cart .ec-cart-coupon__buttons .form-control__button *{color:#1a1300!important;-webkit-text-fill-color:#1a1300!important}html.mfc-on.mfc-on .ec-cart .ec-cart__summary,html.mfc-on.mfc-on .ec-cart .ec-cart__summary *,html.mfc-on.mfc-on .ec-cart .ec-cart-summary__title,html.mfc-on.mfc-on .ec-cart .ec-cart-summary__price,html.mfc-on.mfc-on .ec-cart .ec-cart-item__title,html.mfc-on.mfc-on .ec-cart .ec-cart-item__price,html.mfc-on.mfc-on .ec-cart .ec-cart-item__price-inner,html.mfc-on.mfc-on .ec-cart .ec-form__title,html.mfc-on.mfc-on .ec-cart .ec-cart-step__title,html.mfc-on.mfc-on .ec-cart .ec-cart-step__text,html.mfc-on.mfc-on .ec-cart .ec-radiogroup__title,html.mfc-on.mfc-on .ec-cart .form-control__inline-label,html.mfc-on.mfc-on .ec-cart .form-control__inline-label *,html.mfc-on.mfc-on .ec-cart .ec-header-h6,html.mfc-on.mfc-on .ec-cart .mfc-ut b{color:#fff!important;-webkit-text-fill-color:#fff!important}html.mfc-on.mfc-on .ec-cart .ec-text-muted,html.mfc-on.mfc-on .ec-cart .ec-cart-item__count,html.mfc-on.mfc-on .ec-cart .ec-cart-item__count *,html.mfc-on.mfc-on .ec-cart .ec-radiogroup__text,html.mfc-on.mfc-on .ec-cart .ec-cart-item__options,html.mfc-on.mfc-on .ec-cart .ec-cart-item__options *,html.mfc-on.mfc-on .ec-cart .ec-form__description,html.mfc-on.mfc-on .ec-cart .mfc-ut small,html.mfc-on.mfc-on .ec-cart .mfc-ut span{color:rgba(255,255,255,.62)!important;-webkit-text-fill-color:rgba(255,255,255,.62)!important}html.mfc-on.mfc-on .ec-cart a.ec-link,html.mfc-on.mfc-on .ec-cart .form-control__inline-label a{color:#ffd76a!important;-webkit-text-fill-color:#ffd76a!important}html.mfc-on.mfc-on .ec-cart .ec-cart-item__control svg,html.mfc-on.mfc-on .ec-cart .ec-cart-item__wrap-remove svg{color:rgba(255,255,255,.6)!important}html.mfc-on.mfc-on .mfc-sticky{background:rgba(15,11,36,.96)!important;border-top:1px solid rgba(255,215,106,.25)!important}html.mfc-on.mfc-on .mfc-sticky b{color:#fff!important}html.mfc-on.mfc-on #mf-cerec .h{color:#fff}html.mfc-on.mfc-on #mf-cerec a{background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.12);color:#fff!important}html.mfc-on.mfc-on .ec-cart--empty .ec-cart__message,html.mfc-on.mfc-on .ec-cart--empty .ec-cart__message *{color:#fff!important}html.mfc-on.mfc-on .ec-cart--empty .form-control__button{background:rgba(255,255,255,.08)!important;border-color:rgba(255,255,255,.3)!important}html.mfc-on.mfc-on .ec-cart--empty .form-control__button *{color:#fff!important}html.mfc-on #ecwid_body .ec-cart input.form-control__text:focus{border-color:#ffd76a!important;box-shadow:0 0 0 4px rgba(255,215,106,.14)!important}";
    P3CSS.textContent += "html.mfc-on.mfc-on .ec-cart .ec-cart__credits-and-coupons,html.mfc-on.mfc-on .ec-cart .ec-cart__credits-and-coupons--title,html.mfc-on.mfc-on .ec-cart .ec-cart__credits-and-coupons--title *,html.mfc-on.mfc-on .ec-cart .ec-cart-coupon__text,html.mfc-on.mfc-on .ec-cart .ec-cart-coupon__text *:not(a),html.mfc-on.mfc-on .ec-cart .ec-cart-shopping__wrap{color:#fff!important;-webkit-text-fill-color:#fff!important}html.mfc-on.mfc-on .ec-cart .ec-cart-coupon svg,html.mfc-on.mfc-on .ec-cart .ec-cart-coupon .svg-icon{color:#ffd76a!important}html.mfc-on.mfc-on .ec-cart .ec-cart-shopping__wrap{color:rgba(255,255,255,.7)!important;-webkit-text-fill-color:rgba(255,255,255,.7)!important}html.mfc-on.mfc-on .ec-cart .ec-cart-shopping__wrap a,html.mfc-on.mfc-on .ec-cart .ec-cart-coupon a{color:#ffd76a!important;-webkit-text-fill-color:#ffd76a!important}html.mfc-on.mfc-on .ec-cart .ec-cart-shopping,html.mfc-on.mfc-on .ec-cart .ec-cart__shopping{border-top-color:rgba(255,255,255,.12)!important}html.mfc-on.mfc-on .ec-cart .form-control__checkbox:not(:checked)+.form-control__checkbox-view{background:rgba(255,255,255,.06)!important;border:1.5px solid rgba(255,255,255,.35)!important}html.mfc-on.mfc-on .ec-cart .form-control__checkbox-view{display:grid!important;place-items:center!important;padding:0!important;box-sizing:border-box!important}html.mfc-on.mfc-on .ec-cart .form-control__checkbox-view svg{position:absolute!important;left:50%!important;top:50%!important;right:auto!important;bottom:auto!important;margin:0!important;width:12px!important;height:10px!important;translate:-50% -50%}html.mfc-on.mfc-on .ec-cart .ec-cart-step,html.mfc-on.mfc-on .ec-cart .ec-cart__step,html.mfc-on.mfc-on .ec-cart .ec-cart-step__wrap,html.mfc-on.mfc-on .ec-cart .ec-cart-step__section{border-color:rgba(255,255,255,.12)!important}html.mfc-on.mfc-on .ec-cart .mf-lt{color:#fff!important;-webkit-text-fill-color:#fff!important}html.mfc-on.mfc-on .ec-cart .mf-lt.mf-mut{color:rgba(255,255,255,.62)!important;-webkit-text-fill-color:rgba(255,255,255,.62)!important}";
    P3CSS.textContent += "html.mfc-on.mfc-on .ec-cart .ec-link,html.mfc-on.mfc-on .ec-cart .ec-link *{color:#ffd76a!important;-webkit-text-fill-color:#ffd76a!important}html.mfc-on.mfc-on .ec-cart .ec-link svg,html.mfc-on.mfc-on .ec-cart .ec-link svg *{stroke:#ffd76a!important}";
    P3CSS.textContent += "html.mfc-on.mfc-on .ec-cart .mf-dkbg{background:rgba(255,255,255,.05)!important;background-image:none!important}html.mfc-on.mfc-on .ec-cart .ec-radiogroup__item.mf-dkbg,html.mfc-on.mfc-on .ec-cart .ec-radiogroup__item{background:rgba(255,255,255,.05)!important;border-color:rgba(255,255,255,.16)!important}html.mfc-on.mfc-on .ec-cart .ec-radiogroup__item--checked{border-color:#ffd76a!important;background:rgba(255,215,106,.08)!important}html.mfc-on.mfc-on .ec-cart .ec-radiogroup__title,html.mfc-on.mfc-on .ec-cart .ec-radiogroup__title *{color:#fff!important;-webkit-text-fill-color:#fff!important}html.mfc-on.mfc-on .ec-cart .mf-dkln{background:rgba(255,255,255,.12)!important;border-color:rgba(255,255,255,.12)!important}html.mfc-on.mfc-on .ec-cart .mf-dkbd{border-color:rgba(255,255,255,.12)!important}";
    P3CSS.textContent += "html.mfsoon-pg,html.mfsoon-pg body,html.mfsoon-pg #ec-instantsite{background:#0b0820!important}html.mfsoon-pg .ins-tile.mfsoon-hide{display:none!important}html.mfsoon-pg .ins-tile.mfsoon-host{background:transparent!important;min-height:0!important;padding:0!important}html.mfsoon-pg .ins-tile.mfsoon-host>*:not(#mfsoon){display:none!important}#mfsoon{position:relative;overflow:hidden;padding:clamp(56px,9vw,110px) 20px clamp(64px,10vw,120px);font-family:\"Clash Display\",system-ui,sans-serif;color:#fff;text-align:center;background:radial-gradient(50% 45% at 50% 18%,color-mix(in srgb,var(--sa) 30%,transparent),transparent 70%),radial-gradient(40% 40% at 8% 85%,rgba(138,92,255,.22),transparent 70%),radial-gradient(35% 35% at 95% 70%,rgba(255,138,60,.14),transparent 70%),#0b0820}#mfsoon::before{content:\"\";position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px);background-size:48px 48px;-webkit-mask-image:radial-gradient(60% 60% at 50% 35%,#000,transparent);mask-image:radial-gradient(60% 60% at 50% 35%,#000,transparent);pointer-events:none}#mfsoon .in{position:relative;max-width:880px;margin:0 auto}#mfsoon .orb{position:relative;width:clamp(96px,14vw,136px);aspect-ratio:1;margin:0 auto 22px}#mfsoon .orb::before{content:\"\";position:absolute;inset:-30%;border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--sa) 55%,transparent),transparent);filter:blur(10px);animation:mfsnPulse 3.2s ease-in-out infinite}#mfsoon .orb::after{content:\"\";position:absolute;inset:-8px;border-radius:50%;border:1.5px dashed color-mix(in srgb,var(--sa) 60%,transparent);animation:mfsnSpin 18s linear infinite}#mfsoon .orb img{position:relative;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 14px 28px rgba(0,0,0,.55));animation:mfsnFloat 4.5s ease-in-out infinite}#mfsoon .pill{display:inline-flex;align-items:center;gap:8px;padding:7px 14px;border-radius:999px;background:rgba(255,215,106,.1);border:1px solid rgba(255,215,106,.45);color:#ffd76a;font-weight:700;font-size:12.5px;letter-spacing:.14em;text-transform:uppercase}#mfsoon .pill i{width:8px;height:8px;border-radius:50%;background:#ffd76a;box-shadow:0 0 0 0 rgba(255,215,106,.7);animation:mfsnDot 1.6s ease-out infinite}#mfsoon h1{margin:18px 0 0!important;font-size:clamp(34px,6.4vw,68px)!important;line-height:1.02!important;font-weight:800!important;letter-spacing:-.02em;color:#fff!important;-webkit-text-fill-color:#fff;text-wrap:balance}#mfsoon h1 span{background:linear-gradient(90deg,#ffd76a,#ff8a3c);-webkit-background-clip:text;background-clip:text;color:transparent!important;-webkit-text-fill-color:transparent}#mfsoon .sub{max-width:560px;margin:16px auto 0!important;font-size:clamp(15px,1.7vw,18px)!important;line-height:1.5!important;color:rgba(255,255,255,.72)!important;-webkit-text-fill-color:rgba(255,255,255,.72);text-wrap:pretty}#mfsoon .cards{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:38px auto 0;text-align:left}#mfsoon .cd{padding:18px 18px 16px;border-radius:20px;background:linear-gradient(165deg,rgba(40,31,96,.78),rgba(17,13,44,.9));border:1px solid rgba(255,255,255,.1);box-shadow:0 24px 50px -32px rgba(0,0,0,.9);transition:transform .25s,border-color .25s}#mfsoon .cd:hover{transform:translateY(-3px);border-color:color-mix(in srgb,var(--sa) 55%,transparent)}#mfsoon .cd b{display:flex;align-items:center;gap:10px;font-size:16px;font-weight:700;color:#fff}#mfsoon .cd b em{font-style:normal;display:inline-grid;place-items:center;width:34px;height:34px;border-radius:11px;font-size:18px;background:color-mix(in srgb,var(--sa) 22%,transparent);border:1px solid color-mix(in srgb,var(--sa) 45%,transparent)}#mfsoon .cd p{margin:10px 0 0!important;font-size:14px!important;line-height:1.45!important;color:rgba(255,255,255,.66)!important;-webkit-text-fill-color:rgba(255,255,255,.66)}#mfsoon .bt{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:34px}#mfsoon .bt a{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:52px;padding:0 26px;border-radius:16px;font-weight:800;font-size:16px;text-decoration:none!important;transition:transform .2s,box-shadow .2s}#mfsoon .bt a.p{color:#1a1300!important;-webkit-text-fill-color:#1a1300;background:linear-gradient(135deg,#ffd76a,#ff8a3c);box-shadow:0 14px 30px -14px rgba(255,138,60,.95)}#mfsoon .bt a.s{color:#fff!important;-webkit-text-fill-color:#fff;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.18)}#mfsoon .bt a:hover{transform:translateY(-2px)}#mfsoon .note{margin-top:18px!important;font-size:13px!important;color:rgba(255,255,255,.45)!important;-webkit-text-fill-color:rgba(255,255,255,.45)}@keyframes mfsnPulse{50%{opacity:.55;transform:scale(1.08)}}@keyframes mfsnSpin{to{transform:rotate(360deg)}}@keyframes mfsnFloat{50%{transform:translateY(-8px) rotate(-3deg)}}@keyframes mfsnDot{70%{box-shadow:0 0 0 9px rgba(255,215,106,0)}100%{box-shadow:0 0 0 0 rgba(255,215,106,0)}}@media (max-width:820px){#mfsoon .cards{grid-template-columns:1fr 1fr}#mfsoon .cards .cd:last-child{grid-column:1/-1}}@media (max-width:560px){#mfsoon{padding:44px 16px 56px}#mfsoon .cards{grid-template-columns:1fr;gap:10px;margin-top:28px}#mfsoon .cards .cd:last-child{grid-column:auto}#mfsoon .cd{padding:15px 16px 14px;border-radius:18px}#mfsoon .bt{flex-direction:column;align-items:stretch;max-width:340px;margin-left:auto;margin-right:auto}}@media (prefers-reduced-motion:reduce){#mfsoon *,#mfsoon *::before,#mfsoon *::after{animation:none!important}}";
    P3CSS.textContent += "#mfsoon .lg{width:clamp(120px,15vw,175px);margin:0 auto 26px}#mfsoon .lg img{display:block;width:100%;height:auto;filter:drop-shadow(0 0 6px rgba(255,215,106,.85)) drop-shadow(0 0 18px color-mix(in srgb,var(--sa) 75%,transparent)) drop-shadow(0 0 40px color-mix(in srgb,var(--sa) 45%,transparent));animation:mfsnGlow 3s ease-in-out infinite}@keyframes mfsnGlow{50%{filter:drop-shadow(0 0 10px rgba(255,215,106,1)) drop-shadow(0 0 28px color-mix(in srgb,var(--sa) 90%,transparent)) drop-shadow(0 0 60px color-mix(in srgb,var(--sa) 60%,transparent))}}@media (prefers-reduced-motion:reduce){#mfsoon .lg img{animation:none}}";
    P3CSS.textContent += "#mf-satc{position:fixed;left:0;right:0;bottom:0;z-index:2147481000;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:rgba(15,11,36,.94);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border-top:1px solid rgba(255,215,106,.28);box-shadow:0 -18px 40px -20px rgba(0,0,0,.9);transform:translateY(115%);transition:transform .3s cubic-bezier(.2,.8,.2,1);font-family:\"Clash Display\",system-ui,sans-serif}#mf-satc.on{transform:none}#mf-satc .in{max-width:980px;margin:0 auto;display:flex;align-items:center;gap:12px}#mf-satc .im{flex:none;width:46px;height:46px;border-radius:12px;overflow:hidden;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12)}#mf-satc .im img{width:100%;height:100%;object-fit:cover;display:block}#mf-satc .tx{flex:1;min-width:0}#mf-satc .nm{display:block;color:#fff;font-weight:700;font-size:14px;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#mf-satc .pr{display:block;margin-top:3px;color:#ffd76a;font-weight:800;font-size:15px;line-height:1}#mf-satc button{flex:none;min-height:48px;padding:0 22px;border:0;border-radius:14px;cursor:pointer;font:800 15px/1 \"Clash Display\",system-ui,sans-serif;color:#1a1300;background:linear-gradient(135deg,#ffd76a,#ff8a3c);box-shadow:0 10px 26px -12px rgba(255,138,60,.95);white-space:nowrap;transition:transform .15s}#mf-satc button:active{transform:scale(.97)}#mf-satc button.ok{background:linear-gradient(135deg,#6ef5a8,#22c55e);color:#04210f}html.mf-satc-on body{padding-bottom:calc(76px + env(safe-area-inset-bottom))!important}html.mf-satc-on #mfq{bottom:calc(80px + env(safe-area-inset-bottom))!important;transition:bottom .3s}.mf-satc-flash{animation:mfSatcFlash 1.2s ease 2}@keyframes mfSatcFlash{50%{box-shadow:0 0 0 4px rgba(255,215,106,.55);border-radius:14px}}@media (min-width:769px){#mf-satc{padding:12px 24px}#mf-satc .im{width:52px;height:52px}#mf-satc .nm{font-size:16px}#mf-satc .pr{font-size:17px}#mf-satc button{min-height:52px;padding:0 34px;font-size:16px}}@media (max-width:360px){#mf-satc button{padding:0 16px;font-size:14px}}@media (prefers-reduced-motion:reduce){#mf-satc{transition:none}}";
    P3CSS.textContent += "html.mfst-prod .form-control--select.form-control--focus,html.mfst-prod .form-control--select:focus-within,html.mfst-prod .form-control__select:focus{background:rgba(255,255,255,.1)!important;color:#fff!important;-webkit-text-fill-color:#fff!important;border-color:#ffd76a!important;box-shadow:0 0 0 3px rgba(255,215,106,.18)!important}html.mfst-prod .form-control--select.form-control--focus *,html.mfst-prod .form-control--select:focus-within .form-control__select-text{color:#fff!important;-webkit-text-fill-color:#fff!important}html.mfst-prod .form-control__select option{color:#14102b;background:#fff}";
    P3CSS.textContent += "html.mfinfo-pg{background:#0b0820!important}html.mfinfo-pg #ec-instantsite,html.mfinfo-pg .ins-tiles--main,html.mfinfo-pg .ins-tiles{background:transparent!important}html.mfinfo-pg body{background:radial-gradient(55% 40% at 10% 0%,rgba(138,92,255,.28),transparent 70%),radial-gradient(45% 35% at 95% 45%,rgba(255,138,60,.13),transparent 70%),radial-gradient(50% 40% at 30% 100%,rgba(232,38,214,.12),transparent 70%),#0b0820!important;background-attachment:fixed!important}html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer){background:transparent!important;position:relative;z-index:1}html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer) .section__container{background:transparent!important}html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer) :is(p,span,li,div,em,small,label,td,th){color:rgba(255,255,255,.78)!important;-webkit-text-fill-color:rgba(255,255,255,.78)}html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer) :is(strong,b,h3,h4){color:#fff!important;-webkit-text-fill-color:#fff}html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer) a{color:#ffd76a!important;-webkit-text-fill-color:#ffd76a}html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer) .ins-tile__title,html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer) .ins-tile__title *{background:linear-gradient(90deg,#fff 15%,#ffd76a 65%,#ff8a3c);-webkit-background-clip:text;background-clip:text;color:transparent!important;-webkit-text-fill-color:transparent!important}html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer).mfi-tcard .section__content{position:relative;box-sizing:border-box;max-width:min(920px,calc(100% - 28px))!important;margin:0 auto;padding:clamp(26px,4vw,44px) clamp(20px,4vw,44px)!important;border-radius:28px;background:linear-gradient(165deg,rgba(40,31,96,.72),rgba(17,13,44,.82));border:1px solid rgba(255,255,255,.1);box-shadow:0 40px 80px -45px rgba(0,0,0,.95),0 0 0 1px rgba(255,215,106,.04) inset;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);overflow:hidden;transition:transform .35s cubic-bezier(.2,.8,.2,1),border-color .35s,box-shadow .35s}html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer).mfi-tcard .section__content::before{content:\"\";position:absolute;left:12%;right:12%;top:0;height:2px;background:linear-gradient(90deg,transparent,var(--mfi-a,#8a5cff),#ffd76a,transparent);box-shadow:0 0 18px var(--mfi-a,#8a5cff);opacity:.9}html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer).mfi-tcard .section__content::after{content:\"\";position:absolute;top:0;bottom:0;width:40%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.05),transparent);transform:skewX(-18deg);animation:mfiSheen 7s ease-in-out infinite;pointer-events:none}@media (hover:hover){html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer).mfi-tcard .section__content:hover{transform:translateY(-4px);border-color:rgba(255,215,106,.32);box-shadow:0 50px 90px -45px rgba(0,0,0,.95),0 0 40px -18px var(--mfi-a,#8a5cff)}}html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer).mfi-tcard{padding-top:14px!important;padding-bottom:14px!important}html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer).mfi-step .section__content{--mfi-a:#ffb547}html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer).mfi-hero{padding-top:clamp(40px,7vw,90px)!important;padding-bottom:clamp(10px,2vw,24px)!important}html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer).mfi-hero .ins-tile__title{font-size:clamp(36px,6.4vw,70px)!important;line-height:1.02!important;letter-spacing:-.02em}html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer).mfi-hero .ins-tile__title *{font-size:inherit!important}.mfi-kick{order:-10;align-self:center;display:inline-flex;align-items:center;gap:8px;margin:0 auto 16px;padding:7px 14px;border-radius:999px;background:rgba(255,215,106,.1);border:1px solid rgba(255,215,106,.42);color:#ffd76a!important;-webkit-text-fill-color:#ffd76a!important;font:700 12px/1 \"Clash Display\",system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;animation:mfiUp .7s cubic-bezier(.2,.8,.2,1) both}.mfi-kick i{width:8px;height:8px;border-radius:50%;background:#ffd76a;animation:mfsnDot 1.6s ease-out infinite}html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer).mfi-hero .section__content{display:flex!important;flex-direction:column;align-items:center;text-align:center;animation:mfiUp .8s cubic-bezier(.2,.8,.2,1) both}html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer) .mfi-sub{background:rgba(255,255,255,.05)!important;border:1px solid rgba(255,255,255,.1)!important;border-radius:18px!important;box-shadow:none!important}html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer) form input,html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer) form textarea{background:rgba(255,255,255,.06)!important;border:1px solid rgba(255,255,255,.16)!important;border-radius:14px!important;color:#fff!important;-webkit-text-fill-color:#fff}html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer) form input::placeholder,html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer) form textarea::placeholder{color:rgba(255,255,255,.4)!important;-webkit-text-fill-color:rgba(255,255,255,.4)}html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer) form button,html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer) .ins-control__button{background:linear-gradient(135deg,#ffd76a,#ff8a3c)!important;border:0!important;border-radius:14px!important;box-shadow:0 14px 30px -14px rgba(255,138,60,.95)}html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer) form button *,html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer) .ins-control__button *{color:#1a1300!important;-webkit-text-fill-color:#1a1300!important;font-weight:800!important}#mfi-bg{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden}#mfi-bg span{position:absolute;top:0;left:var(--x);animation:mfiFall var(--d) linear infinite;animation-delay:var(--dl);will-change:transform}#mfi-bg span::before{content:\"\";position:absolute;left:50%;bottom:62%;width:2px;height:calc(var(--s) * 1.9);transform:translateX(-50%);border-radius:2px;background:linear-gradient(180deg,transparent,rgba(255,215,106,.32) 70%,rgba(255,255,255,.5));filter:blur(.4px);opacity:var(--o)}#mfi-bg span::after{content:\"\";position:absolute;left:50%;bottom:55%;width:calc(var(--s) * .55);height:calc(var(--s) * 1.3);transform:translateX(-50%);background:linear-gradient(180deg,transparent,rgba(138,92,255,.18));filter:blur(14px);opacity:var(--o)}#mfi-bg img{position:relative;z-index:1;display:block;width:var(--s);height:var(--s);object-fit:cover;border-radius:18%;opacity:var(--o);box-shadow:0 18px 40px -16px rgba(0,0,0,.9);filter:saturate(1.1) drop-shadow(0 0 14px rgba(138,92,255,.35));animation:mfiSway var(--w) ease-in-out infinite alternate}@keyframes mfiFall{from{transform:translate3d(0,-30vh,0)}to{transform:translate3d(0,130vh,0)}}@keyframes mfiSway{from{transform:translateX(-18px) rotate(-9deg)}to{transform:translateX(18px) rotate(9deg)}}@keyframes mfiSheen{0%,60%{left:-60%}100%{left:140%}}@keyframes mfiUp{from{opacity:0;transform:translateY(18px)}}@media (max-width:600px){html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer).mfi-tcard .section__content{border-radius:22px}}@media (prefers-reduced-motion:reduce){#mfi-bg span,#mfi-bg img,.mfi-kick,html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer) .section__content,html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer) .section__content::after{animation:none!important}#mfi-bg span{transform:translate3d(0,var(--y),0)}}";
    P3CSS.textContent += "html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer) form button,html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer) .ins-control__button{color:#1a1300!important;-webkit-text-fill-color:#1a1300!important;font-weight:800!important}html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer).mfi-tcard{min-height:0!important}html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer).mfi-tcard .section__container,html.mfinfo-pg .ins-tile:not(.ins-tile--header):not(.ins-tile--footer).mfi-tcard .section__animation{padding-top:10px!important;padding-bottom:10px!important;min-height:0!important}";
    P3CSS.textContent += "#mfsh .rw{--fl:0px;--fr:72px;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 var(--fl),#000 calc(100% - var(--fr)),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 var(--fl),#000 calc(100% - var(--fr)),transparent 100%);transition:--fl .3s,--fr .3s}#mfsh .rw.mf-st{--fl:64px}#mfsh .rw.mf-end{--fr:0px}#mfsh .ar.r{right:6px!important}#mfsh .ar.l{left:6px!important}@media (max-width:768px){#mfsh .rw{--fr:36px}#mfsh .rw.mf-st{--fl:28px}}";
    P3CSS.textContent += "html.mfst-pg .ec-store__category-page .ec-page-title{text-align:center;margin-bottom:22px!important}html.mfst-pg .ec-store__category-page .ec-page-title h1,html.mfst-pg .ec-store__category-page .page-title__name{display:inline-block;background:linear-gradient(90deg,#fff 15%,#ffd76a 65%,#ff8a3c);-webkit-background-clip:text;background-clip:text;color:transparent!important;-webkit-text-fill-color:transparent!important;font-size:clamp(30px,4.6vw,52px)!important;line-height:1.05!important;letter-spacing:-.015em;text-wrap:balance}html.mfst-pg .ec-store__category-page .ec-page-title::after{content:\"\";display:block;width:86px;height:3px;margin:14px auto 0;border-radius:3px;background:linear-gradient(90deg,#8a5cff,#ffd76a,#ff8a3c);box-shadow:0 0 16px rgba(255,190,90,.8),0 0 34px rgba(138,92,255,.6);animation:mfcatLine 3s ease-in-out infinite}html.mfst-pg .ec-store__category-page .grid__description.mfcat-ban{position:relative;isolation:isolate;box-sizing:border-box;max-width:min(680px,100%);margin:6px auto 36px!important;padding:3px!important;border-radius:30px;overflow:hidden;animation:mfcatGlow 3.6s ease-in-out infinite}html.mfst-pg .ec-store__category-page .grid__description.mfcat-ban::before{content:\"\";position:absolute;inset:-60%;z-index:-1;background:conic-gradient(from 0deg,#8a5cff,#ffd76a,#ff8a3c,#e826d6,#22d3ee,#8a5cff);animation:mfcatSpin 6s linear infinite}html.mfst-pg .ec-store__category-page .grid__description.mfcat-ban .grid__description-inner{position:relative;border-radius:27px;overflow:hidden;background:#0f0b24}html.mfst-pg .ec-store__category-page .grid__description.mfcat-ban p{margin:0!important}html.mfst-pg .ec-store__category-page .grid__description.mfcat-ban img{display:block;width:100%!important;height:auto!important;border-radius:27px;transition:transform .6s cubic-bezier(.2,.8,.2,1)}@media (hover:hover){html.mfst-pg .ec-store__category-page .grid__description.mfcat-ban:hover img{transform:scale(1.03)}}@keyframes mfcatSpin{to{transform:rotate(360deg)}}@keyframes mfcatGlow{0%,100%{box-shadow:0 0 34px -8px rgba(138,92,255,.65),0 0 70px -20px rgba(255,170,60,.45)}50%{box-shadow:0 0 50px -6px rgba(255,190,90,.7),0 0 90px -18px rgba(232,38,214,.5)}}@keyframes mfcatLine{50%{width:130px;opacity:.85}}@media (max-width:768px){html.mfst-pg .ec-store__category-page .grid__description.mfcat-ban{margin:2px auto 24px!important;border-radius:22px;padding:2.5px!important}html.mfst-pg .ec-store__category-page .grid__description.mfcat-ban .grid__description-inner,html.mfst-pg .ec-store__category-page .grid__description.mfcat-ban img{border-radius:19.5px}html.mfst-pg .ec-store__category-page .ec-page-title{margin-bottom:14px!important}}html body .ec-store .mfroll.mfroll{opacity:0;translate:0 22px;transition:opacity .7s ease,translate .7s cubic-bezier(.2,.8,.2,1);transition-delay:calc(var(--ri,0) * 80ms)}html body .ec-store .mfroll.mfroll-in{opacity:1;translate:0 0}@media (prefers-reduced-motion:reduce){html body .ec-store .mfroll.mfroll{opacity:1!important;translate:none!important;transition:none!important}html.mfst-pg .ec-store__category-page .grid__description.mfcat-ban,html.mfst-pg .ec-store__category-page .grid__description.mfcat-ban::before,html.mfst-pg .ec-store__category-page .ec-page-title::after{animation:none}}.ins-tile.mfct{position:relative;overflow:hidden;isolation:isolate;background:radial-gradient(50% 60% at 15% 20%,rgba(138,92,255,.3),transparent 70%),radial-gradient(45% 55% at 90% 80%,rgba(255,138,60,.16),transparent 70%),radial-gradient(40% 50% at 50% 100%,rgba(232,38,214,.14),transparent 70%),#0b0820!important}.ins-tile.mfct .section__container{position:relative;z-index:1;background:transparent!important}.ins-tile.mfct .section__content{position:relative;box-sizing:border-box;max-width:min(760px,calc(100% - 28px))!important;margin:0 auto;padding:clamp(30px,5vw,54px) clamp(20px,4vw,48px)!important;border-radius:30px;text-align:center;background:linear-gradient(165deg,rgba(40,31,96,.7),rgba(17,13,44,.82));border:1px solid rgba(255,255,255,.1);box-shadow:0 40px 90px -45px rgba(0,0,0,.95),0 0 60px -30px rgba(138,92,255,.7);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);overflow:hidden}.ins-tile.mfct .section__content::before{content:\"\";position:absolute;left:12%;right:12%;top:0;height:2px;background:linear-gradient(90deg,transparent,#8a5cff,#ffd76a,transparent);box-shadow:0 0 18px #8a5cff}.ins-tile.mfct .ins-tile__title,.ins-tile.mfct .ins-tile__title *{background:linear-gradient(90deg,#fff 15%,#ffd76a 65%,#ff8a3c);-webkit-background-clip:text;background-clip:text;color:transparent!important;-webkit-text-fill-color:transparent!important}.ins-tile.mfct :is(p,span,div):not(.mfct-bg *){color:rgba(255,255,255,.78)}.ins-tile.mfct strong,.ins-tile.mfct b{color:#fff!important;-webkit-text-fill-color:#fff}.ins-tile.mfct .ins-tile__icon{position:relative;display:inline-grid!important;place-items:center;width:62px!important;height:62px!important;margin:6px!important;border-radius:18px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);box-shadow:0 14px 30px -16px rgba(0,0,0,.9);color:#fff!important;transition:transform .25s,box-shadow .25s,border-color .25s,background .25s;animation:mfctBob 3.4s ease-in-out infinite;animation-delay:calc(var(--ci,0) * .35s)}.ins-tile.mfct .ins-tile__icon svg{width:30px!important;height:30px!important;color:#fff!important;fill:currentColor}.ins-tile.mfct .ins-tile__icon:hover{transform:translateY(-4px) scale(1.06);background:color-mix(in srgb,var(--cb,#8a5cff) 30%,transparent);border-color:color-mix(in srgb,var(--cb,#8a5cff) 70%,transparent);box-shadow:0 0 30px -4px var(--cb,#8a5cff)}.ins-tile.mfct .ins-control__button,.ins-tile.mfct .ins-control--button{background:linear-gradient(135deg,#ffd76a,#ff8a3c)!important;border:0!important;border-radius:16px!important;box-shadow:0 14px 30px -14px rgba(255,138,60,.95)!important;transition:transform .2s}.ins-tile.mfct .ins-control__button:hover{transform:translateY(-2px)}.ins-tile.mfct .ins-control__button *,.ins-tile.mfct .ins-control--button *{color:#1a1300!important;-webkit-text-fill-color:#1a1300!important;font-weight:800!important}.mfct-bg{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden}.mfct-bg span{position:absolute;top:0;left:var(--x);color:var(--cb);animation:mfiFall var(--d) linear infinite;animation-delay:var(--dl)}.mfct-bg span::before{content:\"\";position:absolute;left:50%;bottom:60%;width:2px;height:calc(var(--s) * 2.2);transform:translateX(-50%);border-radius:2px;background:linear-gradient(180deg,transparent,color-mix(in srgb,var(--cb) 50%,transparent) 70%,rgba(255,255,255,.55));opacity:var(--o)}.mfct-bg span::after{content:\"\";position:absolute;left:50%;bottom:50%;width:calc(var(--s) * .7);height:calc(var(--s) * 1.4);transform:translateX(-50%);background:linear-gradient(180deg,transparent,color-mix(in srgb,var(--cb) 35%,transparent));filter:blur(14px);opacity:var(--o)}.mfct-bg i{position:relative;z-index:1;display:grid;place-items:center;width:var(--s);height:var(--s);border-radius:28%;background:color-mix(in srgb,var(--cb) 22%,transparent);border:1px solid color-mix(in srgb,var(--cb) 50%,transparent);opacity:var(--o);box-shadow:0 0 24px -6px var(--cb);animation:mfiSway var(--w) ease-in-out infinite alternate}.mfct-bg i svg{width:56%;height:56%;fill:#fff;color:#fff}@keyframes mfctBob{50%{transform:translateY(-5px)}}@media (prefers-reduced-motion:reduce){.mfct-bg span,.mfct-bg i,.ins-tile.mfct .ins-tile__icon{animation:none!important}.mfct-bg span{transform:translate3d(0,var(--y),0)}}";
    P3CSS.textContent += ".ins-tile.mfct .ins-tile__description,.ins-tile.mfct .ins-tile__format{padding-left:0!important;padding-right:0!important;max-width:520px!important;width:100%!important;margin-left:auto!important;margin-right:auto!important}";
    P3CSS.textContent += "html .ins-tile--cta.mfcta .grid-layout-with-bleed{margin-top:0!important;margin-bottom:0!important;min-height:0!important}html .ins-tile--cta.mfcta .ins-tile__body-inner.ins-tile__body-inner{margin-top:28px!important;margin-bottom:28px!important}@media (max-width:768px){html .ins-tile--cta.mfcta .ins-tile__body-inner.ins-tile__body-inner{margin-top:18px!important;margin-bottom:18px!important}}";
    P3CSS.textContent += "html.mfcat-hh.mfst-pg .ec-store__category-page .ec-page-title{display:none!important}html.mfst-pg .ec-store__category-page .grid__description.mfcat-heroon{max-width:min(1080px,100%)!important;padding:2px!important;border-radius:32px;margin:8px auto 34px!important}html.mfst-pg .ec-store__category-page .grid__description.mfcat-heroon .grid__description-inner{display:none!important}#mfcat-hero{position:relative;display:grid;grid-template-columns:1.15fr 1fr;align-items:center;gap:20px;min-height:300px;padding:34px clamp(24px,4vw,52px);border-radius:30px;overflow:hidden;background:#0d0926;font-family:\"Clash Display\",system-ui,sans-serif;text-align:left}#mfcat-hero .au{position:absolute;inset:0;pointer-events:none;overflow:hidden}#mfcat-hero .au i{position:absolute;width:60%;aspect-ratio:1;border-radius:50%;filter:blur(60px);opacity:.55;animation:mfchDrift 14s ease-in-out infinite alternate}#mfcat-hero .au i:nth-child(1){left:-15%;top:-40%;background:#8a5cff}#mfcat-hero .au i:nth-child(2){right:-20%;top:-10%;background:#ff8a3c;opacity:.35;animation-duration:18s;animation-direction:alternate-reverse}#mfcat-hero .au i:nth-child(3){left:30%;bottom:-60%;background:#e826d6;opacity:.35;animation-duration:22s}#mfcat-hero .gr{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);background-size:44px 44px;-webkit-mask-image:radial-gradient(70% 80% at 70% 50%,#000,transparent);mask-image:radial-gradient(70% 80% at 70% 50%,#000,transparent);pointer-events:none}#mfcat-hero .tx{position:relative;z-index:2}#mfcat-hero .k{display:inline-flex;align-items:center;gap:8px;padding:7px 14px;border-radius:999px;background:rgba(255,215,106,.1);border:1px solid rgba(255,215,106,.42);color:#ffd76a;font-weight:700;font-size:12px;letter-spacing:.14em;text-transform:uppercase;animation:mfiUp .6s cubic-bezier(.2,.8,.2,1) both}#mfcat-hero .k i{width:8px;height:8px;border-radius:50%;background:#ffd76a;animation:mfsnDot 1.6s ease-out infinite}#mfcat-hero h2{margin:16px 0 0!important;font-size:clamp(34px,4.6vw,60px)!important;line-height:1!important;font-weight:800!important;letter-spacing:-.02em;color:#fff!important;-webkit-text-fill-color:#fff;text-wrap:balance}#mfcat-hero h2 .w{display:inline-block;animation:mfchWord .7s cubic-bezier(.2,.9,.3,1.2) both;animation-delay:calc(var(--n) * 90ms + .1s)}#mfcat-hero h2 .g{background:linear-gradient(90deg,#ffd76a,#ff8a3c);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent}#mfcat-hero .st{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px;animation:mfiUp .7s .35s cubic-bezier(.2,.8,.2,1) both}#mfcat-hero .st span{display:inline-flex;align-items:center;gap:6px;padding:8px 13px;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);color:rgba(255,255,255,.88);font-size:13.5px;font-weight:600}#mfcat-hero .st b{color:#ffd76a;font-weight:800}#mfcat-hero .fan{position:relative;z-index:2;height:250px}#mfcat-hero .fan .c{position:absolute;top:50%;left:50%;width:42%;max-width:190px;aspect-ratio:1;margin:-21% 0 0 -21%;border-radius:22px;overflow:hidden;background:#151036;border:1px solid rgba(255,255,255,.16);box-shadow:0 30px 60px -25px rgba(0,0,0,.95),0 0 40px -12px rgba(138,92,255,.7);animation:mfchIn .9s cubic-bezier(.2,.9,.3,1.2) both,mfchBob 5s ease-in-out infinite alternate}#mfcat-hero .fan .c img{width:100%;height:100%;object-fit:cover;display:block}#mfcat-hero .fan .c::after{content:\"\";position:absolute;top:0;bottom:0;width:45%;left:-70%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);transform:skewX(-18deg);animation:mfchShine 4.5s ease-in-out infinite;animation-delay:var(--sd)}#mfcat-hero .fan .c:nth-child(1){--r:-16deg;--x:-62%;--y:6%;--sd:.2s;z-index:1;animation-delay:.25s,0s}#mfcat-hero .fan .c:nth-child(2){--r:0deg;--x:0%;--y:-6%;--sd:1s;z-index:3;width:48%;max-width:220px;margin:-24% 0 0 -24%;animation-delay:.1s,.8s}#mfcat-hero .fan .c:nth-child(3){--r:16deg;--x:62%;--y:6%;--sd:1.8s;z-index:2;animation-delay:.4s,1.6s}#mfcat-hero .fan .c:only-child{width:60%;max-width:260px;margin:-30% 0 0 -30%;--x:0%;--r:-4deg}@keyframes mfchIn{from{opacity:0;transform:translate(0,40px) rotate(0) scale(.6)}to{opacity:1;transform:translate(var(--x),var(--y)) rotate(var(--r))}}@keyframes mfchBob{from{transform:translate(var(--x),var(--y)) rotate(var(--r))}to{transform:translate(var(--x),calc(var(--y) - 12px)) rotate(calc(var(--r) * .7))}}@keyframes mfchShine{0%,55%{left:-70%}100%{left:150%}}@keyframes mfchDrift{to{transform:translate(12%,10%) scale(1.15)}}@keyframes mfchWord{from{opacity:0;transform:translateY(28px) rotate(4deg)}}@media (max-width:768px){#mfcat-hero{grid-template-columns:1fr;text-align:center;padding:24px 18px 26px;gap:6px;min-height:0;border-radius:24px}html.mfst-pg .ec-store__category-page .grid__description.mfcat-heroon{border-radius:26px;margin:2px auto 24px!important}#mfcat-hero .fan{order:-1;height:170px}#mfcat-hero .fan .c{max-width:120px}#mfcat-hero .fan .c:nth-child(2){max-width:140px}#mfcat-hero .st{justify-content:center}#mfcat-hero .st span{font-size:12.5px;padding:7px 11px}}html.mfst-pg .ec-store__category-page .grid-category__card{position:relative;box-sizing:border-box;padding:10px!important;border-radius:24px!important;overflow:hidden;background:linear-gradient(165deg,rgba(40,31,96,.85),rgba(17,13,44,.95))!important;border:1px solid rgba(255,255,255,.12);box-shadow:0 24px 50px -28px rgba(0,0,0,.95);transition:transform .3s cubic-bezier(.2,.8,.2,1),border-color .3s,box-shadow .3s}html.mfst-pg .ec-store__category-page .grid-category__card::before{content:\"\";position:absolute;left:14%;right:14%;top:0;height:2px;background:linear-gradient(90deg,transparent,#8a5cff,#ffd76a,transparent);box-shadow:0 0 14px #8a5cff;z-index:3}@media (hover:hover){html.mfst-pg .ec-store__category-page .grid-category__card:hover{transform:translateY(-6px);border-color:rgba(255,215,106,.5);box-shadow:0 30px 60px -26px rgba(0,0,0,.95),0 0 40px -10px rgba(255,170,60,.55)}}html.mfst-pg .ec-store__category-page .grid-category__bg{background-color:#151036!important}html.mfst-pg .ec-store__category-page .grid-category__shadow{display:none!important}html.mfst-pg .ec-store__category-page .grid-category__image{display:block;border-radius:18px!important;overflow:hidden;background:#151036!important}html.mfst-pg .ec-store__category-page .grid-category__image img{transition:transform .5s cubic-bezier(.2,.8,.2,1)}@media (hover:hover){html.mfst-pg .ec-store__category-page .grid-category__card:hover .grid-category__image img{transform:scale(1.05)}}html.mfst-pg .ec-store__category-page .grid-category__title{padding:12px 6px 4px!important;text-decoration:none!important}html.mfst-pg .ec-store__category-page .grid-category__title-inner{color:#fff!important;-webkit-text-fill-color:#fff;font-weight:700!important;font-size:clamp(14px,1.5vw,18px)!important;line-height:1.2!important;text-align:center}html.mfst-pg .ec-store__category-page .grid-category__title::after{content:\"Shop now \u2192\";display:block;margin:10px auto 4px;width:max-content;padding:8px 16px;border-radius:12px;font:800 13px/1 \"Clash Display\",system-ui,sans-serif;color:#1a1300;background:linear-gradient(135deg,#ffd76a,#ff8a3c);box-shadow:0 8px 20px -10px rgba(255,138,60,.95)}html.mfst-pg .ec-store__category-page .grid-category__spacer{display:none!important}@media (prefers-reduced-motion:reduce){#mfcat-hero *,#mfcat-hero *::after{animation:none!important}.grid-category.mfroll{opacity:1}}";
    P3CSS.textContent += "#mfcat-hero.mfsn .k{background:rgba(255,215,106,.16)!important;border-color:rgba(255,215,106,.6)!important;color:#ffd76a!important}#mfcat-hero.mfsn .k i{animation:mfsnDot 1.6s ease-out infinite}#mfcat-hero .mfsn-sub{margin:4px 0 16px;max-width:460px;font-size:clamp(14px,1.5vw,16px);line-height:1.5;color:rgba(255,255,255,.72)!important;-webkit-text-fill-color:rgba(255,255,255,.72)}@media (max-width:768px){#mfcat-hero .mfsn-sub{margin-left:auto;margin-right:auto;text-align:center}}#mfcat-hero .mfsn-st{position:absolute;left:50%;top:58%;transform:translate(-50%,-50%) rotate(-8deg);display:inline-flex;align-items:center;gap:8px;white-space:nowrap;padding:10px 18px;border-radius:14px;background:linear-gradient(135deg,#ffd76a,#ff8a3c);color:#1a1300!important;-webkit-text-fill-color:#1a1300;font:800 clamp(14px,2vw,19px)/1 'Clash Display',system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;font-style:normal;box-shadow:0 18px 40px -12px rgba(255,138,60,.85),0 0 0 3px rgba(26,19,0,.35) inset;animation:mfsnSt 2.4s ease-in-out infinite;z-index:2}#mfcat-hero .mfsn-st i{width:8px;height:8px;border-radius:50%;background:#1a1300;animation:mfsnDot 1.6s ease-out infinite}@keyframes mfsnSt{0%,100%{transform:translate(-50%,-50%) rotate(-8deg) scale(1)}50%{transform:translate(-50%,-50%) rotate(-8deg) scale(1.06)}}@media (prefers-reduced-motion:reduce){#mfcat-hero .mfsn-st{animation:none}}";
    P3CSS.textContent += "html .ec-filters .form-control__button.form-control__button,html .ec-filters .form-control__button.form-control__button *,html .filters-sticky-bar .form-control__button.form-control__button,html .filters-sticky-bar .form-control__button.form-control__button *{color:#1a1300!important;-webkit-text-fill-color:#1a1300!important}";
    P3CSS.textContent += 'html body .ins-tile--footer{background:#07051a!important;border-top:1px solid rgba(255,255,255,.07)!important}html body .ins-tile--footer .section__container{margin-top:0!important;margin-bottom:0!important;padding-top:22px!important;padding-bottom:calc(76px + env(safe-area-inset-bottom))!important}html body .ins-tile--footer .ins-tile__copyright,html body .ins-tile--footer .ins-tile__copyright p{margin:0 0 12px!important;padding:0!important;text-align:center!important}html body .ins-tile--footer .ins-tile__copyright p{margin:0!important;font:700 13px/1.2 "Clash Display",system-ui,sans-serif!important;letter-spacing:.04em;background:linear-gradient(90deg,#fff 20%,#ffd76a 70%,#ff8a3c);-webkit-background-clip:text;background-clip:text;color:transparent!important;-webkit-text-fill-color:transparent!important}html body .ins-tile--footer .ins-tile__links{display:flex!important;flex-wrap:wrap!important;justify-content:center!important;gap:6px!important;margin:0 auto!important;padding:0!important;max-width:560px}html body .ins-tile--footer .ins-tile__link{margin:0!important;padding:6px 11px!important;border-radius:999px!important;background:rgba(255,255,255,.05)!important;border:1px solid rgba(255,255,255,.09)!important;font-size:11.5px!important;line-height:1.2!important;color:rgba(255,255,255,.68)!important;-webkit-text-fill-color:rgba(255,255,255,.68);text-decoration:none!important;transition:color .2s,border-color .2s}@media (hover:hover){html body .ins-tile--footer .ins-tile__link:hover{color:#ffd76a!important;-webkit-text-fill-color:#ffd76a;border-color:rgba(255,215,106,.4)!important}}html body .ins-tile--footer .ins-tile__made-with{display:none!important}@media (min-width:769px){html body .ins-tile--footer .section__container{padding-bottom:24px!important}}';
    P3CSS.textContent += 'html.mf-home .ins-tiles--main:has(>#tile-call-to-action-AufYQz){flex-direction:row!important;flex-wrap:wrap!important;align-items:stretch!important}html.mf-home .ins-tiles--main:has(>#tile-call-to-action-AufYQz)>*{flex:0 0 100%;max-width:100%;min-width:0}html.mf-home #tile-call-to-action-AufYQz,html.mf-home #tile-call-to-action-CVnYZx{flex:0 0 50%!important;max-width:50%!important;width:50%!important}html.mf-home :is(#tile-call-to-action-AufYQz,#tile-call-to-action-CVnYZx) .ins-tile__body-inner{height:calc(100% - 20px);box-sizing:border-box;display:flex!important;flex-direction:column;align-items:center;justify-content:center;padding:22px 14px 18px!important}html.mf-home #tile-call-to-action-AufYQz .ins-tile__body-inner{margin:10px 6px 10px 14px!important}html.mf-home #tile-call-to-action-CVnYZx .ins-tile__body-inner{margin:10px 14px 10px 6px!important}html.mf-home :is(#tile-call-to-action-AufYQz,#tile-call-to-action-CVnYZx) :is(.mfcta-ic,.mfchips){display:none!important}html.mf-home :is(#tile-call-to-action-AufYQz,#tile-call-to-action-CVnYZx) .ins-tile__title,html.mf-home :is(#tile-call-to-action-AufYQz,#tile-call-to-action-CVnYZx) .ins-tile__title *{font-size:clamp(17px,4.4vw,28px)!important;line-height:1.12!important;margin:0!important}html.mf-home :is(#tile-call-to-action-AufYQz,#tile-call-to-action-CVnYZx) .ins-tile__description{margin:8px 0 14px!important}html.mf-home :is(#tile-call-to-action-AufYQz,#tile-call-to-action-CVnYZx) .ins-tile__description *{font-size:clamp(11.5px,2.9vw,14px)!important;line-height:1.35!important;margin:0!important}html.mf-home :is(#tile-call-to-action-AufYQz,#tile-call-to-action-CVnYZx) .ins-tile__button{margin:auto 0 0!important;width:100%}html.mf-home :is(#tile-call-to-action-AufYQz,#tile-call-to-action-CVnYZx) .ins-tile__button a{min-width:0!important;width:100%!important;padding:0!important}html.mf-home :is(#tile-call-to-action-AufYQz,#tile-call-to-action-CVnYZx) .ins-tile__button :is(.ins-control__button,.ins-control__wrap,.ins-control__text){min-width:0!important;width:100%!important;height:auto!important;min-height:0!important;box-sizing:border-box}html.mf-home :is(#tile-call-to-action-AufYQz,#tile-call-to-action-CVnYZx) .ins-tile__button .ins-control__button{padding:11px 10px!important;border-radius:999px!important}html.mf-home :is(#tile-call-to-action-AufYQz,#tile-call-to-action-CVnYZx) .ins-tile__button .ins-control__text{padding:0!important;font-size:clamp(11.5px,3vw,15px)!important;line-height:1.2!important;white-space:normal!important;text-align:center}html.mf-home :is(#tile-call-to-action-AufYQz,#tile-call-to-action-CVnYZx) :is(.section__animation,.section__animation>div,.grid-layout-with-bleed,.grid-container-item.col-content){height:100%!important}html.mf-home :is(#tile-call-to-action-AufYQz,#tile-call-to-action-CVnYZx) .ins-tile__description:has(a){display:block!important;margin:auto 0 0!important;width:100%}html.mf-home :is(#tile-call-to-action-AufYQz,#tile-call-to-action-CVnYZx) .ins-tile__description a{display:block!important;width:100%!important;box-sizing:border-box;padding:11px 10px!important;border-radius:999px!important;background:linear-gradient(135deg,#ffd76a,#ff8a3c)!important;border:0!important;color:#1a1300!important;-webkit-text-fill-color:#1a1300;font:700 clamp(11.5px,3vw,15px)/1.2 "Clash Display",system-ui,sans-serif!important;text-align:center;text-decoration:none!important;box-shadow:0 10px 24px -12px rgba(255,138,60,.9)}html.mf-home :is(#tile-call-to-action-AufYQz,#tile-call-to-action-CVnYZx) .ins-tile__description a *{color:inherit!important;-webkit-text-fill-color:inherit;font:inherit!important}@media (max-width:600px){html.mf-home :is(#tile-call-to-action-AufYQz,#tile-call-to-action-CVnYZx) .ins-tile__description:not(:has(a)){display:none!important}html.mf-home :is(#tile-call-to-action-AufYQz,#tile-call-to-action-CVnYZx) .ins-tile__title{margin-bottom:14px!important}}html.mf-home #tile-location-jduRQw .section__container{margin-top:14px!important;margin-bottom:24px!important}html.mf-home #tile-location-jduRQw .section__content{padding:20px 16px!important;max-width:520px!important}html.mf-home #tile-location-jduRQw .ins-tile__title,html.mf-home #tile-location-jduRQw .ins-tile__title *{font-size:clamp(22px,5.5vw,30px)!important;line-height:1.1!important}html.mf-home #tile-location-jduRQw .ins-tile__description{margin-top:8px!important}html.mf-home #tile-location-jduRQw .ins-tile__description *{font-size:13px!important;line-height:1.4!important}html.mf-home #tile-location-jduRQw .ins-tile__row-inner{margin-top:10px!important;gap:6px!important;justify-content:center!important}html.mf-home #tile-location-jduRQw .ins-tile__icon{width:46px!important;height:46px!important;margin:4px!important}html.mf-home #tile-location-jduRQw .ins-tile__icon svg{width:22px!important;height:22px!important}html.mf-home #tile-location-jduRQw .ins-tile__button :is(.ins-control__button){padding:10px 18px!important;min-height:0!important}html.mf-home #tile-location-jduRQw .ins-tile__button .ins-control__text{padding:0 6px!important;font-size:14px!important}';
    P3CSS.textContent += 'html.mf-home :is(#tile-call-to-action-AufYQz,#tile-call-to-action-CVnYZx) .ins-tile__description a *{padding:0!important;margin:0!important;width:auto!important;min-width:0!important;max-width:none!important;height:auto!important;min-height:0!important;white-space:normal!important;background:none!important;border:0!important;box-shadow:none!important}';
    P3CSS.textContent += '.grid-product__label,.ins-tile__product-label,.ins-tile__product-item .ec-label,.ins-tile__product-card .ec-label,.product-details__label,.product-details .details-gallery .ec-label{display:none!important}';
    P3CSS.textContent += "html.mf-hid *,html.mf-hid *::before,html.mf-hid *::after{animation-play-state:paused!important}@media (max-width:768px){.mfi-tcard .section__content,.ins-tile.mfct .section__content,#mf-satc,#mf-rec,.InApp_satc-inner,html.mfst-prod .product-details__sidebar,.mfi-kick,#mfsoon .cd{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}#mfcat-hero .au i{filter:blur(40px);animation:none!important}}html.mf-home .ins-tiles--main>.ins-tile:nth-child(n+5):not(.ins-tile--footer):not(.ins-tile--header){content-visibility:auto;contain-intrinsic-size:auto 420px}";
    P3CSS.textContent += "#ecwid_body .mfdz-hero{position:relative!important;overflow:hidden!important;display:flex!important;align-items:center!important;gap:24px!important;padding:28px 32px!important;margin:0 0 18px!important;border-radius:24px!important;background:linear-gradient(135deg,#1b1442 0%,#120d2e 55%,#0d0a22 100%)!important;border:1px solid rgba(255,255,255,.09)!important;box-shadow:0 20px 50px -20px rgba(0,0,0,.7),inset 0 1px 0 rgba(255,255,255,.06)!important;color:#fff!important;text-align:left!important}#ecwid_body .mfdz-au{position:absolute!important;inset:-40%!important;background:radial-gradient(closest-side at 75% 45%,rgba(124,58,237,.45),transparent),radial-gradient(closest-side at 20% 85%,rgba(20,184,166,.25),transparent),radial-gradient(closest-side at 95% 0%,rgba(236,72,153,.25),transparent)!important;pointer-events:none!important;animation:mfdzAu 14s ease-in-out infinite alternate!important}@keyframes mfdzAu{to{transform:translate3d(-4%,3%,0) scale(1.06)}}#ecwid_body .mfdz-ht{position:relative!important;flex:1!important;min-width:0!important}#ecwid_body .mfdz-hero h3{margin:10px 0 6px!important;font-size:clamp(24px,3.2vw,38px)!important;line-height:1.05!important;font-weight:800!important;letter-spacing:-.02em!important;color:#fff!important;background:linear-gradient(90deg,#fff,#e9d5ff 60%,#fde68a)!important;-webkit-background-clip:text!important;background-clip:text!important;-webkit-text-fill-color:transparent!important}#ecwid_body .mfdz-hero p{margin:0 0 14px!important;color:rgba(255,255,255,.72)!important;font-size:15px!important;line-height:1.45!important}#ecwid_body .mfdz-k{display:inline-block!important;padding:5px 11px!important;border-radius:999px!important;font-size:11px!important;font-weight:700!important;letter-spacing:.12em!important;text-transform:uppercase!important;color:#5eead4!important;background:rgba(94,234,212,.1)!important;border:1px solid rgba(94,234,212,.25)!important}#ecwid_body .mfdz-ch{display:flex!important;flex-wrap:wrap!important;gap:8px!important}#ecwid_body .mfdz-ch span{font-size:12.5px!important;font-weight:600!important;padding:6px 10px!important;border-radius:10px!important;background:rgba(255,255,255,.06)!important;border:1px solid rgba(255,255,255,.08)!important;color:#fff!important}#ecwid_body .mfdz-hi{position:relative!important;flex:0 0 auto!important;width:170px!important;aspect-ratio:1!important;border-radius:22px!important;padding:6px!important;background:linear-gradient(140deg,#fbbf24,#ec4899 50%,#7c3aed)!important;box-shadow:0 0 40px rgba(167,139,250,.45)!important;transform:rotate(-4deg)!important}#ecwid_body .mfdz-hi img{width:100%!important;height:100%!important;object-fit:cover!important;border-radius:17px!important;display:block!important}#ecwid_body .mfdz-card{margin:4px 0 6px!important;padding:22px!important;border-radius:20px!important;background:linear-gradient(160deg,rgba(255,255,255,.06),rgba(255,255,255,.02))!important;border:1px solid rgba(255,255,255,.09)!important;color:#fff!important;text-align:left!important}#ecwid_body .mfdz-card h3{margin:0!important;color:#fff!important;font-weight:800!important;letter-spacing:-.01em!important}#ecwid_body .mfdz-h{font-size:22px!important;margin:12px 0 14px!important}#ecwid_body .mfdz-pill{display:inline-block!important;padding:6px 12px!important;border-radius:999px!important;font-size:12px!important;font-weight:800!important;letter-spacing:.06em!important;text-transform:uppercase!important;color:#1a1033!important;background:linear-gradient(90deg,#fde68a,#fbbf24)!important}#ecwid_body .mfdz-top{display:flex!important;align-items:center!important;gap:14px!important;margin-bottom:14px!important}#ecwid_body .mfdz-top img{width:64px!important;height:64px!important;border-radius:14px!important;object-fit:cover!important;box-shadow:0 0 24px rgba(167,139,250,.45)!important}#ecwid_body .mfdz-top h3{font-size:20px!important;margin-top:6px!important}#ecwid_body .mfdz-row{display:flex!important;gap:14px!important;align-items:flex-start!important;padding:13px 0!important;border-top:1px solid rgba(255,255,255,.07)!important}#ecwid_body .mfdz-n{flex:0 0 34px!important;height:34px!important;border-radius:11px!important;display:grid!important;place-items:center!important;font-size:15px!important;font-weight:800!important;color:#fff!important;background:linear-gradient(140deg,#7c3aed,#ec4899)!important;box-shadow:0 6px 18px -6px rgba(236,72,153,.6)!important}#ecwid_body .mfdz-row h4{margin:2px 0 4px!important;font-size:15.5px!important;font-weight:700!important;color:#fff!important}#ecwid_body .mfdz-row p{margin:0!important;font-size:14px!important;line-height:1.5!important;color:rgba(255,255,255,.7)!important}#ecwid_body .mfdz-row em{font-style:normal!important;color:#5eead4!important;font-weight:700!important}#ecwid_body .mfdz-big{display:flex!important;flex-wrap:wrap!important;align-items:baseline!important;gap:8px!important;margin-bottom:10px!important}#ecwid_body .mfdz-big b{line-height:1.25!important;padding-bottom:3px!important;font-size:34px!important;font-weight:800!important;background:linear-gradient(90deg,#fde68a,#fb923c)!important;-webkit-background-clip:text!important;background-clip:text!important;-webkit-text-fill-color:transparent!important}#ecwid_body .mfdz-big span{font-size:18px!important;font-weight:700!important}#ecwid_body .mfdz-big i{font-style:normal!important;color:#fbbf24!important;letter-spacing:2px!important;width:100%!important}#ecwid_body .mfdz-btn{display:inline-block!important;margin-top:12px!important;padding:11px 16px!important;border-radius:12px!important;font-weight:700!important;font-size:14px!important;color:#1a1033!important;background:linear-gradient(90deg,#fde68a,#fbbf24)!important;text-decoration:none!important}#ecwid_body .mfdz-ft{display:block!important;margin-top:14px!important;padding-top:12px!important;border-top:1px solid rgba(255,255,255,.07)!important;font-size:13px!important;color:rgba(255,255,255,.55)!important;text-decoration:none!important}#ecwid_body .mfdz-ft b{color:#fff!important}@media (max-width:640px){#ecwid_body .mfdz-hero{flex-direction:column-reverse!important;align-items:flex-start!important;padding:22px 20px!important;gap:16px!important}#ecwid_body .mfdz-hi{width:120px!important}#ecwid_body .mfdz-au{animation:none!important}#ecwid_body .mfdz-card{padding:18px!important}}@media (prefers-reduced-motion:reduce){#ecwid_body .mfdz-au{animation:none!important}}#ecwid_body .mfdz-top img,#ecwid_body .mfdz-hi img{position:static!important;margin:0!important;transform:none!important;max-width:none!important;opacity:1!important}#ecwid_body .mfdz-top img{flex:0 0 64px!important}#ecwid_body .mfdz-top>div{flex:1!important;min-width:0!important}";
    P3CSS.textContent += "@property --mfa{syntax:'<angle>';inherits:false;initial-value:0deg}#ecwid_body .mfg{position:relative!important;flex:0 0 auto!important;width:150px!important;aspect-ratio:1!important;isolation:isolate!important;animation:mfgF 6s ease-in-out infinite!important}#ecwid_body .mfg-lg{width:176px!important;rotate:-4deg!important}#ecwid_body .mfg-md{width:128px!important}#ecwid_body .mfg-b{position:absolute!important;left:4%!important;top:12%!important;width:92%!important;height:92%!important;object-fit:cover!important;border-radius:28px!important;filter:blur(26px) saturate(1.9) brightness(1.15)!important;opacity:.9!important;z-index:-1!important;transform:scale(1.15)!important;max-width:none!important;margin:0!important}#ecwid_body .mfg-r{position:absolute!important;inset:-4px!important;border-radius:26px!important;background:conic-gradient(from var(--mfa),#fbbf24,#ec4899,#7c3aed,#22d3ee,#fbbf24)!important;animation:mfgR 5s linear infinite!important}#ecwid_body .mfg-r::after{content:''!important;position:absolute!important;inset:-4px!important;border-radius:30px!important;background:inherit!important;filter:blur(14px)!important;opacity:.7!important}#ecwid_body .mfg-i{position:relative!important;width:100%!important;height:100%!important;object-fit:cover!important;border-radius:22px!important;display:block!important;box-shadow:0 12px 30px rgba(0,0,0,.55)!important;max-width:none!important;margin:0!important}#ecwid_body .mfg-s{position:absolute!important;inset:0!important;border-radius:22px!important;pointer-events:none!important;background:linear-gradient(115deg,transparent 38%,rgba(255,255,255,.28) 50%,transparent 62%)!important;background-size:260% 100%!important;animation:mfgS 5s ease-in-out infinite!important}@keyframes mfgR{to{--mfa:360deg}}@keyframes mfgF{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}@keyframes mfgS{0%{background-position:150% 0}55%,100%{background-position:-60% 0}}#ecwid_body .mfdz-incl-top{display:flex!important;align-items:center!important;gap:24px!important;margin:6px 0 20px!important;padding-left:4px!important}#ecwid_body .mfdz-incl-h{flex:1!important;min-width:0!important}#ecwid_body .mfdz-incl-h h3{font-size:22px!important;line-height:1.15!important;margin:8px 0 4px!important}#ecwid_body .mfdz-incl-h p{margin:0!important;color:rgba(255,255,255,.6)!important;font-size:13.5px!important}#ecwid_body .mfdz-grid{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(128px,1fr))!important;gap:10px!important;margin-bottom:10px!important}#ecwid_body .mfdz-grid-1{grid-template-columns:1fr!important}#ecwid_body .mfdz-it{position:relative!important;display:flex!important;flex-direction:column!important;align-items:center!important;text-align:center!important;gap:3px!important;padding:18px 10px 14px!important;border-radius:16px!important;background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.02))!important;border:1px solid rgba(255,255,255,.09)!important;overflow:hidden!important;--gl:rgba(167,139,250,.5)!important}#ecwid_body .mfdz-it::before{content:''!important;position:absolute!important;left:50%!important;top:-34px!important;width:140px!important;height:110px!important;transform:translateX(-50%)!important;background:radial-gradient(closest-side,var(--gl),transparent)!important;pointer-events:none!important}#ecwid_body .mfdz-it b{position:relative!important;font-size:22px!important;font-weight:800!important;line-height:1.25!important;padding-bottom:2px!important;background:linear-gradient(90deg,#fde68a,#fb923c)!important;-webkit-background-clip:text!important;background-clip:text!important;-webkit-text-fill-color:transparent!important}#ecwid_body .mfdz-it span{position:relative!important;font-size:12.5px!important;font-weight:600!important;color:rgba(255,255,255,.78)!important;line-height:1.3!important}#ecwid_body .mfdz-t-coins,#ecwid_body .mfdz-t-cards,#ecwid_body .mfdz-t-coc,#ecwid_body .mfdz-t-potm,#ecwid_body .mfdz-t-coll,#ecwid_body .mfdz-t-xr{--gl:rgba(251,191,36,.5)!important}#ecwid_body .mfdz-t-ltm{--gl:rgba(249,115,22,.55)!important}#ecwid_body .mfdz-t-packs{--gl:rgba(236,72,153,.5)!important}#ecwid_body .mfdz-t-untrade,#ecwid_body .mfdz-t-token{--gl:rgba(45,212,191,.5)!important}#ecwid_body .mfdz-t-bot,#ecwid_body .mfdz-t-xp{--gl:rgba(56,189,248,.5)!important}#ecwid_body .mfi{position:relative!important;display:grid!important;place-items:center!important;width:46px!important;height:46px!important;margin-bottom:8px!important;font-style:normal!important;font-weight:900!important;color:#fff!important;line-height:1!important}#ecwid_body .mfi-coin{border-radius:50%!important;background:radial-gradient(circle at 35% 30%,#fff3b0,#f5c542 38%,#a8730c 78%)!important;box-shadow:inset 0 0 0 3px #7a5208,inset 0 0 0 6px #f8d66d,0 0 18px rgba(251,191,36,.55)!important;color:#3b2a06!important;font-size:14px!important;font-style:italic!important}#ecwid_body .mfi-ltm{border-radius:50%!important;background:radial-gradient(circle at 35% 30%,#ffd28a,#f97316 45%,#9a3412)!important;box-shadow:inset 0 0 0 4px #fbbf24,0 0 18px rgba(249,115,22,.6)!important;color:#1f1300!important;font-size:22px!important;font-style:italic!important}#ecwid_body .mfi-pack{display:flex!important;align-items:center!important;justify-content:center!important;gap:0!important;letter-spacing:-.02em!important;width:34px!important;height:50px!important;border-radius:5px!important;background:linear-gradient(160deg,#1e1b4b,#be185d 55%,#0f172a)!important;box-shadow:inset 0 0 0 2px rgba(255,255,255,.25),0 0 18px rgba(236,72,153,.55)!important;font-size:13px!important;color:#7dd3fc!important;text-shadow:0 0 6px #38bdf8!important}#ecwid_body .mfi-pack sup{font-size:8px!important;vertical-align:top!important;line-height:1!important;margin-top:-2px!important;color:#7dd3fc!important}#ecwid_body .mfi-xr{background:linear-gradient(160deg,#fde047,#a16207)!important;color:#1a1033!important;text-shadow:none!important;font-size:11px!important;box-shadow:inset 0 0 0 2px rgba(255,255,255,.35),0 0 18px rgba(250,204,21,.5)!important}#ecwid_body .mfi-card{width:38px!important;height:50px!important;clip-path:polygon(50% 0,100% 9%,100% 84%,50% 100%,0 84%,0 9%)!important;background:linear-gradient(120deg,transparent 30%,rgba(255,255,255,.55) 42%,transparent 52%),linear-gradient(155deg,#fff7c2,#f2c94c 40%,#b8860b)!important;font-size:15px!important;color:#3b2a06!important}#ecwid_body .mfi-holo{background:linear-gradient(120deg,transparent 30%,rgba(255,255,255,.45) 42%,transparent 52%),linear-gradient(155deg,#67e8f9,#7c3aed 50%,#ec4899)!important}#ecwid_body .mfi-potm{background:linear-gradient(120deg,transparent 30%,rgba(255,255,255,.45) 42%,transparent 52%),linear-gradient(155deg,#fde68a,#92400e 55%,#1c1917)!important}#ecwid_body .mfi-bot{background:linear-gradient(120deg,transparent 30%,rgba(255,255,255,.45) 42%,transparent 52%),linear-gradient(155deg,#f1f5f9,#94a3b8 50%,#475569)!important;color:#0f172a!important}#ecwid_body .mfi-tok{border-radius:13px!important;background:linear-gradient(150deg,#7c3aed,#14b8a6)!important;font-size:16px!important;box-shadow:inset 0 0 0 2px rgba(255,255,255,.25),0 0 18px rgba(45,212,191,.5)!important}#ecwid_body .mfi-xp{background:linear-gradient(150deg,#0ea5e9,#1e3a8a)!important;box-shadow:inset 0 0 0 2px rgba(255,255,255,.25),0 0 18px rgba(56,189,248,.5)!important}#ecwid_body .mfi-tool{background:linear-gradient(150deg,#ec4899,#7c3aed)!important;box-shadow:inset 0 0 0 2px rgba(255,255,255,.25),0 0 18px rgba(236,72,153,.5)!important}#ecwid_body .mfi-coll{font-size:18px!important;font-style:normal!important}#ecwid_body .mfdz-chips{position:relative!important;display:flex!important;flex-wrap:wrap!important;justify-content:center!important;gap:6px!important;margin-top:10px!important}#ecwid_body .mfdz-chips em{font-style:normal!important;font-size:12px!important;font-weight:700!important;padding:5px 9px!important;border-radius:999px!important;background:rgba(255,255,255,.06)!important;border:1px solid rgba(255,255,255,.1)!important;color:rgba(255,255,255,.8)!important}#ecwid_body .mfdz-chips em.on{background:linear-gradient(90deg,#fde68a,#fbbf24)!important;color:#1a1033!important;border-color:transparent!important;box-shadow:0 0 14px rgba(251,191,36,.5)!important}#ecwid_body .mfdz-warn{margin:10px 0 4px!important;padding:10px 12px!important;border-radius:12px!important;background:rgba(239,68,68,.12)!important;border:1px solid rgba(239,68,68,.35)!important;color:#fecaca!important;font-size:13.5px!important;font-weight:600!important;line-height:1.4!important}#ecwid_body .mfdz-incl .mfdz-row:first-of-type{margin-top:6px!important}@media (max-width:640px){#ecwid_body .mfdz-incl-top{gap:18px!important}#ecwid_body .mfg-md{width:100px!important}#ecwid_body .mfg-lg{width:128px!important}#ecwid_body .mfdz-grid{grid-template-columns:repeat(2,1fr)!important}#ecwid_body .mfdz-grid-1{grid-template-columns:1fr!important}#ecwid_body .mfdz-it b{font-size:19px!important}#ecwid_body .mfdz-incl-h h3{font-size:19px!important}}@media (prefers-reduced-motion:reduce){#ecwid_body .mfg,#ecwid_body .mfg-r,#ecwid_body .mfg-s{animation:none!important}}";
    P3CSS.textContent += "#ecwid_body .mfdz-chips em[data-i]{cursor:pointer!important;transition:transform .15s,background .15s!important}#ecwid_body .mfdz-chips em[data-i]:not(.on):hover{transform:translateY(-1px)!important;background:rgba(255,255,255,.14)!important}";
    P3CSS.textContent += "#ecwid_body .mfdz-card img,#ecwid_body .mfdz-hero img{clip-path:none!important;margin:0!important;max-width:none!important}#ecwid_body .mfdz-card .mfg-i,#ecwid_body .mfdz-card .mfg-b{width:100%!important;height:100%!important}#ecwid_body .mfdz-card .mfg-b{width:92%!important;height:92%!important}";
    P3CSS.textContent += "#ecwid_body .mfi-art{position:relative!important;display:block!important;width:auto!important;height:58px!important;margin:0 auto 8px!important;font-style:normal!important}#ecwid_body .mfi-art img{display:block!important;height:58px!important;width:auto!important;max-width:72px!important;object-fit:contain!important;filter:drop-shadow(0 6px 14px rgba(0,0,0,.45)) drop-shadow(0 0 14px var(--gl))!important;animation:mfiBob 4s ease-in-out infinite!important;animation-delay:calc(var(--k,0) * -.7s)!important}@keyframes mfiBob{50%{transform:translateY(-3px)}}#ecwid_body .mfi-badge{position:absolute!important;right:-8px!important;bottom:-4px!important;min-width:20px!important;height:20px!important;padding:0 5px!important;border-radius:999px!important;display:grid!important;place-items:center!important;font:800 11px/1 sans-serif!important;font-style:normal!important;color:#1a1033!important;background:linear-gradient(90deg,#fde68a,#fbbf24)!important;box-shadow:0 0 10px rgba(251,191,36,.6)!important}#ecwid_body .mfi-sm{height:30px!important;margin:0!important;flex:0 0 34px!important;display:flex!important;align-items:center!important;justify-content:center!important}#ecwid_body .mfi-sm img{height:30px!important;max-width:34px!important;animation:none!important;filter:drop-shadow(0 0 8px rgba(167,139,250,.45))!important}#ecwid_body .mfi-sm .mfi-badge{display:none!important}#ecwid_body .mfdz-qs{margin:14px 0 2px!important;padding:12px 14px!important;border-radius:14px!important;background:rgba(0,0,0,.18)!important;border:1px solid rgba(255,255,255,.07)!important}#ecwid_body .mfdz-qs small{display:block!important;font-size:11px!important;font-weight:700!important;letter-spacing:.12em!important;text-transform:uppercase!important;color:rgba(255,255,255,.45)!important;margin-bottom:6px!important}#ecwid_body .mfdz-q{display:flex!important;align-items:center!important;gap:12px!important;padding:7px 0!important}#ecwid_body .mfdz-q+.mfdz-q{border-top:1px solid rgba(255,255,255,.06)!important}#ecwid_body .mfdz-q b{display:inline!important;font-size:13.5px!important;font-weight:700!important;color:#fff!important;margin-right:6px!important}#ecwid_body .mfdz-q span{font-size:13px!important;color:rgba(255,255,255,.66)!important;line-height:1.4!important}#ecwid_body .mfdz-incl .mfdz-warn{margin:12px 0 0!important}@media (max-width:640px){#ecwid_body .mfdz-hero{flex-direction:row!important;align-items:center!important;gap:14px!important;padding:16px!important;margin:0 0 12px!important;border-radius:20px!important}#ecwid_body .mfdz-hero .mfg-lg{width:78px!important;rotate:-3deg!important}#ecwid_body .mfdz-hero h3{font-size:19px!important;margin:6px 0 6px!important}#ecwid_body .mfdz-hero p{display:none!important}#ecwid_body .mfdz-hero .mfdz-k{font-size:9.5px!important;padding:4px 8px!important;letter-spacing:.1em!important}#ecwid_body .mfdz-ch{flex-wrap:nowrap!important;gap:5px!important;overflow:hidden!important}#ecwid_body .mfdz-ch span{font-size:10.5px!important;padding:4px 7px!important;border-radius:8px!important;white-space:nowrap!important}#ecwid_body .mfdz-ch span:nth-child(3){display:none!important}#ecwid_body .mfdz-incl-top{gap:14px!important;margin:2px 0 14px!important}#ecwid_body .mfg-md{width:76px!important}#ecwid_body .mfdz-incl-h h3{font-size:17px!important}#ecwid_body .mfdz-it{padding:14px 8px 12px!important}#ecwid_body .mfi-art,#ecwid_body .mfi-art img{height:48px!important}#ecwid_body .mfdz-it b{font-size:18px!important}}";
    document.head.appendChild(P3CSS);
    var DTAG = { 882694386: ['pop', '🔥 Most popular'], 882725313: ['val', '💎 Best value'] };
    var NAMESEL = '.ins-tile__title, .grid-category__title-inner, .grid-product__title-inner, .product-details__product-title, .ec-page-title, .ec-breadcrumbs, .ins-tile__product-title, .ins-tile__category-title, [class*=category-collection] [class*=title]';
    function tc(w) {
      if (/^(LTM|SBC|SBCS|POTM|FUT|TOTW|TOTS|XP|UK|EU|FC|II|III)$/.test(w.replace(/[^A-Z]/g, ''))) return w;
      if (/^MADFUT/.test(w)) return w.replace(/^MADFUT/, 'MadFut');
      return w.charAt(0) + w.slice(1).toLowerCase();
    }
    function names() {
      var els = document.querySelectorAll(NAMESEL);
      for (var i = 0; i < els.length; i++) {
        var el = els[i], tile = el.closest('.ins-tile'), up = tile && /^tile-(category-products|category-collection|call-to-action|image-text)/.test(tile.id) && el.classList.contains('ins-tile__title');
        var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n;
        while ((n = w.nextNode())) {
          var v = n.nodeValue, o = v;
          if (up && /[A-Z]{3}/.test(v) && v === v.toUpperCase()) v = v.replace(/[A-Za-z0-9]+/g, tc);
          v = v.replace(/\bMad[Ff](?:ut|UT)\b/g, 'MadFut').replace(/\bMADFUT\b(?=\s+[a-z0-9]*[a-z])/g, 'MadFut');
          if (v !== o) n.nodeValue = v;
        }
      }
    }
    function lowRev() {
      var els = document.querySelectorAll('[class*=rating]:not([data-p3r])');
      for (var i = 0; i < els.length; i++) { var e = els[i];
        if (e.parentElement && /rating/.test(e.parentElement.className || '')) continue;
        var m = (e.textContent || '').match(/\((\d+)\)|(\d+)\s+reviews?/i); if (!m) continue;
        e.setAttribute('data-p3r', '1'); if (+(m[1] || m[2]) < 5) e.classList.add('mf-lowrev'); }
    }
    function dealTags() {
      Object.keys(DTAG).forEach(function (id) { var d = DTAG[id];
        var hosts = [].slice.call(document.querySelectorAll('.grid-product--id-' + id + ' .grid-product__image'));
        [].forEach.call(document.querySelectorAll('a[href$="-p' + id + '"]'), function (a) { var c = a.closest('.ins-tile__product-card'); if (c) { var im = c.querySelector('[class*=product-image]') || c; hosts.push(im); } });
        hosts.forEach(function (h) { if (h.querySelector('.mf-dtag')) return; if (getComputedStyle(h).position === 'static') h.style.position = 'relative';
          var t = document.createElement('span'); t.className = 'mf-dtag ' + d[0]; t.textContent = d[1]; h.appendChild(t); });
      });
      var pp = document.querySelector('.ec-store__product-page'); if (!pp) return;
      var m = location.pathname.match(/-p(\d+)$/); var d = m && DTAG[m[1]]; var ti = pp.querySelector('.product-details__product-title');
      if (d && ti && !pp.querySelector('.mf-dtag-pp')) { var t = document.createElement('span'); t.className = 'mf-dtag mf-dtag-pp ' + d[0]; t.textContent = d[1]; ti.parentNode.insertBefore(t, ti); }
    }
    function bonus() {
      var pp = document.querySelector('.ec-store__product-page');
      var old = document.getElementById('mf-bonus'); if (!pp) { if (old) old.remove(); return; }
      var opt = [].slice.call(pp.querySelectorAll('.details-product-option--select')).filter(function (o) { var t = o.querySelector('.details-product-option__title'); return t && /super\s*savers/i.test(t.textContent); })[0];
      if (!opt) { if (old) old.remove(); return; }
      var sel = opt.querySelector('select'); if (!sel) return;
      opt.classList.add('mf-bonus-src');
      var real = [].slice.call(sel.options).filter(function (o) { return o.value && !/please choose/i.test(o.text); });
      var no = real.filter(function (o) { return /no\s*thanks/i.test(o.text); })[0];
      if (no && (!sel.value || /please choose/i.test(sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text : '')) && !opt._p3d) {
        opt._p3d = 1; sel.value = no.value; sel.dispatchEvent(new Event('change', { bubbles: true })); sel.dispatchEvent(new Event('input', { bubbles: true }));
      }
      if (!old || old.previousElementSibling !== opt) {
        if (old) old.remove();
        old = document.createElement('div'); old.id = 'mf-bonus';
        var h = '<p class="t">Add a bonus <small>(optional)</small></p><div class="g">';
        real.forEach(function (o) { var t = o.text, p = (t.match(/\(\+?([^)]+)\)\s*$/) || [])[1] || '', nm = t.replace(/\s*\([^)]*\)\s*$/, '');
          var isNo = /no\s*thanks/i.test(t);
          h += '<button type="button" class="' + (isNo ? 'no' : '') + '" data-v="' + o.value.replace(/"/g, '&quot;') + '">' + (isNo ? 'No thanks' : '<span>' + nm + '</span>' + (p ? '<b>+' + p.replace(/^\+/, '') + '</b>' : '')) + '</button>'; });
        old.innerHTML = h + '</div>';
        old.addEventListener('click', function (e) { var b = e.target.closest('button[data-v]'); if (!b) return; sel.value = b.getAttribute('data-v'); sel.dispatchEvent(new Event('change', { bubbles: true })); sel.dispatchEvent(new Event('input', { bubbles: true })); sync(); });
        opt.parentNode.insertBefore(old, opt.nextSibling);
      }
      function sync() { [].forEach.call(old.querySelectorAll('button[data-v]'), function (b) { b.classList.toggle('on', b.getAttribute('data-v') === sel.value); }); }
      sync();
    }
    function prodInfo() {
      var pp = document.querySelector('.ec-store__product-page');
      if (pp) { var ds = pp.querySelectorAll('.mfdc details:not([data-p3o])');
        for (var i = 0; i < ds.length; i++) { ds[i].setAttribute('data-p3o', '1'); var sm = ds[i].querySelector('summary'); if (sm && /included/i.test(sm.textContent)) ds[i].open = true; } }
      var tr = document.getElementById('mf-trust'), how = document.getElementById('mf-how');
      if (!tr) { if (how) how.remove(); return; }
      if (how && how.previousElementSibling === tr) return;
      if (how) how.remove();
      how = document.createElement('div'); how.id = 'mf-how';
      how.innerHTML = '<p class="h">How delivery works</p><ol>' +
        '<li><i>1</i><span><b>Check out securely</b>Apple Pay, Google Pay or card.</span></li>' +
        '<li><i>2</i><span><b>Choose how we reach you</b>Discord, Instagram, WhatsApp, Telegram or Messenger.</span></li>' +
        '<li><i>3</i><span><b>Get it in MadFut</b>Delivered to your account the same day.</span></li></ol>';
      tr.parentNode.insertBefore(how, tr.nextSibling);
    }
    function codesMore() {
      var bks = document.querySelectorAll('.mfc-bk:not([data-p3])');
      for (var i = 0; i < bks.length; i++) { var bk = bks[i]; bk.setAttribute('data-p3', '1');
        var cs = bk.querySelectorAll('.mfc-chip'); if (cs.length <= 3) continue;
        for (var k = 2; k < cs.length; k++) cs[k].classList.add('mf-x');
        var mb = document.createElement('button'); mb.type = 'button'; mb.className = 'mf-more'; mb.textContent = 'Show ' + (cs.length - 2) + ' more';
        mb.addEventListener('click', function (e) { e.stopPropagation(); var p = this.parentNode; [].forEach.call(p.querySelectorAll('.mf-x'), function (c) { c.classList.remove('mf-x'); }); this.remove(); });
        bk.appendChild(mb); }
    }
    function cartBits() {
      var de = document.documentElement, em = document.querySelector('.ec-cart--empty');
      de.classList.toggle('mf-cartempty', !!em);
      var box = document.getElementById('mf-cerec');
      if (!em) { if (box) box.remove(); return; }
      if (box && em.contains(box)) return;
      if (box) box.remove();
      box = document.createElement('div'); box.id = 'mf-cerec';
      box.innerHTML = '<p class="h">Popular right now</p><div class="ls"></div><a class="all" href="/#tile-category-products-bXWrrN">See all Christmas deals →</a>';
      var ls = box.querySelector('.ls');
      [REC.deals[5], REC.deals[3], REC.bundles[0]].forEach(function (pid) {
        var a = document.createElement('a'); a.href = '/products/p-p' + pid;
        a.innerHTML = '<span class="ph"></span><span class="nm">Loading…</span><span class="go">View</span>'; ls.appendChild(a);
        recMeta(pid, function (o) { if (!o.n) { a.remove(); return; } a.querySelector('.nm').textContent = o.n; if (o.i) { var im = new Image(); im.alt = ''; im.loading = 'lazy'; im.src = o.i; a.querySelector('.ph').appendChild(im); } });
        a.addEventListener('click', function (e) { if (window.Ecwid && Ecwid.openPage) { e.preventDefault(); Ecwid.openPage('product', { id: pid }); } });
      });
      em.appendChild(box);
    }
    var SB = null;
    function srchPos() {
      /* sits inside the header (not floating), so the header never jumps: next to the menu icon on phones, before the bag/account icons on bigger screens */
      if (!SB) return;
      if (document.documentElement.classList.contains('mfc-on')) { if (SB.classList.contains('on')) SB.classList.remove('on'); return; }
      var mob = innerWidth <= 768, host = document.querySelector(mob ? '.ins-header__left' : '.ins-header__icons');
      if (!host) { if (SB.classList.contains('on')) SB.classList.remove('on'); return; }
      if (mob) { var bg = host.querySelector('.ins-header__icon--burger'); if (SB.parentNode !== host || (bg && SB.previousElementSibling !== bg)) host.insertBefore(SB, bg ? bg.nextSibling : null); }
      else if (SB.parentNode !== host || host.firstElementChild !== SB) host.insertBefore(SB, host.firstChild);
      if (SB.style.left) SB.style.left = ''; if (SB.style.top) SB.style.top = '';
      if (!SB.classList.contains('st')) SB.classList.add('st'); if (!SB.classList.contains('on')) SB.classList.add('on'); if (SB.classList.contains('off')) SB.classList.remove('off');
    }
    function srch() {
      if (!SB) { SB = document.createElement('button'); SB.type = 'button'; SB.id = 'mf-srch'; SB.setAttribute('aria-label', 'Search products');
        SB.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>';
        SB.addEventListener('click', function () { if (window.Ecwid && Ecwid.openPage) Ecwid.openPage('search'); else location.href = '/products/search';
          setTimeout(function () { var i = document.querySelector('.ec-store__search-page input[type=search], .ec-store__search-page input, .ec-search input'); if (i) i.focus(); }, 900); });
        document.body.appendChild(SB);
        var q = 0; var f = function () { if (q) return; q = requestAnimationFrame(function () { q = 0; srchPos(); }); };
        addEventListener('resize', f); }
      srchPos();
    }
    function a11y() { var mq = document.getElementById('mfh-mq'); if (mq && !mq._p3) { mq._p3 = 1; mq.setAttribute('role', 'img'); for (var i = 0; i < mq.children.length; i++) mq.children[i].setAttribute('aria-hidden', 'true'); } }

    function lum(c) { var m = c.match(/[\d.]+/g); if (!m) return 1; if (/oklch/.test(c)) return +m[0] > 1 ? +m[0] / 100 : +m[0]; if (m.length > 3 && +m[3] < .2) return 1; return (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255; }
    function darkText() {
      if (!document.documentElement.classList.contains('mfc-on')) return;
      var root = document.querySelector('.ec-cart'); if (!root) return;
      var els = root.querySelectorAll('div,span,p,label,b,strong,h1,h2,h3,h4,h5,li,small,em,a');
      for (var i = 0; i < els.length; i++) { var e = els[i];
        if (e.classList.contains('mf-lt') || e.closest('button,.form-control__button,.mfc-uo button,.mfc-dc,.mfc-sticky,iframe,.mf-dtag,#mf-cerec .go,.ec-cart--empty .form-control__button')) continue;
        if (e.tagName === 'DIV' && !e.classList.contains('mf-dkbg') && !e.classList.contains('mfc-dc-in')) {
          var bcs = getComputedStyle(e), w = e.offsetWidth, h = e.offsetHeight, bm = bcs.backgroundColor.match(/[\d.]+/g);
          var bright = bm && (bm.length < 4 || +bm[3] > .6) && lum(bcs.backgroundColor) > .85;
          if (bright && w > 260 && h > 30 && !e.querySelector('iframe') ) e.classList.add('mf-dkbg');
          else if (bright && w > 260 && h <= 4) e.classList.add('mf-dkln');
          ['Top', 'Bottom'].forEach(function (sd) { if (parseFloat(bcs['border' + sd + 'Width']) > 0 && w > 260 && lum(bcs['border' + sd + 'Color']) > .85 && !/,\s*0?\.[0-3]\d*\)/.test(bcs['border' + sd + 'Color'])) e.classList.add('mf-dkbd'); });
        }
        var has = false; for (var k = 0; k < e.childNodes.length; k++) { var n = e.childNodes[k]; if (n.nodeType === 3 && n.nodeValue.trim()) { has = true; break; } }
        if (!has) continue;
        var cs = getComputedStyle(e); if (lum(cs.color) < .45) { e.classList.add('mf-lt'); if (/muted|count|hint|description/.test(e.className + ' ' + (e.parentElement ? e.parentElement.className : ''))) e.classList.add('mf-mut'); }
      }
    }

    var SOON = {
      '/mfminigames': { ac: '#e826d6', logo: 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@197e2ca/menu/mf27.png', img: 'games.png', a: 'MadFut 27', b: 'Mini-Games', sub: 'Brand-new MadFut 27 mini-games are on the way. Play, climb the leaderboard and win coins, packs and more.',
        cards: [['🧩', 'Daily challenges', 'A fresh puzzle every day, built around MadFut 27 cards and players.'], ['🏆', 'Win real prizes', 'Top players win coins, packs and store credit, delivered to your account.'], ['📈', 'Leaderboards', 'See how you rank against the community, every week.']] },
      '/evolutions': { ac: '#22d3ee', img: 'evo.png', a: 'MadFut 27', b: 'Evolutions', sub: 'Our Evolutions hub is getting a full rebuild for MadFut 27: the best cards for every Evo, explained in seconds.',
        cards: [['⚡', 'Best cards per Evo', 'The top picks for each new Evolution, ranked by how far they upgrade.'], ['📋', 'Requirements, simply', 'Every requirement and upgrade path in one clear card.'], ['🔄', 'Updated every drop', 'New Evolutions added as soon as they land in the game.']] }
    };
    function soon() {
      var d = SOON[location.pathname.replace(/\/+$/, '').toLowerCase()];
      var de = document.documentElement;
      de.classList.toggle('mfsoon-pg', !!d);
      var ex = document.getElementById('mfsoon');
      if (!d) { if (ex) ex.remove(); return; }
      var tiles = [].slice.call(document.querySelectorAll('.ins-tile')).filter(function (t) { return !/ins-tile--(header|footer)/.test(t.className); });
      if (!tiles.length) return;
      var host = tiles[0];
      tiles.forEach(function (t, i) { t.classList.toggle('mfsoon-host', i === 0); t.classList.toggle('mfsoon-hide', i > 0); });
      if (ex && host.contains(ex) && ex.getAttribute('data-p') === location.pathname) return;
      if (ex) ex.remove();
      var C = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@7ff3632/menu/';
      var el = document.createElement('section'); el.id = 'mfsoon'; el.setAttribute('data-p', location.pathname); el.style.setProperty('--sa', d.ac);
      el.innerHTML = '<div class="in">' + (d.logo ? '<div class="lg"><img alt="MadFut 27" src="' + d.logo + '"></div>' : '<div class="orb"><img alt="" src="' + C + d.img + '"></div>') +
        '<span class="pill"><i></i>Coming soon</span>' +
        '<h1>' + d.a + ' <span>' + d.b + '</span></h1>' +
        '<p class="sub">' + d.sub + '</p>' +
        '<div class="cards">' + d.cards.map(function (c) { return '<div class="cd"><b><em>' + c[0] + '</em>' + c[1] + '</b><p>' + c[2] + '</p></div>'; }).join('') + '</div>' +
        '<div class="bt"><a class="p" href="/sbcsolutions">See SBC Solutions →</a><a class="s" href="/MadFutCodes">Get free codes</a></div>' +
        '<p class="note">Launching soon. Keep an eye on our TikTok and Instagram for the drop.</p></div>';
      host.appendChild(el);
    }

    var SATC = null, satcQ = 0;
    function satcParts() {
      var pp = document.querySelector('.ec-store__product-page');
      var btn = pp && pp.querySelector('.details-product-purchase__add-to-bag .form-control__button, .details-product-purchase__add-to-bag button');
      return { pp: pp, btn: btn };
    }
    function satcPos() {
      satcQ = 0; if (!SATC) return;
      var de = document.documentElement, p = satcParts();
      var on = !!(p.btn && p.btn.offsetWidth && de.classList.contains('mfst-prod') && !de.classList.contains('mf-freepg') && !de.classList.contains('mfm-open'));
      if (on) { var r = p.btn.getBoundingClientRect(); on = r.bottom < 0 || r.top > window.innerHeight - 20; }
      SATC.classList.toggle('on', on); de.classList.toggle('mf-satc-on', on);
    }
    function satcGo() {
      var p = satcParts(); if (!p.btn) return;
      var need = [].slice.call(p.pp.querySelectorAll('.details-product-option')).filter(function (o) {
        if (!o.querySelector('.marker-required, [class*=required]')) return false;
        var sel = o.querySelector('select'); if (sel) { var t = sel.options[sel.selectedIndex]; return !sel.value || (t && /please choose/i.test(t.text)); }
        var ins = o.querySelectorAll('input[type=radio],input[type=checkbox]'); if (ins.length) return ![].some.call(ins, function (i) { return i.checked; });
        var tx = o.querySelector('input[type=text],textarea'); return tx ? !tx.value.trim() : false;
      })[0];
      if (need) { need.scrollIntoView({ behavior: 'smooth', block: 'center' }); need.classList.remove('mf-satc-flash'); void need.offsetWidth; need.classList.add('mf-satc-flash'); var f = need.querySelector('select,input,textarea'); if (f) setTimeout(function () { try { f.focus({ preventScroll: true }); } catch (e) {} }, 500); return; }
      p.btn.click();
      var b = SATC.querySelector('button'); b.classList.add('ok'); b.textContent = 'Added ✓';
      setTimeout(function () { b.classList.remove('ok'); b.textContent = 'Add to Bag'; }, 1600);
    }
    function satc() {
      var de = document.documentElement;
      if (!de.classList.contains('mfst-prod')) { if (SATC) { SATC.classList.remove('on'); de.classList.remove('mf-satc-on'); } return; }
      if (!SATC) {
        SATC = document.createElement('div'); SATC.id = 'mf-satc'; SATC.setAttribute('role', 'region'); SATC.setAttribute('aria-label', 'Quick add to bag');
        SATC.innerHTML = '<div class="in"><span class="im"></span><span class="tx"><b class="nm"></b><span class="pr"></span></span><button type="button">Add to Bag</button></div>';
        SATC.querySelector('button').addEventListener('click', satcGo);
        document.body.appendChild(SATC);
        var f = function () { if (!satcQ) satcQ = requestAnimationFrame(satcPos); };
        addEventListener('scroll', f, { passive: true }); addEventListener('resize', f);
      }
      var p = satcParts();
      if (p.pp) {
        var nm = p.pp.querySelector('.product-details__product-title'), pr = p.pp.querySelector('.details-product-price__value'), im = p.pp.querySelector('.details-gallery img, .product-details__gallery img, [class*=gallery] img');
        var n = nm ? nm.textContent.trim() : '', pt = pr ? pr.textContent.trim() : '';
        var a = SATC.querySelector('.nm'), b = SATC.querySelector('.pr'), c = SATC.querySelector('.im');
        if (a.textContent !== n) a.textContent = n;
        if (b.textContent !== pt) b.textContent = pt;
        var og = document.querySelector('meta[property="og:image"]'); var src = (im && (im.currentSrc || im.src)) || (og && og.content) || '';
        if (src && c.getAttribute('data-s') !== src) { c.setAttribute('data-s', src); c.innerHTML = '<img alt="">'; c.firstChild.src = src; }
      }
      satcPos();
    }

    var MFI = { '/howthisworks': 'Step by step', '/deliveryreturns': 'Same-day delivery', '/loyaltysystem': 'MadFut Rewards' };
    var MFI_IDS = [882694386, 882725310, 882694385, 882725313, 882830267, 882830266, 882694384, 882831511, 882725346, 882694382];
    function infoBg() {
      if (document.getElementById('mfi-bg')) return;
      var b = document.createElement('div'); b.id = 'mfi-bg'; b.setAttribute('aria-hidden', 'true');
      var sm = innerWidth < 700, n = sm ? 7 : 11;
      for (var i = 0; i < n; i++) {
        var sp = document.createElement('span'), sz = Math.round((sm ? 54 : 70) + Math.random() * (sm ? 34 : 56)), d = 26 + Math.random() * 22;
        sp.style.setProperty('--x', (4 + (i * 92 / n) + Math.random() * (60 / n)).toFixed(1) + '%');
        sp.style.setProperty('--s', sz + 'px'); sp.style.setProperty('--d', d.toFixed(1) + 's');
        sp.style.setProperty('--dl', (-Math.random() * d).toFixed(1) + 's'); sp.style.setProperty('--w', (4 + Math.random() * 4).toFixed(1) + 's');
        sp.style.setProperty('--o', (.16 + Math.random() * .16).toFixed(2)); sp.style.setProperty('--y', Math.round(Math.random() * 90) + 'vh');
        var im = document.createElement('img'); im.alt = ''; im.src = LOGO; sp.appendChild(im); b.appendChild(sp);
        (function (img, pid) { recMeta(pid, function (o) { if (o && o.i) img.src = o.i; }); })(im, MFI_IDS[i % MFI_IDS.length]);
      }
      document.body.insertBefore(b, document.body.firstChild);
    }
    function info() {
      var key = location.pathname.replace(/\/+$/, '').toLowerCase(), kick = MFI[key], de = document.documentElement;
      de.classList.toggle('mfinfo-pg', !!kick);
      if (!kick) { var o = document.getElementById('mfi-bg'); if (o) o.remove(); return; }
      infoBg();
      var tiles = [].slice.call(document.querySelectorAll('.ins-tile')).filter(function (t) { return !/ins-tile--(header|footer)/.test(t.className); });
      tiles.forEach(function (t, i) {
        t.classList.toggle('mfi-hero', i === 0); t.classList.toggle('mfi-tcard', i > 0);
        var ti = t.querySelector('.ins-tile__title'); t.classList.toggle('mfi-step', !!(ti && /^\s*\d+\./.test(ti.textContent)));
        if (i === 0) { var c = t.querySelector('.section__content'); if (c && !c.querySelector('.mfi-kick')) { var k = document.createElement('span'); k.className = 'mfi-kick'; k.innerHTML = '<i></i>' + kick; c.insertBefore(k, c.firstChild); } }
        if (i > 0 && !t.getAttribute('data-mfi')) {
          t.setAttribute('data-mfi', '1');
          var els = t.querySelectorAll('.section__content div, .section__content li, .section__content article');
          for (var j = 0; j < els.length; j++) { var e = els[j]; if (e.offsetWidth < 120) continue; var bc = getComputedStyle(e).backgroundColor, m = bc.match(/[\d.]+/g); if (m && (m.length < 4 || +m[3] > .5) && lum(bc) > .7) e.classList.add('mfi-sub'); }
        }
      });
    }

    function shFade() {
      var r = document.querySelector('#mfsh .rw'); if (!r) return;
      var up = function () { var x = r.scrollLeft, m = r.scrollWidth - r.clientWidth; r.classList.toggle('mf-st', x > 6); r.classList.toggle('mf-end', x >= m - 6); };
      if (!r._mfFade) { r._mfFade = 1; r.addEventListener('scroll', up, { passive: true }); addEventListener('resize', up); }
      up();
    }

    var ROLL_IO = null, rollBatch = 0, rollT = 0;
    function roll() {
      var on = !!document.querySelector('.ec-store__category-page, .ec-store__search-page');
      if (!on || !('IntersectionObserver' in window) || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
      if (!ROLL_IO) ROLL_IO = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          var c = e.target; ROLL_IO.unobserve(c);
          clearTimeout(rollT); rollT = setTimeout(function () { rollBatch = 0; }, 350);
          c.style.setProperty('--ri', rollBatch++ % 8); c.classList.add('mfroll-in');
          setTimeout(function () { c.classList.remove('mfroll', 'mfroll-in'); c.style.removeProperty('--ri'); c.classList.add('mfroll-done'); }, 760 + (+c.style.getPropertyValue('--ri') || 0) * 80);
        });
      }, { threshold: 0.15 });
      var cards = document.querySelectorAll('.ec-store__category-page .grid-product:not(.mfroll):not(.mfroll-done), .ec-store__search-page .grid-product:not(.mfroll):not(.mfroll-done), .ec-store__category-page .grid-category:not(.mfroll):not(.mfroll-done)');
      for (var i = 0; i < cards.length; i++) { cards[i].classList.add('mfroll'); ROLL_IO.observe(cards[i]); }
    }
    function catBan() {
      var d = document.querySelector('.ec-store__category-page .grid__description');
      if (d && d.querySelector('img') && !d.classList.contains('mfcat-ban')) d.classList.add('mfcat-ban');
    }
    function contactTile() {
      var t = [].slice.call(document.querySelectorAll('.ins-tile--location')).filter(function (x) { return x.querySelector('.ins-tile__icon svg'); })[0];
      if (!t) return;
      if (!t.classList.contains('mfct')) t.classList.add('mfct');
      var icons = [].slice.call(t.querySelectorAll('.ins-tile__icon')).filter(function (a) { return a.offsetWidth || a.querySelector('svg'); });
      var brand = function (a) { var h = (a.getAttribute('href') || '') + ' ' + (a.getAttribute('aria-label') || '') + ' ' + (a.title || ''); return /discord/i.test(h) ? '#5865f2' : /wa\.me|whatsapp/i.test(h) ? '#25d366' : /instagram/i.test(h) ? '#e1306c' : /tiktok/i.test(h) ? '#22d3ee' : /youtu/i.test(h) ? '#ff3b3b' : /twitter|x\.com/i.test(h) ? '#8a5cff' : '#8a5cff'; };
      icons.forEach(function (a, i) { a.style.setProperty('--ci', i); a.style.setProperty('--cb', brand(a)); });
      if (t.querySelector('.mfct-bg')) return;
      var svgs = icons.filter(function (a) { return a.offsetWidth; }).map(function (a) { return { s: a.querySelector('svg').outerHTML, c: brand(a) }; });
      if (!svgs.length) return;
      var b = document.createElement('div'); b.className = 'mfct-bg'; b.setAttribute('aria-hidden', 'true');
      var sm = innerWidth < 700, n = sm ? 9 : 14;
      for (var i = 0; i < n; i++) {
        var g = svgs[i % svgs.length], sp = document.createElement('span'), sz = Math.round((sm ? 34 : 40) + Math.random() * (sm ? 22 : 34)), d = 14 + Math.random() * 12;
        sp.style.setProperty('--x', (2 + (i * 94 / n) + Math.random() * (50 / n)).toFixed(1) + '%'); sp.style.setProperty('--s', sz + 'px');
        sp.style.setProperty('--d', d.toFixed(1) + 's'); sp.style.setProperty('--dl', (-Math.random() * d).toFixed(1) + 's');
        sp.style.setProperty('--w', (3 + Math.random() * 3).toFixed(1) + 's'); sp.style.setProperty('--o', (.22 + Math.random() * .2).toFixed(2));
        sp.style.setProperty('--y', Math.round(Math.random() * 80) + '%'); sp.style.setProperty('--cb', g.c);
        sp.innerHTML = '<i>' + g.s + '</i>'; b.appendChild(sp);
      }
      t.insertBefore(b, t.firstChild);
    }

    function catHero() {
      var de = document.documentElement, cp = document.querySelector('.ec-store__category-page');
      var d = cp && cp.querySelector('.grid__description');
      var nmEl = cp && cp.querySelector('.page-title__name');
      if (!d || !nmEl) { de.classList.toggle('mfcat-hh', false); return; }
      var name = nmEl.textContent.trim(), id = (cp.className.match(/category-page--(\d+)/) || [])[1] || name;
      var pics = [].slice.call(cp.querySelectorAll('.grid-product__image, .grid-category__image')).map(function (w) { return w.querySelector('img'); }).filter(Boolean).map(function (i) { return i.currentSrc || i.src; }).filter(function (u) { return /^https?:/.test(u || ''); });
      var uniq = []; pics.forEach(function (p) { if (uniq.indexOf(p) < 0) uniq.push(p); }); pics = uniq.slice(0, 3);
      if (!pics.length) { var bi = d.querySelector('.grid__description-inner img'); if (bi) pics = [bi.currentSrc || bi.src]; }
      var nP = cp.querySelectorAll('.grid-product:not(.mf-freehide)').length, nC = cp.querySelectorAll('.grid-category').length;
      var sig = id + '|' + pics.join(',') + '|' + nP + '|' + nC + '|s2';
      var h = document.getElementById('mfcat-hero');
      if (h && d.contains(h) && h.getAttribute('data-s') === sig) return;
      if (h) h.remove();
      d.classList.add('mfcat-ban', 'mfcat-heroon'); de.classList.add('mfcat-hh');
      var ws = name.split(/\s+/), html = ws.map(function (w, i) { return '<span class="w' + (i >= Math.max(1, ws.length - 1) ? ' g' : '') + '" style="--n:' + i + '">' + w.replace(/</g, '&lt;') + '</span>'; }).join(' ');
      var stat = nP ? '<span><b>' + nP + '</b> ' + (nP === 1 ? 'item' : 'items') + '</span>' : nC ? '<span><b>' + nC + '</b> collections</span>' : '';
      /* categories that are not open yet: "Coming soon" hero */
      var soonC = /^(176165593)$/.test(id) || /^other fut games$/i.test(name);
      h = document.createElement('div'); h.id = 'mfcat-hero'; h.setAttribute('data-s', sig);
      h.innerHTML = '<div class="au"><i></i><i></i><i></i></div><div class="gr"></div>' +
        '<div class="tx"><span class="k"><i></i>' + (soonC ? 'Coming soon' : 'MadFut 27 Store') + '</span><h2>' + html + '</h2>' +
        (soonC ? '<p class="mfsn-sub">New FUT games are on the way to the store. Follow us on TikTok and Instagram so you catch the drop first.</p><div class="st"><span>🚀 Dropping soon</span><span>⚡ Same-day delivery</span></div>'
          : '<div class="st">' + stat + '<span>⚡ Same-day delivery</span><span>🔒 Secure checkout</span></div>') + '</div>' +
        '<div class="fan">' + pics.map(function (p) { return '<span class="c"><img alt="" src="' + p.replace(/"/g, '&quot;') + '">' + (soonC ? '<em class="mfsn-st"><i></i>Coming soon</em>' : '') + '</span>'; }).join('') + '</div>';
      if (soonC) h.classList.add('mfsn');
      d.appendChild(h);
    }
    /* ---- Product description art (replaces banner + accordion images) ---- */
    function dEsc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function dRow(n, h, p) { return '<div class="mfdz-row"><b class="mfdz-n">' + n + '</b><div><h4>' + h + '</h4><p>' + p + '</p></div></div>'; }
    function dFoot() { return '<a class="mfdz-ft" href="mailto:contact@madfutshop.com">Questions? <b>contact@madfutshop.com</b></a>'; }
    function dGlow(src, cls) { var s = dEsc(src); return '<div class="mfg ' + (cls || '') + '"><img class="mfg-b" alt="" aria-hidden="true" loading="lazy" decoding="async" src="' + s + '"><i class="mfg-r"></i><img class="mfg-i" alt="" loading="lazy" decoding="async" src="' + s + '"><i class="mfg-s"></i></div>'; }
    /* exact contents read from the original "What's included" artwork */
    var MFINC = (function () {
      function X(p, c, l, co, u) { var a = [['packs', p], ['cards', c], ['ltm', l]]; if (co) a.push(['coins', co]); if (u) a.push(['untrade', u]); return a; }
      function S(n, co, extra) { var a = [['coc', n], ['coins', co], ['bot', n], ['packs', n]]; return extra ? a.concat(extra) : a; }
      var U = 'Unlimited';
      return {
        '882831511': [['untrade', 'x100']], '882830266': [['coins', '20M']], '882830267': [['packs', 'x2,000']], '882830265': [['coc', 'x2,000']],
        '882725313': X(U, U, U, U, U), '882694387': X(U, U, U, '50M', '200'), '882682445': X(U, '4,000', '6M', '25M', '150'),
        '882694386': X('3,000', '3,000', '5M', '20M', '100'), '882694385': X('1,500', '1,500', '1.5M', '15M', '50'),
        '882725310': X('1,000', '1,000', '1M', '10M', '25'), '882694384': X('700', '700', '700K', '7M', '10'),
        '882694382': X('500', '500', '500K', '5M'), '882694381': X('200', '200', '200K'),
        '869044325': S('2,500', '2.5M'), '869044324': S('1,200', '1.2M'), '869029452': S('800', '800K'), '869054770': S('400', '400K'),
        '869029450': S('200', '200K'), '869029449': S('100', '100K'), '869029440': S('50', '50K'), '869054768': S('25', '25K'),
        '869054883': S('100', '1M', [['ltm', '1K'], ['xr', '50']]), '869044467': S('250', '2.5M', [['ltm', '10K'], ['xr', '100']]),
        '882725345': [['untrade', U], ['coll', U, '100% Collection']], '882725346': [['cards', U], ['coins', U]],
        '882725344': [['ltm', U], ['token', U]], '882682457': [['bot', U], ['packs', U]],
        '882682455': [['cards', U], ['coll', U, '100% Collection']], '882682456': [['token', U], ['coins', U]],
        '882725342': [['packs', U], ['coins', U]], '882694393': [['packs', U], ['cards', U]],
        '882682453': [['coins', U], ['untrade', U]], '882725341': [['bot', U], ['ltm', U]]
      };
    })();
    var MFLBL = { packs: 'Packs', cards: 'Cards', ltm: 'LTM Points', coins: 'Coins', untrade: 'Untradeable Cards', coc: 'Cards Of Your Choice', bot: 'Bot Trades', xr: 'x15 Random Special Packs', token: 'Ultimate Tokens', coll: 'Collection', xp: 'XP Levels', potm: 'World POTM Cards', tool: '' };
    function dType(s) {
      s = String(s);
      if (/coin/i.test(s)) return 'coins'; if (/LTM/i.test(s)) return 'ltm'; if (/bot trade/i.test(s)) return 'bot';
      if (/untradeable/i.test(s)) return 'untrade'; if (/token/i.test(s)) return 'token';
      if (/collection/i.test(s)) return 'coll'; if (/XP|level/i.test(s)) return 'xp'; if (/POTM/i.test(s) && /card/i.test(s)) return 'potm';
      if (/pack/i.test(s)) return 'packs'; if (/choice/i.test(s)) return 'coc'; if (/card/i.test(s)) return 'cards'; return 'tool';
    }
    var ART = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@aae940b/';
    function dArt(t, lbl) {
      var l = String(lbl || ''), rt = (l.match(/(\d{2})\+/) || [])[1];
      if (t === 'packs') return rt && /^(91|92|94)$/.test(rt) ? 'fall/p' + rt + '.webp' : /random/i.test(l) ? 'fall/x7.webp' : 'hero/pack.webp';
      if (t === 'cards') { if (/OTW/i.test(l)) return 'card-otw.webp'; if (/Hero/i.test(l)) return 'card-hero.webp'; if (/Icon/i.test(l)) return 'fall/icon.webp'; if (/Silver/i.test(l)) return 'fall/silver.webp'; if (/Bronze/i.test(l)) return 'fall/bronze.webp'; return 'fall/goldc.webp'; }
      return { coins: 'fall/coins.webp', ltm: 'fall/ltm.webp', xr: 'fall/x7.webp', coc: 'fall/icon.webp', untrade: 'fall/flash.webp', potm: 'card-potm.webp', bot: 'fall/silver.webp', token: 'menu/mf27.png', coll: 'fall/tots.webp', xp: 'hero/mf.webp', tool: 'hero/mf.webp' }[t] || 'hero/mf.webp';
    }
    function dIcon(t, lbl, sm) {
      var b = t === 'bot' ? '<em class="mfi-badge">⇄</em>' : t === 'xr' ? '<em class="mfi-badge">x15</em>' : t === 'coc' ? '<em class="mfi-badge">✓</em>' : '';
      return '<i class="mfi-art' + (sm ? ' mfi-sm' : '') + '"><img alt="" loading="lazy" decoding="async" src="' + ART + dArt(t, lbl) + '">' + b + '</i>';
    }
    function dTile(t, amt, lbl, extra) { return '<div class="mfdz-it mfdz-t-' + t + '">' + dIcon(t, lbl) + '<b>' + dEsc(amt) + '</b><span>' + dEsc(lbl || MFLBL[t] || '') + '</span>' + (extra || '') + '</div>'; }
    function dItems(id, name, sec) {
      if (MFINC[id]) return MFINC[id].map(function (a) { return { t: a[0], a: a[1], l: a[2] }; });
      var n = name.replace(/^MadFut 27\s*/i, '').replace(/^MadFut\s*/i, '').trim(), m;
      /* text list inside the section (e.g. World POTM deals) */
      if (sec && !(sec.closest('details') || sec).querySelector('section img')) {
        var cl = (sec.closest('details') || sec).cloneNode(true);
        cl.querySelectorAll('.mfdz-card,summary').forEach(function (e) { e.remove(); });
        cl.querySelectorAll('br').forEach(function (b) { b.replaceWith('\n'); });
        cl.querySelectorAll('p,div,li,h1,h2,h3,h4,h5,span').forEach(function (b) { b.appendChild(document.createTextNode('\n')); });
        var lines = (cl.textContent || '').split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean), out = [];
        lines.forEach(function (l) { var k = l.replace(/[.!]+$/, '').match(/^(x?[\d][\d.,]*[KM]?|Unlimited)\s+(?:MadFut\s+(?:27\s+)?)?(.+)$/i); if (k) out.push({ t: dType(k[2]), a: /^unlimited$/i.test(k[1]) ? 'Unlimited' : k[1].replace(/^X/, 'x'), l: k[2] }); });
        if (out.length) return out;
      }
      if ((m = n.match(/x\s?([\d,]+)\s+(?:MadFut\s+)?Season Pass/i))) { var v = parseInt(m[1].replace(/,/g, ''), 10); return [{ t: 'coc', a: m[1] }, { t: 'coins', a: (v >= 1000 ? (v / 1000) + 'M' : v + 'K') }, { t: 'bot', a: m[1] }, { t: 'packs', a: m[1] }]; }
      if (/Ultimate Tokens/i.test(n)) return [{ t: 'token', a: 'x999' }];
      if (/100% Collection/i.test(n)) return [{ t: 'coll', a: '100%', l: 'Collection complete' }];
      if ((m = n.match(/^Unlimited\s+(.+)$/i))) return [{ t: dType(m[1]), a: 'Unlimited', l: m[1].replace(/^MadFut\s+(27\s+)?/i, '') }];
      if ((m = n.match(/^([\d][\d.,]*[KM]?)\s+(Coins|LTM Points|Cards Of Your Choice)/i))) return [{ t: dType(m[2]), a: m[1] }];
      if ((m = n.match(/^x\s?([\d,]+)\s+Bot Trades/i))) return [{ t: 'bot', a: 'x' + m[1] }];
      if ((m = n.match(/^(.+?)\s+(\d{2})\s+World POTM Card/i))) return [{ t: 'potm', a: '1×', l: m[1] + ' ' + m[2] + ' World POTM' }];
      if (/Ad-Blocker/i.test(n)) return [{ t: 'tool', a: 'Ad-Blocker', l: 'Blocks the ads in MadFut 27' }];
      if (/Auto-Clicker/i.test(n)) return [{ t: 'tool', a: 'Auto-Clicker', l: 'Get thousands of cards right away' }];
      return [{ t: dType(n), a: '', l: n, opt: 1 }];
    }
    function dOptMod() {
      var mods = document.querySelectorAll('.ec-store__product-page .product-details-module');
      for (var i = 0; i < mods.length; i++) { var t = (mods[i].querySelector('.product-details-module__title') || {}).textContent || ''; if (/how many|what xp level|in total/i.test(t) && !/per pack/i.test(t)) return mods[i]; }
      return null;
    }
    function dOptVals(mod) {
      var vals = [], cur = '';
      var sel = mod.querySelector('select');
      if (sel) { [].forEach.call(sel.options, function (o, i) { if (i === 0 && /choose/i.test(o.text)) return; vals.push(o.text); }); if (sel.selectedIndex > 0) cur = sel.options[sel.selectedIndex].text; }
      else mod.querySelectorAll('input[type=radio]').forEach(function (r) { var lb = r.closest('label') || (r.id && document.querySelector('label[for="' + r.id + '"]')); var tx = lb ? lb.textContent.trim() : r.value; vals.push(tx); if (r.checked) cur = tx; });
      function clean(s) { return s.replace(/\s*\(\+?[^)]*\)\s*$/, '').replace(/^\+\s*/, '').replace(/[.!]+$/, '').trim(); }
      return { vals: vals.map(clean).filter(Boolean), cur: clean(cur) };
    }
    function dOptPick(i) {
      var mod = dOptMod(); if (!mod) return;
      var sel = mod.querySelector('select');
      if (sel) { var off = sel.options[0] && /choose/i.test(sel.options[0].text) ? 1 : 0; sel.selectedIndex = i + off; sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true })); return; }
      var rs = mod.querySelectorAll('input[type=radio]'); if (rs[i]) rs[i].click();
    }
    function dAmt(s) { if (/^unlimited/i.test(s)) return 'Unlimited'; var m = s.match(/^(x?[\d][\d.,]*[KM]?|Level \d+)/i); return m ? m[1] : s; }
    function dQ(t, h, p) { return '<div class="mfdz-q">' + dIcon(t, '', 1) + '<div><b>' + h + '</b><span>' + p + '</span></div></div>'; }
    function dFaq(types, name) {
      var h = '', has = function (t) { return types.indexOf(t) > -1; };
      if (/POTM/i.test(name)) h += '<div class="mfdz-warn">⚠ Needs a backup &amp; restore of your MadFut account.</div>';
      if (has('coins')) h += dQ('coins', 'Coins', 'We trade you cards to quick-sell for coins.');
      if (has('untrade')) h += dQ('untrade', 'Untradeables', 'Added straight to your club.');
      if (has('coc')) h += dQ('coc', 'Cards of choice', 'You pick the players you want.');
      else if (has('packs') || has('xr') || has('cards')) h += dQ('cards', 'Cards', 'Tradeable cards, traded to you by our team.');
      h += dQ('ltm', 'Loyalty', '£1 spent = 1 loyalty point.');
      return '<div class="mfdz-qs"><small>Good to know</small>' + h + '</div>';
    }
    function dIncl(id, title, pimg, sec) {
      var items = dItems(id, title, sec), types = items.map(function (x) { return x.t; });
      var tiles = items.map(function (x) { return x.opt ? '<div class="mfdz-it mfdz-it-opt mfdz-t-' + x.t + '">' + dIcon(x.t, x.l) + '<b class="mfdz-oa">Pick your amount</b><span>' + dEsc(x.l) + '</span><div class="mfdz-chips"></div></div>' : dTile(x.t, x.a, x.l); }).join('');
      var cnt = items.length > 1 ? items.length + ' items in this bundle' : items[0] && items[0].opt ? 'Pick how many you want below' : 'Included in this product';
      return '<div class="mfdz-incl-top">' + dGlow(pimg, 'mfg-md') + '<div class="mfdz-incl-h"><span class="mfdz-k">What’s included</span><h3>' + dEsc(title) + '</h3><p>' + cnt + '</p></div></div>' +
        '<div class="mfdz-grid' + (items.length === 1 ? ' mfdz-grid-1' : '') + '">' + tiles + '</div>' + dFaq(types, title);
    }
    function dOptSync(card) {
      var box = card.querySelector('.mfdz-it-opt'); if (!box) return;
      var mod = dOptMod(); if (!mod) { box.querySelector('.mfdz-oa').textContent = 'Choose above'; return; }
      var o = dOptVals(mod), key = o.vals.join('|') + '#' + o.cur;
      if (box.dataset.k === key) return; box.dataset.k = key;
      box.querySelector('.mfdz-oa').textContent = o.cur ? dAmt(o.cur) : 'Pick your amount';
      box.querySelector('.mfdz-chips').innerHTML = o.vals.map(function (v, i) { var a = dAmt(v); return '<em role="button" tabindex="0" data-i="' + i + '"' + (o.cur && v === o.cur ? ' class="on"' : '') + '>' + dEsc(a) + '</em>'; }).join('');
      if (!box.dataset.ck) { box.dataset.ck = '1'; box.addEventListener('click', function (e) { var em = e.target.closest('em[data-i]'); if (!em) return; dOptPick(+em.dataset.i); setTimeout(function () { dOptSync(card); }, 150); }); }
    }
    var BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
    function dKill(el) { (el.tagName === 'IMG' ? [el] : [].slice.call(el.querySelectorAll('img'))).forEach(function (im) { if (im.dataset.mfsrc || im.closest('.mfdz-card,.mfdz-hero')) return; im.dataset.mfsrc = im.getAttribute('src') || ''; im.removeAttribute('srcset'); im.setAttribute('src', BLANK); }); }
    function descArt() {
      var d = document.querySelector('.ec-store__product-page .product-details__product-description');
      if (!d) return;
      var title = ((document.querySelector('.product-details__product-title') || {}).textContent || 'MadFut 27').trim();
      var idm = location.pathname.match(/-p(\d+)/), id = idm ? idm[1] : '';
      var gi = document.querySelector('img.details-gallery__photoswipe-index-0') || document.querySelector('.details-gallery__picture');
      var og = document.querySelector('meta[property="og:image"]');
      var pimg = gi ? (gi.currentSrc || gi.src) : (og && og.content) || LOGO;
      if (d.dataset.mfdzId && d.dataset.mfdzId !== id) { d.querySelectorAll('.mfdz-hero,.mfdz-card,[data-mfdz-new]').forEach(function (e) { e.remove(); }); d.querySelectorAll('[data-mfdz]').forEach(function (e) { delete e.dataset.mfdz; e.style.display = ''; }); d.querySelectorAll('img[data-mfsrc]').forEach(function (im) { im.setAttribute('src', im.dataset.mfsrc); delete im.dataset.mfsrc; }); }
      d.dataset.mfdzId = id;
      /* top banner */
      var first = d.querySelector('img');
      if (first && !d.querySelector('.mfdz-hero') && !first.closest('details') && !first.dataset.mfdz && first.naturalWidth && first.naturalWidth / first.naturalHeight > 2.4) {
        first.dataset.mfdz = '1';
        var h = document.createElement('div');
        h.className = 'mfdz-hero';
        h.innerHTML = '<i class="mfdz-au"></i><div class="mfdz-ht"><span class="mfdz-k">MadFut 27 · Digital item</span><h3>' + dEsc(title) + '</h3><p>Delivered in-game, fast and safe. Everything you need to know is below.</p><div class="mfdz-ch"><span>⚡ Same-day delivery</span><span>🔒 100% safe</span><span>★ 43,500+ orders</span></div></div>' + dGlow(pimg, 'mfg-lg');
        first.style.display = 'none';
        first.parentNode.insertBefore(h, first);
        dKill(first);
      }
      /* accordion panels */
      d.querySelectorAll('details').forEach(function (dt) {
        var s = (dt.querySelector('summary') || {}).textContent || '';
        if (dt.dataset.mfdz) { if (/Included/i.test(s)) { var c0 = dt.querySelector('.mfdz-card'); if (c0) dOptSync(c0); } return; }
        var sec = dt.querySelector('section');
        if (!sec) return;
        var im = sec.querySelector('img');
        var html = '';
        if (/Included/i.test(s)) {
          html = dIncl(id, title, pimg, sec);
        } else if (!im) return;
        else if (/Details/i.test(s)) {
          html = '<span class="mfdz-pill">Every £1 spent = 1 loyalty point</span><h3 class="mfdz-h">Why buy this?</h3>' +
            dRow('1', 'Complete your collections', 'There are over 20,000 cards to collect in MadFut 27, and these will help you massively.') +
            dRow('2', 'Build the squad of your dreams', 'Our products help you build the best team possible.') +
            dRow('3', 'Finish tough SBCs', 'Complete challenging SBCs that need a lot of cards. We are here to help you.');
        } else if (/Delivery/i.test(s)) {
          html = '<span class="mfdz-pill">Safe & simple delivery</span><h3 class="mfdz-h">How your order arrives</h3>' +
            dRow('1', 'When you order', 'Once you place your order, it takes no more than <em>5–10 minutes</em> to claim.') +
            dRow('2', 'Our digital delivery', 'Easy steps to follow. Our system makes sure your order arrives in-game without delay.') +
            dRow('3', 'Your satisfaction', 'Not satisfied for a valid reason? We will replace or swap your products for you.');
        } else if (/Trust/i.test(s)) {
          html = '<div class="mfdz-big"><b>43,500+</b><span>orders delivered</span><i>★★★★★</i></div>' +
            dRow('⚡', 'Same-day delivery', 'Orders are claimed within minutes and delivered the same day.') +
            dRow('🔒', '100% safe & secure', 'Digital, in-game delivery with checkout you can trust.') +
            dRow('💬', 'Real reviews', 'Scroll down to read what other players say about this product.');
        } else if (/Reward/i.test(s)) {
          html = '<span class="mfdz-pill">Every £1 spent = 1 loyalty point</span><h3 class="mfdz-h">Our loyalty system</h3>' +
            dRow('1', 'Collect points', 'Every order earns loyalty points automatically.') +
            dRow('2', 'Claim rewards', 'Once you have enough points, claim packs, discounts, cards and more.') +
            '<a class="mfdz-btn" href="/LoyaltySystem">See the loyalty system →</a>';
        } else return;
        dt.dataset.mfdz = '1';
        var c = document.createElement('div');
        c.className = 'mfdz-card' + (/Included/i.test(s) ? ' mfdz-incl' : '');
        c.innerHTML = html + dFoot();
        /* keep the card inside the panel's own <section> (iOS Safari only shows slotted section content) */
        var host = null, kids = dt.children;
        for (var q = 0; q < kids.length; q++) if (kids[q].tagName === 'SECTION') { host = kids[q]; break; }
        var sm = dt.querySelector('summary');
        if (!host) { host = document.createElement('section'); dt.insertBefore(host, sm ? sm.nextSibling : dt.firstChild); host.dataset.mfdzNew = '1'; }
        function hideKids(par, keep) {
          [].slice.call(par.childNodes).forEach(function (ch) {
            if (ch === keep) return;
            if (ch.nodeType === 3) { if (!ch.textContent.trim()) return; var w = document.createElement('span'); ch.parentNode.insertBefore(w, ch); w.appendChild(ch); ch = w; }
            if (ch.nodeType === 1 && ch.tagName !== 'SUMMARY' && !ch.classList.contains('mfdz-card')) { ch.dataset.mfdz = '1'; ch.style.display = 'none'; dKill(ch); }
          });
        }
        hideKids(dt, host);
        hideKids(host, null);
        host.insertBefore(c, host.firstChild);
        if (/Included/i.test(s)) dOptSync(c);
      });
    }
    function p3() { [soon, info, srch, a11y, names, lowRev, dealTags, codesMore, cartBits, darkText, satc, shFade, catBan, catHero, roll, contactTile, descArt].forEach(function (f) { try { f(); } catch (e) { if (window.console) console.error('mf p3 ' + f.name, e); } }); }
    function tick() { try { var on = stOn(); var de = document.documentElement; de.classList.toggle('mfst-pg', on); de.classList.toggle('mfst-search', on && !!document.querySelector('.ec-store__search-page')); bg(on); fixFooter(); freeHide(); prodBits(); descBits(); codesBits(); revFix(); reveal(); ctaAll(); sbcDuo(); recBits(); if (document.querySelector('[id^=tile-category-products]')) rowGlow(); var wy = document.querySelector('#mfwy .sk'); if (wy && wy.offsetHeight) wy.style.setProperty('--h', (wy.offsetHeight + 60) + 'px'); } catch (e) {} }
    function tick2() { tick(); p3(); }
    var mfDirty = true, mfLast = 0, mfPath = '';
    try { new MutationObserver(function () { mfDirty = true; }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
    function mfHome() { document.documentElement.classList.toggle('mf-home', location.pathname === '/' || location.pathname === ''); }
    mfHome(); tick2(); mfLast = Date.now();
    setInterval(function () { if (document.hidden) return; var n = Date.now(); if (mfDirty || n - mfLast > 3000 || location.pathname !== mfPath) { mfDirty = false; mfLast = n; mfPath = location.pathname; mfHome(); tick2(); } }, 450);
    document.addEventListener('visibilitychange', function () { document.documentElement.classList.toggle('mf-hid', document.hidden); });
  })();
  var lastPath = location.pathname;
  setInterval(function () { if (location.pathname !== lastPath) { lastPath = location.pathname; boot(); setTimeout(acStart, 600); if (!homeOn()) { if (HOME_OBS) { HOME_OBS.disconnect(); HOME_OBS = null; } if (HOME_SEC && HOME_SEC.parentNode) HOME_SEC.remove(); if (WHY_OBS) { WHY_OBS.disconnect(); WHY_OBS = null; } if (WHY_SEC && WHY_SEC.parentNode) WHY_SEC.remove(); } if (homeOn()) setTimeout(homeStart, 800); } else if (onPage() && document.getElementById('mfs-sbc') && !document.getElementById('mfsx')) boot(); }, 700);
})();

})(window.__mfSI || setInterval);
} catch (e) { if (window.console) console.error("mf sbc.js", e); }
/* ==== stats.js ==== */
try {
(function (setInterval) {
/* MadFutShop all-time stats v1 - Codes page (/MadFutCodes) and SBC page (/sbcsolutions)
   Same look as the pack opener's "Our Statistics". Counts never reset.
   Counter: countapi.mileshilliard.com (same one the "Worked for you?" votes use).
   Each device counts a thing once (a visit once a day, a code copy once per code, an SBC view once per session),
   so one person tapping over and over can't pump the numbers. */
(function () {
  if (window.__mfStats) return; window.__mfStats = 1;
  var API = 'https://countapi.mileshilliard.com/api/v1/', P = 'madfutshop_st_';
  var CDN = 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@f0c111f/';
  var POLL = 12000, SLOW = 90000;

  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function day() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function key(k) { k = String(k); return k.charAt(0) === '!' ? k.slice(1).replace(/[^A-Za-z0-9_-]/g, '') : P + k.replace(/[^A-Za-z0-9_-]/g, ''); }
  /* the counter drops requests sent all at once, so they go out a few at a time (counts one at a time) */
  var Q = [], running = 0, hitOn = 0, MAXRUN = 3;
  function req(op, k, cb) { Q.push([op, k, cb]); pump(); }
  function pump() {
    while (running < MAXRUN && Q.length && !hitOn) {
      var j = Q[0], h = j[0] === 'hit'; if (h && running > 0) break;
      Q.shift(); running++; if (h) hitOn = 1;
      send(j[0], j[1], (function (cb, h) { return function (v) { running--; if (h) hitOn = 0; setTimeout(pump, 60); cb && cb(v); }; })(j[2], h));
    }
  }
  function send(op, k, cb) {
    var done = false, ac = window.AbortController ? new AbortController() : null;
    var t = setTimeout(function () { if (!done) { done = true; if (ac) ac.abort(); cb && cb(null); } }, 8000);
    try {
      fetch(API + op + '/' + key(k), { cache: 'no-store', signal: ac ? ac.signal : undefined })
        .then(function (r) { return r.status === 404 ? { value: 0 } : (r.ok ? r.json() : null); })
        .then(function (d) { if (done) return; done = true; clearTimeout(t); cb && cb(d && typeof d.value === 'number' ? d.value : null); },
              function () { if (done) return; done = true; clearTimeout(t); cb && cb(null); });
    } catch (e) { done = true; clearTimeout(t); cb && cb(null); }
  }
  /* hit a counter, at most once per device (or per session / per day) */
  function once(store, flag, k, cb) { if (store(flag)) return; store(flag, '1'); req('hit', k, cb); }

  var CSS = [
    '.mfst{--mute:rgba(255,255,255,.62);font-family:"Clash Display",system-ui,sans-serif;color:#fff;text-align:left;width:100%;max-width:980px;margin:22px auto 0;position:relative;z-index:2}',
    '.mfst *{box-sizing:border-box}',
    '.mfst .hd{display:flex;align-items:center;justify-content:center;gap:8px;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--mute);margin:0 0 12px}',
    '.mfst .ldot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#2bff88;box-shadow:0 0 10px #2bff88;animation:mfstPulse 1.6s ease-in-out infinite;flex:none}',
    '.mfst .ost{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:10px}',
    '.mfst .os{border:1px solid rgba(255,255,255,.12);background:linear-gradient(rgba(255,255,255,.08),rgba(255,255,255,.02));border-radius:18px;padding:16px 14px;display:grid;grid-template-columns:1fr auto;align-items:center;gap:10px;position:relative;overflow:hidden;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}',
    '.mfst .os::before{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,.07) 50%,transparent 60%);background-size:250% 100%;animation:mfstSheen 6s ease-in-out infinite;pointer-events:none}',
    '.mfst .os-t{display:grid;gap:4px;min-width:0;position:relative;z-index:1}',
    '.mfst .os-t>b{font:700 clamp(24px,3vw,34px)/1 "Clash Display",system-ui,sans-serif;background:linear-gradient(90deg,#ffcc4d,#fff3c4);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;font-variant-numeric:tabular-nums}',
    '.mfst .os small{color:var(--mute);font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase}',
    '.mfst .os.wide{grid-column:span 2}',
    '.mfst .os.wide [data-k] b{display:block;font:700 20px/1.2 "Clash Display",system-ui,sans-serif;color:#fff;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.mfst .os.wide [data-k] small{display:block;text-transform:none;letter-spacing:0;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.mfst .os-i{--z:64px;width:var(--z);height:var(--z);position:relative;display:grid;place-items:center;z-index:1;flex:none}',
    '.mfst .os-i::before{content:"";position:absolute;inset:-22%;border-radius:50%;background:radial-gradient(closest-side,var(--gl,rgba(255,204,77,.45)),transparent);animation:mfstGlow 3s ease-in-out infinite}',
    '.mfst .os-i svg{width:100%;height:100%;position:relative;filter:drop-shadow(0 6px 10px rgba(0,0,0,.45))}',
    '.mfst .os-i img{position:relative;max-width:100%;max-height:100%;object-fit:contain;filter:drop-shadow(0 6px 10px rgba(0,0,0,.5))}',
    '.mfst .bob{animation:mfstBob 3s ease-in-out infinite}',
    '.mfst .os-cy span{position:absolute;inset:4% 16%;border-radius:7px;background:center/cover no-repeat;box-shadow:0 0 0 1px rgba(255,255,255,.25),0 10px 22px -6px rgba(0,0,0,.7),0 0 26px var(--gl,rgba(255,204,77,.55));opacity:0;transition:opacity .8s;overflow:hidden}',
    '.mfst .os-cy.bd span{inset:0;border-radius:0;box-shadow:none;background-size:contain;filter:drop-shadow(0 6px 10px rgba(0,0,0,.5))}',
    '.mfst .os-cy span.on{opacity:1}',
    '.mfst .os-cy:not(.bd) span::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.55) 50%,transparent 65%);background-size:300% 100%;animation:mfstSh2 2.8s ease-in-out infinite}',
    '.mfst .os-face{border-radius:16px;background:radial-gradient(circle at 50% 35%,#3a2a7a,#140d33);box-shadow:0 0 0 2px var(--rc,#ffcc4d),0 0 24px var(--gl,rgba(255,204,77,.5));overflow:hidden}',
    '.mfst .os-face::before{display:none}',
    '.mfst .os-face img{width:100%;height:100%;object-fit:cover;filter:none}',
    '.mfst .os-face.card{background:none;box-shadow:none;overflow:visible}',
    '.mfst .os-face.card img{object-fit:contain;filter:drop-shadow(0 0 14px var(--gl,rgba(255,204,77,.55)))}',
    '.mfst .os.wide .os-i{--z:84px}',
    '.mfst .os-live{display:flex;justify-content:flex-end;gap:6px;align-items:center;color:var(--mute);font-size:12px;margin:2px 2px 0}',
    '.mfst h2.mfst-h{font:700 clamp(28px,4vw,44px)/1.05 "Clash Display",system-ui,sans-serif;margin:0 0 6px;letter-spacing:-.01em;text-align:center}',
    '.mfst p.mfst-sub{color:var(--mute);font-size:15px;margin:0 0 18px;text-align:center}',
    '.mfst.sbc{margin-top:56px}',
    '@keyframes mfstPulse{50%{opacity:.45;transform:scale(.8)}}',
    '@keyframes mfstSheen{0%,55%{background-position:120% 0}100%{background-position:-120% 0}}',
    '@keyframes mfstSh2{0%,40%{background-position:120% 0}100%{background-position:-120% 0}}',
    '@keyframes mfstBob{50%{transform:translateY(-5px)}}',
    '@keyframes mfstGlow{50%{opacity:.45;transform:scale(.9)}}',
    '@media(max-width:760px){.mfst .ost{grid-template-columns:repeat(2,1fr);gap:8px}.mfst .os{padding:12px;border-radius:14px;gap:6px}.mfst .os-t>b{font-size:22px}.mfst .os small{font-size:10.5px}.mfst .os-i{--z:38px}.mfst .os.wide .os-i{--z:54px}.mfst .os.wide [data-k] b{font-size:16px}.mfst .os.wide [data-k] small{font-size:12px}.mfst .os-cy span{border-radius:4px}}',
    '@media(prefers-reduced-motion:reduce){.mfst *,.mfst *::before,.mfst *::after{animation:none!important}}'
  ].join('\n');
  function css() { if (document.getElementById('mfst-css')) return; var s = document.createElement('style'); s.id = 'mfst-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ---------- icons ---------- */
  var G = function (id) { return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".5" stop-color="#ffcc4d"/><stop offset="1" stop-color="#e08a00"/></linearGradient></defs>'; };
  var SVG = {
    copy: function (id) { return '<svg viewBox="0 0 64 64">' + G(id) + '<rect x="20" y="8" width="34" height="40" rx="7" fill="url(#' + id + ')" opacity=".55"/><rect x="10" y="17" width="34" height="40" rx="7" fill="url(#' + id + ')"/><path d="M18 30h18M18 38h18M18 46h11" stroke="#7a4500" stroke-width="3.5" stroke-linecap="round"/></svg>'; },
    ticket: function (id) { return '<svg viewBox="0 0 64 64">' + G(id) + '<path d="M8 18a4 4 0 0 1 4-4h40a4 4 0 0 1 4 4v8a6 6 0 0 0 0 12v8a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4v-8a6 6 0 0 0 0-12z" fill="url(#' + id + ')"/><path d="M40 16v32" stroke="#7a4500" stroke-width="2.5" stroke-dasharray="3 4"/><text x="24" y="38" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="15" fill="#7a4500">#</text></svg>'; },
    thumb: function (id) { return '<svg viewBox="0 0 64 64">' + G(id) + '<path d="M10 28h9v26h-9a3 3 0 0 1-3-3V31a3 3 0 0 1 3-3z" fill="url(#' + id + ')" opacity=".7"/><path d="M23 28l9-18c5 0 8 3 7 9l-2 7h13a5 5 0 0 1 5 6l-4 18a6 6 0 0 1-6 4H23z" fill="url(#' + id + ')"/></svg>'; },
    eye: function (id) { return '<svg viewBox="0 0 64 64">' + G(id) + '<path d="M4 32c7-12 17-19 28-19s21 7 28 19c-7 12-17 19-28 19S11 44 4 32z" fill="url(#' + id + ')"/><circle cx="32" cy="32" r="11" fill="#1a1040"/><circle cx="32" cy="32" r="5" fill="url(#' + id + ')"/><circle cx="36" cy="28" r="2.5" fill="#fff"/></svg>'; },
    check: function (id) { return '<svg viewBox="0 0 64 64">' + G(id) + '<path d="M32 4l7 6 9-1 3 9 8 5-3 9 3 9-8 5-3 9-9-1-7 6-7-6-9 1-3-9-8-5 3-9-3-9 8-5 3-9 9 1z" fill="url(#' + id + ')"/><path d="M21 33l7 7 15-16" fill="none" stroke="#7a4500" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>'; },
    cart: function (id) { return '<svg viewBox="0 0 64 64">' + G(id) + '<path d="M8 14h8l6 28h28l6-20H19" fill="none" stroke="url(#' + id + ')" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="25" cy="51" r="4.5" fill="url(#' + id + ')"/><circle cx="46" cy="51" r="4.5" fill="url(#' + id + ')"/><circle cx="48" cy="16" r="11" fill="#2bff88"/><path d="M43 16l4 4 7-8" fill="none" stroke="#0b2a17" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
  };
  function icon(kind, gl, extra) {
    if (kind === 'cycle') return '<div class="os-i os-cy bob' + (extra.bd ? ' bd' : '') + '"' + (gl ? ' style="--gl:' + gl + '"' : '') + '>' + extra.imgs.map(function (u, i) { return '<span' + (i === 0 ? ' class="on"' : '') + ' style="background-image:url(' + u + ')"></span>'; }).join('') + '</div>';
    return '<div class="os-i' + (extra && extra.bob ? ' bob' : '') + '"' + (gl ? ' style="--gl:' + gl + '"' : '') + '>' + SVG[kind]('mfstg' + kind + Math.random().toString(36).slice(2, 6)) + '</div>';
  }
  function tile(k, label, ic) { return '<div class="os"><div class="os-t"><b data-k="' + k + '" data-v="0">0</b><small>' + label + '</small></div>' + ic + '</div>'; }
  function wide(k, label, wait, sub) { return '<div class="os wide"><div class="os-t"><small>' + label + '</small><div data-k="' + k + '"><b>' + wait + '</b><small>' + sub + '</small></div></div><div class="os-i os-face" data-f="' + k + '">' + SVG.ticket('mfstw' + k) + '</div></div>'; }

  function cnt(el, to) {
    if (!el || to == null) return; var from = +(el.dataset.v || 0); if (to < from) return; el.dataset.v = to;
    if (from === to) { el.textContent = to.toLocaleString(); return; }
    var t0 = performance.now();
    (function f(t) { var k = Math.min(1, (t - t0) / 1200), v = from + (to - from) * (1 - Math.pow(1 - k, 3)); el.textContent = Math.round(v).toLocaleString(); if (k < 1) requestAnimationFrame(f); })(t0);
  }
  function cycle(box) { [].forEach.call(box.querySelectorAll('.os-cy'), function (r) { var a = r.children, i = 0; for (; i < a.length; i++) if (a[i].classList.contains('on')) break; if (!a.length) return; if (a[i]) a[i].classList.remove('on'); a[(i + 1) % a.length].classList.add('on'); }); }

  /* ---------- shared live engine ---------- */
  var cur = null; /* { box, keys:[...], best:fn, path } */
  var at = 0, busy = 0, tmr = [];
  function stop() { tmr.forEach(clearInterval); tmr = []; cur = null; }
  function upd() { if (!cur) return; var u = cur.box.querySelector('[data-k=upd]'); if (!u) return; var t = at ? Math.round((Date.now() - at) / 1000) : -1; u.textContent = t < 0 ? 'Connecting…' : 'Live · updated ' + (t < 3 ? 'just now' : t + 's ago'); }
  function poll() {
    if (!cur || document.visibilityState === 'hidden' || !document.body.contains(cur.box)) return;
    if (busy && Date.now() - busy < 15000) return; busy = Date.now();
    var c = cur, left = c.keys.length, ok = 0;
    c.keys.forEach(function (k) {
      req('get', k[1], function (v) { if (v !== null) { ok++; var el = c.box.querySelector('[data-k=' + k[0] + ']'); cnt(el, Math.max(v, +(el && el.dataset.v || 0))); }
        if (--left === 0) { busy = 0; if (ok) { at = Date.now(); upd(); } } });
    });
  }
  function start(c) {
    stop(); cur = c; at = 0; busy = 0; poll(); if (c.best) c.best();
    tmr.push(setInterval(poll, POLL)); tmr.push(setInterval(upd, 1000)); tmr.push(setInterval(function () { cycle(c.box); }, 2600));
    if (c.best) tmr.push(setInterval(function () { if (document.visibilityState !== 'hidden') c.best(); }, SLOW));
  }
  /* bump a number on screen straight away, so the visitor sees their own action count */
  function bump(k) { if (!cur) return; var el = cur.box.querySelector('[data-k=' + k + ']'); if (el) cnt(el, (+el.dataset.v || 0) + 1); }
  /* read many per-item counters and return the biggest */
  function topOf(items, prefix, cb) {
    var left = items.length, best = null; if (!left) return cb(null);
    items.forEach(function (it) { req('get', prefix + it.id, function (v) { if (v && (!best || v > best.v)) best = { it: it, v: v }; if (--left === 0) cb(best); }); });
  }
  function setWide(box, k, html, img, isCard) {
    var t = box.querySelector('[data-k=' + k + ']'); if (t) t.innerHTML = html;
    var f = box.querySelector('[data-f=' + k + ']'); if (!f || !img || f.dataset.img === img) return;
    f.dataset.img = img; f.classList.toggle('card', !!isCard); f.innerHTML = '<img src="' + esc(img) + '" alt="" loading="lazy">';
  }

  /* =================== CODES PAGE =================== */
  var CODE_RE = /^[A-Z0-9]{5,10}$/;
  function codeInfo(root) {
    var seen = {}, out = [];
    [].forEach.call(root.querySelectorAll('[data-c]'), function (e) {
      var c = (e.getAttribute('data-c') || '').trim(); if (!CODE_RE.test(c) || seen[c]) return; seen[c] = 1;
      var box = e.closest('.mfc-card, .mfc-row, .mfc-chip') || e, nm = '';
      var n = box.querySelector('.mfc-pn, .mfc-rn'); if (n) nm = n.textContent.trim();
      if (!nm && e.classList.contains('mfc-chip')) nm = (e.getAttribute('title') || e.textContent || '').replace(c, '').replace(/^[\s—–-]+/, '').trim();
      var im = box.querySelector('img'), img = im ? im.currentSrc || im.src : '';
      if (!img) { var a = box.querySelector('.mfc-art'); if (a) { var m = (getComputedStyle(a).backgroundImage || '').match(/url\(["']?([^"')]+)/); if (m) img = m[1]; } }
      out.push({ id: c, name: nm, img: img });
    });
    return out;
  }
  function codesPage(root) {
    var hero = root.querySelector('.mfc-hero'), row = root.querySelector('.mfc-stats');
    if (!hero || !row || root.querySelector('.mfst')) return;
    css();
    var IM = CDN + 'codes/', box = document.createElement('div'); box.className = 'mfst codes';
    box.innerHTML = '<div class="hd"><span class="ldot"></span>All-time stats · never reset</div><div class="ost">' +
      tile('copied', 'Codes copied', icon('cycle', 'rgba(255,204,77,.5)', { imgs: [IM + 'card-x3-special.jpg', IM + 'card-100-fc-pro-live.jpg', IM + 'card-x3-random-special.jpg', IM + 'card-x2-special.jpg'] })) +
      tile('worked', 'Said it worked', icon('thumb', 'rgba(43,255,136,.4)', { bob: 1 })) +
      tile('posted', 'Codes posted', icon('ticket', 'rgba(168,85,247,.55)', { bob: 1 })) +
      tile('visits', 'Visits', icon('eye', 'rgba(56,189,248,.5)', { bob: 1 })) +
      wide('topc', 'Most copied code', 'Waiting for copies', 'Tap a code to copy it') +
      wide('topw', 'Most trusted code', 'Waiting for votes', 'Tap 👍 under a code if it worked') +
      '</div><div class="os-live"><span class="ldot"></span><span data-k="upd">Connecting…</span></div>';
    row.parentNode.insertBefore(box, row.nextSibling);

    var codes = codeInfo(root);
    /* the vote counts are already on the page (votes script), so use them straight away instead of waiting for the counter */
    function domVotes() {
      var m = {}, n = 0;
      [].forEach.call(root.querySelectorAll('.mfc-vote'), function (v) {
        var p = v.previousElementSibling, c = p && p.getAttribute && p.getAttribute('data-c');
        if (!c) { var cc = v.closest('.mfc-card, .mfc-row'), ce = cc && cc.querySelector('[data-c]'); c = ce && ce.getAttribute('data-c'); }
        var x = v.querySelector('.mfc-vbtn.up .mfc-vn'), k = x ? parseInt(x.textContent, 10) : NaN;
        if (c && CODE_RE.test(c.trim()) && !isNaN(k)) { m[c.trim()] = Math.max(m[c.trim()] || 0, k); n++; }
      });
      if (!n) return 0;
      var sum = 0, top = null;
      Object.keys(m).forEach(function (c) { sum += m[c]; if (m[c] && (!top || m[c] > top.v)) top = { id: c, v: m[c] }; });
      var el = box.querySelector('[data-k=worked]'); if (el && sum > (+el.dataset.v || 0)) cnt(el, sum);
      if (top) { var it = null; codeInfo(root).forEach(function (i) { if (i.id === top.id) it = i; }); it = it || { id: top.id, name: '', img: '' };
        setWide(box, 'topw', '<b>' + esc(it.id) + (it.name ? ' · ' + esc(it.name) : '') + '</b><small>' + top.v.toLocaleString() + (top.v === 1 ? ' player says' : ' players say') + ' it worked</small>', it.img, false); }
      return n;
    }
    var dv = 0, dvT = setInterval(function () { if (!document.body.contains(box) || ++dv > 20) return clearInterval(dvT); domVotes(); }, 600);
    domVotes();

    once(ls, 'mfst_cv_' + day(), 'codes_visits', function (v) { if (v) bump('visits'); });
    /* count each code the first time any visitor's device sees it: an all-time "codes posted" total */
    codes.forEach(function (c) {
      if (ls('mfst_cs_' + c.id)) return; ls('mfst_cs_' + c.id, '1');
      req('hit', 'cseen_' + c.id, function (v) { if (v === 1) req('hit', 'codes_posted', function (x) { if (x) bump('posted'); }); });
    });
    function best() {
      topOf(codeInfo(root), 'ccopy_', function (b) {
        if (!b) return;
        setWide(box, 'topc', '<b>' + esc(b.it.id) + (b.it.name ? ' · ' + esc(b.it.name) : '') + '</b><small>Copied ' + b.v.toLocaleString() + (b.v === 1 ? ' time' : ' times') + '</small>', b.it.img, false);
      });
      /* uses the "Worked for you?" vote counters the page already has; the worked total never shows less than these add up to */
      var all = codeInfo(root), left = all.length, sum = 0, top = null;
      all.forEach(function (it) { req('get', '!madfutshop_up_' + it.id, function (v) {
        if (v) { sum += v; if (!top || v > top.v) top = { it: it, v: v }; }
        if (--left) return;
        var cur = box.querySelector('[data-k=topw] small'), cv = cur ? parseInt(cur.textContent, 10) || 0 : 0;
        if (top && top.v > cv) setWide(box, 'topw', '<b>' + esc(top.it.id) + (top.it.name ? ' · ' + esc(top.it.name) : '') + '</b><small>' + top.v.toLocaleString() + (top.v === 1 ? ' player says' : ' players say') + ' it worked</small>', top.it.img, false);
        var el = box.querySelector('[data-k=worked]'); if (el && sum > (+el.dataset.v || 0)) cnt(el, sum);
      }); });
    }
    start({ box: box, path: location.pathname, best: best, keys: [['copied', 'codes_copied'], ['worked', 'codes_worked'], ['posted', 'codes_posted'], ['visits', 'codes_visits']] });
  }
  /* copies and "it worked" taps (capture phase, so this runs before the votes script saves its own flag) */
  document.addEventListener('click', function (e) {
    var root = document.getElementById('mfc'); if (!root || !root.contains(e.target)) return;
    var up = e.target.closest('.mfc-vbtn.up');
    if (up) {
      var cc = up.closest('.mfc-card, .mfc-row, .mfc-chip, .mfc-body'), ce = cc && cc.querySelector('[data-c]'), c = ce && ce.getAttribute('data-c');
      if (!c) { var v = up.closest('.mfc-vote'), p = v && v.previousElementSibling; c = p && p.getAttribute && p.getAttribute('data-c'); }
      if (c && !ls('mfcvc_' + c) && !ls('mfst_w_' + c)) { ls('mfst_w_' + c, '1'); bump('worked'); req('hit', 'codes_worked'); }
      return;
    }
    if (e.target.closest('.mfc-vote')) return;
    var el = e.target.closest('[data-c]');
    if (!el) { var card = e.target.closest('.mfc-card'); el = card && card.querySelector('[data-c]'); if (!e.target.closest('.mfc-cp, .mfc-code, .mfc-cv')) el = null; }
    var code = el && (el.getAttribute('data-c') || '').trim(); if (!code || !CODE_RE.test(code)) return;
    if (ls('mfst_cc_' + code)) return; ls('mfst_cc_' + code, '1');
    bump('copied'); req('hit', 'codes_copied'); req('hit', 'ccopy_' + code);
  }, true);

  /* =================== SBC PAGE =================== */
  function sbcItems() {
    return (window.__mfsbcList || []).filter(function (x) { return x && x.id && !x.soon; }).map(function (x) { return { id: x.id, name: x.name + (x.rating ? ' ' + x.rating : ''), img: x.card || '' }; });
  }
  function sbcPage(w) {
    if (w.querySelector('.mfst')) return;
    css();
    var IM = CDN + 'sbc/', box = document.createElement('section'); box.className = 'mfst sbc';
    box.innerHTML = '<h2 class="mfst-h">Our Statistics</h2><p class="mfst-sub"><span class="ldot" style="margin-right:8px;vertical-align:1px"></span>All-time, from every player using madfutshop.com</p><div class="ost">' +
      tile('views', 'Solutions viewed', icon('cycle', 'rgba(255,204,77,.5)', { bd: 1, imgs: [IM + 'm1.webp', IM + 'l1.webp', IM + 's1.webp', IM + 'v1.webp'] })) +
      tile('done', 'SBCs completed', icon('check', 'rgba(43,255,136,.4)', { bob: 1 })) +
      tile('worked', 'Said it worked', icon('thumb', 'rgba(168,85,247,.5)', { bob: 1 })) +
      tile('bundles', 'Card bundles added', icon('cart', 'rgba(56,189,248,.45)')) +
      wide('topv', 'Most viewed SBC', 'Waiting for views', 'Open a solution to start the count') +
      wide('topd', 'Most completed SBC', 'Waiting for completions', 'Mark one done to start the count') +
      '</div><div class="os-live"><span class="ldot"></span><span data-k="upd">Connecting…</span></div>';
    var gr = w.querySelector('.gr'); if (gr && gr.nextSibling) w.insertBefore(box, gr.nextSibling); else w.appendChild(box);
    function best() {
      var items = sbcItems();
      topOf(items, 'sview_', function (b) { if (b) setWide(box, 'topv', '<b>' + esc(b.it.name) + '</b><small>Viewed ' + b.v.toLocaleString() + (b.v === 1 ? ' time' : ' times') + '</small>', b.it.img, true); });
      topOf(items, 'sdone_', function (b) { if (b) setWide(box, 'topd', '<b>' + esc(b.it.name) + '</b><small>Completed ' + b.v.toLocaleString() + (b.v === 1 ? ' time' : ' times') + '</small>', b.it.img, true); });
      var left = items.length, sum = 0;
      items.forEach(function (it) { req('get', '!madfutshop_sbc_up_' + it.id, function (v) { if (v) sum += v; if (--left) return; var el = box.querySelector('[data-k=worked]'); if (el && sum > (+el.dataset.v || 0)) cnt(el, sum); }); });
    }
    start({ box: box, path: location.pathname, best: best, keys: [['views', 'sbc_views'], ['done', 'sbc_done'], ['worked', 'sbc_worked'], ['bundles', 'sbc_bundles']] });
    sbcView();
  }
  function sbcView() {
    var m = location.hash.match(/sbc=([\w-]+)/); if (!m) return;
    if (ss('mfst_sv_' + m[1])) return; ss('mfst_sv_' + m[1], '1');
    bump('views'); req('hit', 'sbc_views'); req('hit', 'sview_' + m[1]);
  }
  /* SBC taps (capture phase, before the SBC script changes its own saved state) */
  document.addEventListener('click', function (e) {
    var w = document.getElementById('mfsx'), V = document.getElementById('mfsv'), t = e.target;
    if (!(w && w.contains(t)) && !(V && V.contains(t))) return;
    var cd = t.closest('.cd[data-id]'), id = cd ? cd.dataset.id : ((location.hash.match(/sbc=([\w-]+)/) || [])[1]);
    if (!id) return;
    if (t.closest('.ok')) { var d = {}; try { d = JSON.parse(ls('mfsbc_done') || '{}') || {}; } catch (x) {}
      if (!d[id] && !ls('mfst_d_' + id)) { ls('mfst_d_' + id, '1'); bump('done'); req('hit', 'sbc_done'); req('hit', 'sdone_' + id); } return; }
    if (t.closest('.by')) { if (!ss('mfst_b_' + id)) { ss('mfst_b_' + id, '1'); bump('bundles'); req('hit', 'sbc_bundles'); } return; }
    if (V && V.contains(t) && t.closest('.up')) { if (!ls('mfsbc_c_' + id) && !ls('mfst_u_' + id)) { ls('mfst_u_' + id, '1'); bump('worked'); req('hit', 'sbc_worked'); } return; }
    if (cd && !cd.classList.contains('soon')) setTimeout(sbcView, 0);
  }, true);

  /* =================== boot (Ecwid changes pages without reloading) =================== */
  var n = 0, last = '';
  function go() {
    var p = location.pathname.toLowerCase();
    if (cur && cur.path !== location.pathname) stop();
    if (p.indexOf('/madfutcodes') === 0) {
      var r = document.getElementById('mfc');
      if (r && r.dataset.ready && r.querySelector('[data-c]')) return codesPage(r);
    } else if (p.indexOf('/sbcsolutions') === 0) {
      var w = document.getElementById('mfsx');
      if (w && window.__mfsbcList) return sbcPage(w);
    } else return;
    if (n++ < 300) setTimeout(go, 150);
  }
  function boot() { n = 0; go(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  setInterval(function () { if (location.pathname !== last) { last = location.pathname; boot(); } }, 700);
  window.addEventListener('hashchange', function () { if (location.pathname.toLowerCase().indexOf('/sbcsolutions') === 0) sbcView(); });
})();

})(window.__mfSI || setInterval);
} catch (e) { if (window.console) console.error("mf stats.js", e); }
/* ==== packsback.js ==== */
try {
(function (setInterval) {
/* MadFutShop "Back to opening packs" v1
   If a visitor goes from /packs straight to the cart or checkout (no other page in between),
   the "Need help?" pill is swapped for a button that takes them straight back to the pack opener. */
(function () {
  if (window.__mfBkp) return; window.__mfBkp = 1;
  var H = document.documentElement, KEY = 'mf_from_packs', MAX = 2 * 60 * 60 * 1000;
  function get() { try { var v = JSON.parse(sessionStorage.getItem(KEY) || 'null'); return v && Date.now() - v.t < MAX ? v : null; } catch (e) { return null; } }
  function set(u) { try { sessionStorage.setItem(KEY, JSON.stringify({ u: u, t: Date.now() })); } catch (e) {} }
  function clear() { try { sessionStorage.removeItem(KEY); } catch (e) {} }

  var CSS = '#mf-bkp{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:2147482991;display:none;align-items:center;gap:9px;height:48px;padding:0 18px 0 8px;border-radius:999px;' +
    'background:linear-gradient(135deg,#ffd76a,#ff8a3c);color:#1a1300!important;-webkit-text-fill-color:#1a1300;font:700 14.5px/1 "Clash Display",system-ui,sans-serif;text-decoration:none!important;white-space:nowrap;' +
    'box-shadow:0 12px 28px -10px rgba(255,138,60,.85),0 0 0 1px rgba(255,255,255,.35) inset;transition:transform .38s cubic-bezier(.2,.8,.2,1);-webkit-tap-highlight-color:transparent}' +
    '#mf-bkp:hover{transform:translateY(-2px)}#mf-bkp:active{transform:scale(.97)}' +
    '#mf-bkp .ic{width:34px;height:34px;border-radius:50%;background:#1a1300;display:grid;place-items:center;flex:none}' +
    '#mf-bkp .ic svg{width:18px;height:18px}' +
    'html.mf-bkp #mf-bkp{display:inline-flex}html.mf-bkp #mfq{display:none!important}' +
    'html.mf-bkp.mfc-bar-on #mf-bkp{transform:translateY(-72px)}' +
    '@media (max-width:480px){#mf-bkp{right:12px;height:46px;font-size:14px}}';

  function ensure(v) {
    if (!document.getElementById('mf-bkp-css')) { var s = document.createElement('style'); s.id = 'mf-bkp-css'; s.textContent = CSS; document.head.appendChild(s); }
    var a = document.getElementById('mf-bkp');
    if (!a) {
      a = document.createElement('a'); a.id = 'mf-bkp';
      a.innerHTML = '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="#ffd76a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg></span>Back to opening packs';
      document.body.appendChild(a);
    }
    a.href = v.u || '/packs';
  }

  function tick() {
    if (!document.body) return;
    var p = location.pathname.toLowerCase();
    if (/^\/packs\/?$/.test(p)) { set(location.pathname + location.search); H.classList.toggle('mf-bkp', false); return; }
    if (/order-confirmation/.test(p)) { clear(); H.classList.toggle('mf-bkp', false); return; }
    var cart = /^\/products\/(cart|checkout)/.test(p);
    /* only straight from the pack opener: visiting any other page first means they are shopping normally */
    if (!cart) { clear(); H.classList.toggle('mf-bkp', false); return; }
    var on = get();
    if (on) ensure(on);
    H.classList.toggle('mf-bkp', !!on);
  }
  tick(); setInterval(tick, 400);
})();

})(window.__mfSI || setInterval);
} catch (e) { if (window.console) console.error("mf packsback.js", e); }
/* ==== heal.js ==== */
try {
(function (setInterval) {
/* MadFutShop home self-check v2
   Now and then a home product row shows unstyled: black title, white card, squashed layout. v1 only looked for 18 s after
   load and then reloaded, and a reload did not always fix it. v2 watches every product row whenever it comes into view,
   repairs it in place (page classes, the row's own Ecwid styling, our styling, layout), and only reloads as the last step,
   behind the loading screen, keeping the scroll position.
   Each time it records which part was missing (madfutshop_st_hd_*) so the cause can be pinned down. */
(function () {
  if (window.__mfHeal) return; window.__mfHeal = 1;
  var D = document.documentElement, KEY = 'mf_heal_t', GAP = 90 * 1000, API = 'https://countapi.mileshilliard.com/api/v1/hit/madfutshop_st_';
  var ROW = '.ins-tile--category-products';
  function home() { return location.pathname === '/' || location.pathname === ''; }
  /* countapi drops requests sent at the same time, so hits go one after another */
  var q = [], qBusy = 0;
  function count(k) { q.push(k); pump(); }
  function pump() { if (qBusy || !q.length) return; qBusy = 1; var k = q.shift(); var done = function () { qBusy = 0; setTimeout(pump, 120); }; try { fetch(API + k, { cache: 'no-store', keepalive: true }).then(done, done); } catch (e) { done(); } }
  function lum(c) { var m = String(c).match(/[\d.]+/g); if (!m) return 1; if (/oklch/.test(c)) return +m[0] > 1 ? +m[0] / 100 : +m[0]; if (m.length > 3 && +m[3] < .2) return 1; return (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255; }
  function bad(t) {
    if (!t || !t.isConnected) return false;
    var r = t.getBoundingClientRect(); if (!r.height || r.bottom < -100 || r.top > innerHeight + 300) return false;
    var ti = t.querySelector('.ins-tile__title'), c = t.querySelector('.ins-tile__product-item a, .ins-tile__product-card');
    var titleDark = ti && ti.offsetHeight && lum(getComputedStyle(ti).color) < 0.35;
    var cardLight = c && c.offsetHeight && getComputedStyle(c).backgroundImage === 'none' && lum(getComputedStyle(c).backgroundColor) > 0.8;
    return !!(titleDark || cardLight);
  }
  function scoped(t) { return t.id && [].some.call(t.querySelectorAll('style'), function (s) { return s.textContent.indexOf('#' + t.id) >= 0; }); }
  /* what is different about the broken row: one counter per finding */
  function report(t) {
    if (window.__mfHdRep) return; window.__mfHdRep = 1;
    var c = t.querySelector('.ins-tile__product-item a'), f = {
      id: /^tile-category-products/.test(t.id || ''), cardcls: !!t.querySelector('.ins-tile__product-card'), tilestyle: scoped(t),
      home: D.classList.contains('mf-home'), wait: D.classList.contains('mf-wait'), zin: D.classList.contains('mf-zin'),
      p2: !!document.getElementById('mfp2-css'), fg: !!getComputedStyle(t).getPropertyValue('--fg-color').trim(),
      wide: t.offsetWidth > innerWidth + 4, ready: document.readyState === 'complete', link: !!(c && c.classList.contains('ins-tile__product-card'))
    };
    /* is our card style loaded at all? a hidden test row answers it */
    try {
      var pr = document.createElement('section'); pr.id = 'tile-category-products-mfprobe'; pr.className = 'ins-tile ins-tile--category-products';
      pr.style.cssText = 'position:absolute;left:-9999px;top:0;width:200px;height:50px;visibility:hidden';
      pr.innerHTML = '<a class="ins-tile__product-link ins-tile__product-card">x</a>'; document.body.appendChild(pr);
      f.ourcss = getComputedStyle(pr.firstChild).backgroundImage !== 'none';
      f.tilebg = getComputedStyle(t).backgroundColor !== 'rgba(0, 0, 0, 0)';
      f.inmain = !!t.closest('.ins-tiles--main');
      f.afterheal = (function () { try { return Date.now() - (+sessionStorage.getItem(KEY) || 0) < 120000; } catch (e) { return false; } })();
      pr.remove();
    } catch (e) {}
    count('hd_seen'); Object.keys(f).forEach(function (k) { count('hd_' + k + '_' + (f[k] ? 1 : 0)); });
  }
  /* the row's own Ecwid styles live in a <style> inside it; if that went missing, take it from the page's original HTML */
  var html = null;
  function getHtml() { if (!html) html = fetch('/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).catch(function () { return ''; }); return html; }
  function restoreTileStyle(t) {
    if (!t.id || scoped(t)) return Promise.resolve(false);
    return getHtml().then(function (h) {
      var i = h.indexOf('id="' + t.id + '"'); if (i < 0) return false;
      var a = h.indexOf('<style', i), b = h.indexOf('</style>', a); if (a < 0 || b < 0 || a - i > 4000) return false;
      var css = h.slice(h.indexOf('>', a) + 1, b); if (css.indexOf('#' + t.id) < 0) return false;
      var s = document.getElementById('mf-heal-' + t.id) || document.createElement('style'); s.id = 'mf-heal-' + t.id; s.textContent = css; document.head.appendChild(s);
      return true;
    });
  }
  /* put our own style sheets back at the end of <head>, so nothing that loaded later can sit on top of them */
  function restackOurs() { [].forEach.call(document.querySelectorAll('head > style[id^=mf], head > link[href*="madfutshop-wheel"]'), function (s) { document.head.appendChild(s); }); }
  var busy = 0;
  function repair(t) {
    if (busy) return; busy = 1;
    report(t);
    var steps = [
      function () { if (home()) { D.classList.add('mf-home'); D.classList.remove('mf-wait'); } return 'cls'; },
      function () { return restoreTileStyle(t).then(function (ok) { return ok ? 'style' : null; }); },
      function () { restackOurs(); return 'restack'; },
      function () { try { dispatchEvent(new Event('resize')); } catch (e) {} return 'relayout'; }
    ];
    var i = 0;
    (function next() {
      if (i >= steps.length) return reload(t);
      Promise.resolve(steps[i++]()).then(function (name) {
        setTimeout(function () {
          if (!bad(t)) { busy = 0; count('heal_fixed_' + (name || 'none')); return; }
          next();
        }, name ? 350 : 0);
      });
    })();
  }
  function reload(t) {
    var last = 0; try { last = +sessionStorage.getItem(KEY) || 0; } catch (e) {}
    if (Date.now() - last < GAP) { count('heal_stuck'); busy = 0; return; }
    try {
      sessionStorage.setItem(KEY, Date.now()); sessionStorage.setItem('mf_heal_y', String(scrollY));
      sessionStorage.setItem('mf_zin', JSON.stringify({ t: Date.now(), k: 'z', e: 1800, w: 10 })); D.classList.add('mf-zin');
    } catch (e) {}
    count('heal_reload'); setTimeout(function () { location.reload(); }, 250);
  }
  /* after a repair reload, go back to where the visitor was */
  try { var y = sessionStorage.getItem('mf_heal_y'); if (y != null) { sessionStorage.removeItem('mf_heal_y'); var go = function () { scrollTo(0, +y); }; addEventListener('load', function () { setTimeout(go, 50); }); setTimeout(go, 1500); } } catch (e) {}

  /* watch every product row while the visitor is on the home page */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) setTimeout(function () { if (home() && bad(e.target)) repair(e.target); }, 600); });
  }, { threshold: 0.05 }) : null;
  function scan() {
    if (!home() || document.visibilityState === 'hidden') return;
    [].forEach.call(document.querySelectorAll(ROW), function (t) {
      if (io && !t.__mfh) { t.__mfh = 1; io.observe(t); }
      if (!busy && bad(t)) repair(t);
    });
  }
  setInterval(scan, 2000); setTimeout(scan, 800);
  addEventListener('pageshow', function (e) { if (e.persisted) setTimeout(scan, 300); });
})();

})(window.__mfSI || setInterval);
} catch (e) { if (window.console) console.error("mf heal.js", e); }
/* ==== reveal.js ==== */
try {
(function (setInterval) {
/* MadFutShop home scroll reveal v2: same feel as the "Why we're #1" section.
   Each section's title, then its row/content, fades in and slides up 22px as it comes on screen (0.7s).
   Only a couple of light elements per section move, never every card, so scrolling stays smooth. */
(function () {
  if (window.__mfRev) return; window.__mfRev = 1;
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var H = document.documentElement;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('mr-in'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  function home() { return location.pathname === '/' || location.pathname === ''; }
  function mark(el, delay) {
    if (!el || el.hasAttribute('data-mr')) return;
    var r = el.getBoundingClientRect(); if (!r.height) return;
    el.setAttribute('data-mr', '');
    if (r.top < innerHeight * 0.9) { el.classList.add('mr-in'); return; }   /* already on screen: show as is */
    if (delay) el.style.transitionDelay = delay + 's';
    io.observe(el);
  }
  function scan() {
    if (!home()) return;
    H.classList.add('mf-mr');
    [].forEach.call(document.querySelectorAll('.ins-tile'), function (t) {
      if (/ins-tile--(header|cover|footer)/.test(t.className) || t.id === 'tile-category-collection-4gi64W') return;
      if (t.id === 'tile-image-text-XBQkCA' || t.querySelector('#mfwy') || t.querySelector('#mfh')) return;   /* these have their own animations */
      var sh = t.querySelector('#mfsh');
      if (sh) { mark(sh.querySelector('h2'), 0); mark(sh.querySelector('.sb'), 0.08); mark(sh.querySelector('.rw'), 0.16); return; }
      var row = t.querySelector('.ins-tile__slider, .ins-tile__products, .ins-tile__grid');
      if (row) { mark(t.querySelector('.ins-tile__title'), 0); mark(row, 0.12); return; }
      mark(t.querySelector('.section__container') || t.firstElementChild, 0);
    });
  }
  /* backup: a fast flick can jump right past an element without it ever counting as on screen; show anything already reached */
  setInterval(function () {
    if (!home() || document.hidden) return;
    var p = document.querySelectorAll('[data-mr]:not(.mr-in)');
    for (var i = 0; i < p.length; i++) { var r = p[i].getBoundingClientRect(); if (r.height && r.top < innerHeight * 0.95) { p[i].classList.add('mr-in'); io.unobserve(p[i]); } }
  }, 300);
  var n = 0, iv = setInterval(function () { scan(); if (++n > 15) clearInterval(iv); }, 1000);
  scan();
  var last = location.pathname;
  setInterval(function () { if (location.pathname !== last) { last = location.pathname; n = 0; scan(); } }, 700);
})();

})(window.__mfSI || setInterval);
} catch (e) { if (window.console) console.error("mf reveal.js", e); }
/* ==== minicart.js ==== */
try {
(function (setInterval) {
/* MadFutShop instant mini-cart.
   Outside the store (home, codes, SBC, info pages) tapping the bag reloads the whole site to show the cart, which takes
   seconds on a phone. Instead a cart panel slides in at once, filled from Ecwid's own cart data (Ecwid.Cart), with the
   items, their options, the total, a remove button and "Checkout". Only Checkout loads the full cart page, and that page
   is prefetched the moment the panel opens. Inside the store (/products/...) the normal cart is already instant. */
(function () {
  if (window.__mfMiniCart) return; window.__mfMiniCart = 1;
  var D = document.documentElement, panel = null, list = null, foot = null, cnt = null, bypass = false;

  var CSS =
    '#mfmc-bd{position:fixed;inset:0;z-index:2147483000;background:rgba(5,3,16,.55);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);opacity:0;pointer-events:none;transition:opacity .3s ease}' +
    'html.mfmc-open #mfmc-bd{opacity:1;pointer-events:auto}' +
    '#mfmc{position:fixed;top:0;right:0;bottom:0;z-index:2147483001;width:min(420px,100vw);display:flex;flex-direction:column;background:linear-gradient(170deg,#1b1546,#0f0b24 55%);border-left:1px solid rgba(255,255,255,.1);' +
    'box-shadow:-30px 0 60px -20px rgba(0,0,0,.7);color:#fff;font-family:"Clash Display",system-ui,sans-serif;transform:translateX(104%);transition:transform .42s cubic-bezier(.2,.85,.25,1);visibility:hidden}' +
    'html.mfmc-open #mfmc{transform:none;visibility:visible}#mfmc.mfmc-shut{transition:transform .32s ease-in,visibility 0s linear .32s}' +
    '#mfmc .hd{display:flex;align-items:center;gap:12px;padding:calc(18px + env(safe-area-inset-top)) 20px 16px;border-bottom:1px solid rgba(255,255,255,.08)}' +
    '#mfmc .hd h2{margin:0;flex:1;font:700 21px/1.1 "Clash Display",system-ui,sans-serif;color:#fff}#mfmc .hd h2 span{color:#ffd76a}' +
    '#mfmc .x{width:40px;height:40px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:#fff;font-size:22px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center}' +
    '#mfmc .ls{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:12px 16px}' +
    '#mfmc .it{display:flex;gap:12px;align-items:center;padding:10px;margin-bottom:10px;border-radius:16px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);' +
    'opacity:0;transform:translateY(14px);animation:mfmcIn .5s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:calc(var(--i,0) * 45ms + 120ms)}' +
    '@keyframes mfmcIn{to{opacity:1;transform:none}}' +
    '#mfmc .it img,#mfmc .it .ph{width:58px;height:58px;border-radius:12px;object-fit:cover;flex-shrink:0;background:#241f53}' +
    '#mfmc .it .tx{flex:1;min-width:0}#mfmc .it a{color:#fff;text-decoration:none;font-weight:600;font-size:14.5px;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
    '#mfmc .it small{display:block;margin-top:3px;font-size:11.5px;color:#b9b3d6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '#mfmc .it .pr{margin-top:4px;font-weight:700;font-size:14px;color:#ffd76a}#mfmc .it .pr i{font-style:normal;color:#b9b3d6;font-weight:500;margin-right:6px}' +
    '#mfmc .it .rm{width:32px;height:32px;border-radius:10px;border:0;background:transparent;color:#8e88b4;font-size:18px;cursor:pointer;flex-shrink:0}#mfmc .it .rm:hover{color:#ff6b7a;background:rgba(255,107,122,.1)}' +
    '#mfmc .it.out{animation:mfmcOut .3s ease forwards}@keyframes mfmcOut{to{opacity:0;transform:translateX(30px)}}' +
    '#mfmc .em{text-align:center;padding:60px 20px;color:#b9b3d6}#mfmc .em b{display:block;font-size:20px;color:#fff;margin-bottom:8px}' +
    '#mfmc .ft{padding:16px 18px calc(16px + env(safe-area-inset-bottom));border-top:1px solid rgba(255,255,255,.08);background:rgba(10,7,28,.85)}' +
    '#mfmc .tt{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:12px;font-size:14px;color:#b9b3d6}#mfmc .tt b{font-size:22px;color:#fff}' +
    '#mfmc .go{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:52px;border:0;border-radius:15px;cursor:pointer;background:linear-gradient(135deg,#ffd76a,#ff8a3c);color:#1a1033;font:700 17px "Clash Display",system-ui,sans-serif;box-shadow:0 12px 28px -12px rgba(255,159,26,.8)}' +
    '#mfmc .ks{display:block;width:100%;margin-top:10px;height:42px;border-radius:13px;border:1px solid rgba(255,255,255,.14);background:transparent;color:#fff;font:600 14.5px "Clash Display",system-ui,sans-serif;cursor:pointer}' +
    'html.mfmc-open{overflow:hidden}html.mfmc-open #mfq,html.mfmc-open .mfc-sticky{opacity:0!important;pointer-events:none!important}' +
    '@media (prefers-reduced-motion:reduce){#mfmc,#mfmc .it,#mfmc-bd{transition:none!important;animation:none!important;opacity:1}}';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function money(v) { try { if (window.Ecwid && Ecwid.formatCurrency) return Ecwid.formatCurrency(v); } catch (e) {} return '£' + (+v || 0).toFixed(2); }
  function inStore() { return /^\/products(\/|$)/.test(location.pathname); }
  function ready() { return !!(window.Ecwid && Ecwid.Cart && Ecwid.Cart.get); }

  function build() {
    if (panel) return;
    var s = document.createElement('style'); s.id = 'mfmc-css'; s.textContent = CSS; document.head.appendChild(s);
    var bd = document.createElement('div'); bd.id = 'mfmc-bd'; bd.addEventListener('click', close);
    panel = document.createElement('aside'); panel.id = 'mfmc'; panel.setAttribute('aria-label', 'Your bag'); panel.setAttribute('role', 'dialog');
    panel.innerHTML = '<div class="hd"><h2>Your bag <span></span></h2><button class="x" type="button" aria-label="Close">\u00d7</button></div><div class="ls"></div><div class="ft"></div>';
    document.body.appendChild(bd); document.body.appendChild(panel);
    list = panel.querySelector('.ls'); foot = panel.querySelector('.ft'); cnt = panel.querySelector('.hd span');
    panel.querySelector('.x').addEventListener('click', close);
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && D.classList.contains('mfmc-open')) close(); });
  }

  function render(cart, total) {
    var items = (cart && cart.items) || [];
    var n = 0; items.forEach(function (it) { n += it.quantity || 0; });
    cnt.textContent = n ? '(' + n + ')' : '';
    if (!items.length) {
      list.innerHTML = '<div class="em"><b>Your bag is empty</b>Find packs, bundles and more in the shop.</div>';
      foot.innerHTML = '<button class="go" type="button" data-go="/products">Shop now</button><button class="ks" type="button">Keep browsing</button>';
    } else {
      list.innerHTML = items.map(function (it, i) {
        var p = it.product || {}, m = p.mediaItem || {}, img = m.image160pxUrl || m.image400pxUrl || '';
        var opts = it.options ? Object.keys(it.options).map(function (k) { return it.options[k]; }).filter(function (v) { return v && !/^no thanks/i.test(v); }).join(' \u00b7 ') : '';
        return '<div class="it" style="--i:' + Math.min(i, 10) + '" data-i="' + i + '">' +
          (img ? '<img src="' + esc(img) + '" alt="" loading="lazy">' : '<div class="ph"></div>') +
          '<div class="tx"><a href="' + esc(p.url || '/products') + '">' + esc(p.name) + '</a>' + (opts ? '<small>' + esc(opts) + '</small>' : '') +
          '<div class="pr"><i>' + (it.quantity || 1) + ' \u00d7</i>' + esc(money(p.price)) + '</div></div>' +
          '<button class="rm" type="button" aria-label="Remove ' + esc(p.name) + '">\u2715</button></div>';
      }).join('');
      foot.innerHTML = '<div class="tt"><span>Total</span><b>' + esc(money(total != null ? total : cart.total)) + '</b></div>' +
        '<button class="go" type="button" data-go="/products/cart">Checkout \u2192</button><button class="ks" type="button">Keep shopping</button>';
    }
    foot.querySelector('.ks').addEventListener('click', close);
    foot.querySelector('.go').addEventListener('click', function () { checkout(this.getAttribute('data-go')); });
    [].forEach.call(list.querySelectorAll('.rm'), function (b) {
      b.addEventListener('click', function () {
        var row = b.closest('.it'), i = +row.getAttribute('data-i');
        row.classList.add('out');
        setTimeout(function () { try { Ecwid.Cart.removeProduct(i, function () { load(); }); } catch (e) { load(); } }, 260);
      });
    });
  }

  function load() {
    try {
      Ecwid.Cart.get(function (cart) {
        render(cart);
        try { Ecwid.Cart.calculateTotal(function (o) { if (o && o.total != null) { var b = foot.querySelector('.tt b'); if (b) b.textContent = money(o.total); } }); } catch (e) {}
      });
    } catch (e) { list.innerHTML = '<div class="em"><b>Could not load your bag</b>Tap Checkout to open it.</div>'; }
  }

  function prefetch() {
    if (document.getElementById('mfmc-pf')) return;
    var l = document.createElement('link'); l.id = 'mfmc-pf'; l.rel = 'prefetch'; l.href = '/products/cart'; document.head.appendChild(l);
  }

  function open() {
    build(); prefetch(); load();
    panel.classList.remove('mfmc-shut');
    panel.getBoundingClientRect();
    D.classList.add('mfmc-open');
    setTimeout(function () { var x = panel.querySelector('.x'); if (x) try { x.focus({ preventScroll: true }); } catch (e) {} }, 350);
  }
  function close() {
    if (!panel) return;
    panel.classList.add('mfmc-shut');
    D.classList.remove('mfmc-open');
  }
  /* go through the real header link, so the page transition and loading line run as usual */
  function checkout(href) {
    close();
    var a = document.querySelector('.ins-header__icon--cart, a[href$="/products/cart"]');
    if (href === '/products/cart' && a) { bypass = true; a.click(); bypass = false; setTimeout(function () { if (location.pathname !== '/products/cart' && !/\/products\/cart/.test(location.href)) location.assign('/products/cart'); }, 1500); }
    else location.assign(href);
  }

  /* window capture: runs before the page-transition handler (this module is bundled ahead of it) and before Instant Site */
  addEventListener('click', function (e) {
    if (bypass || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a'); if (!a || a.closest('#mfmc')) return;
    var href = a.getAttribute('href') || '';
    if (!/\/products\/cart\/?$/.test(href) && !a.classList.contains('ins-header__icon--cart')) return;
    if (inStore() || !ready()) return;
    e.preventDefault(); e.stopImmediatePropagation(); e.stopPropagation();
    open();
  }, true);

  /* keep the panel in step if something else changes the cart while it is open */
  try { var w = setInterval(function () { if (ready()) { clearInterval(w); Ecwid.OnCartChanged.add(function () { if (D.classList.contains('mfmc-open')) load(); }); } }, 500); setTimeout(function () { clearInterval(w); }, 20000); } catch (e) {}
})();

})(window.__mfSI || setInterval);
} catch (e) { if (window.console) console.error("mf minicart.js", e); }
/* ==== pagezoom.js ==== */
try {
/* MadFutShop "app open" page transition v2
   Tapping the header logo, bag, search or account button grows a dark panel out of that button to fill the screen
   (like opening an app on iPhone) with the MF logo and a gold loading line. "Back to opening packs" slides the panel
   in from the left instead. When the next page is a full page load, the old page is held for the animation while the
   next one loads in the background (prefetch), and the new page starts with the same screen already up
   (html.mf-zin, drawn by mfcrit.css from a head script) until it is ready. The loading line fills over the time
   that page usually takes, learned from earlier visits. */
(function () {
  if (window.__mfZoom) return; window.__mfZoom = 1;
  var D = document.documentElement, KEY = 'mf_zin', TK = 'mf_zt_';
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SEL = '.ins-header__logo a, a.ins-header__logo-inner, .ins-header__icon--cart, .ins-header__icon--account, #mf-srch, #mf-bkp';
  var BG = 'radial-gradient(60% 45% at 50% 40%,rgba(138,92,255,.35),transparent 70%),radial-gradient(50% 40% at 80% 90%,rgba(255,138,60,.14),transparent 70%),#0f0b24';
  var CSS = '#mf-zoom{position:fixed;inset:0;z-index:2147483646;pointer-events:none;background:' + BG + ';' +
    'clip-path:inset(var(--t) var(--r) var(--b) var(--l) round 16px);transition:clip-path .42s cubic-bezier(.3,.9,.25,1),opacity .28s ease;will-change:clip-path}' +
    '#mf-zoom.go{clip-path:inset(0 0 0 0 round 0)}#mf-zoom.out{opacity:0;transition:opacity .3s ease}' +
    '#mf-zoom.sl{clip-path:none;transform:translateX(-100%);box-shadow:30px 0 60px rgba(0,0,0,.5);transition:transform .42s cubic-bezier(.3,.9,.25,1),opacity .28s ease;will-change:transform}' +
    '#mf-zoom.sl.go{transform:none}' +
    '#mf-zoom img{position:absolute;left:50%;top:50%;width:92px;height:92px;margin:-46px 0 0 -46px;object-fit:contain;border-radius:50%;opacity:0;transform:scale(.4);' +
    'transition:transform .5s cubic-bezier(.2,1.3,.4,1) .08s,opacity .25s ease .08s}' +
    '#mf-zoom.go img{opacity:1;transform:scale(1)}#mf-zoom.sl img{transform:none}' +
    '#mf-zoom i{position:absolute;left:50%;top:calc(50% + 66px);width:120px;height:4px;margin-left:-60px;border-radius:4px;background:rgba(255,255,255,.12);overflow:hidden;opacity:0;transition:opacity .25s ease .15s}' +
    '#mf-zoom.go i{opacity:1}#mf-zoom i b{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:4px;background:linear-gradient(90deg,#ffd76a,#ff8a3c);transition:width .25s ease}';
  var el = null, watch = 0, bar = null, t0 = 0, kind = 'z', dest = '/';

  function css() { if (document.getElementById('mf-zoom-css')) return; var s = document.createElement('style'); s.id = 'mf-zoom-css'; s.textContent = CSS; document.head.appendChild(s); }
  function pkey(p) { p = (p || '/').replace(/\/$/, '') || '/'; if (/\/products\/search/.test(p)) return 'search'; if (/\/products\/(cart|checkout)/.test(p)) return 'cart'; if (/\/packs/.test(p)) return 'packs'; if (p === '/') return 'home'; return 'other'; }
  function expected(p) { var v = 0; try { v = +localStorage.getItem(TK + pkey(p)) || 0; } catch (e) {} return Math.max(700, Math.min(v || 1800, 8000)); }
  function learn(p, ms) { if (ms < 200 || ms > 15000) return; try { var k = TK + pkey(p), o = +localStorage.getItem(k) || 0; localStorage.setItem(k, Math.round(o ? o * .6 + ms * .4 : ms)); } catch (e) {} }
  /* determinate line: eases towards 92% over the expected time, finishes on arrival */
  function runBar(exp) {
    var st = Date.now();
    (function f() { if (!bar || !el) return; var k = (Date.now() - st) / exp; bar.style.width = (92 * (1 - Math.pow(1 - Math.min(k, 1), 2.2)) + (k > 1 ? Math.min(6, (k - 1) * 4) : 0)).toFixed(1) + '%'; requestAnimationFrame(f); })();
  }
  function remove(fade) {
    clearInterval(watch); var z = el; el = null; bar = null; if (!z) return;
    if (!fade) { z.remove(); return; }
    var b = z.querySelector('i b'); if (b) { b.style.transition = 'width .32s cubic-bezier(.3,.8,.3,1)'; b.style.width = '100%'; }
    setTimeout(function () { z.classList.add('out'); setTimeout(function () { z.remove(); }, 320); }, 420);
  }
  function play(from, dest0) {
    css(); remove(false); t0 = Date.now(); dest = dest0; kind = from.id === 'mf-bkp' ? 's' : 'z';
    var z = document.createElement('div'); z.id = 'mf-zoom';
    if (kind === 's') z.className = 'sl';
    else { var r = from.getBoundingClientRect(), W = innerWidth, Hh = innerHeight;
      z.style.setProperty('--t', Math.max(0, r.top) + 'px'); z.style.setProperty('--l', Math.max(0, r.left) + 'px');
      z.style.setProperty('--r', Math.max(0, W - r.right) + 'px'); z.style.setProperty('--b', Math.max(0, Hh - r.bottom) + 'px'); }
    var lg = document.querySelector('.ins-header__logo-inner img, .ins-header__logo img');
    z.innerHTML = (lg ? '<img alt="" src="' + (lg.currentSrc || lg.src) + '">' : '') + '<i><b></b></i>';
    document.body.appendChild(z); el = z; bar = z.querySelector('i b');
    z.getBoundingClientRect();
    requestAnimationFrame(function () { z.classList.add('go'); });
    runBar(expected(dest0));
    /* same-page app navigation (Ecwid store pages): finish once the new page is there */
    var start = location.pathname + location.search + location.hash, changedAt = 0;
    watch = setInterval(function () {
      var now = location.pathname + location.search + location.hash;
      if (now !== start && !changedAt) changedAt = Date.now();
      if (changedAt && Date.now() - changedAt > 450) { learn(location.pathname, Date.now() - t0); remove(true); }
      else if (Date.now() - t0 > 6000) remove(true);
    }, 80);
  }
  function prefetch(u) { try { var l = document.createElement('link'); l.rel = 'prefetch'; l.href = u; document.head.appendChild(l); } catch (e) {} }
  function go(u) { setTimeout(function () { location.assign(u); }, reduced ? 0 : 400); }

  /* window capture runs before every other click handler, so a full-page link can wait for the animation */
  addEventListener('click', function (e) {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var t = e.target.closest && e.target.closest(SEL); if (!t || t.closest('#mfm')) return;
    var a = t.closest('a'), u = null;
    if (t.id === 'mf-srch') {
      if (/\/products\/search/.test(location.pathname)) return;
      e.preventDefault(); e.stopPropagation();
      play(t, '/products/search');
      if (/^\/products/.test(location.pathname) && window.Ecwid && Ecwid.openPage) setTimeout(function () { Ecwid.openPage('search'); }, reduced ? 0 : 300);
      else { prefetch('/products/search'); go('/products/search'); }
      return;
    }
    if (!a) return;
    if (a.target === '_blank') return;
    var href = a.getAttribute('href') || '';
    if (!href || href.charAt(0) === '#') return;
    try { u = new URL(a.href, location.href); } catch (x) { return; }
    if (u.origin !== location.origin) return;
    if (u.pathname.replace(/\/$/, '') === location.pathname.replace(/\/$/, '')) return;
    play(t, u.pathname);
    /* logo and back-to-packs are full page loads: hold this page for the animation, load the next in the background */
    if (t.id === 'mf-bkp' || t.matches('.ins-header__logo a, a.ins-header__logo-inner')) {
      e.preventDefault(); e.stopPropagation(); prefetch(u.href); go(u.href);
    }
  }, true);

  /* leaving for a full page load: hand the screen over to the next page */
  addEventListener('beforeunload', function () {
    clearInterval(watch);
    if (el) try { sessionStorage.setItem(KEY, JSON.stringify({ t: t0, k: kind, e: expected(dest), w: bar ? Math.round(parseFloat(bar.style.width) || 10) : 10 })); } catch (e) {}
  });
  addEventListener('pageshow', function (e) { if (e.persisted) { remove(false); D.classList.remove('mf-zin', 'mf-zout'); } });
  addEventListener('popstate', function () { setTimeout(function () { remove(true); }, 350); });

  /* arriving: the head script already put up the screen (html.mf-zin). Finish it once this page is ready. */
  var arr = null; try { arr = JSON.parse(sessionStorage.getItem(KEY) || 'null'); sessionStorage.removeItem(KEY); } catch (e) {}
  if (D.classList.contains('mf-zin') || (arr && Date.now() - arr.t < 8000)) {
    var a0 = Date.now(), p = location.pathname;
    var ready = function () {
      if (D.classList.contains('mf-wait')) return false;
      if (/^\/products/.test(p)) return !!document.querySelector('.ec-store .ec-page-title, .ec-store .ec-cart, .ec-store .ec-store__search-page, .ec-store .grid__products, .ec-store .product-details');
      return Date.now() - a0 > 250;
    };
    var iv = setInterval(function () {
      if (!ready() && Date.now() - a0 < 6000) return;
      clearInterval(iv);
      if (arr) learn(p, Date.now() - arr.t);
      /* where the line is now (same curve as the head screen), then fill it to the end before fading */
      var w0 = parseFloat(D.style.getPropertyValue('--mfzw')) || 10, tt = parseFloat(D.style.getPropertyValue('--mfzt')) || 1800,
        kk = Math.min((Date.now() - a0) / tt, 1), now = w0 + (92 - w0) * (1 - Math.pow(1 - kk, 2.2));
      if (!document.getElementById('mf-zend-css')) { var cs = document.createElement('style'); cs.id = 'mf-zend-css';
        cs.textContent = '@keyframes mfzEnd{from{background-size:var(--mfzf,60%) 100%,auto}to{background-size:100% 100%,auto}}html.mf-zdone body::after{animation:mfzEnd .36s cubic-bezier(.3,.8,.3,1) forwards!important}';
        document.head.appendChild(cs); }
      D.style.setProperty('--mfzf', now.toFixed(1) + '%');
      D.classList.add('mf-zdone');
      setTimeout(function () { D.classList.add('mf-zout'); setTimeout(function () { D.classList.remove('mf-zin', 'mf-zdone', 'mf-zout'); }, 380); }, 460);
      if (pkey(p) === 'search') setTimeout(function () { var i = document.querySelector('.ec-store__search-page input[type=search], .ec-store__search-page input, .ec-search input'); if (i) i.focus(); }, 300);
    }, 60);
  }
})();

} catch (e) { if (window.console) console.error("mf pagezoom.js", e); }

/* ==== prodlinks.js ==== */
try {
(function (setInterval) {
/* MadFutShop product page shortcuts v1
   At the bottom of every product page, above the store shortcuts, the same three glowing links as the home page:
   Daily Codes, SBC Solutions, Spin the Wheel (built by hero.js, window.__mfQuick). */
(function () {
  if (window.__mfPl) return; window.__mfPl = 1;
  var CSS = '#mfh-ql.pl{background:none!important;box-shadow:none!important;clip-path:none!important;max-width:1128px;padding:8px 16px 26px!important;margin:0 auto}' +
    '@media (max-width:640px){#mfh-ql.pl{padding:8px 12px 22px!important}#mfh-ql.pl b{color:#fff!important;-webkit-text-fill-color:#fff;font-size:11.5px!important;white-space:normal!important;line-height:1.15!important}#mfh-ql.pl a{padding:13px 4px 12px!important}}' +
    '#mfh-ql.pl b,#mfh-ql.pl small{-webkit-text-fill-color:currentColor}#mfh-ql.pl b{color:#fff!important}#mfh-ql.pl small{color:rgba(255,255,255,.62)!important}' +
    '#mfh-ql.pl::before{content:"Keep exploring";display:block;margin:0 0 12px;font:700 12px/1 "Clash Display",system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#ffd76a;text-align:center}';
  function onProd() { return !!document.querySelector('.ec-store__product-page'); }
  function tick() {
    var ex = document.getElementById('mfh-ql');
    if (!onProd()) { if (ex && ex.classList.contains('pl')) ex.remove(); return; }
    var ft = document.querySelector('.ec-store .ec-footer, .ec-footer');
    if (!ft || !window.__mfQuick) return;
    if (ex && ex.classList.contains('pl') && ex.nextElementSibling === ft) return;
    if (ex && !ex.classList.contains('pl')) return;
    if (ex) ex.remove();
    if (!document.getElementById('mfpl-css')) { var s = document.createElement('style'); s.id = 'mfpl-css'; s.textContent = CSS; document.head.appendChild(s); }
    var m = document.createElement('span'); ft.parentNode.insertBefore(m, ft);
    try { window.__mfQuick(m); } catch (e) {}
    var q = document.getElementById('mfh-ql'); m.remove();
    if (q) q.classList.add('pl');
  }
  setInterval(tick, 700); setTimeout(tick, 200);
})();

})(window.__mfSI || setInterval);
} catch (e) { if (window.console) console.error("mf prodlinks.js", e); }

/* ==== aboutpg.js ==== */
try {
(function (setInterval) {
/* MadFutShop info pages v2 (/products/pages/*: About Us, Terms, Privacy, Delivery & Payment, Returns)
   Dark design like the rest of the store: gradient title, compact policy pills, the intro as a hero card,
   each section (between the <hr> lines) as its own card, and the emoji lists as tidy icon rows. */
(function () {
  if (window.__mfAbout) return; window.__mfAbout = 1;
  var D = document.documentElement;
  var CSS = [
    'html.mf-about,html.mf-about body{background:#0f0b24!important}',
    'html.mf-about .ecwid-productBrowser,html.mf-about .ec-store,html.mf-about .ec-store__content-wrapper{background:transparent!important}',
    'html.mf-about .ec-store,html.mf-about .ec-store .ec-page-body{color:rgba(255,255,255,.74)!important}',
    'html.mf-about .ec-store .ec-page-title{text-align:center;margin:8px 0 14px!important}',
    'html.mf-about .ec-store .ec-page-title h1{font:800 clamp(32px,7vw,54px)/1.05 "Clash Display",system-ui,sans-serif!important;letter-spacing:-.01em;background:linear-gradient(90deg,#fff 35%,#ffd76a 70%,#ff8a3c);-webkit-background-clip:text;background-clip:text;color:transparent!important;-webkit-text-fill-color:transparent!important;margin:0!important}',
    'html.mf-about .ec-store .ec-page-links{margin:0 auto 22px!important;max-width:720px}',
    'html.mf-about .ec-store .ec-page-links ul{display:flex!important;flex-wrap:wrap;justify-content:center;gap:6px;padding:0!important;margin:0!important;list-style:none}',
    'html.mf-about .ec-store .ec-page-links li{margin:0!important;padding:0!important}',
    'html.mf-about .ec-store .ec-page-links a{display:inline-block;padding:6px 12px!important;border-radius:999px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);font-size:12px!important;line-height:1.2!important;color:rgba(255,255,255,.72)!important;-webkit-text-fill-color:rgba(255,255,255,.72);text-decoration:none!important}',
    'html.mf-about .ec-store .ec-page-links a.mfab-on,html.mf-about .ec-store .ec-page-links .ec-link--active,html.mf-about .ec-store .ec-page-links a[aria-current]{background:linear-gradient(135deg,#ffd76a,#ff8a3c);border-color:transparent;color:#1a1300!important;-webkit-text-fill-color:#1a1300}',
    'html.mf-about .ec-page-body{max-width:760px;margin:0 auto!important}',
    'html.mf-about .ec-page-body>h1:first-child,html.mf-about .ec-page-body hr{display:none!important}',
    'html.mf-about .ec-store #mfab .mfab-card{position:relative;margin:0 0 14px;padding:22px 20px;border-radius:22px;border:1px solid rgba(255,255,255,.08);background:linear-gradient(165deg,rgba(40,31,96,.55),rgba(17,13,44,.75));box-shadow:0 18px 40px -24px rgba(0,0,0,.8);overflow:hidden}',
    'html.mf-about .ec-store #mfab .mfab-card::before{content:"";position:absolute;left:18%;right:18%;top:0;height:1px;background:linear-gradient(90deg,transparent,#8a5cff,#ffd76a,transparent)}',
    'html.mf-about .ec-store #mfab .mfab-hero{text-align:center;padding:26px 20px 24px}',
    'html.mf-about .ec-store #mfab.mfab-about .mfab-hero p:first-child{font-size:clamp(17px,3.6vw,21px)!important;line-height:1.35!important;color:#fff!important;margin:0 0 10px!important}',
    'html.mf-about .ec-store #mfab h2{margin:0 0 10px!important;font:800 clamp(20px,4.6vw,26px)/1.15 "Clash Display",system-ui,sans-serif!important;background:linear-gradient(90deg,#fff 30%,#ffd76a 80%,#ff8a3c);-webkit-background-clip:text;background-clip:text;color:transparent!important;-webkit-text-fill-color:transparent!important}',
    'html.mf-about .ec-store #mfab p{margin:0 0 10px!important;font-size:14.5px!important;line-height:1.55!important;color:rgba(255,255,255,.72)!important}',
    'html.mf-about .ec-store #mfab p:last-child{margin-bottom:0!important}',
    'html.mf-about .ec-store #mfab h3,html.mf-about .ec-store #mfab h4{margin:16px 0 8px!important;font:700 16px/1.3 "Clash Display",system-ui,sans-serif!important;color:#fff!important;-webkit-text-fill-color:#fff}',
    'html.mf-about .ec-store #mfab a{color:#ffd76a!important;-webkit-text-fill-color:#ffd76a;text-decoration:underline;text-underline-offset:2px}',
    'html.mf-about .ec-store #mfab ol{margin:12px 0!important;padding-left:20px!important;color:rgba(255,255,255,.72)}',
    'html.mf-about .ec-store #mfab ol li{background:none!important;border:0!important;padding:4px 0!important}',
    'html.mf-about .ec-store #mfab strong,#mfab b{color:#fff!important;font-weight:700}',
    'html.mf-about .ec-store #mfab ul{list-style:none!important;margin:12px 0!important;padding:0!important;display:grid;gap:8px}',
    '@media (min-width:700px){html.mf-about .ec-store #mfab ul{grid-template-columns:1fr 1fr}}',
    'html.mf-about .ec-store #mfab li{margin:0!important;padding:11px 13px!important;border-radius:14px;background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.07);font-size:13.5px!important;line-height:1.45!important;color:rgba(255,255,255,.7)!important}',
    'html.mf-about .ec-store #mfab li::marker{content:""}',
    'html.mf-about .ec-store #mfab .mfab-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:16px 0 0}',
    'html.mf-about .ec-store #mfab .mfab-stats span{padding:10px 6px;border-radius:14px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);font-size:11px;line-height:1.25;color:rgba(255,255,255,.6)}',
    'html.mf-about .ec-store #mfab .mfab-stats b{display:block;margin-bottom:3px;font:800 15px/1 "Clash Display",system-ui,sans-serif;background:linear-gradient(90deg,#ffd76a,#ff8a3c);-webkit-background-clip:text;background-clip:text;color:transparent!important;-webkit-text-fill-color:transparent}'
  ].join('');
  function on() { return /^\/products\/pages\//.test(location.pathname); }
  function isAbout() { return /^\/products\/pages\/about/.test(location.pathname); }
  function build() {
    var b = document.querySelector('.ec-store .ec-page-body');
    if (!b || b.querySelector('#mfab')) return;
    var kids = [].slice.call(b.children);
    if (!kids.length) return;
    var wrap = document.createElement('div'); wrap.id = 'mfab'; if (isAbout()) wrap.className = 'mfab-about';
    var card = null, first = true;
    function newCard(cls) { card = document.createElement('div'); card.className = 'mfab-card' + (cls ? ' ' + cls : ''); wrap.appendChild(card); }
    kids.forEach(function (k) {
      if (k.tagName === 'H1' && first && !card) { return; }
      if (k.tagName === 'HR') { card = null; return; }
      if (k.tagName === 'H2' && card && (card.querySelector('h2') || !isAbout())) card = null;
      if (!card) { newCard(first ? 'mfab-hero' : ''); }
      card.appendChild(k);
      if (k.tagName === 'H2' || k.tagName === 'P' || k.tagName === 'UL') {}
      if (first && k.tagName === 'H2') { card.classList.remove('mfab-hero'); first = false; }
    });
    var hero = wrap.querySelector('.mfab-hero');
    if (hero && isAbout()) {
      var st = document.createElement('div'); st.className = 'mfab-stats';
      st.innerHTML = '<span><b>43,500+</b>orders delivered</span><span><b>Same-day</b>delivery</span><span><b>3 socials</b>TikTok · IG · YT</span>';
      hero.appendChild(st);
    }
    b.appendChild(wrap);
  }
  /* outdated wording in the page text */
  function words() {
    var w = document.createTreeWalker(document.querySelector('.ec-store .ec-page-body') || document.body, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) if (/over 500\+ positive reviews from happy customers worldwide/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/over 500\+ positive reviews from happy customers worldwide/, '43,500+ orders delivered to happy customers worldwide');
  }
  function links() {
    [].forEach.call(document.querySelectorAll('.ec-store .ec-page-title h1, .ec-store .ec-page-body h1'), function (h) { if (/Private Policy/.test(h.textContent)) h.textContent = h.textContent.replace('Private Policy', 'Privacy Policy'); });
    [].forEach.call(document.querySelectorAll('.ec-store .ec-page-links a'), function (a) {
      if (/^\s*Private Policy\s*$/.test(a.textContent)) a.textContent = 'Privacy Policy';
      var hp = ''; try { hp = new URL(a.href, location.href).pathname; } catch (e) {} a.classList.toggle('mfab-on', hp.replace(/\/$/, '') === location.pathname.replace(/\/$/, ''));
    });
  }
  function tick() {
    var o = on();
    D.classList.toggle('mf-about', o);
    if (!o) return;
    if (!document.getElementById('mfab-css')) { var s = document.createElement('style'); s.id = 'mfab-css'; s.textContent = CSS; document.head.appendChild(s); }
    D.classList.remove('mf-light');
    try { build(); links(); words(); } catch (e) {}
  }
  setInterval(tick, 250); tick();
})();

})(window.__mfSI || setInterval);
} catch (e) { if (window.console) console.error("mf aboutpg.js", e); }

/* ==== codesdeal.js ==== */
try {
(function (setInterval) {
/* MadFutShop codes page deal card v1 (/MadFutCodes)
   A store discount code shown like one of the pack codes, second in the codes grid: copy XMAS10 and paste it at checkout
   (10% off orders over £30, created in Ecwid > Discount coupons). Change DEAL to swap the offer. */
(function () {
  if (window.__mfDeal) return; window.__mfDeal = 1;
  var DEAL = { code: 'XMAS10', big: '10% OFF', tag: 'Christmas deal', line: 'Your whole order over £30', note: 'Paste it at checkout' };
  var CSS = [
    '#mfc .mfc-card.mfdeal{background:linear-gradient(160deg,#ffd76a,#ff8a3c 45%,#8b5cf6)!important}',
    '#mfc .mfdeal .mfdeal-art{position:relative;height:297px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;overflow:hidden;border-radius:20px 20px 0 0;',
    'background:radial-gradient(70% 55% at 50% 35%,rgba(255,215,106,.35),transparent 70%),radial-gradient(60% 50% at 80% 100%,rgba(139,92,246,.45),transparent 70%),#160f33}',
    '#mfc .mfdeal .mfdeal-art::after{content:"";position:absolute;inset:-40%;background:conic-gradient(from 0deg,transparent 0 80%,rgba(255,215,106,.18) 88%,transparent 96%);animation:mfdealSpin 6s linear infinite}',
    '@keyframes mfdealSpin{to{transform:rotate(1turn)}}',
    '#mfc .mfdeal .mfdeal-tag{position:relative;z-index:1;padding:6px 12px;border-radius:999px;background:rgba(255,215,106,.14);border:1px solid rgba(255,215,106,.5);color:#ffd76a;font:700 11px/1 "Clash Display",system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase}',
    '#mfc .mfdeal .mfdeal-big{position:relative;z-index:1;font:800 clamp(44px,5vw,58px)/.95 "Clash Display",system-ui,sans-serif;text-align:center;background:linear-gradient(180deg,#fff 30%,#ffd76a 75%,#ff8a3c);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;filter:drop-shadow(0 6px 18px rgba(255,138,60,.45))}',
    '#mfc .mfdeal .mfdeal-line{position:relative;z-index:1;color:rgba(255,255,255,.8);font-size:13px;text-align:center;padding:0 14px}',
    '#mfc .mfdeal .mfdeal-code{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;box-sizing:border-box;padding:12px 14px;border-radius:14px;border:1.5px dashed rgba(255,215,106,.75);background:rgba(255,215,106,.08);cursor:pointer;color:#fff;font:800 20px/1 "Clash Display",system-ui,sans-serif;letter-spacing:.14em;transition:background .2s,transform .15s}',
    '#mfc .mfdeal .mfdeal-code:active{transform:scale(.98)}',
    '#mfc .mfdeal .mfdeal-code i{font-style:normal;flex:none;padding:7px 11px;border-radius:999px;background:linear-gradient(135deg,#ffd76a,#ff8a3c);color:#1a1300;font:700 12px/1 "Clash Display",system-ui,sans-serif;letter-spacing:.02em}',
    '#mfc .mfdeal .mfdeal-code.ok{background:rgba(74,222,128,.12);border-color:rgba(74,222,128,.8)}',
    '#mfc .mfdeal .mfdeal-code.ok i{background:#4ade80}',
    '#mfc .mfdeal .mfdeal-note{margin:10px 0 0;font-size:12px;color:rgba(255,255,255,.55);text-align:center}',
    '@media (max-width:600px){#mfc .mfdeal .mfdeal-tag{font-size:9.5px;letter-spacing:.1em;padding:5px 9px;white-space:nowrap}#mfc .mfdeal .mfdeal-big{font-size:38px}#mfc .mfdeal .mfdeal-line{font-size:12px}#mfc .mfdeal .mfdeal-code{padding:9px 8px;gap:6px;font-size:15px;letter-spacing:.06em}#mfc .mfdeal .mfdeal-code i{padding:6px 8px;font-size:10.5px}#mfc .mfdeal .mfdeal-shop{font-size:11.5px;padding:10px 8px}}',
    '#mfc .mfdeal .mfdeal-shop{display:block;margin:12px 0 0;padding:11px 12px;border-radius:999px;text-align:center;text-decoration:none!important;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);color:#fff!important;font:700 13px/1 "Clash Display",system-ui,sans-serif}'
  ].join('');
  function copy(t, b) {
    var done = function () { b.classList.add('ok'); b.querySelector('i').textContent = 'Copied ✓'; setTimeout(function () { b.classList.remove('ok'); b.querySelector('i').textContent = 'Copy'; }, 2200); };
    try { navigator.clipboard.writeText(t).then(done, fallback); } catch (e) { fallback(); }
    function fallback() { var x = document.createElement('textarea'); x.value = t; x.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(x); x.select(); try { document.execCommand('copy'); } catch (e) {} x.remove(); done(); }
    try { fetch('https://countapi.mileshilliard.com/api/v1/hit/madfutshop_st_deal_copy_' + DEAL.code, { keepalive: true }); } catch (e) {}
  }
  function card() {
    var c = document.createElement('div'); c.className = 'mfc-card mfdeal';
    c.innerHTML = '<div class="mfc-ci"><div class="mfdeal-art"><span class="mfdeal-tag">🎄 ' + DEAL.tag + '</span><div class="mfdeal-big">' + DEAL.big + '</div><div class="mfdeal-line">' + DEAL.line + '</div></div>' +
      '<div class="mfc-body"><div class="mfc-pn">Store discount code</div>' +
      '<button type="button" class="mfdeal-code" aria-label="Copy discount code ' + DEAL.code + '">' + DEAL.code + '<i>Copy</i></button>' +
      '<p class="mfdeal-note">' + DEAL.note + '</p><a class="mfdeal-shop" href="/products">Shop the store →</a></div></div>';
    c.querySelector('.mfdeal-code').addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); copy(DEAL.code, this); });
    return c;
  }
  function tick() {
    if (!/^\/madfutcodes/i.test(location.pathname)) return;
    var g = document.querySelector('#mfc .mfc-grid'); if (!g || !g.querySelector('.mfc-card:not(.mfdeal)')) return;
    if (!document.getElementById('mfdeal-css')) { var s = document.createElement('style'); s.id = 'mfdeal-css'; s.textContent = CSS; document.head.appendChild(s); }
    var d = g.querySelector('.mfdeal');
    var first = g.querySelector('.mfc-card:not(.mfdeal)');
    if (!d) { d = card(); first.parentNode.insertBefore(d, first.nextSibling); d.classList.add('on'); }
    else if (d.previousElementSibling !== first) first.parentNode.insertBefore(d, first.nextSibling);
  }
  setInterval(tick, 600); tick();
})();

})(window.__mfSI || setInterval);
} catch (e) { if (window.console) console.error("mf codesdeal.js", e); }

/* ==== polish.js ==== */
try {
(function (setInterval) {
/* MadFutShop store polish v1
   - Home product rows: show the first 8 products, then a "View all" card that opens the row's category.
   - Home rows: bold "Buy Now" like product pages; no empty star ratings.
   - Contact Us: no floating icons behind it; the three social buttons evenly spaced.
   - Product pages: no repeated name/price card in the description, tidy section headings, room above the sticky Add to Bag bar.
   - 404 page: dark design with links to Home, Packs, Daily Codes and the store. */
(function () {
  if (window.__mfPolish) return; window.__mfPolish = 1;
  var D = document.documentElement, MAX = 8;
  /* home row -> category it shows (matched by its products) */
  var ROWS = { bXWrrN: '/products/Madfut-Bundles-c158077046', U4UHrx: '/products/Madfut-Bundles-c158077046', oASWkL: '/products/Madfut-Bundles-c158077046', EWbHp9: '/products/MadFut-LTM-Points-c207426918', rJZrej: '/products/Madfut-27-Bot-Trades-c162414845', v4ZYzN: '/products/MadFut-Season-Passes-c157174016' };
  var CSS = [
    /* view all tile, drawn after the 8th product */
    "html body [id^=tile-category-products] .ins-tile__product-item.mfva-hide{display:none!important}",
    "html body .mfva-on{cursor:default;scroll-snap-type:x proximity!important}",
    "html body .mfva-on::after{content:'→' '\\A' 'View all' '\\A' attr(data-va);white-space:pre;flex:none;align-self:stretch;display:flex;align-items:center;justify-content:center;text-align:center;box-sizing:border-box;width:var(--va-w,170px);min-height:260px;padding:16px 10px;border-radius:22px;cursor:pointer;" +
      "background:radial-gradient(70% 50% at 50% 30%,rgba(255,215,106,.22),transparent 70%),linear-gradient(165deg,rgba(40,31,96,.75),rgba(17,13,44,.9));border:1px solid rgba(255,215,106,.4);color:#fff;font:800 17px/1.5 'Clash Display',system-ui,sans-serif}",
    /* bold buy now on home rows */
    '[id^=tile-category-products] .ins-tile__product-item .ins-control__button,[id^=tile-category-products] .ins-tile__product-item .ins-control__text{font-family:"Clash Display",system-ui,sans-serif!important;font-weight:700!important}',
    /* empty ratings */
    '.ins-tile__product-review.mfnr,.grid-product__review.mfnr{display:none!important}',
    /* contact us */
    '#tile-location-jduRQw .mfct-bg{display:none!important}',
    '#tile-location-jduRQw .ins-tile__row-inner{display:flex!important;flex-wrap:wrap;justify-content:center!important;gap:14px!important}',
    '#tile-location-jduRQw .social-profile__icon-wrapper{margin:0!important;padding:0!important;width:auto!important}',
    '#tile-location-jduRQw .ins-tile__icon{margin:0!important}',
    /* product page */
    '#ecwid_body .product-details__product-description .mfdz-hero{display:none!important}',
    'html.mf-satc-on body{padding-bottom:96px!important}',
    /* SBC page on phones: the chat keeps the same 'Need help?' pill as every other page, not the old edge tab */
    '@media (max-width:1024px){html.mfsx-pg.mfq-help #mfq{inset:auto 16px var(--mfq-tab-bottom,16px) auto!important}' +
    'html.mfsx-pg.mfq-help #mfq .mfq-launch{width:auto;height:44px;border-radius:999px;padding:2px;animation:mfqGlow 3.2s ease-in-out infinite}' +
    'html.mfsx-pg.mfq-help #mfq .mfq-launch-in{border-radius:999px}html.mfsx-pg.mfq-help #mfq .mfq-launch:hover{transform:translateY(-2px)}}',
    /* info pages (How This Works etc.): no rubber-band over-scroll past the header and footer */
    'html.mfinfo-pg,html.mfinfo-pg body{overscroll-behavior-y:none}',
    /* 404 */
    'html.mf-404 body{background:#0f0b24!important}',
    '#mf404{max-width:560px;margin:40px auto 60px;padding:30px 22px;border-radius:26px;text-align:center;border:1px solid rgba(255,255,255,.08);background:linear-gradient(165deg,rgba(40,31,96,.6),rgba(17,13,44,.85));box-shadow:0 30px 60px -30px rgba(0,0,0,.9);font-family:system-ui,sans-serif}',
    '#mf404 .n{font:800 clamp(64px,18vw,110px)/1 "Clash Display",system-ui,sans-serif;background:linear-gradient(180deg,#fff 30%,#ffd76a 70%,#ff8a3c);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}',
    '#mf404 h1{margin:6px 0 8px;font:800 24px/1.2 "Clash Display",system-ui,sans-serif;color:#fff}',
    '#mf404 p{margin:0 0 20px;font-size:14px;line-height:1.5;color:rgba(255,255,255,.68)}',
    '#mf404 .g{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
    '#mf404 .g a{display:block;padding:13px 10px;border-radius:16px;text-decoration:none!important;font:700 14px/1.2 "Clash Display",system-ui,sans-serif;color:#fff!important;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1)}',
    '#mf404 .g a.p{grid-column:1/-1;background:linear-gradient(135deg,#ffd76a,#ff8a3c);border:0;color:#1a1300!important}'
  ].join('');

  function css() { if (document.getElementById('mfpolish-css')) return; var s = document.createElement('style'); s.id = 'mfpolish-css'; s.textContent = CSS; document.head.appendChild(s); }

  function rows() {
    [].forEach.call(document.querySelectorAll('[id^=tile-category-products]'), function (t) {
      var items = t.querySelectorAll('.ins-tile__product-item');
      var url = ROWS[t.id.replace('tile-category-products-', '')];
      var box = items.length && items[0].parentNode;
      if (!box || items.length < MAX || !url) return;   /* rows now hold exactly 8 hand-picked products, so 8 still gets the tile */
      for (var i = 0; i < items.length; i++) items[i].classList.toggle('mfva-hide', i >= MAX);
      /* the "View all" tile is drawn with CSS after the last product, so Ecwid's row updates cannot overwrite it */
      /* write only when something changed: re-setting the same values every tick re-styles the page for nothing */
      if (!box.classList.contains('mfva-on')) box.classList.add('mfva-on');
      var va = items.length > MAX ? items.length + ' products' : 'Full range'; if (box.getAttribute('data-va') !== va) box.setAttribute('data-va', va);
      var w = Math.round(items[0].getBoundingClientRect().width), ws = w + 'px'; if (w && box.style.getPropertyValue('--va-w') !== ws) box.style.setProperty('--va-w', ws);
      if (!box.__mfva) {
        box.__mfva = url;
        box.addEventListener('click', function (e) {
          if (e.target !== box) return;
          var last = box.querySelectorAll('.ins-tile__product-item:not(.mfva-hide)'); last = last[last.length - 1];
          if (last && e.clientX > last.getBoundingClientRect().right) location.href = box.__mfva;
        });
      }
    });
  }
  function reviews() {
    [].forEach.call(document.querySelectorAll('.ins-tile__product-review:not(.mfnr-ok), .grid-product__review:not(.mfnr-ok)'), function (r) {
      var has = /\d/.test(r.textContent);
      r.classList.toggle('mfnr', !has); if (has) r.classList.add('mfnr-ok');
    });
  }
  function product() {
    if (!document.querySelector('.ec-store__product-page')) return;
    [].forEach.call(document.querySelectorAll('.mfdg details > summary:not([data-mfc])'), function (s) {
      s.setAttribute('data-mfc', '1');
      var w = document.createTreeWalker(s, NodeFilter.SHOW_TEXT), n;
      while ((n = w.nextNode())) n.nodeValue = n.nodeValue.replace(/\s*\|\s*/g, ' ').replace(/:\s*$/, '');
    });
  }
  function notFound() {
    var h = [].filter.call(document.querySelectorAll('h1,h2'), function (e) { return /^\s*404\s*:?\s*Page not found/i.test(e.textContent); })[0];
    var on = !!h; D.classList.toggle('mf-404', on);
    if (!on || document.getElementById('mf404')) return;
    var box = h.parentElement; while (box && box.parentElement && box.parentElement !== document.body && box.parentElement.querySelectorAll('h1,h2').length === 1 && !/ins-tiles|ec-store/.test(box.parentElement.className)) box = box.parentElement;
    var c = document.createElement('div'); c.id = 'mf404';
    c.innerHTML = '<div class="n">404</div><h1>This page has moved</h1><p>The link you followed is old or no longer exists. Pick up where you want to go:</p>' +
      '<div class="g"><a class="p" href="/">Go to the home page</a><a href="/packs">Open free packs</a><a href="/MadFutCodes">Daily codes</a><a href="/products">Shop the store</a><a href="/products/search">Search products</a></div>';
    box.style.display = 'none'; box.parentNode.insertBefore(c, box);
  }
  function tick() {
    css();
    try { rows(); } catch (e) {}
    try { reviews(); } catch (e) {}
    try { product(); } catch (e) {}
    try { notFound(); } catch (e) {}
  }
  setInterval(tick, 800); tick();
})();

})(window.__mfSI || setInterval);
} catch (e) { if (window.console) console.error("mf polish.js", e); }
