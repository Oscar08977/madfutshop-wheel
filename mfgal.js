/* MadFutShop on-demand piece mfgal.js: galcss.js, gallery.js (loaded by lazy.js) */
/* ==== galcss.js ==== */
try {
(window.__mfRun || function (n, f) { f(); })('galcss.js', function () {
(function (setInterval) {
/* MadFutShop animated product galleries: styles (part of mfgal.js, see gallery.js).
   Every size inside a slide is in cqw (1% of the gallery's width), so a slide looks the same on a phone,
   an iPad and a laptop. Only transform and opacity are animated, and only on the slide on screen. */
window.__mfGalCss = [
  '#mfg{position:relative;width:100%;container-type:inline-size;-webkit-user-select:none;user-select:none;font-family:"Clash Display",system-ui,sans-serif;color:#fff;-webkit-tap-highlight-color:transparent}',
  '#mfg *{box-sizing:border-box}',
  /* the store colours every b/strong with !important: take the colour back */
  '#mfg b,#mfg strong{color:inherit!important;-webkit-text-fill-color:currentColor}',
  '#mfg .hx .num,#mfg .it b,#mfg .tcnt b,#mfg .tr2 .big2{-webkit-text-fill-color:transparent!important}',
  '#mfg .cn b{color:var(--c3,#7a4706)!important}',
  '#mfg .po .wk b{color:#2b1700!important}',
  '#mfg .hs strong{color:#05282b!important}',
  '#mfg .tr{display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;border-radius:5cqw;aspect-ratio:1;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch;box-shadow:0 2cqw 7cqw rgba(0,0,0,.45),inset 0 0 0 1px rgba(255,255,255,.08)}',
  '#mfg .tr::-webkit-scrollbar{display:none}',
  '#mfg .s{flex:0 0 100%;width:100%;aspect-ratio:1;scroll-snap-align:center;scroll-snap-stop:always;position:relative;overflow:hidden;contain:layout paint;background:radial-gradient(90% 70% at 50% 8%,var(--t1),transparent 62%),radial-gradient(80% 60% at 85% 100%,var(--t2),transparent 60%),linear-gradient(165deg,#1d1745,#100c27 60%,#0b0920)}',
  /* backdrop: slow aurora, floor grid, film of dots */
  '#mfg .s .au{position:absolute;inset:-20%;background:radial-gradient(35% 30% at 30% 35%,var(--t1),transparent 70%),radial-gradient(30% 28% at 72% 60%,var(--t2),transparent 70%);opacity:.75;pointer-events:none}',
  '#mfg .s.on .au{animation:mfgAu 14s ease-in-out infinite alternate}',
  '@keyframes mfgAu{to{transform:translate3d(6%,-5%,0) rotate(18deg) scale(1.1)}}',
  '#mfg .s .fl{position:absolute;left:-30%;right:-30%;bottom:-8%;height:42%;background-image:linear-gradient(var(--g) 1px,transparent 1px),linear-gradient(90deg,var(--g) 1px,transparent 1px);background-size:7cqw 7cqw;transform:perspective(40cqw) rotateX(62deg);transform-origin:50% 100%;-webkit-mask:linear-gradient(transparent,#000 70%);mask:linear-gradient(transparent,#000 70%);opacity:.5;pointer-events:none}',
  '#mfg .s.on .fl{animation:mfgFl 3.2s linear infinite}',
  '@keyframes mfgFl{to{background-position:0 7cqw}}',
  '#mfg .s .dt{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.09) .25cqw,transparent .3cqw);background-size:4cqw 4cqw;-webkit-mask:radial-gradient(70% 60% at 50% 40%,#000,transparent);mask:radial-gradient(70% 60% at 50% 40%,#000,transparent);pointer-events:none}',
  /* labels */
  '#mfg .ch{position:absolute;left:4.5cqw;top:4.5cqw;z-index:6;display:inline-flex;align-items:center;gap:1.4cqw;padding:1.3cqw 2.6cqw 1.3cqw 1.6cqw;border-radius:9cqw;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);font-size:2.7cqw;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.85)}',
  '#mfg .ch i{width:2cqw;height:2cqw;border-radius:50%;background:var(--a1);box-shadow:0 0 1.6cqw var(--a1)}',
  '#mfg .pr{position:absolute;right:4.5cqw;top:4.5cqw;z-index:6;padding:1.3cqw 2.8cqw;border-radius:9cqw;background:linear-gradient(135deg,#ffe08a,#f3a648);color:#2a1700;font-size:3.6cqw;font-weight:700;box-shadow:0 1cqw 3cqw rgba(243,166,72,.35)}',
  '#mfg .hd{position:absolute;left:6cqw;right:6cqw;top:14cqw;z-index:5;text-align:center}',
  '#mfg .hd h3{margin:0!important;padding:0!important;font-size:6.3cqw!important;line-height:1.05!important;font-weight:700!important;letter-spacing:-.01em!important;color:#fff!important;font-family:"Clash Display",system-ui,sans-serif!important}',
  '#mfg .hd h3 em{font-style:normal;background:linear-gradient(90deg,var(--a1),var(--a2));-webkit-background-clip:text;background-clip:text;color:transparent}',
  '#mfg .hd p{margin:1.6cqw auto 0!important;padding:0!important;max-width:78cqw;font-family:Helvetica,system-ui,sans-serif!important;font-size:3.2cqw!important;line-height:1.35!important;color:rgba(255,255,255,.72)!important}',
  '#mfg .s.on .hd{animation:mfgUp .7s cubic-bezier(.2,.8,.2,1) both}',
  '@keyframes mfgUp{from{opacity:0;transform:translateY(3cqw)}}',
  '@keyframes mfgPop{from{opacity:0;transform:scale(.6)}60%{transform:scale(1.06)}to{opacity:1;transform:none}}',
  '@keyframes mfgFloat{50%{transform:translateY(-2.2cqw)}}',
  '@keyframes mfgSpin{to{transform:rotate(360deg)}}',
  '@keyframes mfgShine{0%,55%{transform:translateX(-130%) skewX(-18deg)}80%,100%{transform:translateX(230%) skewX(-18deg)}}',
  /* shine sweep for any art */
  '#mfg .sh{position:relative;display:block;overflow:hidden}',
  '#mfg .sh::after{content:"";position:absolute;top:-10%;bottom:-10%;left:0;width:38%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);transform:translateX(-130%) skewX(-18deg);pointer-events:none}',
  '#mfg .s.on .sh::after{animation:mfgShine 3.6s ease-in-out infinite}',
  '#mfg img{display:block;max-width:none;-webkit-user-drag:none;pointer-events:none}',
  /* coins built in CSS (sharp at any size) */
  '#mfg .cn{--s:20cqw;position:relative;display:grid;place-items:center;width:var(--s);height:var(--s);border-radius:50%;background:radial-gradient(circle at 34% 28%,#fff7d1 0,var(--c1,#ffd96b) 30%,var(--c2,#e0962c) 78%);box-shadow:inset 0 0 0 calc(var(--s)*.05) rgba(255,255,255,.32),inset 0 calc(var(--s)*-.06) 0 rgba(0,0,0,.18),0 calc(var(--s)*.06) calc(var(--s)*.16) rgba(0,0,0,.35)}',
  '#mfg .cn::before{content:"";position:absolute;inset:14%;border-radius:50%;border:calc(var(--s)*.03) solid rgba(120,70,0,.28)}',
  '#mfg .cn b{font-weight:700!important;font-size:calc(var(--s)*.36)!important;line-height:1!important;color:var(--c3,#7a4706);text-shadow:0 calc(var(--s)*.012) 0 rgba(255,255,255,.55);letter-spacing:-.04em!important}',
  '#mfg .cn.l{--c1:#ffb35c;--c2:#e8402c;--c3:#fff}',
  '#mfg .cn.l b{text-shadow:0 calc(var(--s)*.02) 0 rgba(120,20,0,.5)}',
  '#mfg .cn.t{--c1:#9ff2ff;--c2:#4f6bff;--c3:#fff}',
  '#mfg .cn.im{background:none;box-shadow:none;filter:drop-shadow(0 calc(var(--s)*.05) calc(var(--s)*.1) rgba(0,0,0,.45))}',
  '#mfg .cn.im::before{display:none}',
  '#mfg .cn.im img{width:100%;height:100%;border-radius:50%}',
  /* ---------- HERO ---------- */
  '#mfg .hv{position:absolute;left:0;right:0;top:9%;height:56%;display:grid;place-items:center;z-index:3}',
  '#mfg .rays{position:absolute;left:50%;top:40%;width:150cqw;height:150cqw;margin:-75cqw 0 0 -75cqw;background:repeating-conic-gradient(from 0deg,var(--r) 0 6deg,transparent 6deg 18deg);-webkit-mask:radial-gradient(closest-side,#000,transparent 75%);mask:radial-gradient(closest-side,#000,transparent 75%);opacity:.5;z-index:1;pointer-events:none}',
  '#mfg .s.on .rays{animation:mfgSpin 40s linear infinite}',
  '#mfg .ring{position:absolute;left:50%;top:40%;width:58cqw;height:58cqw;margin:-29cqw 0 0 -29cqw;border-radius:50%;border:1px solid rgba(255,255,255,.12);z-index:1}',
  '#mfg .ring::before,#mfg .ring::after{content:"";position:absolute;inset:-10cqw;border-radius:50%;border:1px dashed rgba(255,255,255,.1)}',
  '#mfg .ring::after{inset:9cqw;border:.5cqw solid transparent;border-top-color:var(--a1);border-right-color:var(--a2);opacity:.65}',
  '#mfg .s.on .ring::after{animation:mfgSpin 6s linear infinite}',
  '#mfg .hx{position:absolute;left:4cqw;right:4cqw;bottom:9cqw;z-index:5;text-align:center}',
  '#mfg .hx .num{display:block;font-weight:700!important;line-height:.95!important;letter-spacing:-.025em!important;font-size:var(--fs,17cqw)!important;background:linear-gradient(180deg,#fff 20%,var(--a1) 120%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 .8cqw 2.4cqw rgba(0,0,0,.45));font-variant-numeric:tabular-nums}',
  '#mfg .hx .u{display:inline-block;margin-top:1.6cqw;font-size:3.5cqw;font-weight:600;letter-spacing:.3em;text-transform:uppercase;color:var(--a1)}',
  '#mfg .s.on .hx{animation:mfgUp .8s .15s cubic-bezier(.2,.8,.2,1) both}',
  '#mfg .s.on .hv>*{animation:mfgPop .9s cubic-bezier(.2,.8,.2,1) both}',
  /* hero: coins */
  '#mfg .hc{position:relative;width:40cqw;height:40cqw;display:grid;place-items:center}',
  '#mfg .hc .big{--s:30cqw;z-index:2}',
  '#mfg .s.on .hc .big{animation:mfgFlip 3.4s cubic-bezier(.5,0,.3,1) infinite}',
  '@keyframes mfgFlip{0%,55%{transform:rotateY(0)}85%,100%{transform:rotateY(360deg)}}',
  '#mfg .hc .orb{position:absolute;left:50%;top:50%;width:0;height:0;z-index:3}',
  '#mfg .hc .orb .cn{--s:9cqw;position:absolute;left:-4.5cqw;top:-4.5cqw;transform:rotate(var(--a)) translateX(23cqw) rotate(calc(var(--a)*-1))}',
  '#mfg .s.on .hc .orb{animation:mfgSpin 9s linear infinite}',
  '#mfg .rain{position:absolute;inset:0;z-index:2;pointer-events:none;overflow:hidden}',
  '#mfg .rain .cn{--s:var(--z,6cqw);position:absolute;left:var(--x);top:-12cqw;opacity:0}',
  '#mfg .s.on .rain .cn{animation:mfgRain var(--d,2.6s) var(--dl,0s) linear infinite}',
  '@keyframes mfgRain{0%{opacity:0;transform:translateY(0) rotate(0)}10%{opacity:.95}85%{opacity:.9}100%{opacity:0;transform:translateY(115cqw) rotate(220deg)}}',
  /* hero: bot trades (two cards swapping) */
  '#mfg .hb{position:relative;width:70cqw;height:46cqw}',
  '#mfg .hb .c{position:absolute;top:0;width:28cqw;left:50%;margin-left:-14cqw;filter:drop-shadow(0 2cqw 3cqw rgba(0,0,0,.5))}',
  '#mfg .hb .c img{width:100%}',
  '#mfg .hb .c1{transform:translateX(-14cqw) rotate(-8deg)}',
  '#mfg .hb .c2{transform:translateX(14cqw) rotate(8deg)}',
  '#mfg .s.on .hb .c1{animation:mfgSwA 3.6s cubic-bezier(.6,0,.3,1) infinite}',
  '#mfg .s.on .hb .c2{animation:mfgSwB 3.6s cubic-bezier(.6,0,.3,1) infinite}',
  '@keyframes mfgSwA{0%,35%{transform:translateX(-14cqw) rotate(-8deg);z-index:1}50%{transform:translateX(0) translateY(-5cqw) scale(.9) rotate(0);z-index:1}65%,85%{transform:translateX(14cqw) rotate(8deg);z-index:2}100%{transform:translateX(14cqw) rotate(8deg)}}',
  '@keyframes mfgSwB{0%,35%{transform:translateX(14cqw) rotate(8deg);z-index:2}50%{transform:translateX(0) translateY(4cqw) scale(1.05) rotate(0);z-index:2}65%,85%{transform:translateX(-14cqw) rotate(-8deg);z-index:1}100%{transform:translateX(-14cqw) rotate(-8deg)}}',
  '#mfg .sw{position:absolute;left:50%;top:44%;z-index:4;width:13cqw;height:13cqw;margin:-6.5cqw 0 0 -6.5cqw;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,var(--a1),var(--a2));color:#06261f;font-size:7cqw;font-weight:700;box-shadow:0 0 0 1.2cqw rgba(255,255,255,.08),0 1.5cqw 4cqw rgba(0,0,0,.45)}',
  '#mfg .s.on .sw{animation:mfgSwR 3.6s cubic-bezier(.6,0,.3,1) infinite}',
  '@keyframes mfgSwR{0%,35%{transform:rotate(0)}65%,100%{transform:rotate(180deg)}}',
  /* hero: packs */
  '#mfg .hp{position:relative;width:60cqw;height:50cqw}',
  '#mfg .pk{position:absolute;left:50%;top:0;width:28cqw;margin-left:-14cqw;border-radius:1.6cqw;overflow:hidden;box-shadow:0 2.5cqw 5cqw rgba(0,0,0,.55),0 0 0 1px rgba(255,255,255,.12)}',
  '#mfg .pk img{width:100%}',
  '#mfg .pk .lb{position:absolute;left:0;right:0;top:38%;text-align:center;font-weight:700;font-size:var(--pf,10cqw);line-height:.9;letter-spacing:-.03em;color:#fff;text-shadow:0 .6cqw 2cqw rgba(0,0,0,.6),0 0 3cqw var(--a2);transform:rotate(-6deg)}',
  '#mfg .pk .lb small{display:block;font-size:.34em;letter-spacing:.16em;margin-top:.6cqw}',
  '#mfg .hp .p0{z-index:3}',
  '#mfg .hp .p1{z-index:2;transform:translateX(-17cqw) rotate(-14deg) scale(.86);opacity:.85}',
  '#mfg .hp .p2{z-index:2;transform:translateX(17cqw) rotate(14deg) scale(.86);opacity:.85}',
  '#mfg .s.on .hp .p0{animation:mfgFloat 3.2s ease-in-out infinite}',
  /* hero: cards of choice / generic fan */
  '#mfg .hf{position:relative;width:70cqw;height:48cqw}',
  '#mfg .hf .c{position:absolute;left:50%;top:2cqw;width:26cqw;margin-left:-13cqw;transform-origin:50% 120%;filter:drop-shadow(0 2cqw 3cqw rgba(0,0,0,.5))}',
  '#mfg .hf .c img{width:100%}',
  '#mfg .hf .c b{position:absolute;left:0;right:0;top:30%;text-align:center;font-size:12cqw!important;font-weight:700!important;color:rgba(40,20,0,.55)}',
  '#mfg .hf .c:nth-child(1){transform:rotate(-20deg)}',
  '#mfg .hf .c:nth-child(2){transform:rotate(20deg)}',
  '#mfg .hf .c:nth-child(3){z-index:2}',
  '#mfg .s.on .hf .c:nth-child(1){animation:mfgFanA 4s ease-in-out infinite}',
  '#mfg .s.on .hf .c:nth-child(2){animation:mfgFanB 4s ease-in-out infinite}',
  '#mfg .s.on .hf .c:nth-child(3){animation:mfgFloat 4s ease-in-out infinite}',
  '@keyframes mfgFanA{0%,100%{transform:rotate(-20deg)}50%{transform:rotate(-26deg) translateY(-1cqw)}}',
  '@keyframes mfgFanB{0%,100%{transform:rotate(20deg)}50%{transform:rotate(26deg) translateY(-1cqw)}}',
  '#mfg .tk{position:absolute;z-index:4;right:-2cqw;top:-2cqw;width:9cqw;height:9cqw;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,var(--a1),var(--a2));color:#fff;font-size:5cqw;font-weight:700;box-shadow:0 1cqw 2.5cqw rgba(0,0,0,.4)}',
  /* hero: single art (SBC / POTM card / tokens) */
  '#mfg .ha{position:relative;display:grid;place-items:center}',
  '#mfg .ha .art{width:var(--w,36cqw);filter:drop-shadow(0 2.5cqw 4cqw rgba(0,0,0,.55))}',
  '#mfg .ha .art img{width:100%;border-radius:var(--br,0)}',
  '#mfg .s.on .ha .art{animation:mfgFloat 3.6s ease-in-out infinite}',
  '#mfg .ha .glow{position:absolute;width:52cqw;height:52cqw;border-radius:50%;background:radial-gradient(closest-side,var(--a1),transparent);opacity:.45}',
  '#mfg .s.on .ha .glow{animation:mfgPulse 3s ease-in-out infinite}',
  '@keyframes mfgPulse{50%{transform:scale(1.15);opacity:.25}}',
  '#mfg .bdg{position:absolute;z-index:4;right:16%;top:6%;width:13cqw}',
  '#mfg .bdg img{width:100%}',
  /* hero: season pass ticket */
  '#mfg .hs{position:relative;width:38cqw;height:50cqw;border-radius:3.5cqw;background:linear-gradient(160deg,var(--a1),var(--a2) 70%,#0e3b47);box-shadow:0 3cqw 6cqw rgba(0,0,0,.5),inset 0 0 0 .6cqw rgba(255,255,255,.25);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.6cqw;overflow:hidden}',
  '#mfg .hs::before{content:"";position:absolute;left:-4cqw;right:-4cqw;top:60%;border-top:.6cqw dashed rgba(255,255,255,.45)}',
  '#mfg .hs img{width:16cqw}',
  '#mfg .hs strong{font-size:5.8cqw!important;line-height:.95!important;text-align:center;color:#05282b;letter-spacing:.02em!important}',
  '#mfg .hs span{position:absolute;bottom:4cqw;font-size:3cqw;font-weight:600;letter-spacing:.25em;color:rgba(0,40,45,.75)}',
  '#mfg .s.on .hs{animation:mfgTilt 5s ease-in-out infinite}',
  '@keyframes mfgTilt{0%,100%{transform:perspective(60cqw) rotateY(-12deg) rotateX(4deg)}50%{transform:perspective(60cqw) rotateY(12deg) rotateX(-4deg)}}',
  /* hero: deal gift box */
  '#mfg .hg{position:relative;width:46cqw;height:46cqw}',
  '#mfg .gb{position:absolute;left:8cqw;right:8cqw;bottom:2cqw;height:24cqw;border-radius:2cqw;background:linear-gradient(160deg,var(--a1),color-mix(in srgb,var(--a1) 55%,#000));box-shadow:0 3cqw 5cqw rgba(0,0,0,.5),inset 0 -2cqw 0 rgba(0,0,0,.15)}',
  '#mfg .gb::before{content:"";position:absolute;left:50%;top:0;bottom:0;width:5cqw;margin-left:-2.5cqw;background:linear-gradient(90deg,#fff3c4,#f2b54a)}',
  '#mfg .gl{position:absolute;left:6cqw;right:6cqw;bottom:25cqw;height:8cqw;border-radius:1.6cqw;background:linear-gradient(160deg,var(--a1),color-mix(in srgb,var(--a1) 60%,#000));box-shadow:0 1cqw 2cqw rgba(0,0,0,.35);transform-origin:10% 100%}',
  '#mfg .gl::before{content:"";position:absolute;left:50%;top:0;bottom:0;width:5cqw;margin-left:-2.5cqw;background:linear-gradient(90deg,#fff3c4,#f2b54a)}',
  '#mfg .gl::after{content:"";position:absolute;left:50%;top:-7cqw;width:14cqw;height:8cqw;margin-left:-7cqw;border:1.8cqw solid #f6c45a;border-bottom:0;border-radius:7cqw 7cqw 0 0}',
  '#mfg .s.on .gl{animation:mfgLid 3.8s cubic-bezier(.5,0,.3,1) infinite}',
  '@keyframes mfgLid{0%,30%{transform:none}45%,80%{transform:translate(-2cqw,-9cqw) rotate(-16deg)}95%,100%{transform:none}}',
  '#mfg .s.ph0.eve .hint{bottom:.8cqw!important;transform:translateX(-50%) scale(.82)!important;transform-origin:50% 100%}',
  '#mfg .snw{position:absolute;inset:0;overflow:hidden;pointer-events:none}',
  '#mfg .snw i{position:absolute;left:var(--x);top:-4%;width:var(--z);height:var(--z);border-radius:50%;background:#fff;opacity:.8}',
  '#mfg .s.on .snw i{animation:mfgSnw var(--d) var(--dl) linear infinite}',
  '@keyframes mfgSnw{to{transform:translate(4cqw,112cqw)}}',
  '#mfg .gp{position:absolute;left:50%;bottom:16cqw;z-index:0;width:0;height:0}',
  '#mfg .gp>*{position:absolute;left:-5cqw;top:-5cqw;opacity:0}',
  '#mfg .s.on .gp>*{animation:mfgOut 3.8s var(--dl) cubic-bezier(.2,.8,.2,1) infinite}',
  '@keyframes mfgOut{0%,32%{opacity:0;transform:translate(0,0) scale(.3)}50%{opacity:1}70%,82%{opacity:1;transform:translate(var(--tx),var(--ty)) scale(1)}95%,100%{opacity:0;transform:translate(var(--tx),calc(var(--ty) - 4cqw)) scale(.8)}}',
  '#mfg .tag{position:absolute;z-index:5;left:50%;top:-2cqw;transform:translateX(-50%) rotate(-6deg);padding:1.2cqw 3.4cqw;border-radius:2cqw;background:#fff;color:#1a1238;font-size:9cqw;font-weight:700;line-height:1;box-shadow:0 2cqw 4cqw rgba(0,0,0,.4)}',
  /* hero: unlimited (infinity path) */
  '#mfg .hu{position:relative;width:86cqw;height:43cqw}',
  '#mfg .hu svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}',
  '#mfg .hu path{fill:none;stroke-linecap:round}',
  '#mfg .hu .p1{stroke:rgba(255,255,255,.1);stroke-width:9}',
  '#mfg .hu .p2{stroke:url(#mfgGr);stroke-width:9;stroke-dasharray:90 370;filter:drop-shadow(0 0 6px var(--a1))}',
  '#mfg .s.on .hu .p2{animation:mfgDash 3s linear infinite}',
  '@keyframes mfgDash{to{stroke-dashoffset:-460}}',
  '#mfg .hu .ob{position:absolute;left:0;top:0;width:14cqw;height:14cqw;margin:-7cqw 0 0 -7cqw;offset-path:var(--op);offset-rotate:0deg;offset-distance:var(--od)}',
  '#mfg .s.on .hu .ob{animation:mfgPath 6s linear infinite}',
  '@keyframes mfgPath{from{offset-distance:var(--od)}to{offset-distance:calc(var(--od) + 100%)}}',
  '#mfg .ob img,#mfg .ob .cn{width:100%;--s:14cqw}',
  /* hero: phone (tools) */
  '#mfg .ph{position:relative;width:30cqw;height:54cqw;border-radius:5cqw;background:#0b0a17;border:1.2cqw solid #2c2850;box-shadow:0 3cqw 6cqw rgba(0,0,0,.55),inset 0 0 0 1px rgba(255,255,255,.08);overflow:hidden}',
  '#mfg .ph::before{content:"";position:absolute;left:50%;top:1.4cqw;width:9cqw;height:2cqw;margin-left:-4.5cqw;border-radius:2cqw;background:#000;z-index:3}',
  '#mfg .ph .scr{position:absolute;inset:0;background:linear-gradient(170deg,#2a1d63,#120d2c);display:grid;place-items:center}',
  '#mfg .ph .ic{width:15cqw;height:15cqw;border-radius:3.6cqw;display:grid;place-items:center;font-size:8cqw;background:linear-gradient(135deg,var(--a1),var(--a2));box-shadow:0 1.5cqw 3cqw rgba(0,0,0,.4)}',
  /* ---------- FEATURE scenes ---------- */
  '#mfg .sc{position:absolute;left:0;right:0;bottom:6cqw;height:56%;z-index:4;display:grid;place-items:center}',
  /* coins: cards turn into coins */
  '#mfg .qs{position:relative;display:flex;gap:6cqw;margin-top:12cqw}',
  '#mfg .qs .q{position:relative;width:20cqw;height:28cqw}',
  '#mfg .qs .q img{width:100%;position:absolute;left:0;top:0;filter:drop-shadow(0 1.5cqw 2cqw rgba(0,0,0,.5))}',
  '#mfg .qs .q .cn{--s:12cqw;position:absolute;left:4cqw;top:8cqw;opacity:0}',
  '#mfg .qs .q .sl{position:absolute;left:50%;bottom:-6cqw;transform:translateX(-50%);font-size:2.6cqw;font-weight:600;letter-spacing:.14em;color:var(--a1);white-space:nowrap;opacity:0}',
  '#mfg .s.on .qs .q img{animation:mfgQsA 4.4s var(--dl) ease-in-out infinite}',
  '#mfg .s.on .qs .q .cn{animation:mfgQsB 4.4s var(--dl) ease-in-out infinite}',
  '#mfg .s.on .qs .q .sl{animation:mfgQsC 4.4s var(--dl) ease-in-out infinite}',
  '@keyframes mfgQsA{0%,15%{opacity:1;transform:none}30%,100%{opacity:0;transform:rotateY(90deg) scale(.8)}}',
  '@keyframes mfgQsB{0%,26%{opacity:0;transform:scale(.4)}36%{opacity:1;transform:scale(1.15)}55%{opacity:1;transform:none}80%{opacity:0;transform:translateY(-30cqw) scale(.5)}100%{opacity:0}}',
  '@keyframes mfgQsC{0%,20%{opacity:0}30%,60%{opacity:1}75%,100%{opacity:0}}',
  '#mfg .bal{position:absolute;top:35cqw;left:50%;transform:translateX(-50%);z-index:5;display:flex;align-items:center;gap:2cqw;padding:1.6cqw 3.6cqw 1.6cqw 1.6cqw;border-radius:9cqw;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.14);font-size:5.4cqw;font-weight:700;white-space:nowrap;font-variant-numeric:tabular-nums}',
  '#mfg .bal .cn{--s:7cqw}',
  /* bot: trade window */
  '#mfg .tw{width:78cqw;border-radius:3cqw;background:linear-gradient(170deg,rgba(80,40,160,.55),rgba(14,60,70,.55));border:1px solid rgba(255,255,255,.14);padding:3cqw;box-shadow:0 3cqw 6cqw rgba(0,0,0,.45);margin-top:10cqw}',
  '#mfg .tw .cols{display:grid;grid-template-columns:1fr auto 1fr;gap:2cqw;align-items:center}',
  '#mfg .tw .col{display:flex;flex-direction:column;align-items:center;gap:1.6cqw}',
  '#mfg .tw .col>small{font-size:2.5cqw;font-weight:600;letter-spacing:.16em;color:rgba(255,255,255,.65)}',
  '#mfg .tw .row{display:flex;gap:1.4cqw}',
  '#mfg .hx2{width:9.5cqw;height:11cqw;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);background:rgba(255,255,255,.1);display:grid;place-items:center;color:rgba(255,255,255,.4);font-size:5cqw}',
  '#mfg .tw .cd{width:9.5cqw;opacity:0}',
  '#mfg .tw .cd img{width:100%;filter:drop-shadow(0 .8cqw 1.2cqw rgba(0,0,0,.5))}',
  '#mfg .s.on .tw .cd{animation:mfgTwC 5s var(--dl) cubic-bezier(.2,.8,.2,1) infinite}',
  '@keyframes mfgTwC{0%{opacity:0;transform:translateY(-6cqw) scale(.6)}12%,82%{opacity:1;transform:none}92%,100%{opacity:0;transform:translateY(4cqw)}}',
  '#mfg .tw .ar{font-size:7cqw;color:var(--a1)}',
  '#mfg .tw .ok{margin-top:2.6cqw;height:8cqw;border-radius:2cqw;display:grid;place-items:center;background:rgba(255,255,255,.08);font-size:3.4cqw;font-weight:700;letter-spacing:.16em;position:relative;overflow:hidden}',
  '#mfg .tw .ok::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,var(--a1),var(--a2));transform:scaleX(0);transform-origin:0 50%}',
  '#mfg .s.on .tw .ok::before{animation:mfgOk 5s ease-in-out infinite}',
  '@keyframes mfgOk{0%,40%{transform:scaleX(0)}58%,85%{transform:scaleX(1)}95%,100%{transform:scaleX(0);opacity:0}}',
  '#mfg .tw .ok span{position:absolute;inset:0;display:grid;place-items:center}',
  '#mfg .tw .ok .b{opacity:0;color:#04221c}',
  '#mfg .s.on .tw .ok .a{animation:mfgOkA 5s steps(1) infinite}',
  '#mfg .s.on .tw .ok .b{animation:mfgOkB 5s steps(1) infinite}',
  '@keyframes mfgOkA{0%,55%{opacity:1}56%,90%{opacity:0}91%,100%{opacity:1}}',
  '@keyframes mfgOkB{0%,55%{opacity:0}56%,90%{opacity:1}91%,100%{opacity:0}}',
  '#mfg .left{margin-top:2.4cqw;text-align:center;font-size:3cqw;color:rgba(255,255,255,.7)}',
  '#mfg .left b{color:var(--a1);font-variant-numeric:tabular-nums}',
  /* ltm: unlock meter */
  '#mfg .lu{display:flex;flex-direction:column;align-items:center;gap:3cqw;margin-top:10cqw}',
  '#mfg .lu .c{position:relative;width:24cqw}',
  '#mfg .lu .c img{width:100%;filter:brightness(0) drop-shadow(0 0 .1cqw rgba(255,255,255,.5));opacity:.8}',
  '#mfg .lu .c .q{position:absolute;left:0;right:0;top:32%;text-align:center;font-size:12cqw;font-weight:700;color:rgba(255,255,255,.25)}',
  '#mfg .s.on .lu .c img{animation:mfgRev 5s ease-in-out infinite}',
  '#mfg .s.on .lu .c .q{animation:mfgRevQ 5s ease-in-out infinite}',
  '@keyframes mfgRev{0%,58%{filter:brightness(0);opacity:.8;transform:none}66%{filter:brightness(2.2);opacity:1;transform:scale(1.08)}75%,92%{filter:brightness(1);opacity:1;transform:none}100%{filter:brightness(0);opacity:.8}}',
  '@keyframes mfgRevQ{0%,58%{opacity:1}62%,96%{opacity:0}100%{opacity:1}}',
  '#mfg .bar{position:relative;width:70cqw;height:5cqw;border-radius:5cqw;background:rgba(255,255,255,.1);overflow:hidden;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}',
  '#mfg .bar i{position:absolute;inset:0;border-radius:5cqw;background:linear-gradient(90deg,var(--a2),var(--a1));transform:scaleX(0);transform-origin:0 50%}',
  '#mfg .s.on .lu .bar i{animation:mfgBar 5s cubic-bezier(.4,0,.2,1) infinite}',
  '@keyframes mfgBar{0%{transform:scaleX(0)}58%,92%{transform:scaleX(1)}100%{transform:scaleX(0)}}',
  '#mfg .stamp{position:absolute;z-index:6;padding:1.4cqw 3.4cqw;border:.7cqw solid var(--a1);border-radius:2cqw;color:var(--a1);font-size:5.6cqw;font-weight:700;letter-spacing:.12em;transform:rotate(-10deg);opacity:0;background:rgba(10,8,30,.55)}',
  '#mfg .s.on .lu .stamp{animation:mfgStamp 5s ease-out infinite}',
  '@keyframes mfgStamp{0%,62%{opacity:0;transform:rotate(-10deg) scale(1.8)}68%,92%{opacity:1;transform:rotate(-10deg) scale(1)}100%{opacity:0}}',
  /* packs: pack opening */
  '#mfg .po{position:relative;width:60cqw;height:50cqw;margin-top:12cqw}',
  '#mfg .po .pk{top:2cqw;width:27cqw;margin-left:-13.5cqw}',
  '#mfg .s.on .po .pk{animation:mfgPk 5.4s ease-in infinite}',
  '@keyframes mfgPk{0%{transform:none;opacity:1}6%{transform:rotate(-3deg)}10%{transform:rotate(3deg)}14%{transform:rotate(-4deg)}18%{transform:rotate(4deg)}22%{transform:rotate(-5deg) scale(1.03)}26%{transform:rotate(5deg) scale(1.05)}30%{transform:scale(1.12);opacity:1}36%{transform:translateY(-12cqw) scale(.6);opacity:0}96%{opacity:0;transform:none}100%{opacity:1;transform:none}}',
  '#mfg .po .fx{position:absolute;left:50%;top:44%;width:90cqw;height:90cqw;margin:-45cqw 0 0 -45cqw;border-radius:50%;background:radial-gradient(closest-side,#fff,var(--a1) 25%,transparent 70%);opacity:0;transform:scale(.2)}',
  '#mfg .s.on .po .fx{animation:mfgFx 5.4s ease-out infinite}',
  '@keyframes mfgFx{0%,29%{opacity:0;transform:scale(.2)}33%{opacity:1;transform:scale(1)}48%,100%{opacity:0;transform:scale(1.4)}}',
  '#mfg .po .wk{position:absolute;left:50%;top:0;width:28cqw;margin-left:-14cqw;opacity:0}',
  '#mfg .po .wk img{width:100%;filter:drop-shadow(0 0 4cqw var(--a1))}',
  '#mfg .po .wk b{position:absolute;left:12%;top:11%;font-size:7.5cqw!important;line-height:1!important;font-weight:700!important;color:#2b1700;font-variant-numeric:tabular-nums}',
  '#mfg .s.on .po .wk{animation:mfgWk 5.4s cubic-bezier(.2,.8,.2,1) infinite}',
  '@keyframes mfgWk{0%,34%{opacity:0;transform:perspective(60cqw) rotateY(180deg) scale(.5)}46%{opacity:1;transform:perspective(60cqw) rotateY(0) scale(1.1)}52%,90%{opacity:1;transform:none}98%,100%{opacity:0;transform:scale(.9)}}',
  /* cards of choice: search picker */
  '#mfg .pick{width:78cqw;margin-top:10cqw;display:flex;flex-direction:column;gap:2cqw}',
  '#mfg .srch{height:10cqw;border-radius:5cqw;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.16);display:flex;align-items:center;gap:2cqw;padding:0 3.4cqw;font-size:4cqw;font-weight:600}',
  '#mfg .srch svg{width:4.4cqw;height:4.4cqw;fill:none;stroke:rgba(255,255,255,.7);stroke-width:2.6}',
  '#mfg .srch .ty{display:inline-block;overflow:hidden;white-space:nowrap;border-right:.5cqw solid var(--a1);width:0}',
  '#mfg .s.on .srch .ty{animation:mfgType 4.6s steps(var(--n)) infinite}',
  '@keyframes mfgType{0%{width:0}35%,80%{width:calc(var(--n) * 1ch + .2ch)}92%,100%{width:0}}',
  '#mfg .res{display:flex;flex-direction:column;gap:1.4cqw}',
  '#mfg .res div{height:9cqw;border-radius:2.4cqw;background:rgba(255,255,255,.06);display:flex;align-items:center;gap:2.4cqw;padding:0 2.4cqw;font-size:3.4cqw;font-weight:600;color:rgba(255,255,255,.8);opacity:0}',
  '#mfg .res div img{width:5.6cqw}',
  '#mfg .res div em{margin-left:auto;font-style:normal;width:6cqw;height:6cqw;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.1);font-size:3.4cqw}',
  '#mfg .s.on .res div{animation:mfgRes 4.6s var(--dl) ease-out infinite}',
  '@keyframes mfgRes{0%,36%{opacity:0;transform:translateY(2cqw)}44%,88%{opacity:1;transform:none}96%,100%{opacity:0}}',
  '#mfg .res .hit{background:linear-gradient(90deg,rgba(255,255,255,.16),rgba(255,255,255,.06));box-shadow:inset 0 0 0 1px var(--a1)}',
  '#mfg .res .hit em{background:var(--a1);color:#091a3a}',
  '#mfg .s.on .res .hit em{animation:mfgPopT 4.6s ease-out infinite}',
  '@keyframes mfgPopT{0%,55%{transform:scale(0)}62%{transform:scale(1.3)}68%,100%{transform:scale(1)}}',
  /* season pass: level track */
  '#mfg .trk{position:relative;width:84cqw;height:30cqw;margin-top:12cqw}',
  '#mfg .trk .ln{position:absolute;left:6cqw;right:6cqw;top:50%;height:1.6cqw;margin-top:-.8cqw;border-radius:2cqw;background:rgba(255,255,255,.1);overflow:hidden}',
  '#mfg .trk .ln i{position:absolute;inset:0;background:linear-gradient(90deg,var(--a2),var(--a1));transform:scaleX(0);transform-origin:0 50%}',
  '#mfg .s.on .trk .ln i{animation:mfgBar 6s cubic-bezier(.45,0,.3,1) infinite}',
  '#mfg .trk .nd{position:absolute;top:50%;width:14cqw;height:14cqw;margin:-7cqw 0 0 -7cqw;border-radius:50%;display:grid;place-items:center;background:#1c1840;border:.6cqw solid rgba(255,255,255,.14);left:var(--x)}',
  '#mfg .trk .nd>*{transform:scale(.7);opacity:.35}',
  '#mfg .trk .nd .cn{--s:8cqw}',
  '#mfg .trk .nd img{width:8cqw}',
  '#mfg .trk .nd span{font-size:5.4cqw;color:var(--a1)}',
  '#mfg .trk .nd small{position:absolute;top:110%;font-size:2.6cqw;letter-spacing:.12em;color:rgba(255,255,255,.6);white-space:nowrap;opacity:1;transform:none}',
  '#mfg .s.on .trk .nd{animation:mfgNd 6s var(--dl) ease-out infinite}',
  '#mfg .s.on .trk .nd>*:not(small){animation:mfgNdI 6s var(--dl) ease-out infinite}',
  '@keyframes mfgNd{0%{border-color:rgba(255,255,255,.14);box-shadow:none}6%,92%{border-color:var(--a1);box-shadow:0 0 3cqw var(--a1)}100%{border-color:rgba(255,255,255,.14)}}',
  '@keyframes mfgNdI{0%{transform:scale(.7);opacity:.35}6%{transform:scale(1.25);opacity:1}12%,92%{transform:none;opacity:1}100%{transform:scale(.7);opacity:.35}}',
  /* SBC: squad fills */
  '#mfg .sq{position:relative;width:80cqw;height:46cqw;margin-top:12cqw;border-radius:3cqw;background:linear-gradient(180deg,rgba(40,140,80,.35),rgba(20,70,40,.35));border:1px solid rgba(255,255,255,.12);overflow:hidden}',
  '#mfg .sq::before{content:"";position:absolute;left:50%;top:-14cqw;width:24cqw;height:24cqw;margin-left:-12cqw;border-radius:50%;border:1px solid rgba(255,255,255,.18)}',
  '#mfg .sq::after{content:"";position:absolute;left:0;right:0;top:0;border-top:1px solid rgba(255,255,255,.18)}',
  '#mfg .sq .sl{position:absolute;left:var(--x);top:var(--y);width:9cqw;height:12.5cqw;margin:-6.25cqw 0 0 -4.5cqw;border-radius:1.2cqw;border:1px dashed rgba(255,255,255,.3)}',
  '#mfg .sq .sl img{width:100%;opacity:0}',
  '#mfg .s.on .sq .sl img{animation:mfgSl 6s var(--dl) cubic-bezier(.2,.8,.2,1) infinite}',
  '@keyframes mfgSl{0%{opacity:0;transform:translateY(-4cqw) scale(1.4)}6%,90%{opacity:1;transform:none}100%{opacity:0}}',
  '#mfg .sq .rw{position:absolute;inset:0;display:grid;place-items:center;background:rgba(8,6,24,.7);opacity:0}',
  '#mfg .sq .rw .art{width:24cqw}',
  '#mfg .sq .rw .art img{width:100%}',
  '#mfg .s.on .sq .rw{animation:mfgRw 6s ease-out infinite}',
  '@keyframes mfgRw{0%,62%{opacity:0}68%,92%{opacity:1}100%{opacity:0}}',
  '#mfg .s.on .sq .rw .art{animation:mfgRwA 6s cubic-bezier(.2,.8,.2,1) infinite}',
  '@keyframes mfgRwA{0%,62%{transform:scale(.4) rotate(-12deg)}72%,100%{transform:none}}',
  '#mfg .sq .stamp{left:4cqw;top:4cqw}',
  '#mfg .s.on .sq .stamp{animation:mfgStampB 6s ease-out infinite}',
  '@keyframes mfgStampB{0%,66%{opacity:0;transform:rotate(-10deg) scale(1.8)}72%,92%{opacity:1;transform:rotate(-10deg) scale(1)}100%{opacity:0}}',
  /* unlimited: counter that never stops */
  '#mfg .inf{display:flex;flex-direction:column;align-items:center;gap:3cqw;margin-top:12cqw}',
  '#mfg .inf .meter{display:flex;gap:4cqw}',
  '#mfg .inf .mt{width:36cqw;padding:3cqw;border-radius:3cqw;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);display:flex;flex-direction:column;align-items:center;gap:1.6cqw}',
  '#mfg .inf .mt .ic{width:14cqw;height:14cqw;display:grid;place-items:center}',
  '#mfg .inf .mt .ic img{width:12cqw}',
  '#mfg .inf .mt .ic .cn{--s:12cqw}',
  '#mfg .inf .mt b{font-size:6cqw!important;font-variant-numeric:tabular-nums}',
  '#mfg .inf .mt span{font-size:2.8cqw;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.6);text-align:center}',
  '#mfg .inf .mt .rf{white-space:nowrap;font-size:2.4cqw;color:var(--a1);letter-spacing:.1em}',
  /* tools */
  /* H&L helper app */
  '#mfg .hlp{width:32cqw;height:58cqw}',
  '#mfg .hv .hlp{transform:scale(.8);margin:-6cqw 0}',
  '#mfg .tools .hlp{transform:scale(.7);margin:-9cqw -5cqw}',
  '#mfg .tools:has(.hlp){margin-top:6cqw}',
  '#mfg .hlp .scr{display:block}',
  '#mfg .hlp .ans{position:absolute;left:2.6cqw;right:2.6cqw;top:6cqw;height:7.4cqw;border-radius:4cqw;overflow:hidden;z-index:2;box-shadow:0 0 4cqw rgba(44,230,140,.55)}',
  '#mfg .hlp .ans b{position:absolute;inset:0;display:grid;place-items:center;font-size:3.6cqw!important;font-weight:800!important;letter-spacing:.06em;color:#06281a!important;-webkit-text-fill-color:currentColor!important;background:#2ce68c}',
  '#mfg .hlp .ans b.a2{background:#ff4fa0;color:#fff!important;opacity:0}',
  '#mfg .s.on .hlp .ans b.a2{animation:mfgHlFlip 3.2s 1s infinite steps(1)}',
  '#mfg .s.on .hlp .ans{animation:mfgHlGlow 3.2s 1s infinite steps(1)}',
  '@keyframes mfgHlFlip{0%{opacity:0}50%{opacity:1}100%{opacity:0}}',
  '@keyframes mfgHlGlow{0%{box-shadow:0 0 4cqw rgba(44,230,140,.6)}50%{box-shadow:0 0 4cqw rgba(255,79,160,.6)}}',
  '#mfg .hlp .cds{position:absolute;left:2.4cqw;right:2.4cqw;top:18cqw;display:flex;gap:1.6cqw}',
  '#mfg .hlp .cds i{position:relative;flex:1;display:block}',
  '#mfg .hlp .cds img{width:100%;display:block;filter:drop-shadow(0 1cqw 1.6cqw rgba(0,0,0,.5))}',
  '#mfg .hlp .cds em{position:absolute;left:0;right:0;top:36%;text-align:center;font-style:normal;font-size:6cqw;font-weight:800;color:#3a2a10!important}',
  '#mfg .s.on .hlp .cds i:last-child{animation:mfgHlCard 3.2s 1s infinite}',
  '@keyframes mfgHlCard{0%,40%{transform:none}45%{transform:scale(1.06) rotate(2deg)}55%,100%{transform:none}}',
  '#mfg .hlp .btn{position:absolute;left:2.4cqw;right:2.4cqw;bottom:4cqw;display:flex;gap:1.6cqw}',
  '#mfg .hlp .btn u{flex:1;text-decoration:none;text-align:center;padding:1.6cqw 0;border-radius:1.8cqw;font-size:2.4cqw;font-weight:800;color:#fff;background:rgba(255,255,255,.12)}',
  '#mfg .hlp .btn u:last-child{background:#2ce68c;color:#06281a}',
  '#mfg .hlc{position:absolute;right:16cqw;bottom:-2cqw;z-index:4;animation:mfgFloat 3s ease-in-out infinite}',
  '#mfg .hlad .b em{font-style:normal;font-size:2.6cqw;font-weight:700;letter-spacing:.1em;color:#fff;background:#ff4fa0;padding:.6cqw 1.6cqw;border-radius:2cqw;white-space:nowrap}',
  '#mfg .hlad .b.me em{color:#140d2a;background:var(--a1)}',
  '#mfg .hlad .b strong{font-size:4.4cqw;font-weight:800;color:#fff!important;white-space:nowrap}',
  '#mfg .hlad .b.me strong{color:var(--a1)!important}',
  '#mfg .ph .ad{position:absolute;left:3cqw;right:3cqw;height:9cqw;border-radius:1.6cqw;background:linear-gradient(90deg,#ff5d7a,#ffb347);display:grid;place-items:center;font-size:3cqw;font-weight:700;color:#fff;top:var(--y);opacity:0}',
  '#mfg .s.on .ph .ad{animation:mfgAd 4s var(--dl) ease-in-out infinite}',
  '@keyframes mfgAd{0%{opacity:0;transform:scale(.8)}10%,40%{opacity:1;transform:none}50%{opacity:1;transform:none;filter:grayscale(1)}62%,100%{opacity:0;transform:translateX(30cqw) rotate(12deg)}}',
  '#mfg .ph .tp{position:absolute;left:50%;top:55%;width:12cqw;height:12cqw;margin:-6cqw;border-radius:50%;border:.6cqw solid var(--a1);opacity:0}',
  '#mfg .s.on .ph .tp{animation:mfgTap .5s var(--dl) ease-out infinite}',
  '@keyframes mfgTap{0%{opacity:1;transform:scale(.3)}100%{opacity:0;transform:scale(1.4)}}',
  '#mfg .tools{display:flex;align-items:center;gap:6cqw;margin-top:12cqw}',
  '#mfg .tcnt{display:flex;flex-direction:column;gap:1cqw}',
  '#mfg .tcnt b{font-size:11cqw!important;line-height:1!important;font-variant-numeric:tabular-nums;background:linear-gradient(180deg,#fff,var(--a1));-webkit-background-clip:text;background-clip:text;color:transparent}',
  '#mfg .tcnt span{font-size:3cqw;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.6)}',
  /* pack creator: pick a pack, then cards per pack */
  '#mfg .pcb{width:78cqw;margin-top:12cqw;display:flex;flex-direction:column;gap:1.6cqw;padding:2.6cqw 3.4cqw;border-radius:3.4cqw;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12)}',
  '#mfg .pcb small{font-size:2.8cqw;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.65)}',
  '#mfg .po3{display:flex;gap:3cqw;justify-content:center;margin-bottom:2.4cqw}',
  '#mfg .po3 .o{position:relative;width:11cqw;border-radius:1.4cqw;overflow:visible;opacity:.45;transform:scale(.92)}',
  '#mfg .po3 .o img{width:100%;border-radius:1.4cqw}',
  '#mfg .po3 .o em{position:absolute;left:50%;bottom:-2.6cqw;transform:translateX(-50%);font-style:normal;font-size:2.6cqw;font-weight:700;padding:.4cqw 1.6cqw;border-radius:2cqw;background:#120e2c;white-space:nowrap}',
  '#mfg .s.on .po3 .o{animation:mfgPick 4.5s var(--dl) ease-in-out infinite}',
  '@keyframes mfgPick{0%,4%{opacity:.45;transform:scale(.92);box-shadow:none}8%,30%{opacity:1;transform:scale(1.06);box-shadow:0 0 0 .6cqw var(--a1),0 0 4cqw var(--a1)}34%,100%{opacity:.45;transform:scale(.92);box-shadow:none}}',
  '#mfg .stp{display:flex;align-items:center;justify-content:center;gap:4cqw;margin-top:.6cqw}',
  '#mfg .stp .bt{width:8.4cqw;height:8.4cqw;border-radius:50%;display:grid;place-items:center;font-size:6cqw;font-weight:700;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16)}',
  '#mfg .stp .bt.on{background:linear-gradient(135deg,var(--a1),var(--a2));color:#140d2a}',
  '#mfg .s.on .stp .bt.on{animation:mfgTapB .75s ease-in-out infinite}',
  '@keyframes mfgTapB{0%,70%,100%{transform:none}80%{transform:scale(.85)}}',
  '#mfg .stp .nw{height:10cqw;overflow:hidden;min-width:14cqw;text-align:center}',
  '#mfg .stp .st2{display:flex;flex-direction:column}',
  '#mfg .stp .st2 b{height:10cqw;line-height:10cqw!important;font-size:8.4cqw!important;font-variant-numeric:tabular-nums}',
  '#mfg .s.on .stp .st2{animation:mfgRoll 4.5s steps(6) infinite}',
  '@keyframes mfgRoll{to{transform:translateY(-60cqw)}}',
  /* generic: collection grid fill */
  '#mfg .cg{display:grid;grid-template-columns:repeat(5,12cqw);gap:2cqw;margin-top:12cqw}',
  '#mfg .cg i{display:block;width:12cqw;height:16cqw;border-radius:1.6cqw;border:1px dashed rgba(255,255,255,.25);background-size:cover;background-position:center}',
  '#mfg .cg i::before{content:"";display:block;width:100%;height:100%;border-radius:inherit;background:inherit;background-image:var(--im);background-size:cover;background-position:center;opacity:0}',
  '#mfg .s.on .cg i::before{animation:mfgSl 6s var(--dl) ease-out infinite}',
  '#mfg .pct{margin-top:3cqw;font-size:5cqw;font-weight:700;text-align:center;font-variant-numeric:tabular-nums;color:var(--a1)}',
  /* ---------- WHAT YOU GET ---------- */
  '#mfg .inc{position:absolute;left:5cqw;right:5cqw;top:33cqw;bottom:6cqw;z-index:4;display:grid;gap:2.4cqw;align-content:center}',
  '#mfg .inc.n1{grid-template-columns:1fr}',
  '#mfg .inc.n2,#mfg .inc.n4{grid-template-columns:1fr 1fr}',
  '#mfg .inc.n3,#mfg .inc.n5,#mfg .inc.n6{grid-template-columns:1fr 1fr 1fr}',
  '#mfg .it{position:relative;border-radius:3cqw;padding:3cqw 1.6cqw 2.6cqw;background:linear-gradient(170deg,rgba(255,255,255,.1),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.12);display:flex;flex-direction:column;align-items:center;gap:1.2cqw;text-align:center;overflow:hidden}',
  '#mfg .it::before{content:"";position:absolute;left:50%;top:-30%;width:80%;height:70%;margin-left:-40%;background:radial-gradient(closest-side,var(--t1),transparent);pointer-events:none}',
  '#mfg .it .ic{position:relative;height:14cqw;display:grid;place-items:center}',
  '#mfg .it .ic img{height:14cqw;width:auto;filter:drop-shadow(0 1cqw 1.6cqw rgba(0,0,0,.45))}',
  '#mfg .it .ic .cn{--s:12cqw}',
  '#mfg .it .ic .bd{position:absolute;right:-2.4cqw;bottom:-.6cqw;padding:.4cqw 1.2cqw;border-radius:2cqw;background:var(--a1);color:#120d2c;font-size:2.4cqw;font-weight:700}',
  '#mfg .it b{font-size:6.4cqw!important;line-height:1!important;font-weight:700!important;font-variant-numeric:tabular-nums;background:linear-gradient(180deg,#fff,var(--a1));-webkit-background-clip:text;background-clip:text;color:transparent}',
  '#mfg .it span{font-size:2.7cqw;line-height:1.2;color:rgba(255,255,255,.65);letter-spacing:.04em}',
  '#mfg .inc.n1 .it{padding:5cqw 4cqw;gap:2cqw}',
  '#mfg .inc.n1 .it .ic,#mfg .inc.n1 .it .ic img{height:24cqw}',
  '#mfg .inc.n1 .it .ic .cn{--s:22cqw}',
  '#mfg .inc.n1 .it b{font-size:12cqw!important}',
  '#mfg .inc.n1 .it span{font-size:3.6cqw}',
  '#mfg .inc.n2 .it b{font-size:8.6cqw!important}',
  '#mfg .inc.n2 .it .ic,#mfg .inc.n2 .it .ic img{height:18cqw}',
  '#mfg .inc.n2 .it .ic .cn{--s:16cqw}',
  '#mfg .s.on .it{animation:mfgPop .7s var(--dl) cubic-bezier(.2,.8,.2,1) both}',
  '#mfg .s.on .it .ic{animation:mfgFloat 3.4s var(--dl) ease-in-out infinite}',
  /* ---------- VALUE ---------- */
  '#mfg .eq{position:absolute;left:5cqw;right:5cqw;top:36cqw;bottom:8cqw;z-index:4;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw}',
  '#mfg .eq .ln2{display:flex;align-items:center;gap:3cqw}',
  '#mfg .eq .bx{padding:2.6cqw 4cqw;border-radius:3cqw;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);text-align:center}',
  '#mfg .eq .bx b{display:block;font-size:7.4cqw!important;line-height:1!important}',
  '#mfg .eq .bx span{font-size:2.6cqw;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.6)}',
  '#mfg .eq .op{font-size:7cqw;color:rgba(255,255,255,.45);font-weight:600}',
  '#mfg .eq .res2{position:relative;padding:3.4cqw 7cqw;border-radius:4cqw;background:linear-gradient(135deg,var(--a1),var(--a2));color:#140d2a;text-align:center;box-shadow:0 2cqw 6cqw var(--t1)}',
  '#mfg .eq .res2 b{display:block;font-size:13cqw!important;line-height:1!important;font-variant-numeric:tabular-nums}',
  '#mfg .eq .res2 span{font-size:3cqw;font-weight:600;letter-spacing:.16em;text-transform:uppercase}',
  '#mfg .s.on .eq>*{animation:mfgPop .7s var(--dl) cubic-bezier(.2,.8,.2,1) both}',
  /* deal tier ladder */
  '#mfg .lad{position:absolute;left:6cqw;right:6cqw;top:36cqw;bottom:9cqw;z-index:4;display:flex;align-items:flex-end;gap:1.6cqw}',
  '#mfg .lad .b{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:1.2cqw;height:100%}',
  '#mfg .lad .b i{display:block;width:100%;height:var(--h);border-radius:1.6cqw 1.6cqw .6cqw .6cqw;background:rgba(255,255,255,.1);transform-origin:50% 100%}',
  '#mfg .lad .b span{font-size:2.6cqw;font-weight:600;color:rgba(255,255,255,.55);white-space:nowrap}',
  '#mfg .lad .b.me i{background:linear-gradient(180deg,var(--a1),var(--a2));box-shadow:0 0 4cqw var(--t1)}',
  '#mfg .lad .b.me span{color:#fff;font-size:3.2cqw}',
  '#mfg .lad .b.me em{font-style:normal;font-size:2.6cqw;font-weight:700;letter-spacing:.1em;color:#140d2a;background:var(--a1);padding:.6cqw 1.6cqw;border-radius:2cqw;white-space:nowrap}',
  '#mfg .s.on .lad .b i{animation:mfgGrow .8s var(--dl) cubic-bezier(.2,.8,.2,1) both}',
  '@keyframes mfgGrow{from{transform:scaleY(0)}}',
  '#mfg .s.on .lad .b.me em{animation:mfgPop .6s 1.1s both,mfgFloat 2.4s 1.7s ease-in-out infinite}',
  /* ---------- HOW IT WORKS ---------- */
  '#mfg .hw{position:absolute;left:7cqw;right:7cqw;top:36cqw;bottom:7cqw;z-index:4;display:flex;flex-direction:column;justify-content:center;gap:4.4cqw}',
  '#mfg .hw .st{position:relative;display:flex;align-items:center;gap:4cqw}',
  '#mfg .hw .st .ic{flex:0 0 auto;position:relative;width:15cqw;height:15cqw;border-radius:4cqw;display:grid;place-items:center;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);font-size:7cqw;z-index:1}',
  '#mfg .hw .st .ic svg{width:7.4cqw;height:7.4cqw;fill:none;stroke:#fff;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
  '#mfg .hw .st .ic em{position:absolute;left:-1.6cqw;top:-1.6cqw;width:5.6cqw;height:5.6cqw;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:3cqw;font-weight:700;background:var(--a1);color:#140d2a}',
  '#mfg .hw .st b{display:block;font-size:5cqw!important;line-height:1.1!important}',
  '#mfg .hw .st span{display:block;margin-top:.6cqw;font-family:Helvetica,system-ui,sans-serif;font-size:3.1cqw;line-height:1.3;color:rgba(255,255,255,.65)}',
  '#mfg .hw .st:not(:last-child)::after{content:"";position:absolute;left:7.5cqw;top:15cqw;height:4.4cqw;border-left:.5cqw dashed rgba(255,255,255,.22)}',
  '#mfg .s.on .hw .st{animation:mfgUp .6s var(--dl) cubic-bezier(.2,.8,.2,1) both}',
  '#mfg .s.on .hw .st .ic{animation:mfgHwI 4.5s var(--dl2) ease-in-out infinite}',
  '@keyframes mfgHwI{0%,8%{background:rgba(255,255,255,.07);transform:none}14%,30%{background:linear-gradient(135deg,var(--a1),var(--a2));transform:scale(1.08)}40%,100%{background:rgba(255,255,255,.07);transform:none}}',
  /* ---------- SPEED ---------- */
  '#mfg .sp{position:absolute;left:0;right:0;top:34cqw;bottom:6cqw;z-index:4;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw}',
  '#mfg .clk{position:relative;width:38cqw;height:38cqw}',
  '#mfg .clk svg{width:100%;height:100%;transform:rotate(-90deg)}',
  '#mfg .clk circle{fill:none;stroke-width:5}',
  '#mfg .clk .bg2{stroke:rgba(255,255,255,.1)}',
  '#mfg .clk .fg{stroke:url(#mfgGr2);stroke-linecap:round;stroke-dasharray:283;stroke-dashoffset:283}',
  '#mfg .s.on .clk .fg{animation:mfgClk 4s cubic-bezier(.5,0,.2,1) infinite}',
  '@keyframes mfgClk{0%{stroke-dashoffset:283}55%,90%{stroke-dashoffset:0}100%{stroke-dashoffset:283}}',
  '#mfg .clk .bolt{position:absolute;inset:0;display:grid;place-items:center;font-size:15cqw}',
  '#mfg .clk .bolt i{display:block;width:13cqw;height:18cqw;background:linear-gradient(180deg,#fff3b0,var(--a1));clip-path:polygon(58% 0,0 58%,44% 58%,34% 100%,100% 38%,55% 38%);filter:drop-shadow(0 0 2cqw var(--a1))}',
  '#mfg .s.on .clk .bolt i{animation:mfgZap 4s ease-in-out infinite}',
  '@keyframes mfgZap{0%,50%{transform:scale(.9);opacity:.6}56%{transform:scale(1.25);opacity:1}64%,92%{transform:scale(1);opacity:1}100%{transform:scale(.9);opacity:.6}}',
  '#mfg .pills{display:flex;flex-wrap:wrap;justify-content:center;gap:2cqw;max-width:86cqw}',
  '#mfg .pills span{padding:1.8cqw 3.2cqw;border-radius:6cqw;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);font-size:3.1cqw;font-weight:600;white-space:nowrap}',
  '#mfg .s.on .pills span{animation:mfgPop .6s var(--dl) cubic-bezier(.2,.8,.2,1) both}',
  /* ---------- TRUST ---------- */
  '#mfg .tr2{position:absolute;left:0;right:0;top:30cqw;bottom:6cqw;z-index:4;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;text-align:center}',
  '#mfg .tr2 .big2{font-size:19cqw!important;line-height:.9!important;font-weight:700!important;letter-spacing:-.03em!important;background:linear-gradient(180deg,#fff 30%,var(--a1));-webkit-background-clip:text;background-clip:text;color:transparent;font-variant-numeric:tabular-nums}',
  '#mfg .tr2 .lbl{font-size:3.4cqw;letter-spacing:.3em;text-transform:uppercase;color:rgba(255,255,255,.7)}',
  '#mfg .stars{display:flex;gap:1.4cqw}',
  '#mfg .stars i{width:8.4cqw;height:8.4cqw;background:linear-gradient(180deg,#ffe58a,#f5a83c);clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%);opacity:.15}',
  '#mfg .s.on .stars i{animation:mfgStar .5s var(--dl) cubic-bezier(.2,.8,.2,1) forwards}',
  '@keyframes mfgStar{0%{opacity:.15;transform:scale(.6)}60%{opacity:1;transform:scale(1.3)}100%{opacity:1;transform:scale(1)}}',
  /* good-to-know checklist */
  '#mfg .ck{position:absolute;left:8cqw;right:8cqw;top:34cqw;bottom:8cqw;z-index:4;display:flex;flex-direction:column;justify-content:center;gap:3.4cqw}',
  '#mfg .ck .r{display:flex;align-items:center;gap:3.4cqw;padding:3.4cqw 4cqw;border-radius:3.4cqw;background:linear-gradient(90deg,rgba(255,255,255,.09),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.12);font-size:4.2cqw;font-weight:600;line-height:1.2}',
  '#mfg .ck .r i{flex:0 0 auto;width:8.4cqw;height:8.4cqw;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:4.4cqw;font-weight:700;color:#140d2a;background:linear-gradient(135deg,var(--a1),var(--a2));box-shadow:0 0 3cqw var(--t1)}',
  '#mfg .s.on .ck .r{animation:mfgUp .6s var(--dl) cubic-bezier(.2,.8,.2,1) both}',
  '#mfg .s.on .ck .r i{animation:mfgPop .5s calc(var(--dl) + .25s) cubic-bezier(.2,.8,.2,1) both}',
  /* first picture: the product photo, with a nudge to swipe */
  '#mfg .s.ph0{background:#120e2c}',
  '#mfg .s.ph0 .pf{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}',
  '#mfg .hint{position:absolute;left:50%;bottom:5cqw;z-index:6;transform:translateX(-50%);display:inline-flex;align-items:center;gap:1.8cqw;padding:2.2cqw 2.6cqw 2.2cqw 4.2cqw;border:1px solid rgba(255,255,255,.22);border-radius:9cqw;background:rgba(12,9,32,.72);color:#fff;font:600 3.5cqw/1 "Clash Display",system-ui,sans-serif;letter-spacing:.02em;white-space:nowrap;cursor:pointer;box-shadow:0 1.5cqw 5cqw rgba(0,0,0,.45);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}',
  '#mfg .s.ph0:not(.eve) .hint{bottom:10cqw}' +
  '#mfg .hint .msc{display:none}',
  '@media (hover:hover) and (pointer:fine){#mfg .hint .tch{display:none}#mfg .hint .msc{display:inline}}',
  '#mfg .hint .cv{display:inline-flex;font-style:normal}',
  '#mfg .hint .cv b{font-size:5cqw!important;line-height:1!important;color:#ffd76a!important;opacity:.25;margin-left:-.4cqw}',
  '#mfg .s.on .hint{animation:mfgUp .6s .5s cubic-bezier(.2,.8,.2,1) both,mfgHint 2.4s 1.2s ease-in-out infinite}',
  '#mfg .s.on .hint .cv b{animation:mfgChev 1.2s var(--d,0s) ease-in-out infinite}',
  '#mfg .hint .cv b:nth-child(2){--d:.15s}#mfg .hint .cv b:nth-child(3){--d:.3s}',
  '@keyframes mfgHint{0%,100%{transform:translateX(-50%)}50%{transform:translateX(calc(-50% + 1.6cqw))}}',
  '@keyframes mfgChev{0%,100%{opacity:.25}40%{opacity:1}}',
  '#mfg.seen .hint{display:none}',
  /* a glow that travels slowly round the edge */
  '#mfg .gw,#mfg .gr{position:absolute;pointer-events:none;overflow:hidden;z-index:0}',
  '#mfg .gr{inset:-2px;border-radius:calc(5cqw + 2px);padding:2px;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}',
  '#mfg .gw{inset:-7px;border-radius:calc(5cqw + 7px);filter:blur(7px);opacity:.85}',
  '#mfg .gw>i,#mfg .gr>i{position:absolute;left:50%;top:50%;width:150%;aspect-ratio:1;margin:-75% 0 0 -75%;background:conic-gradient(from 0deg,transparent 0 12%,var(--a1) 22%,#fff 25%,var(--a2) 30%,transparent 42% 62%,var(--a2) 72%,var(--a1) 78%,transparent 90%);animation:mfgSpin 9s linear infinite}',
  '#mfg.paused .gw>i,#mfg.paused .gr>i{animation-play-state:paused}',
  '#mfg .tr{position:relative;z-index:1}',
  /* nav: dots + arrows */
  '#mfg .dots{display:flex;justify-content:center;gap:1.6cqw;margin-top:3cqw}',
  '#mfg .dots button{width:2.2cqw;height:2.2cqw;min-width:8px;min-height:8px;max-width:11px;max-height:11px;padding:0;border:0;border-radius:6px;background:rgba(255,255,255,.25);cursor:pointer;transition:width .3s,background .3s}',
  '#mfg .dots button.on{width:7cqw;max-width:34px;background:linear-gradient(90deg,#ffe08a,#f3a648)}',
  '#mfg .nav{position:absolute;top:50%;z-index:7;width:44px;height:44px;margin-top:-22px;border-radius:50%;border:1px solid rgba(255,255,255,.2);background:rgba(15,12,35,.6);color:#fff;font-size:22px;line-height:1;cursor:pointer;opacity:0;transition:opacity .25s;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}',
  '#mfg .nav.l{left:12px}#mfg .nav.r{right:12px}',
  '#mfg .wrap{position:relative}',
  '@media (hover:hover){#mfg .wrap:hover .nav{opacity:1}#mfg .nav[disabled]{opacity:0!important;pointer-events:none}}',
  '@media (hover:none){#mfg .nav{display:none}}',
  /* the slides that are not on screen do no work at all */
  '#mfg .s:not(.on) *{animation:none!important}',
  '#mfg.paused .s *{animation-play-state:paused!important}',
  '@media (prefers-reduced-motion:reduce){#mfg .gw>i,#mfg .gr>i{animation:none!important}#mfg .s *{animation-duration:.01s!important;animation-iteration-count:1!important}}',
  /* while the gallery loads, and once it is in, Ecwid's still pictures stay out of sight (free prizes keep them) */
  'html.mfg-ready:not(.mfg-skip) .ec-store__product-page .details-gallery__wrap{opacity:0}',
  /* Ecwid's own gallery stays in the page (for its zoom and for search engines) but out of sight */
  'html.mfg-on .ec-store__product-page .details-gallery{position:relative!important}',
  'html.mfg-on .ec-store__product-page .details-gallery__wrap{position:absolute!important;left:0!important;top:0!important;width:100%!important;opacity:0!important;pointer-events:none!important;z-index:-1!important;visibility:visible!important}',
  'html.mfg-on .ec-store__product-page .details-gallery{display:block!important}',
  'html.mfg-on .ec-store__product-page .details-gallery__scroll{display:none!important}'
].join('');

})(window.__mfSI || setInterval);
});
} catch (e) { if (window.console) console.error("mf galcss.js", e); }
/* ==== gallery.js ==== */
try {
(window.__mfRun || function (n, f) { f(); })('gallery.js', function () {
(function (setInterval) {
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

})(window.__mfSI || setInterval);
});
} catch (e) { if (window.console) console.error("mf gallery.js", e); }
