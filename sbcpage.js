/* MadFutShop SBC Solutions page builder: the list, filters, search, solution viewer and voting.
   Split out of sbc.js so other pages do not download and parse it; sbc.js loads it on /sbcsolutions only
   and passes in the shared data and helpers through window.__mfSbcCore. */
(function () {
  var C = window.__mfSbcCore;
  if (!C || window.__mfSbcPage) return; window.__mfSbcPage = 1;
  var API = C.API, BUNDLE_ID = C.BUNDLE_ID, BUNDLE_OPT = C.BUNDLE_OPT, CATS = C.CATS, DONE = C.DONE, EXTRA = C.EXTRA, IMG = C.IMG, PER_CARD = C.PER_CARD, PIDS = C.PIDS, SOON = C.SOON, el = C.el, esc = C.esc, fold = C.fold, left = C.left, ls = C.ls, money = C.money, norm = C.norm, readList = C.readList, req = C.req, setDone = C.setDone, votes = C.votes;
  var onPage = C.onPage;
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
      '<button type="button" class="by">⚡ Get all ' + x.cards + ' cards · ' + money(x.price) + '</button><div class="bn">Cards of your choice, delivered automatically · ' + money(PER_CARD) + ' per card' + (x.credit ? ' · Solution credit: ' + esc(x.credit) : '') + '</div></div></div></div></div>';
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
      /* the counter drops hits sent at the same moment (the stats tally fires on this tap too), so the like goes out
         a moment later and is retried once if it gets lost */
      var lid = x.id, tryLike = function (left) {
        req(API + 'hit/madfutshop_sbc_up_' + lid, function (val) {
          if (val === null) { if (left > 0) setTimeout(function () { tryLike(left - 1); }, 1500); return; }
          if (val > votes(lid)) ls('mfsbc_n_' + lid, String(val)); if (V) foot(); paint();
        });
      };
      setTimeout(function () { tryLike(1); }, 900);
    }
    foot(); paint();
  }
  document.addEventListener('keydown', function (e) { if (!V) return; if (e.key === 'Escape') closeV(); if (e.key === 'ArrowRight') show(idx + 1); if (e.key === 'ArrowLeft') show(idx - 1); });

  /* ---------- boot (Ecwid is a single-page app) ---------- */
  var tries = 0;
  function go() { if (!onPage()) return; if (document.getElementById('mfs-sbc') && document.querySelector('#mfs-sbc script')) { build(); return; } if (tries++ < 200) setTimeout(go, 100); }
  C.go = function () { tries = 0; go(); };
  C.go();
})();
