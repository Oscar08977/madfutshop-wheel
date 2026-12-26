/* MadFutShop Evolutions page add-on: real evo cards (base -> evolved) with glow and evolve animation, SBC-style toolbar, icon set, stats tiles and bars, reveal animations. Enhances the page built by the inline MFE code without changing it. */
(function () {
  if (window.__evxUI) return; window.__evxUI = 1;
var FID={"Yassine":70017,"Zema":80772,"Çalhanoğlu":208128,"Jorge Ortíz":228303,"Giroud":178509,"Molebe":74883,"Veerman":253109,"Rader":83034,"Mollet":209288,"Moi Gómez":206590,"Chandler":202316,"Lim Dug Keun":252810,"Gerso":209449,"Clauss":239093,"Wedemeyer":241847,"Acuña":224334,"Tiffoney":245404,"Oxlade-Chamberlain":198784,"Kanté":229045,"Jerdea":262259,"Bruno Costa":244960,"Markovic":83831,"Sarkaria":241536,"Olschowsky":257273,"Lucas Vázquez":208618,"Isco":197781};
var FLAG={"Albania":"🇦🇱","Algeria":"🇩🇿","Angola":"🇦🇴","Argentina":"🇦🇷","Armenia":"🇦🇲","Australia":"🇦🇺","Austria":"🇦🇹","Belgium":"🇧🇪","Bosnia and Herzegovina":"🇧🇦","Brazil":"🇧🇷","Bulgaria":"🇧🇬","Burkina Faso":"🇧🇫","Burundi":"🇧🇮","Cameroon":"🇨🇲","Canada":"🇨🇦","Cape Verde Islands":"🇨🇻","Central African Republic":"🇨🇫","Chile":"🇨🇱","Colombia":"🇨🇴","Comoros":"🇰🇲","Congo DR":"🇨🇩","Costa Rica":"🇨🇷","Croatia":"🇭🇷","Czech Republic":"🇨🇿","Côte d'Ivoire":"🇨🇮","Denmark":"🇩🇰","Dominican Republic":"🇩🇴","Ecuador":"🇪🇨","Egypt":"🇪🇬","England":"🏴󠁧󠁢󠁥󠁮󠁧󠁿","Equatorial Guinea":"🇬🇶","Finland":"🇫🇮","France":"🇫🇷","Gabon":"🇬🇦","Gambia":"🇬🇲","Georgia":"🇬🇪","Germany":"🇩🇪","Ghana":"🇬🇭","Greece":"🇬🇷","Guatemala":"🇬🇹","Guinea":"🇬🇳","Guinea-Bissau":"🇬🇼","Haiti":"🇭🇹","Holland":"🇳🇱","Honduras":"🇭🇳","Hungary":"🇭🇺","Iceland":"🇮🇸","Indonesia":"🇮🇩","Iran":"🇮🇷","Israel":"🇮🇱","Italy":"🇮🇹","Jamaica":"🇯🇲","Japan":"🇯🇵","Jordan":"🇯🇴","Korea Republic":"🇰🇷","Kosovo":"🇽🇰","Liberia":"🇱🇷","Luxembourg":"🇱🇺","Malawi":"🇲🇼","Mali":"🇲🇱","Mauritania":"🇲🇷","Mexico":"🇲🇽","Montenegro":"🇲🇪","Morocco":"🇲🇦","Mozambique":"🇲🇿","New Caledonia":"🇳🇨","New Zealand":"🇳🇿","Nigeria":"🇳🇬","North Macedonia":"🇲🇰","Northern Ireland":"🏴󠁧󠁢󠁮󠁩󠁲󠁿","Norway":"🇳🇴","Paraguay":"🇵🇾","Philippines":"🇵🇭","Poland":"🇵🇱","Portugal":"🇵🇹","Republic of Ireland":"🇮🇪","Romania":"🇷🇴","Russia":"🇷🇺","Saudi Arabia":"🇸🇦","Scotland":"🏴󠁧󠁢󠁳󠁣󠁴󠁿","Senegal":"🇸🇳","Serbia":"🇷🇸","Slovakia":"🇸🇰","Slovenia":"🇸🇮","South Africa":"🇿🇦","Spain":"🇪🇸","Suriname":"🇸🇷","Sweden":"🇸🇪","Switzerland":"🇨🇭","Togo":"🇹🇬","Trinidad and Tobago":"🇹🇹","Tunisia":"🇹🇳","Turkey":"🇹🇷","Ukraine":"🇺🇦","United Arab Emirates":"🇦🇪","United States":"🇺🇸","Uruguay":"🇺🇾","Uzbekistan":"🇺🇿","Venezuela":"🇻🇪","Wales":"🏴󠁧󠁢󠁷󠁬󠁳󠁿","Zambia":"🇿🇲","Zimbabwe":"🇿🇼","USA":"🇺🇸","South Korea":"🇰🇷","Netherlands":"🇳🇱"};
var FST={"Yassine":[65,63,70,81,40,46],"Zema":[67,55,62,70,35,42],"Çalhanoğlu":[68,81,85,82,81,68],"Jorge Ortíz":[86,65,62,66,39,62],"Giroud":[47,78,70,72,41,76],"Molebe":[80,63,50,71,19,60],"Veerman":[48,74,84,77,66,71],"Rader":[70,67,74,76,21,57],"Mollet":[53,66,75,65,51,54],"Moi Gómez":[59,71,78,77,66,62],"Chandler":[34,67,68,61,68,65],"Lim Dug Keun":[60,57,55,62,63,75],"Gerso":[94,66,59,73,41,77],"Clauss":[83,68,75,77,71,69],"Wedemeyer":[73,38,60,64,78,77],"Acuña":[72,71,77,80,69,85],"Tiffoney":[82,61,53,65,41,52],"Oxlade-Chamberlain":[71,73,73,75,67,69],"Kanté":[88,62,56,62,23,76],"Jerdea":[63,58,62,64,36,38],"Bruno Costa":[65,69,68,70,59,60],"Markovic":[66,56,63,64,60,60],"Sarkaria":[76,67,69,71,35,66],"Olschowsky":[69,68,68,68,20,66],"Lucas Vázquez":[62,73,79,79,70,65]};
  var P = '#mfe.evx-on ';
  var CSS = [
    /* toolbar */
    P + '.bar{background:linear-gradient(rgba(255,255,255,.07),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.1);border-radius:20px;padding:14px;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}',
    P + '.bar .row{display:flex;gap:10px;align-items:center;position:relative}',
    P + '.bar .sico{position:absolute;left:14px;top:50%;transform:translateY(-50%);width:18px;height:18px;color:rgba(255,255,255,.5);pointer-events:none;z-index:1;display:grid}',
    P + '.bar .sico svg,' + P + '.bi svg,' + P + '.mi svg,' + P + '.bk svg,' + P + '.upi svg{width:100%;height:100%;display:block}',
    P + '.bar .srch{flex:1;min-width:0;width:auto;height:46px;margin:0;padding:0 14px 0 42px;border-radius:14px;background:rgba(0,0,0,.3);border:1px solid rgba(255,255,255,.12);color:#fff;font-size:15px;outline:0;transition:border-color .2s,box-shadow .2s}',
    P + '.bar .srch:focus{border-color:#22d3ee;box-shadow:0 0 0 3px rgba(34,211,238,.18)}',
    P + '.bar .sel{flex:none;width:auto;max-width:44%;height:46px;margin:0;border-radius:14px;padding:0 34px 0 14px;-webkit-appearance:none;appearance:none;background:rgba(255,255,255,.06) url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23fff\' stroke-width=\'2.4\' stroke-linecap=\'round\'%3E%3Cpath d=\'M6 9l6 6 6-6\'/%3E%3C/svg%3E") right 12px center/14px no-repeat;border:1px solid rgba(255,255,255,.12);color:#fff;font-weight:600;font-size:14px;cursor:pointer}',
    P + '.bar .sel option{background:#1a1238;color:#fff}',
    P + '.bar .chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}',
    P + '.bar .chip{flex:none;height:34px;margin:0;padding:0 14px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:rgba(255,255,255,.86);font-weight:600;font-size:13px;line-height:1;display:inline-flex;align-items:center;gap:6px;cursor:pointer;transition:background .2s,border-color .2s,transform .15s,box-shadow .2s;white-space:nowrap}',
    P + '.bar .chip:hover{background:rgba(255,255,255,.09);border-color:rgba(255,255,255,.26)}',
    P + '.bar .chip:active{transform:scale(.95)}',
    P + '.bar .chip.on{background:linear-gradient(135deg,#ffe08a,#f5a524);color:#1a1000;border-color:transparent;box-shadow:0 6px 18px -6px rgba(245,165,36,.75)}',
    P + '.bar .chip .bi{width:14px;height:14px;display:inline-grid}',
    P + '.bar .cnt{font-size:12px;letter-spacing:.04em;color:rgba(255,255,255,.55);margin-top:12px}',
    '@media(max-width:640px){' + P + '.bar .chips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:12px -14px 0;padding:2px 14px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 12px,#000 calc(100% - 36px),transparent);mask-image:linear-gradient(90deg,transparent,#000 12px,#000 calc(100% - 36px),transparent)}' + P + '.bar .chips::-webkit-scrollbar{display:none}}',

    /* card pair */
    P + '.pick.evx-pk{display:block!important;position:relative;overflow:hidden;margin:14px 0!important;padding:0 8px!important;border:0!important;border-radius:20px!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.1),0 14px 30px -14px rgba(0,0,0,.7)!important;background:radial-gradient(70% 80% at 78% 45%,rgba(34,211,238,.22),transparent 65%),radial-gradient(70% 80% at 22% 45%,var(--pg,rgba(245,197,66,.2)),transparent 65%),linear-gradient(160deg,#2a1a5e,#150e34 55%,#0c0822)!important}',
    P + '.pick.evx-pk::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(135deg,rgba(255,255,255,.035) 0 2px,transparent 2px 14px);-webkit-mask-image:linear-gradient(transparent,#000 40%,transparent);mask-image:linear-gradient(transparent,#000 40%,transparent);pointer-events:none}',
    P + '.pick.evx-pk::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,.08) 50%,transparent 60%);background-size:250% 100%;animation:evxSheen 7s ease-in-out infinite;pointer-events:none}',
    P + '.pick.evx-pk>:not(.evx){display:none!important}',
    '.evx{display:grid;grid-template-columns:1fr auto 1fr;align-items:end;justify-items:center;gap:4px;padding:16px 0 24px;z-index:1;position:relative;cursor:default}',
    '.evx-c{position:relative;display:grid;justify-items:center;gap:8px}',
    '.evx-l{order:-1;font:700 10px/1 system-ui,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:rgba(255,255,255,.5)}',
    '.evx-b .evx-l{color:#67e8f9}',
    '.evx-b{cursor:pointer}',
    '.evx-m{align-self:center;display:grid;justify-items:center;gap:3px;padding-top:16px}',
    '.evx-m b{font:700 22px/1 "Clash Display",system-ui,sans-serif;background:linear-gradient(#ecfeff,#22d3ee);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;filter:drop-shadow(0 0 8px rgba(34,211,238,.5))}',
    '.evx-m small{font:700 9px/1 system-ui,sans-serif;letter-spacing:.16em;color:rgba(255,255,255,.5)}',
    '.evx-ch{display:flex;margin-bottom:4px;padding-left:4px}',
    '.evx-ch i{width:9px;height:9px;border-right:3px solid #22d3ee;border-top:3px solid #22d3ee;transform:rotate(45deg);margin-left:-1px;opacity:.18;animation:evxCh 1.2s ease-in-out infinite}',
    '.evx-ch i:nth-child(2){animation-delay:.15s}.evx-ch i:nth-child(3){animation-delay:.3s}',
    '@keyframes evxCh{40%{opacity:1;filter:drop-shadow(0 0 4px #22d3ee)}}',

    /* card */
    '.evc{--ar:.719;--line:63%;width:var(--cw,130px);aspect-ratio:var(--ar);position:relative;z-index:1;background:center/100% 100% no-repeat;font-family:"Barlow Condensed","Arial Narrow",sans-serif;color:#3d2b04;user-select:none;-webkit-user-select:none}',
    '.evc.t-silver{color:#1f2a37}.evc.t-bronze{color:#3a1d06}',
    '.evc.pr{color:#fff}',
    '.evc.pr .evc-top,.evc.pr .evc-n,.evc.pr .evc-s{text-shadow:0 2px 6px rgba(0,0,0,.75)}',
    '.evc.pr::before{content:"";position:absolute;left:10%;right:10%;top:56%;bottom:10%;background:radial-gradient(ellipse at center,rgba(0,0,0,.5),transparent 72%);pointer-events:none;z-index:0}',
    '.evc-f{position:absolute;left:23%;width:64%;top:calc(var(--line) - 64% * var(--ar));pointer-events:none;-webkit-mask-image:linear-gradient(#000 92%,transparent);mask-image:linear-gradient(#000 92%,transparent)}',
    '.evc.t-gold .evc-f,.evc.t-silver .evc-f,.evc.t-bronze .evc-f{-webkit-mask-image:none;mask-image:none}',
    '.evc-sil{display:none}',
    '.evc.nf .evc-sil{display:block;position:absolute;left:50%;top:21%;transform:translateX(-50%);font-size:calc(var(--cw,130px)*.3);line-height:1;filter:drop-shadow(0 4px 8px rgba(0,0,0,.35));opacity:.95}',
    '.evc-top{position:absolute;left:9.5%;top:14%;display:grid;justify-items:center;line-height:.95;z-index:1}',
    '.evc-top b{font-size:calc(var(--cw,130px)*.2);font-weight:800;line-height:.82;letter-spacing:-.02em;font-variant-numeric:tabular-nums}',
    '.evc-top span{font-size:calc(var(--cw,130px)*.082);font-weight:700;margin-top:1px}',
    '.evc-top i{font-style:normal;font-size:calc(var(--cw,130px)*.085);margin-top:calc(var(--cw,130px)*.012);line-height:1}',
    '.evc-n{position:absolute;left:8%;right:8%;top:calc(var(--line) + .5%);text-align:center;font-weight:800;font-size:calc(var(--cw,130px)*.105);line-height:1.25;padding-bottom:.12em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;z-index:1}',
    '.evc-s{position:absolute;left:15%;right:15%;top:calc(var(--line) + 10.5%);display:grid;grid-template-columns:repeat(3,1fr);text-align:center;z-index:1}',
    '.evc-s span{display:grid;justify-items:center;gap:1px}',
    '.evc-s i{font-style:normal;font-weight:700;font-size:calc(var(--cw,130px)*.058);opacity:.85;line-height:1.1}',
    '.evc-s b{font-weight:800;font-size:calc(var(--cw,130px)*.11);line-height:1.05;font-variant-numeric:tabular-nums}',
    '.evc .fb{position:absolute;right:.5%;top:12.5%;width:15%;aspect-ratio:93/310;z-index:2}',
    '.evc.pr-evo .fb{right:8%;top:14%;width:13.5%}',
    '.evc.pr-evo .evc-top{left:12%;top:15%}',
    '.evc.pr-evo .evc-s.six{left:9%;right:9%}',
    '.evc.pr-totw .fb{right:3.5%;top:14%}',
    '.evc.pr-us .fb{right:5%;top:15%}',
    '.evc.pr-heritage .fb{right:5.5%;top:15%}',
    '.evc.pr-dfg .fb{right:4%;top:14%}',
    '.evc.pr-fs .fb{right:4.5%;top:13%}',
    '.evc .fb img{display:block;width:100%;height:100%}',
    '.evc .fb span{position:absolute;left:0;right:0;height:0;display:flex;align-items:center;justify-content:center;line-height:1}',
    '.evc .fb b{display:block;line-height:1}',
    '.evc .fb b{font:800 calc(var(--cw,130px)*.072)/1 "Barlow Condensed","Arial Narrow",sans-serif;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.6);font-variant-numeric:tabular-nums}',
    '.evc .fb.on{animation:evxFbGlow 2.6s ease-in-out infinite}',
    '@keyframes evxFbGlow{0%,100%{filter:drop-shadow(0 0 2px rgba(255,255,255,.35))}50%{filter:drop-shadow(0 0 7px rgba(255,255,255,.8))}}',
    '.evc-s.six{left:8%;right:8%;grid-template-columns:repeat(6,1fr)}',
    '.evc-s.six i{font-size:calc(var(--cw,130px)*.052)}',
    '.evc-s.six b{font-size:calc(var(--cw,130px)*.094)}',
    '.evc.base{filter:saturate(.8) brightness(.9) drop-shadow(0 8px 14px rgba(0,0,0,.45))}',
    '.evc.evo{filter:drop-shadow(0 0 8px var(--tc)) drop-shadow(0 0 20px rgba(34,211,238,.55))}',
    '.evc-tag{position:absolute;left:50%;bottom:0;transform:translate(-50%,55%);font:700 calc(var(--cw,130px)*.06)/1 "Clash Display",system-ui,sans-serif;letter-spacing:.14em;padding:5px 9px;border-radius:999px;background:linear-gradient(90deg,#22d3ee,#a855f7);color:#fff;font-style:normal;box-shadow:0 4px 14px -2px rgba(34,211,238,.7);white-space:nowrap;z-index:3}',
    '.evx-halo{position:absolute;left:50%;top:calc(50% + 9px);width:calc(var(--cw,130px)*1.45);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:conic-gradient(from 0deg,transparent,rgba(34,211,238,.6),transparent 28%,rgba(168,85,247,.55),transparent 58%,rgba(245,197,66,.5),transparent 86%);-webkit-mask-image:radial-gradient(closest-side,transparent 38%,#000 62%,transparent);mask-image:radial-gradient(closest-side,transparent 38%,#000 62%,transparent);animation:evxSpin 7s linear infinite;pointer-events:none;z-index:0;opacity:.9}',
    '@keyframes evxSpin{to{transform:translate(-50%,-50%) rotate(1turn)}}',
    '.evx-sp{position:absolute;left:0;right:0;top:12px;bottom:0;pointer-events:none;z-index:2}',
    '.evx-sp i{position:absolute;bottom:8%;left:var(--x);width:4px;height:4px;border-radius:50%;background:#ecfeff;box-shadow:0 0 6px 1px #22d3ee;opacity:0;animation:evxRise 3.2s linear var(--d) infinite}',
    '@keyframes evxRise{12%{opacity:1}100%{transform:translateY(calc(var(--cw,130px)*-1.25)) scale(var(--s));opacity:0}}',
    '.evx-b::after{content:"";position:absolute;left:50%;top:calc(50% + 9px);width:calc(var(--cw,130px)*1.6);aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%) scale(.2);background:radial-gradient(closest-side,#fff,rgba(103,232,249,.75) 35%,rgba(168,85,247,.35) 60%,transparent);opacity:0;pointer-events:none;z-index:4}',
    '.evx:not(.go) .evx-b .evc,.evx:not(.go) .evx-halo{opacity:0}',
    '.evx.go .evx-b .evc{animation:evxPop .95s cubic-bezier(.2,1.35,.35,1) .42s both}',
    '.evx.go .evx-halo{animation:evxIn .8s ease .5s both,evxSpin 7s linear infinite}',
    '.evx.go .evx-b::after{animation:evxFlash .95s ease-out .3s both}',
    '.evx.go .evx-a .evc{animation:evxCharge .5s ease-in-out}',
    '.evx.go .evx-m b{animation:evxBump .6s cubic-bezier(.3,1.6,.5,1) .9s both}',
    '@keyframes evxPop{0%{opacity:0;transform:perspective(600px) rotateY(80deg) scale(.7)}55%{opacity:1}100%{opacity:1;transform:none}}',
    '@keyframes evxIn{from{opacity:0}}',
    '@keyframes evxFlash{0%{opacity:0;transform:translate(-50%,-50%) scale(.2)}30%{opacity:1}100%{opacity:0;transform:translate(-50%,-50%) scale(1.15)}}',
    '@keyframes evxCharge{40%{transform:scale(.95) translateX(3px)}70%{transform:scale(1.02) translateX(-2px)}}',
    '@keyframes evxBump{0%{transform:scale(.4);opacity:0}100%{transform:none;opacity:1}}',

    /* body font: Clash Display like the hero subtitle */
    P + '.why,' + P + '.more .blk,' + P + '.more .blk span,' + P + '.tip,' + P + '.tip span:not(.tn),' + P + '.meta .evx-mt,' + P + '.cta p,' + P + '.cta .cs,' + P + '.note,' + P + '.note span,' + P + '.empty,' + P + '.panel .meta span,' + P + '.br .bl,' + P + '.sg .sc .sn,' + P + '.key span,' + P + '.bar .srch,' + P + '.bar .cnt,' + P + '.acts .ab,' + P + '.gains .g,' + P + '.more .src,' + P + '.more .blk .lb,' + P + '.chip,' + P + '.bar .sel{font-family:"Clash Display",system-ui,sans-serif!important}',
    P + '.why,' + P + '.more .blk,' + P + '.tip span:not(.tn):not(.tnum){font-weight:400!important;letter-spacing:.005em;line-height:1.6!important;color:rgb(197,191,226)!important}',
    P + '.why{font-size:15px!important}',

    /* tags */
    P + '.tags{display:flex;flex-wrap:wrap;gap:6px}',
    P + '.tags .evx-tg{position:relative;overflow:hidden;display:inline-flex;align-items:center;gap:5px;height:24px;padding:0 10px;border-radius:999px;font:700 10.5px/1 "Clash Display",system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:#fff;box-shadow:none;margin:0}',
    P + '.tags .evx-tg::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.55) 50%,transparent 65%);background-size:300% 100%;animation:evxTagSh 3.6s ease-in-out infinite;pointer-events:none}',
    '@keyframes evxTagSh{0%,60%{background-position:120% 0}100%{background-position:-30% 0}}',
    P + '.tags .tg-new{background:linear-gradient(135deg,#ff5a7a,#ff2d55 55%,#c2185b);border-color:transparent;box-shadow:0 0 14px -2px rgba(255,45,85,.7)}',
    P + '.tags .tg-new::before{content:"";width:6px;height:6px;border-radius:50%;background:#fff;box-shadow:0 0 6px #fff;animation:mfstPulse 1.4s ease-in-out infinite;animation-name:evxDot}',
    '@keyframes evxDot{50%{opacity:.35;transform:scale(.7)}}',
    P + '.tags .tg-gold{background:linear-gradient(135deg,#fff1b8,#f5c542 45%,#c98a12);color:#3a2300;border-color:transparent;box-shadow:0 0 12px -3px rgba(245,197,66,.7)}',
    P + '.tags .tg-silver{background:linear-gradient(135deg,#ffffff,#cfd8e3 45%,#8a99ab);color:#1e293b;border-color:transparent;box-shadow:0 0 12px -3px rgba(223,231,241,.6)}',
    P + '.tags .tg-bronze{background:linear-gradient(135deg,#ffd9b3,#d08a4a 45%,#8a4a1c);color:#2e1405;border-color:transparent;box-shadow:0 0 12px -3px rgba(224,162,106,.6)}',
    P + '.tags .tg-promo{background:linear-gradient(135deg,rgba(168,85,247,.35),rgba(236,72,153,.3));border-color:rgba(216,180,254,.45);color:#f5d0fe}',
    P + '.tags .tg-skill{background:linear-gradient(135deg,rgba(34,211,238,.3),rgba(59,130,246,.3));border-color:rgba(103,232,249,.45);color:#cffafe}',
    P + '.tags .tg-league{background:linear-gradient(135deg,rgba(74,222,128,.28),rgba(16,185,129,.28));border-color:rgba(134,239,172,.45);color:#dcfce7}',
    P + '.tags .tg-nation{background:linear-gradient(135deg,rgba(251,146,60,.32),rgba(239,68,68,.3));border-color:rgba(253,186,116,.45);color:#ffedd5}',
    P + '.tags .tg-chain{background:linear-gradient(135deg,rgba(250,204,21,.25),rgba(168,85,247,.3));border-color:rgba(253,224,71,.4);color:#fef9c3}',
    P + '.tags .evx-tg .ti{width:12px;height:12px;display:inline-grid}',
    P + '.tags .evx-tg .ti svg{width:100%;height:100%}',

    /* evo pick add-on */
    P + '.evx-add{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:12px;margin:0 0 14px;padding:8px 8px 8px 12px;border-radius:14px;border:1px solid rgba(255,204,77,.22);background:linear-gradient(135deg,rgba(255,204,77,.07),rgba(168,85,247,.05));font-family:"Clash Display",system-ui,sans-serif}',
    P + '.evx-add .ea-f{width:38px;height:38px;display:grid;place-items:center;position:relative}',
    P + '.evx-add .ea-f::before{content:"";position:absolute;inset:-25%;border-radius:50%;background:radial-gradient(closest-side,rgba(255,204,77,.5),transparent);animation:evxGlow 3s ease-in-out infinite}',
    P + '.evx-add .ea-f svg{position:relative;width:100%;height:100%;filter:drop-shadow(0 3px 6px rgba(0,0,0,.45));animation:evxBob 3s ease-in-out infinite}',
    P + '.evx-add .ea-f img{width:100%;height:100%;object-fit:cover;object-position:50% 12%;display:block}',
    P + '.evx-add .ea-t{display:grid;gap:3px;min-width:0}',
    P + '.evx-add .ea-t b{font-weight:600;font-size:13.5px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    P + '.evx-add .ea-t span{font-size:12px;color:rgba(255,255,255,.6);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    P + '.evx-add .ea-t s{opacity:.7}',
    P + '.evx-add .ea-t em{font-style:normal;font-weight:700;color:#ffd76a}',
    P + '.evx-add .ea-t i{font-style:normal;font-weight:700;font-size:10.5px;color:#1a1300;background:linear-gradient(135deg,#ffd76a,#ff8a3c);padding:2px 6px;border-radius:999px;margin-left:2px}',
    P + '.evx-add .ea-b{height:36px;padding:0 14px;border:0;border-radius:12px;background:linear-gradient(135deg,#ffd76a,#ff8a3c);color:#1a1300;font:700 14px/1 "Clash Display",system-ui,sans-serif;cursor:pointer;white-space:nowrap;box-shadow:0 8px 20px -8px rgba(255,170,30,.7);transition:transform .15s}',
    P + '.evx-add .ea-b:active{transform:scale(.95)}',
    P + '.evx-add.in{border-style:solid;border-color:rgba(74,222,128,.5);background:rgba(74,222,128,.08)}',
    P + '.evx-add.in .ea-b{background:rgba(74,222,128,.2);color:#86efac;box-shadow:none;cursor:default}',

    /* gains, meta, top */
    P + '.gains{display:flex;flex-wrap:wrap;gap:6px}',
    P + '.gains .g{display:inline-flex;align-items:center;gap:5px;padding:6px 11px 6px 8px;border-radius:999px;font-weight:700;font-size:12.5px;border:1px solid;background:none}',
    P + '.gains .g .bi{width:14px;height:14px;display:inline-grid}',
    P + '.gains .ga{color:#4ade80;background:rgba(74,222,128,.1);border-color:rgba(74,222,128,.28)}',
    P + '.gains .gc{color:#60a5fa;background:rgba(96,165,250,.1);border-color:rgba(96,165,250,.28)}',
    P + '.gains .gd{color:#f87171;background:rgba(248,113,113,.1);border-color:rgba(248,113,113,.28)}',
    P + '.gains .gx{color:#e9d5ff;background:rgba(168,85,247,.1);border-color:rgba(168,85,247,.3)}',
    P + '.meta{display:flex;flex-wrap:wrap;gap:6px}',
    P + '.meta .evx-mt{display:inline-flex;align-items:center;gap:7px;padding:5px 12px 5px 7px;border-radius:999px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.09);font-size:12.5px;color:rgba(255,255,255,.8);margin:0}',
    P + '.mi{width:24px;height:24px;position:relative;display:grid;place-items:center;font-style:normal;flex:none}',
    P + '.mi::before{content:"";position:absolute;inset:-30%;border-radius:50%;background:radial-gradient(closest-side,var(--gl,rgba(255,204,77,.5)),transparent);animation:evxGlow 3s ease-in-out infinite}',
    P + '.mi svg{width:100%;height:100%;position:relative;filter:drop-shadow(0 2px 4px rgba(0,0,0,.45))}',
    P + '.mi .flg{position:relative;font-size:17px;line-height:1;filter:drop-shadow(0 2px 4px rgba(0,0,0,.45))}',
    P + '.meta .evx-mt:nth-child(2) .mi::before{animation-delay:-.7s}' + P + '.meta .evx-mt:nth-child(3) .mi::before{animation-delay:-1.4s}' + P + '.meta .evx-mt:nth-child(4) .mi::before{animation-delay:-2.1s}',
    P + '.up{display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 13px;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);color:#fff;font-weight:700;cursor:pointer;transition:transform .15s,background .2s;box-shadow:none}',
    P + '.up:active{transform:scale(.9)}',
    P + '.up .upi{width:17px;height:17px;display:grid}',
    P + '.up.on,' + P + '.up.liked,' + P + '.up[aria-pressed=true]{background:linear-gradient(135deg,#ffe08a,#f5a524);color:#1a1000;border-color:transparent;box-shadow:0 6px 18px -6px rgba(245,165,36,.7)}',

    /* actions + details */
    P + '.acts{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}',
    P + '.acts .ab span{flex:none}',
    P + '.acts .ab{font-size:13px!important;padding:0 8px!important;gap:5px!important}',
    P + '.acts .ab .bi{width:15px!important;height:15px!important;flex:none}',
    P + '.acts .ab{height:44px;margin:0;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:0 15px;border-radius:13px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);color:#fff;font-weight:600;font-size:14px;cursor:pointer;transition:background .2s,border-color .2s,transform .15s}',
    P + '.acts .ab:hover{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.22)}',
    P + '.acts .ab:active{transform:scale(.96)}',
    P + '.acts .ab .bi{width:17px;height:17px;display:inline-grid;transition:transform .3s}',
    P + '.acts .ab.open .bi{transform:rotate(180deg)}',
    P + '.acts .ab.did{background:rgba(74,222,128,.14);border-color:rgba(74,222,128,.42);color:#86efac}',
    P + '.card:not(.evx-open) .gains,' + P + '.card:not(.evx-open) .meta,' + P + '.card:not(.evx-open) .why,' + P + '.card:not(.evx-open) .more{display:none!important}',
    P + '.card.evx-open .gains,' + P + '.card.evx-open .meta,' + P + '.card.evx-open .why{animation:evxDrop .35s ease both}',
    P + '.acts .ab.evx-det,' + P + '.acts .ab.evx-share{display:none!important}',
    P + '.acts .ab{white-space:nowrap}',
    P + '.grid{align-items:start!important}',
    '@media(max-width:480px){' + P + '.acts{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}',
    P + '.acts .evx-more{justify-content:center!important;flex-direction:row!important;background:linear-gradient(135deg,rgba(34,211,238,.16),rgba(168,85,247,.16))!important;border-color:rgba(103,232,249,.32)!important}',
    P + '.card.evx-open .acts .evx-more .bi{transform:rotate(180deg)}',
    '@media(max-width:420px){' + P + '.acts .ab{padding:0 12px;font-size:13px}}',
    P + '.more{animation:evxDrop .35s ease both}',
    P + '.more>*+*{margin-top:10px!important}',
    '@keyframes evxDrop{from{opacity:0;transform:translateY(-6px)}}',
    P + '.more .blk{position:relative;display:grid;gap:5px;min-height:54px;padding:13px 14px 13px 52px;border-radius:14px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);margin:0;font-size:14px;line-height:1.5;color:rgba(255,255,255,.82)}',
    P + '.more .blk .bk{position:absolute;left:12px;top:12px;width:28px;height:28px;display:grid;place-items:center;font-style:normal}',
    P + '.more .blk .bk::before{content:"";position:absolute;inset:-35%;border-radius:50%;background:radial-gradient(closest-side,var(--gl),transparent);animation:evxGlow 3s ease-in-out infinite}',
    P + '.more .blk .bk svg{width:100%;height:100%;position:relative;filter:drop-shadow(0 3px 6px rgba(0,0,0,.45))}',
    P + '.more .blk .lb{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.55);font-weight:700;margin:0}',
    P + '.more .src{display:inline-flex;width:max-content;align-items:center;gap:8px;justify-self:start;padding:9px 14px;border-radius:999px;background:rgba(255,69,0,.12);border:1px solid rgba(255,69,0,.35);color:#ffb59c;font-weight:600;font-size:13px;text-decoration:none;transition:background .2s}',
    P + '.more .src:hover{background:rgba(255,69,0,.22)}',
    P + '.more .src .bi{width:14px;height:14px;display:inline-grid}',

    /* reveal */
    P + '.evx-rv{opacity:0;transform:translateY(22px);transition:opacity .65s ease,transform .65s cubic-bezier(.2,.8,.2,1)}',
    P + '.evx-rv.evx-in{opacity:1;transform:none}',
    P + '.grid>.card:nth-child(3n+2).evx-rv,' + P + '.sg .sc:nth-child(2).evx-rv,' + P + '.tips .tip:nth-child(2){transition-delay:.08s}',
    P + '.grid>.card:nth-child(3n).evx-rv,' + P + '.sg .sc:nth-child(3).evx-rv,' + P + '.tips .tip:nth-child(3){transition-delay:.16s}',
    P + '.sg .sc:nth-child(4).evx-rv{transition-delay:.24s}',

    /* stat tiles */
    P + '.sg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}',
    '@media(max-width:860px){' + P + '.sg{grid-template-columns:repeat(2,minmax(0,1fr))}}',
    P + '.sg .sc{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"kv i" "sn i" "kl i";align-items:center;column-gap:8px;padding:16px;border-radius:18px;border:1px solid rgba(255,255,255,.12);background:linear-gradient(rgba(255,255,255,.08),rgba(255,255,255,.02));overflow:hidden;box-shadow:none}',
    P + '.sg .sc::before{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,.07) 50%,transparent 60%);background-size:250% 100%;animation:evxSheen 6s ease-in-out infinite;pointer-events:none}',
    '@keyframes evxSheen{0%,100%{background-position:120% 0}50%{background-position:-20% 0}}',
    P + '.sg .sc .kv{grid-area:kv;font:700 clamp(26px,3vw,34px)/1 "Clash Display",system-ui,sans-serif;background:linear-gradient(90deg,#ffcc4d,#fff3c4);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;font-variant-numeric:tabular-nums;margin:0}',
    P + '.sg .sc .sn{grid-area:sn;font-weight:700;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;margin:8px 0 0;color:#fff}',
    P + '.sg .sc .kl{grid-area:kl;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.55);font-weight:600;margin:4px 0 0}',
    '.evx-i{grid-area:i;width:54px;height:54px;position:relative;display:grid;place-items:center;animation:evxBob 3s ease-in-out infinite}',
    '.evx-i::before{content:"";position:absolute;inset:-24%;border-radius:50%;background:radial-gradient(closest-side,var(--gl),transparent);animation:evxGlow 3s ease-in-out infinite}',
    '.evx-i svg{width:100%;height:100%;position:relative;filter:drop-shadow(0 6px 10px rgba(0,0,0,.45))}',
    '@media(max-width:520px){.evx-i{width:38px;height:38px;align-self:start}' + P + '.sg .sc{padding:14px 12px;grid-template-areas:"kv i" "sn sn" "kl kl"}' + P + '.sg .sc .sn{font-size:13px;white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;line-height:1.3}' + P + '.sg .sc .kv:empty{display:none}}',
    '@media(max-width:520px){' + P + '.bar .row{flex-wrap:wrap}' + P + '.bar .srch{flex:1 1 100%}' + P + '.bar .sel{max-width:none;height:40px;font-size:13px}' + P + '.bar .sico{top:23px}}',
    '@keyframes evxBob{50%{transform:translateY(-5px)}}',
    '@keyframes evxGlow{50%{opacity:.5;transform:scale(.9)}}',

    /* panels + bars */
    P + '.panel{position:relative;border-radius:20px;border:1px solid rgba(255,255,255,.1);background:linear-gradient(160deg,rgba(255,255,255,.07),rgba(255,255,255,.015));padding:20px;overflow:hidden}',
    P + '.panel .pt{display:flex;align-items:center;gap:10px;font:700 18px/1.2 "Clash Display",system-ui,sans-serif;margin:0 0 12px}',
    P + '.panel .pt:not(:first-child){margin-top:22px}',
    P + '.pti{width:32px;height:32px;flex:none;display:grid;font-style:normal;filter:drop-shadow(0 4px 8px rgba(0,0,0,.4))}',
    P + '.pti svg{width:100%;height:100%}',
    P + '.br{display:grid;grid-template-columns:minmax(0,13.5em) minmax(0,1fr) auto;align-items:center;gap:12px;padding:6px 0;margin:0}',
    P + '.br .bl{display:flex;align-items:center;gap:8px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:14px;color:rgba(255,255,255,.88)}',
    P + '.br .bl .bn{min-width:0;overflow:hidden;text-overflow:ellipsis}',
    P + '.rk{order:-2;flex:none;width:22px;height:22px;border-radius:7px;display:grid;place-items:center;font:700 11px/1 "Clash Display",system-ui,sans-serif;font-style:normal;background:rgba(255,255,255,.08);color:rgba(255,255,255,.7)}',
    P + '.rk.r1{background:linear-gradient(135deg,#fff3c4,#f5a524);color:#3a2300}',
    P + '.rk.r2{background:linear-gradient(135deg,#f1f5f9,#94a3b8);color:#1e293b}',
    P + '.rk.r3{background:linear-gradient(135deg,#fcd9b6,#c2703d);color:#3a1d06}',
    P + '.bfa{order:-1;width:28px;height:28px;border-radius:50%;object-fit:cover;object-position:50% 15%;background:radial-gradient(circle at 50% 30%,#3a2a7a,#140d33);flex:none;border:1px solid rgba(255,255,255,.22)}',
    P + '.br .bt{height:10px;border-radius:999px;background:rgba(255,255,255,.07);overflow:hidden;position:relative;margin:0}',
    P + '.br .bf{height:100%;border-radius:inherit;background:linear-gradient(90deg,#7c3aed,#ec4899,#f59e0b);transition:width 1.2s cubic-bezier(.2,.8,.2,1);position:relative;overflow:hidden}',
    P + '.br .bf::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.45),transparent);transform:translateX(-100%);animation:evxShim 2.8s ease-in-out infinite}',
    '@keyframes evxShim{60%,100%{transform:translateX(100%)}}',
    P + '.br:nth-child(3) .bf{transition-delay:.06s}' + P + '.br:nth-child(4) .bf{transition-delay:.12s}' + P + '.br:nth-child(5) .bf{transition-delay:.18s}' + P + '.br:nth-child(6) .bf{transition-delay:.24s}' + P + '.br:nth-child(7) .bf{transition-delay:.3s}' + P + '.br:nth-child(8) .bf{transition-delay:.36s}' + P + '.br:nth-child(n+9) .bf{transition-delay:.42s}',
    P + '.br.sa .bf{background:linear-gradient(90deg,#166534,#4ade80)}',
    P + '.br.sc2 .bf{background:linear-gradient(90deg,#1e3a8a,#60a5fa)}',
    P + '.br.sd .bf{background:linear-gradient(90deg,#7f1d1d,#f87171)}',
    P + '.br .bv{font:700 14px/1 "Clash Display",system-ui,sans-serif;color:#fcd34d;min-width:3.2em;text-align:right;font-variant-numeric:tabular-nums}',
    '@media(max-width:520px){' + P + '.br{grid-template-columns:minmax(0,11em) minmax(0,1fr) auto;gap:10px}}',
    P + '.prog{height:12px;border-radius:999px;background:rgba(255,255,255,.07);overflow:hidden}',
    P + '.prog i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#22d3ee,#a855f7);box-shadow:0 0 12px rgba(34,211,238,.5);transition:width .8s}',

    /* tips */
    P + '.tip{position:relative;padding:18px 18px 18px 20px;border-radius:18px;border:1px solid rgba(255,255,255,.1);background:linear-gradient(160deg,rgba(255,255,255,.06),rgba(255,255,255,.015));overflow:hidden}',
    P + '.tip::before{content:"";position:absolute;left:0;top:18px;bottom:18px;width:3px;border-radius:3px;background:linear-gradient(#22d3ee,#a855f7)}',
    P + '.tip .tn{display:flex;align-items:center;gap:10px;margin-bottom:8px}',
    P + '.tnum{flex:none;width:28px;height:28px;border-radius:9px;display:grid;place-items:center;font:700 13px/1 "Clash Display",system-ui,sans-serif;font-style:normal;background:linear-gradient(135deg,#22d3ee,#a855f7);color:#fff;box-shadow:0 4px 14px -4px rgba(34,211,238,.6)}',

    P + '.tnum .bi{width:15px;height:15px;display:grid}',
    '@media(prefers-reduced-motion:reduce){#mfe.evx-on *,.evx *{animation:none!important;transition:none!important}' + P + '.evx-rv{opacity:1;transform:none}.evx:not(.go) .evx-b .evc,.evx:not(.go) .evx-halo{opacity:1}}'
  ].join('\n');
  var CPCSS = [
    P + '.grid > .card.evx-cp:not(.evx-x) .pick,' + P + '.grid > .card.evx-cp:not(.evx-x) .evx-add,' + P + '.grid > .card.evx-cp:not(.evx-x) .acts,' + P + '.grid > .card.evx-cp:not(.evx-x) .gains,' + P + '.grid > .card.evx-cp:not(.evx-x) .meta,' + P + '.grid > .card.evx-cp:not(.evx-x) .why,' + P + '.grid > .card.evx-cp:not(.evx-x) .more{display:none!important}',
    P + '.grid > .card.evx-cp .top{cursor:pointer}',
    P + '.grid > .card.evx-cp:not(.evx-x) .top{margin-bottom:10px!important}',
    P + '.evx-sum{display:flex;align-items:center;gap:10px;width:100%;margin:0;padding:8px 10px;border-radius:14px;border:1px solid rgba(255,255,255,.1);background:linear-gradient(135deg,rgba(255,255,255,.06),rgba(255,255,255,.02));color:#fff;cursor:pointer;text-align:left;font:inherit;-webkit-tap-highlight-color:transparent;transition:background .2s,border-color .2s}',
    P + '.evx-sum:hover{background:rgba(255,255,255,.09);border-color:rgba(255,255,255,.2)}',
    P + '.evx-sum:active{transform:scale(.985)}',
    P + '.evx-sum .sf{flex:none;width:42px;height:42px;border-radius:12px;overflow:hidden;display:grid;place-items:center;background:radial-gradient(circle at 50% 30%,var(--tc,#f5c542)44,rgba(0,0,0,.25));border:1px solid var(--tc,#f5c542)66}',
    P + '.evx-sum .sf img{width:100%;height:100%;object-fit:cover;object-position:50% 15%;display:block}',
    P + '.evx-sum .sf b{font:700 16px/1 "Clash Display",system-ui,sans-serif;color:var(--tc,#f5c542)}',
    P + '.evx-sum .sn{flex:1;min-width:0;display:grid;gap:4px}',
    P + '.evx-sum .sn > b{font:600 15px/1.1 "Clash Display",system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    P + '.evx-sum .so{display:flex;align-items:center;gap:6px;font:700 13px/1 "Barlow Condensed","Clash Display",system-ui,sans-serif;color:rgba(255,255,255,.65);letter-spacing:.02em}',
    P + '.evx-sum .so .o1,' + P + '.evx-sum .so .o2{padding:3px 7px;border-radius:7px;font-size:14px;color:#fff;background:rgba(255,255,255,.1)}',
    P + '.evx-sum .so .o2{background:linear-gradient(135deg,#0d9488,#22d3ee);box-shadow:0 0 10px rgba(34,211,238,.35)}',
    P + '.evx-sum .so .ar{color:#67e8f9}',
    P + '.evx-sum .sg2{flex:none;padding:5px 9px;border-radius:999px;font:700 13px/1 "Clash Display",system-ui,sans-serif;color:#67e8f9;background:rgba(34,211,238,.12);border:1px solid rgba(34,211,238,.3)}',
    P + '.evx-sum .sc{flex:none;width:30px;height:30px;padding:0;border-radius:10px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.07);line-height:0}',
    P + '.evx-sum .sc i{width:18px;height:18px;display:block;flex:none;transition:transform .3s}',
    P + '.evx-sum .sc i svg{width:100%;height:100%;display:block;overflow:visible}',
    P + '.grid > .card.evx-x .evx-sum{margin-bottom:14px}',
    P + '.grid > .card.evx-x .evx-sum .sc i{transform:rotate(180deg)}',
    P + '.grid > .card.evx-x .pick,' + P + '.grid > .card.evx-x .evx-add,' + P + '.grid > .card.evx-x .acts{animation:evxDrop .35s ease both}',
    '@media(max-width:380px){' + P + '.evx-sum .sg2{display:none}}'
  ].join('\n');
  var S = document.currentScript, BASE = S && S.src ? S.src.replace(/[^/]*$/, '') : 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@main/';
  var FACE = 'https://trivela.b-cdn.net/27/normalFacesBig/';
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ---------- icons ---------- */
  var G = function (id) { return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".5" stop-color="#ffcc4d"/><stop offset="1" stop-color="#e08a00"/></linearGradient><linearGradient id="' + id + 'c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cffafe"/><stop offset=".5" stop-color="#22d3ee"/><stop offset="1" stop-color="#0e7490"/></linearGradient></defs>'; };
  var uid = 0; function nid() { return 'evxg' + (++uid); }
  var BIG = {
    rocket: function (i) { return '<svg viewBox="0 0 64 64">' + G(i) + '<path d="M40 8c8 0 14 2 16 4 2 2 4 8 4 16L36 52l-8-8-8-8z" fill="url(#' + i + ')"/><circle cx="44" cy="20" r="6" fill="#1a1040"/><circle cx="44" cy="20" r="3" fill="url(#' + i + 'c)"/><path d="M20 36l-10 2 8-14 12-2zM28 44l-2 10 14-8 2-12z" fill="url(#' + i + ')" opacity=".7"/><path d="M18 46c-4 0-8 4-10 10 6-2 10-6 10-10z" fill="url(#' + i + 'c)"/></svg>'; },
    crown: function (i) { return '<svg viewBox="0 0 64 64">' + G(i) + '<path d="M8 22l12 10 12-20 12 20 12-10-5 28H13z" fill="url(#' + i + ')"/><rect x="12" y="50" width="40" height="6" rx="3" fill="url(#' + i + ')" opacity=".75"/><circle cx="32" cy="36" r="5" fill="url(#' + i + 'c)"/><circle cx="8" cy="20" r="3.5" fill="url(#' + i + ')"/><circle cx="56" cy="20" r="3.5" fill="url(#' + i + ')"/><circle cx="32" cy="10" r="3.5" fill="url(#' + i + ')"/></svg>'; },
    bolt: function (i) { return '<svg viewBox="0 0 64 64">' + G(i) + '<circle cx="32" cy="34" r="22" fill="url(#' + i + 'c)" opacity=".25"/><path d="M36 4L14 36h14l-4 24 26-34H36z" fill="url(#' + i + ')"/></svg>'; },
    thumb: function (i) { return '<svg viewBox="0 0 64 64">' + G(i) + '<path d="M10 28h9v26h-9a3 3 0 0 1-3-3V31a3 3 0 0 1 3-3z" fill="url(#' + i + ')" opacity=".7"/><path d="M23 28l9-18c5 0 8 3 7 9l-2 7h13a5 5 0 0 1 5 6l-4 18a6 6 0 0 1-6 4H23z" fill="url(#' + i + ')"/></svg>'; },
    chart: function (i) { return '<svg viewBox="0 0 64 64">' + G(i) + '<rect x="8" y="34" width="10" height="20" rx="3" fill="url(#' + i + ')" opacity=".6"/><rect x="22" y="24" width="10" height="30" rx="3" fill="url(#' + i + ')" opacity=".8"/><rect x="36" y="14" width="10" height="40" rx="3" fill="url(#' + i + ')"/><path d="M8 26l14-10 12 6 20-14" fill="none" stroke="url(#' + i + 'c)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>'; },
    dna: function (i) { return '<svg viewBox="0 0 64 64">' + G(i) + '<path d="M20 6c0 14 24 18 24 26S20 44 20 58" fill="none" stroke="url(#' + i + ')" stroke-width="5" stroke-linecap="round"/><path d="M44 6c0 14-24 18-24 26s24 12 24 26" fill="none" stroke="url(#' + i + 'c)" stroke-width="5" stroke-linecap="round"/><path d="M24 14h16M22 50h20M26 24h12M26 40h12" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/></svg>'; },
    target: function (i) { return '<svg viewBox="0 0 64 64">' + G(i) + '<circle cx="32" cy="32" r="26" fill="url(#' + i + ')"/><circle cx="32" cy="32" r="18" fill="#7a2e00"/><circle cx="32" cy="32" r="12" fill="url(#' + i + ')"/><circle cx="32" cy="32" r="5" fill="#7a2e00"/><path d="M34 30L56 8M50 6l6 2 2 6" stroke="url(#' + i + 'c)" stroke-width="5" stroke-linecap="round" fill="none"/></svg>'; },
    cal: function (i) { return '<svg viewBox="0 0 64 64">' + G(i) + '<rect x="8" y="12" width="48" height="44" rx="9" fill="url(#' + i + 'c)"/><rect x="8" y="12" width="48" height="14" rx="7" fill="url(#' + i + ')"/><rect x="18" y="6" width="6" height="12" rx="3" fill="#fff"/><rect x="40" y="6" width="6" height="12" rx="3" fill="#fff"/><g fill="#083344"><rect x="16" y="32" width="8" height="7" rx="2"/><rect x="28" y="32" width="8" height="7" rx="2"/><rect x="40" y="32" width="8" height="7" rx="2"/><rect x="16" y="43" width="8" height="7" rx="2"/><rect x="28" y="43" width="8" height="7" rx="2"/></g></svg>'; },
    pitch: function (i) { return '<svg viewBox="0 0 64 64"><defs><linearGradient id="' + i + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bbf7d0"/><stop offset=".5" stop-color="#22c55e"/><stop offset="1" stop-color="#15803d"/></linearGradient></defs><rect x="6" y="10" width="52" height="44" rx="8" fill="url(#' + i + ')"/><g fill="none" stroke="#fff" stroke-width="3" stroke-opacity=".9"><path d="M32 10v44"/><circle cx="32" cy="32" r="8"/><path d="M6 22h8v20H6M58 22h-8v20h8"/></g></svg>'; },
    info: function (i) { return '<svg viewBox="0 0 64 64">' + G(i) + '<circle cx="32" cy="32" r="26" fill="url(#' + i + 'c)"/><rect x="28" y="28" width="8" height="20" rx="4" fill="#fff"/><circle cx="32" cy="19" r="5" fill="#fff"/></svg>'; },
    swap: function (i) { return '<svg viewBox="0 0 64 64"><defs><linearGradient id="' + i + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3e8ff"/><stop offset=".5" stop-color="#a855f7"/><stop offset="1" stop-color="#6b21a8"/></linearGradient></defs><circle cx="32" cy="32" r="26" fill="url(#' + i + ')"/><path d="M18 26h26l-7-7M46 38H20l7 7" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>'; },
    check: function (i) { return '<svg viewBox="0 0 64 64"><defs><linearGradient id="' + i + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bbf7d0"/><stop offset=".5" stop-color="#22c55e"/><stop offset="1" stop-color="#15803d"/></linearGradient></defs><circle cx="32" cy="32" r="26" fill="url(#' + i + ')"/><path d="M20 33l8 8 16-17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>'; },
    trophy: function (i) { return '<svg viewBox="0 0 64 64">' + G(i) + '<path d="M18 8h28v14a14 14 0 0 1-28 0z" fill="url(#' + i + ')"/><path d="M18 12H8c0 10 4 14 11 15M46 12h10c0 10-4 14-11 15" fill="none" stroke="url(#' + i + ')" stroke-width="4"/><rect x="28" y="34" width="8" height="12" fill="url(#' + i + ')" opacity=".8"/><rect x="18" y="46" width="28" height="9" rx="3" fill="url(#' + i + ')"/><path d="M32 13l2.5 5 5.5.8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.5-.8z" fill="#7a4500"/></svg>'; }
  };
  var L = function (p, extra) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '>' + p + '</svg>'; };
  var ICON = {
    target: L('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>'),
    cal: L('<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>'),
    pos: L('<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M12 4v16M3 12h4M17 12h4"/><circle cx="12" cy="12" r="3"/>'),
    globe: L('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>'),
    check: L('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    link: L('<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>'),
    chev: L('<path d="M6 9l6 6 6-6"/>'),
    thumb: L('<path d="M7 11v9H4.5A1.5 1.5 0 0 1 3 18.5v-6A1.5 1.5 0 0 1 4.5 11zM7 11l4-8c1.7 0 3 1.3 2.7 3l-.7 3.5h5.5a2 2 0 0 1 2 2.4l-1.4 6.6a2.5 2.5 0 0 1-2.5 2H7"/>'),
    bolt: L('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'),
    info: L('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>'),
    star: L('<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6L3.2 9.4l6.1-.8z"/>'),
    out: L('<path d="M14 4h6v6M20 4l-9 9M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/>'),
    up: L('<path d="M12 19V5M5.5 11.5L12 5l6.5 6.5"/>'),
    search: L('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'),
    swap: L('<path d="M7 7h12l-3-3M17 17H5l3 3"/>')
  };

  /* ---------- helpers ---------- */
  function fold(s) { return (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function tierOf(r) { return r < 65 ? 'bronze' : r < 75 ? 'silver' : 'gold'; }
  var FRAME = { bronze: 'card-bronze.webp', silver: 'card-silver.webp', gold: 'card-goldr.webp' };
  var TCOL = { bronze: '#e0a26a', silver: '#dfe7f1', gold: '#f5c542' };
  var PROMO = [[/totw|team of the week/i, 'card-totw.webp', .785, '64%', '#f5c542'], [/scream/i, 'card-us.webp', .81, '63%', '#ff6a2b'], [/heritage/i, 'card-heritage.webp', .813, '63%', '#e0a070'], [/glory|dfg/i, 'card-dfg.webp', .792, '63%', '#2bd4c4'], [/future stars/i, 'card-fs.webp', .867, '63%', '#9b5cff'], [/thunderstruck/i, 'card-ts.webp', .827, '63%', '#ffb547']];
  function promoOf(e) { if (e.t !== 'Promo' && !/upgrade/i.test(e.n)) return null; for (var i = 0; i < PROMO.length; i++) if (PROMO[i][0].test(e.n)) return PROMO[i]; return null; }
  function evos() { var d = window.MFE_DATA; return (d && d.EVOS) || []; }
  function findEvo(card) {
    var en = card.querySelector('.en'), pn = card.querySelector('.pn'), ov = card.querySelector('.ovn');
    if (!en) return null; var n = fold(en.textContent), p = pn ? fold(pn.textContent) : '', r = ov ? +ov.textContent : 0;
    var list = evos(), best = null;
    for (var i = 0; i < list.length; i++) { var e = list[i]; if (fold(e.n) !== n) continue; if (p && fold(e.p) !== p) continue; if (r && e.a && e.a[0] !== r) { best = best || e; continue; } return e; }
    return best;
  }
  function faceId(e) { if (FID[e.p]) return FID[e.p]; var k = Object.keys(FID); for (var i = 0; i < k.length; i++) if (fold(k[i]) === fold(e.p)) return FID[k[i]]; return 0; }

  /* ---------- card render ---------- */
  function fatal(s, hi, from) {
    var bits = hi.map(function (h) { return h ? 1 : 0; }).join(''), ys = [19.5, 50, 80.5];
    return '<div class="fb' + (hi.some(Boolean) ? ' on' : '') + '" aria-hidden="true"><img src="' + BASE + 'fatal/fb_' + bits + '.png" alt="" decoding="async">' +
      [1, 2, 3].map(function (i) { return '<span style="top:' + ys[i - 1] + '%"><b' + (from ? ' data-f="' + from[i] + '" data-t="' + s[i] + '"' : '') + '>' + s[i] + '</b></span>'; }).join('') + '</div>';
  }
  function cardHTML(e, s, evolved) {
    var r = s[0], t = tierOf(r), id = faceId(e), fl = FLAG[e.nat] || '', six = FST[e.p];
    if (!six) Object.keys(FST).some(function (k) { if (fold(k) === fold(e.p)) { six = FST[k]; return true; } });
    var from = evolved ? e.a : null, hi = [false, false, false];
    hi = [1, 2, 3].map(function (i) { return s[i] >= s[0]; });
    function num(i) { return '<b' + (from ? ' data-f="' + from[i] + '" data-t="' + s[i] + '"' : '') + '>' + s[i] + '</b>'; }
    var bottom;
    if (six) { var lab = e.pos === 'GK' ? ['DIV', 'HAN', 'KIC', 'REF', 'SPD', 'POS'] : ['PAC', 'SHO', 'PAS', 'DRI', 'DEF', 'PHY']; bottom = '<div class="evc-s six">' + six.map(function (v, i) { return '<span><i>' + lab[i] + '</i><b>' + v + '</b></span>'; }).join('') + '</div>'; }
    else { var l3 = ['ATT', 'CTR', 'DEF']; bottom = '<div class="evc-s">' + [1, 2, 3].map(function (i) { return '<span><i>' + l3[i - 1] + '</i>' + num(i) + '</span>'; }).join('') + '</div>'; }
    var pf = evolved ? [null, 'card-evo.webp', .824, '64%', '#2be0b5'] : promoOf(e), st = pf ? 'background-image:url(' + BASE + pf[1] + ');--ar:' + pf[2] + ';--line:' + pf[3] + ';--tc:' + pf[4] : 'background-image:url(' + BASE + FRAME[t] + ');--tc:' + TCOL[t];
    return '<div class="evc ' + (pf ? 'pr pr-' + pf[1].replace(/card-|\.webp/g, '') : 't-' + t) + (evolved ? ' evo' : ' base') + (id ? '' : ' nf') + '" style="' + st + '">' +
      (id ? '<img class="evc-f" src="' + FACE + id + '.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add(\'nf\');this.remove()">' : '') +
      '<span class="evc-sil" aria-hidden="true">' + (fl || '') + '</span>' +
      '<div class="evc-top">' + num(0) + '<span>' + esc(e.pos) + '</span><i>' + fl + '</i></div>' +
      fatal(s, hi, from) +
      '<div class="evc-n">' + esc(e.p) + '</div>' + bottom +
      '</div>';
  }
  function pairHTML(e) {
    var gain = e.b[0] - e.a[0], sp = '';
    for (var k = 0; k < 10; k++) sp += '<i style="--x:' + (8 + Math.round(Math.random() * 84)) + '%;--d:' + (Math.random() * 2.6).toFixed(2) + 's;--s:' + (.6 + Math.random() * .8).toFixed(2) + '"></i>';
    return '<div class="evx"><div class="evx-c evx-a">' + cardHTML(e, e.a, false) + '<span class="evx-l">Base</span></div>' +
      '<div class="evx-m"><span class="evx-ch"><i></i><i></i><i></i></span><b>+' + gain + '</b><small>OVR</small></div>' +
      '<div class="evx-c evx-b"><div class="evx-halo"></div><div class="evx-sp">' + sp + '</div>' + cardHTML(e, e.b, true) + '<span class="evx-l">Evolved</span></div></div>';
  }
  function sizePair(x) { var w = x.clientWidth || x.parentNode.clientWidth || 300; var cw = Math.max(96, Math.min(168, Math.floor((w - 64) / 2))); x.style.setProperty('--cw', cw + 'px'); }

  /* ---------- evo deal add-on: a hidden discounted coin bundle matched to the evo ---------- */
  var DEALS = {
    Bronze: { id: 884045088, name: '100K Coins', full: 10, now: 8 },
    Silver: { id: 884045090, name: '250K Coins', full: 14, now: 11.9 },
    Gold: { id: 884054253, name: '1M Coins', full: 22, now: 17.6 },
    Promo: { id: 884037456, name: '2.5M Coins', full: 25, now: 21.25 }
  };
  function dealOf(e) { if (e.t === 'Promo' || promoOf(e)) return DEALS.Promo; return DEALS[e.tier] || (e.a[0] < 65 ? DEALS.Bronze : e.a[0] < 75 ? DEALS.Silver : DEALS.Gold); }
  function gbp(n) { return '\u00a3' + n.toFixed(2); }
  var COIN = function () { var i = nid(); return '<svg viewBox="0 0 64 64">' + G(i) + '<ellipse cx="32" cy="40" rx="22" ry="8" fill="#a86400"/><rect x="10" y="28" width="44" height="12" fill="#c98a12"/><ellipse cx="32" cy="28" rx="22" ry="8" fill="url(#' + i + ')"/><ellipse cx="32" cy="22" rx="22" ry="8" fill="#a86400"/><rect x="10" y="12" width="44" height="10" fill="#d99a1a"/><ellipse cx="32" cy="12" rx="22" ry="8" fill="url(#' + i + ')"/><text x="32" y="16" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="10" fill="#7a4500">MF</text></svg>'; };
  function addHTML(e) {
    var d = dealOf(e), pct = Math.round((1 - d.now / d.full) * 100);
    return '<div class="evx-add" data-deal="' + d.id + '"><div class="ea-f">' + COIN() + '</div>' +
      '<div class="ea-t"><b>Evo deal \u00b7 ' + d.name + '</b><span><s>' + gbp(d.full) + '</s> <em>' + gbp(d.now) + '</em> <i>-' + pct + '%</i></span></div>' +
      '<button type="button" class="ea-b">+ Add</button></div>';
  }
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('#mfe .evx-add .ea-b'); if (!b || b.disabled) return;
    var row = b.closest('.evx-add'), pid = +row.dataset.deal;
    if (!window.Ecwid || !Ecwid.Cart || !pid) { b.textContent = 'Try again'; return; }
    b.disabled = true; b.textContent = 'Adding\u2026';
    var fail = function () { b.disabled = false; b.textContent = 'Try again'; try { Ecwid.openPage('product', { id: pid }); } catch (x) {} };
    var check = function () { Ecwid.Cart.get(function (c) { var hit = c && c.items && c.items.some(function (x) { return x.product && x.product.id === pid; }); if (hit) { row.classList.add('in'); b.textContent = 'In basket \u2713'; } else fail(); }); };
    try { Ecwid.Cart.addProduct({ id: pid, quantity: 1, options: { '--> Super Savers:': 'No Thanks!' }, callback: function () { setTimeout(check, 400); } }); }
    catch (x) { fail(); }
  }, true);

  /* ---------- evolve animation ---------- */
  function countUp(card, dur) {
    [].forEach.call(card.querySelectorAll('b[data-t]'), function (b) {
      var a = +b.dataset.f, z = +b.dataset.t; if (true) { b.textContent = z; return; }
      var t0 = performance.now(); b.textContent = a;
      (function f(t) { var k = Math.min(1, (t - t0) / dur), v = a + (z - a) * (1 - Math.pow(1 - k, 3)); b.textContent = Math.round(v); if (k < 1) requestAnimationFrame(f); })(t0);
    });
  }
  function evolve(x) {
    if (!x) return; x.classList.remove('go'); void x.offsetWidth; x.classList.add('go');
    var c = x.querySelector('.evc.evo'); if (c) setTimeout(function () { countUp(c, 1100); }, RM ? 0 : 520);
  }

  /* ---------- reveal on scroll ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (en) {
      if (!en.isIntersecting) return; var t = en.target; io.unobserve(t); t.classList.add('evx-in');
      if (t.classList.contains('evx')) setTimeout(function () { evolve(t); }, 250);
      if (t.dataset.cnt != null) cnt(t);
    });
  }, { threshold: .25, rootMargin: '0px 0px -40px 0px' }) : null;
  function watch(el) { if (io) io.observe(el); else { el.classList.add('evx-in'); if (el.classList.contains('evx')) evolve(el); } }
  function cnt(el) { el.textContent = el.dataset.cnt; }

  /* ---------- enhancers ---------- */
  function stripEmoji(s) { return s.replace(/^[^\p{L}\p{N}+]+/u, '').trim(); }
  function metaIcon(sp, e) {
    if (sp.dataset.evx) return; var txt = stripEmoji(sp.textContent), lo = txt.toLowerCase(), ic, gl = 'rgba(255,204,77,.55)';
    if (/^9,?999 points/.test(lo)) { sp.remove(); return; } /* points target not known yet */
    if (/points|pts/.test(lo)) ic = BIG.target(nid()); else if (/picked|updated|added/.test(lo)) { ic = BIG.cal(nid()); gl = 'rgba(34,211,238,.55)'; } else if (/^also/.test(lo)) { ic = BIG.pitch(nid()); gl = 'rgba(34,197,94,.55)'; }
    else if (/evos? done/.test(lo)) { ic = BIG.check(nid()); gl = 'rgba(34,197,94,.55)'; } else if (/thumb/.test(lo)) ic = BIG.thumb(nid());
    else if (FLAG[txt]) { ic = '<span class="flg">' + FLAG[txt] + '</span>'; gl = 'rgba(255,255,255,.35)'; } else { ic = BIG.info(nid()); gl = 'rgba(34,211,238,.55)'; }
    sp.innerHTML = '<i class="mi" style="--gl:' + gl + '">' + ic + '</i><span>' + esc(txt) + '</span>'; sp.dataset.evx = 1; sp.classList.add('evx-mt');
  }
  function relabel(b) {
    var raw = b.textContent.trim(); if (b.dataset.evx === raw) return;
    var label = stripEmoji(raw).replace(/[▾▴▲▼↗]/g, '').trim(), ic = '', cls = '';
    if (/details|less|more/i.test(label)) { ic = ICON.chev; cls = 'evx-det' + (/less/i.test(label) ? ' open' : ''); }
    else if (/done|undo/i.test(label)) { ic = ICON.check; cls = /^done|undo|✓/i.test(label) || b.classList.contains('on') ? 'did' : ''; }
    else if (/share|copied|link/i.test(label)) { ic = ICON.link; cls = 'evx-share'; }
    b.innerHTML = (ic ? '<i class="bi">' + ic + '</i>' : '') + '<span>' + esc(label) + '</span>'; b.setAttribute('aria-label', label); b.title = label;
    b.classList.remove('open', 'did', 'evx-det', 'evx-share'); if (cls) cls.split(' ').forEach(function (c) { b.classList.add(c); }); b.dataset.evx = b.textContent.trim();
  }
  function enhanceCard(card) {
    var e = findEvo(card); if (!e || !e.a || !e.b) return;
    var pick = card.querySelector('.pick');
    if (pick && pick.dataset.evx !== e.id) {
      pick.dataset.evx = e.id; pick.classList.add('evx-pk'); var pf0 = promoOf(e); pick.style.setProperty('--pg', pf0 ? pf0[4] + '33' : { bronze: 'rgba(224,162,106,.22)', silver: 'rgba(223,231,241,.16)', gold: 'rgba(245,197,66,.2)' }[tierOf(e.a[0])]);
      var old = pick.querySelector('.evx'); if (old) old.remove();
      pick.insertAdjacentHTML('beforeend', pairHTML(e));
      var x = pick.querySelector('.evx'); sizePair(x); watch(x);
      var oa = card.querySelector('.evx-add'); if (oa) oa.remove(); pick.insertAdjacentHTML('afterend', addHTML(e));
      x.addEventListener('click', function (ev) { if (ev.target.closest('.evx-b')) evolve(x); });
    }
    [].forEach.call(card.querySelectorAll('.gains .g'), function (g) {
      if (g.dataset.evx) return; var t = g.textContent.toLowerCase(); g.dataset.evx = 1;
      g.classList.add(/attack|div/.test(t) ? 'ga' : /control|ref/.test(t) ? 'gc' : /defen|pos/.test(t) ? 'gd' : 'gx');
      g.innerHTML = '<i class="bi">' + ICON.up + '</i>' + esc(g.textContent.trim());
    });
    [].forEach.call(card.querySelectorAll('.meta > span'), function (s) { metaIcon(s, e); });
    [].forEach.call(card.querySelectorAll('.acts .ab:not(.evx-more)'), relabel);
    if (pick && !card.querySelector('.evx-add')) pick.insertAdjacentHTML('afterend', addHTML(e));
    var acts = card.querySelector('.acts');
    if (acts && !acts.querySelector('.evx-more')) acts.insertAdjacentHTML('afterbegin', '<button type="button" class="ab evx-more"><span>' + (card.classList.contains('evx-open') ? 'Show less' : 'Show more') + '</span><i class="bi">' + ICON.chev + '</i></button>');
    [].forEach.call(card.querySelectorAll('.tags > *'), function (t) {
      if (t.dataset.evx) return; t.dataset.evx = 1; var x = t.textContent.trim().toLowerCase(), k = /new/.test(x) ? 'new' : /gold/.test(x) ? 'gold' : /silver/.test(x) ? 'silver' : /bronze/.test(x) ? 'bronze' : /promo/.test(x) ? 'promo' : /skill|position/.test(x) ? 'skill' : /league/.test(x) ? 'league' : /nation/.test(x) ? 'nation' : /chain/.test(x) ? 'chain' : 'promo';
      var ic = { promo: ICON.star, skill: ICON.bolt, league: ICON.pos, nation: ICON.globe, chain: ICON.link }[k];
      t.classList.add('evx-tg', 'tg-' + k); if (ic) t.insertAdjacentHTML('afterbegin', '<i class="ti">' + ic + '</i>');
    });
    var up = card.querySelector('.up'); if (up) { var f = up.firstElementChild; if (f && !f.classList.contains('upn') && !f.dataset.evx) { f.innerHTML = ICON.thumb; f.dataset.evx = 1; f.classList.add('upi'); } }
    [].forEach.call(card.querySelectorAll('.more .blk'), function (b) {
      if (b.dataset.evx) return; b.dataset.evx = 1; var lb = b.querySelector('.lb'), t = lb ? lb.textContent.toLowerCase() : '';
      var k = /fast|how|finish/.test(t) ? ['bolt', 'rgba(255,204,77,.6)'] : /know|note|tip/.test(t) ? ['info', 'rgba(34,211,238,.6)'] : /alt|other|instead/.test(t) ? ['swap', 'rgba(168,85,247,.6)'] : ['crown', 'rgba(255,204,77,.6)'];
      b.insertAdjacentHTML('afterbegin', '<i class="bk" style="--gl:' + k[1] + '">' + BIG[k[0]](nid()) + '</i>');
    });
    var src = card.querySelector('.more .src'); if (src && !src.dataset.evx) { src.dataset.evx = 1; src.innerHTML = '<span>' + esc(stripEmoji(src.textContent).replace(/[↗]/g, '').trim()) + '</span><i class="bi">' + ICON.out + '</i>'; }
    if (!card.querySelector('.evx-sum')) {
      var top = card.querySelector('.top'), id = faceId(e), tc = TCOL[tierOf(e.b[0])] || '#f5c542', gain = e.b[0] - e.a[0];
      card.classList.add('evx-cp');
      if (top) top.insertAdjacentHTML('afterend', '<button type="button" class="evx-sum" aria-expanded="false" style="--tc:' + tc + '">' +
        '<span class="sf">' + (id ? '<img src="' + FACE + id + '.png" alt="" loading="lazy" decoding="async">' : '<b>' + esc((e.p || '?').charAt(0)) + '</b>') + '</span>' +
        '<span class="sn"><b>' + esc(e.n) + '</b><span>' + (card.querySelector('.tag.new,.tg-new') ? '<em>New</em> \u00b7 ' : '') + esc(e.p || '') + (e.pos ? ', ' + esc(e.pos) : '') + '</span></span>' +
        '<span class="zr">' + e.a[0] + ' \u2192 <b>' + e.b[0] + '</b></span>' +
        '<span class="sc"><i>' + ICON.chev + '</i></span></button>');
    }
    if (!card.dataset.evxw) { card.dataset.evxw = 1; card.classList.add('evx-rv'); watch(card); }
  }
  var SCI = [['jump|boost|biggest', 'rocket', 'rgba(34,211,238,.45)'], ['final|highest', 'crown', 'rgba(255,204,77,.5)'], ['quick|fast|points', 'bolt', 'rgba(168,85,247,.5)'], ['thumb|liked', 'thumb', 'rgba(43,255,136,.4)']];
  function enhanceStats(root) {
    [].forEach.call(root.querySelectorAll('.sg .sc'), function (sc, i) {
      if (sc.dataset.evx) return; sc.dataset.evx = 1; var kl = (sc.querySelector('.kl') || {}).textContent || '', pick = SCI[i % 4];
      for (var k = 0; k < SCI.length; k++) if (new RegExp(SCI[k][0], 'i').test(kl)) { pick = SCI[k]; break; }
      var kv = sc.querySelector('.kv'); if (kv) { var v = stripEmoji(kv.textContent); kv.textContent = v; kv.dataset.cnt = v; watch(kv); }
      sc.insertAdjacentHTML('beforeend', '<div class="evx-i" style="--gl:' + pick[2] + '">' + BIG[pick[1]](nid()) + '</div>');
      sc.classList.add('evx-rv'); watch(sc);
    });
    [].forEach.call(root.querySelectorAll('.kpi .kv'), function (kv) { if (kv.dataset.cnt != null) return; kv.dataset.cnt = kv.textContent.trim(); watch(kv); });
    [].forEach.call(root.querySelectorAll('.panel'), function (p) {
      if (!p.dataset.evx) {
        p.dataset.evx = 1; p.classList.add('evx-rv'); watch(p);
        var pts = p.querySelectorAll('.pt');
        [].forEach.call(pts, function (pt) { var t = pt.textContent.toLowerCase(), k = /tracker/.test(t) ? 'trophy' : /stat/.test(t) ? 'dna' : /type/.test(t) ? 'chart' : 'rocket'; pt.insertAdjacentHTML('afterbegin', '<i class="pti">' + BIG[k](nid()) + '</i>'); });
        var rows = p.querySelectorAll('.br'), isUp = pts[0] && /upgrade/i.test(pts[0].textContent);
        [].forEach.call(rows, function (br, i) {
          var bl = br.querySelector('.bl'); if (!bl) return;
          if (isUp && i < 10) { bl.insertAdjacentHTML('afterbegin', '<em class="rk r' + (i + 1) + '">' + (i + 1) + '</em>'); var e = null, n = fold(bl.textContent.replace(/^\d+/, '')); evos().some(function (x) { if (fold(x.p) === n) { e = x; return true; } }); var id = e && faceId(e); if (id) bl.insertAdjacentHTML('afterbegin', '<img class="bfa" src="' + FACE + id + '.png" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">'); }
          [].slice.call(bl.childNodes).forEach(function (nd) { if (nd.nodeType === 3 && nd.textContent.trim()) { var sp = document.createElement('span'); sp.className = 'bn'; sp.textContent = nd.textContent.trim(); bl.replaceChild(sp, nd); } });
          var t = bl.textContent.toLowerCase(); if (/attack/.test(t)) br.classList.add('sa'); else if (/control/.test(t)) br.classList.add('sc2'); else if (/defen/.test(t)) br.classList.add('sd');
        });
      }
      [].forEach.call(p.querySelectorAll('.meta > span'), function (s) { metaIcon(s); });
    });
    [].forEach.call(root.querySelectorAll('.tips .tip, .in > .tip'), function (t, i) { if (t.dataset.evx) return; t.dataset.evx = 1; t.classList.add('evx-rv'); var tn = t.querySelector('.tn'); if (tn) tn.insertAdjacentHTML('afterbegin', '<em class="tnum">' + (t.closest('.tips') ? i + 1 : '<i class="bi">' + ICON.swap + '</i>') + '</em>'); watch(t); });
    [].forEach.call(root.querySelectorAll('.chip'), function (c) { if (c.dataset.evx || !/👍/.test(c.textContent)) return; c.dataset.evx = 1; c.innerHTML = '<i class="bi">' + ICON.thumb + '</i>' + esc(c.textContent.replace('👍', '').trim() || 'Liked'); });
    var row = root.querySelector('.bar .row'); if (row && !row.dataset.evx) { row.dataset.evx = 1; row.insertAdjacentHTML('afterbegin', '<i class="sico">' + ICON.search + '</i>'); }
  }


  /* ---------- calm layout (v3): compact title, two dropdowns, one plain list, one tap opens everything, stats folded away ---------- */
  var C = '#mfe.evx-on.evz ', K = C + '.grid > .card.evx-cp', FF = '"Clash Display",system-ui,sans-serif';
  var ZCSS = [
    '#mfe.evx-on.evz{background:linear-gradient(180deg,#140f30,#0d0a20 700px)!important}',
    C + '.in{max-width:800px}',
    C + '.beams,' + C + '.kpis,' + C + '.live{display:none!important}',
    C + '.hero{padding:34px 0 20px}',
    C + '.ttl{font-size:clamp(30px,8.2vw,46px)!important;line-height:1.05;margin:0 0 10px;white-space:nowrap;color:#fff;background:none!important;-webkit-text-fill-color:#fff!important;animation:none!important}',
    C + '.ttl *{display:inline!important;font-size:inherit!important;background:none!important;color:#ffcc4d!important;-webkit-text-fill-color:#ffcc4d!important;animation:none!important}',
    C + '.ttl br{display:none!important}',
    C + '.sub{font-size:15px!important;line-height:1.5;max-width:420px;margin:0 auto!important;color:#b9b3d6!important;background:none!important;-webkit-text-fill-color:currentColor!important;animation:none!important}',
    C + '.evz-up{margin:8px 0 0;font:500 13px/1.4 ' + FF + ';color:#8f89b3}',
    /* toolbar */
    C + '.bar{margin:0!important;padding:10px 0!important;border:0!important;border-radius:0!important;background:rgba(19,14,46,.96)!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}',
    C + '.bar .row{display:grid!important;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr) minmax(0,1fr);gap:8px}',
    C + '.bar .srch,' + C + '.bar .sel,' + C + '.bar .evz-sel{width:100%!important;max-width:none!important;height:46px!important;border-radius:12px!important;border:1px solid rgba(255,255,255,.12)!important;background-color:rgba(255,255,255,.05)!important;font:500 15px/1 ' + FF + '!important;color:#fff}',
    C + '.bar .srch{font-size:16px!important}',
    C + '.bar .evz-sel{-webkit-appearance:none;appearance:none;margin:0;padding:0 32px 0 14px;background:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'white\' stroke-width=\'2.4\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M6 9l6 6 6-6\'/%3E%3C/svg%3E") no-repeat right 12px center/14px;cursor:pointer;text-overflow:ellipsis}',
    C + '.bar .evz-sel option{background:#1a1238;color:#fff}',
    C + '.bar .evz-sel.on{border-color:#ffcc4d!important}',
    C + '.bar .sico{top:23px}',
    C + '.bar .chips{position:absolute;right:0;bottom:6px;margin:0!important;padding:0!important;-webkit-mask-image:none!important;mask-image:none!important;overflow:visible}',
    C + '.bar .chip:not(:last-child){display:none!important}',
    C + '.bar .chip:last-child{height:32px;min-height:0;padding:0 2px;border:0;background:none!important;box-shadow:none!important;color:#b9b3d6;font:500 13px/1 ' + FF + '}',
    C + '.bar .chip:last-child::before{content:"";width:16px;height:16px;border-radius:5px;border:1.5px solid rgba(255,255,255,.35);margin-right:7px}',
    C + '.bar .chip:last-child.on{color:#fff}',
    C + '.bar .chip:last-child.on::before{background:#ffcc4d;border-color:#ffcc4d;box-shadow:inset 0 0 0 3px #1a1238}',
    C + '.bar .cnt{margin:12px 0 4px!important;font:500 13px/1.2 ' + FF + '!important;color:#8f89b3!important;letter-spacing:0}',
    '@media(max-width:640px){' + C + '.bar .row{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}' + C + '.bar .srch{grid-column:1/-1}}',
    /* list */
    C + '.evx-rv{opacity:1!important;transform:none!important;transition:none!important}',
    C + '.evz-hide{display:none!important}',
    C + '.grid{display:block!important;margin:6px 0 0!important;border-radius:18px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.03);overflow:hidden}',
    K + '{background:none!important;border-radius:0!important;padding:0!important;box-shadow:none!important;transform:none!important;border-top:1px solid rgba(255,255,255,.07)}',
    K + ':first-child{border-top:0}',
    K + '.hl{box-shadow:inset 3px 0 0 #ffcc4d!important}',
    K + ' .ci{background:none!important;border-radius:0!important;padding:0 14px!important;gap:0!important;height:auto}',
    K + '.evx-x{background:rgba(255,255,255,.035)!important}',
    K + '.evx-x .ci{padding-bottom:18px!important;gap:14px!important}',
    K + ' .evx-sum{order:-2;margin:0!important;padding:12px 0!important;gap:12px;border:0!important;border-radius:0!important;background:none!important;transform:none!important;min-height:68px}',
    K + ' .evx-sum .sf{width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.07)}',
    K + ' .evx-sum .sn{gap:5px}',
    K + ' .evx-sum .sn>b{font:600 15.5px/1.2 ' + FF + ';color:#fff;white-space:normal;overflow:visible}',
    K + ' .evx-sum .sn>span{font:400 13.5px/1.2 ' + FF + ';color:#a49ec6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    K + ' .evx-sum .sn em{font-style:normal;font-weight:600;color:#ffcc4d}',
    K + ' .evx-sum .zr{flex:none;display:flex;align-items:center;gap:6px;font:500 15px/1 ' + FF + ';color:#8f89b3;font-variant-numeric:tabular-nums}',
    K + ' .evx-sum .zr b{font-weight:700;font-size:19px;color:#5eead4}',
    K + ' .evx-sum .sc{width:20px;height:20px;background:none;color:#8f89b3}',
    K + ' .evx-sum .sc svg{width:18px;height:18px}',
    K + '.done .evx-sum .sf,' + K + '.done .evx-sum .sn{opacity:.5}' + C + '.card.done .ci{opacity:1}',
    /* opened evo */
    K + ':not(.evx-x) .top{display:none!important}',
    K + '.evx-x .top{order:-1;margin:0!important;align-items:center;cursor:default}',
    K + ' .top .en{display:none}',
    K + ' .tags{margin:0;gap:6px 12px}',
    K + ' .tags .evx-tg{height:auto;padding:0;border:0!important;background:none!important;box-shadow:none!important;color:#a49ec6!important;font:500 13px/1.3 ' + FF + ';letter-spacing:0;text-transform:capitalize;overflow:visible}',
    K + ' .tags .evx-tg::before,' + K + ' .tags .evx-tg::after,' + K + ' .tags .ti,' + K + ' .tags .tg-new{display:none!important}',
    K + ' .up{height:44px;border-radius:12px;font:600 14px/1 ' + FF + '}',
    K + '.evx-x .pick.evx-pk{margin:0!important;padding:0!important;box-shadow:none!important;background:none!important;border-radius:0!important;overflow:visible;animation:none!important}',
    K + ' .pick.evx-pk::before,' + K + ' .pick.evx-pk::after,' + K + ' .evx-halo,' + K + ' .evx-sp,' + K + ' .evx-b::after{display:none!important}',
    K + ' .evx{padding:4px 0 2px}',
    K + ' .evx .evc{filter:none!important}' + K + ' .evx .evc.evo{filter:drop-shadow(0 8px 18px rgba(0,0,0,.45))!important}',
    K + ' .evx-l{color:#8f89b3!important;letter-spacing:.02em;text-transform:none;font:500 12.5px/1 ' + FF + '}',
    K + ' .evx-ch{display:none}' + K + ' .evx-m b{background:none;color:#5eead4;-webkit-text-fill-color:#5eead4;filter:none}' + K + ' .evx-m small{color:#8f89b3;letter-spacing:0;font:500 11px/1 ' + FF + '}',
    K + '.evx-x .gains{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;animation:none!important}',
    K + ' .gains .g{justify-content:center;padding:10px 4px;border:0;border-radius:10px;background:rgba(255,255,255,.05);color:#e6e2f7;font:500 13px/1 ' + FF + ';white-space:nowrap}',
    K + ' .gains .g .bi{display:none}',
    K + ' .gains .ga{color:#6ee7a0}' + K + ' .gains .gc{color:#8ab8ff}' + K + ' .gains .gd{color:#fca5a5}',
    K + '.evx-x .meta{display:block!important;font-size:0;line-height:1.7;animation:none!important}',
    K + ' .meta .evx-mt{display:inline;padding:0;border:0;background:none;font:400 13.5px/1.7 ' + FF + '!important;color:#a49ec6!important;white-space:normal}',
    K + ' .meta .evx-mt *{font:inherit!important;color:inherit!important;white-space:normal}',
    K + ' .meta .mi{display:none}' + K + ' .meta .evx-mt+.evx-mt::before{content:"  \u00b7  ";white-space:pre}',
    K + '.evx-x .why{display:block!important;animation:none!important;font:400 15px/1.6 ' + FF + '!important;color:#e6e2f7!important}',
    K + '.evx-x .more{display:flex!important;gap:14px;animation:none!important}',
    K + ' .more>*+*{margin-top:0!important}',
    K + ' .more .blk{min-height:0;padding:0;border:0;background:none;gap:4px}',
    K + ' .more .blk .bk{display:none}',
    K + ' .more .blk .lb{color:#fff!important;font:600 14px/1.3 ' + FF + '!important;letter-spacing:0;text-transform:none}',
    K + ' .more .src{padding:4px 0;border:0;background:none;color:#b9b3d6!important;font:500 13.5px/1.3 ' + FF + '}',
    K + '.evx-x .acts{order:3}' + K + '.evx-x .evx-add{order:2;margin:0;padding:10px 10px 10px 12px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.04);animation:none!important}',
    K + ' .evx-add .ea-f::before{display:none}' + K + ' .evx-add .ea-f svg{animation:none}',
    K + ' .evx-add .ea-b{height:44px;background:#ffcc4d;box-shadow:none}',
    K + '.evx-x .acts{display:block!important;margin:0;animation:none!important}',
    K + ' .acts .evx-more{display:none!important}',
    K + ' .acts .ab{width:100%;height:46px;font:600 14px/1 ' + FF + '!important}',
    /* folded sections */
    C + '.evz-acc{margin:12px 0 0;border-radius:18px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.03);overflow:hidden}',
    C + '.grid~.evz-acc:first-of-type{margin-top:28px}',
    C + '.evz-acc>summary{display:flex;align-items:center;justify-content:space-between;min-height:56px;padding:0 16px;font:600 16px/1.2 ' + FF + ';color:#fff;cursor:pointer;list-style:none;-webkit-tap-highlight-color:transparent}',
    C + '.evz-acc>summary::-webkit-details-marker{display:none}',
    C + '.evz-acc>summary i{width:18px;height:18px;display:block;color:#8f89b3;transition:transform .25s}' + C + '.evz-acc[open]>summary i{transform:rotate(180deg)}',
    C + '.evz-acc>div{padding:2px 16px 18px;display:grid;gap:18px}',
    C + '.evz-acc .sg{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px}',
    C + '.evz-acc .sg .sc{padding:14px!important;border:0;border-radius:12px;background:rgba(255,255,255,.05)!important;grid-template-columns:1fr!important;grid-template-areas:"kv" "sn" "kl"!important}',
    C + '.evz-acc .sc::before,' + C + '.evz-acc .evx-i,' + C + '.evz-acc .pti,' + C + '.evz-acc .mi,' + C + '.evz-acc .br .bf::after{display:none!important}',
    C + '.evz-acc .sg .sc .kv{font-size:24px;background:none;color:#ffcc4d;-webkit-text-fill-color:#ffcc4d}',
    C + '.evz-acc .sg .sc .kl{letter-spacing:0;text-transform:none;font-size:12.5px;color:#a49ec6}',
    C + '.evz-acc .two{margin:0;gap:18px}',
    C + '.evz-acc .panel{padding:0!important;border:0!important;background:none!important;border-radius:0!important;overflow:visible}',
    C + '.evz-acc .br .bf{background:#8b7cf6!important}' + C + '.evz-acc .br .bt{height:6px}',
    C + '.evz-acc .br .bv{color:#fff}' + C + '.evz-acc .rk{background:none!important;color:#8f89b3!important;width:16px}',
    C + '.evz-acc .prog{height:8px}' + C + '.evz-acc .prog i{background:#5eead4;box-shadow:none}',
    C + '.evz-acc .meta .evx-mt{padding:0;border:0;background:none;display:block;width:100%}',
    C + '.evz-acc .tips{gap:18px;grid-template-columns:1fr!important}',
    C + '.evz-acc .tip{padding:0;border:0;background:none;border-radius:0;overflow:visible}' + C + '.evz-acc .tip::before,' + C + '.evz-acc .tnum{display:none}',
    C + '.evz-acc .key{margin:0}',
    C + '.cta{margin-top:28px;border-radius:18px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.04)}',
    C + '.cta .ct{font-size:21px}'
  ].join('\n');
  function calm(root) {
    if (!document.getElementById('evz-css')) { var s = document.createElement('style'); s.id = 'evz-css'; s.textContent = ZCSS; document.head.appendChild(s); }
    root.classList.add('evz');
    var hero = root.querySelector('.hero'), wrap = root.querySelector('.in');
    if (hero && !hero.querySelector('.evz-up')) {
      var live = hero.querySelector('.live'), sub = hero.querySelector('.sub'), m = live && live.textContent.match(/updated\s+(.+)$/i), n = evos().length;
      if (sub) sub.textContent = 'The best card for every evo, picked by the r/MADFUT community.';
      hero.insertAdjacentHTML('beforeend', '<p class="evz-up">' + (n ? n + ' evos' : '') + (m ? (n ? ' \u00b7 ' : '') + 'Updated ' + esc(m[1].trim()) : '') + '</p>');
    }
    /* filter chips become one dropdown; the chips stay underneath and do the work */
    var row = root.querySelector('.bar .row'), chips = [].slice.call(root.querySelectorAll('.bar .chip'));
    if (row && chips.length && !row.querySelector('.evz-sel')) {
      var f = document.createElement('select'); f.className = 'evz-sel'; f.setAttribute('aria-label', 'Filter evos');
      chips.forEach(function (c, i) { if (i === chips.length - 1) return; var t = stripEmoji(c.textContent), o = document.createElement('option'); o.value = i; o.textContent = i === 0 ? 'All evos' : /^my$/i.test(t) ? 'My thumbs up' : t; f.appendChild(o); });
      ['input', 'change'].forEach(function (k) { f.addEventListener(k, function (ev) { ev.stopPropagation(); if (k !== 'change') return; var v = +f.value, q = function () { return root.querySelectorAll('.bar .chip'); }, last = q().length - 1; q()[0].click(); for (var i = 1; i < last; i++) if (i !== v && q()[i].classList.contains('on')) q()[i].click(); if (v && !q()[v].classList.contains('on')) q()[v].click(); f.value = v; f.classList.toggle('on', v > 0); }); });
      row.appendChild(f);
    }
    var fs = row && row.querySelector('.evz-sel');
    if (fs && document.activeElement !== fs) chips.forEach(function (c, i) { if (i < chips.length - 1 && c.classList.contains('on') && +fs.value !== i) { fs.value = i; fs.classList.toggle('on', i > 0); } });
    /* fold stats, progress and how-it-works */
    if (wrap && !wrap.querySelector('.evz-acc')) {
      var kids = [].slice.call(wrap.children), g = wrap.querySelector('.grid'), cta = wrap.querySelector('.cta');
      if (g && cta && cta.parentNode === wrap) {
        var sets = [['Evo stats', ['sg', 'two', 'key']], ['Your progress', ['panel']], ['How picks are chosen', ['tips', 'tip']]];
        sets.forEach(function (st) {
          var els = kids.filter(function (k) { return st[1].some(function (c) { return k.classList.contains(c); }); }); if (!els.length) return;
          var d = document.createElement('details'); d.className = 'evz-acc'; d.innerHTML = '<summary>' + st[0] + '<i>' + ICON.chev + '</i></summary><div></div>';
          els.forEach(function (x) { d.lastChild.appendChild(x); }); wrap.insertBefore(d, cta);
        });
        kids.forEach(function (k) { if (k.classList.contains('h2')) k.classList.add('evz-hide'); });
      }
    }
  }

  /* ---------- run ---------- */
  var pend = 0;
  function run() {
    pend = 0; var root = document.getElementById('mfe'); if (!root) return; css(); cpcss(); root.classList.add('evx-on');
    [].forEach.call(root.querySelectorAll('.grid > .card'), enhanceCard); enhanceStats(root); calm(root);
  }
  function soon() { if (!pend) pend = requestAnimationFrame(run); }
  function css() {
    if (document.getElementById('evx-css')) return;
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&display=swap'; document.head.appendChild(l);
    var s = document.createElement('style'); s.id = 'evx-css'; s.textContent = CSS; document.head.appendChild(s);
  }
  function cpcss() { if (document.getElementById('evx-cp-css')) return; var s = document.createElement('style'); s.id = 'evx-cp-css'; s.textContent = CPCSS; document.head.appendChild(s); }
  var mo = new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) { var t = ms[i].target; t = t.nodeType === 1 ? t : t.parentNode; if (!t || !t.closest || !t.closest('.evx,[data-cnt],.bf')) return soon(); } });
  function boot() {
    var root = document.getElementById('mfe'); if (!root) return false;
    run(); mo.observe(root, { childList: true, subtree: true }); return true;
  }
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('#mfe .evx-more'); if (!b) return;
    var card = b.closest('.card'), open = !card.classList.contains('evx-open'); card.classList.toggle('evx-open', open);
    b.querySelector('span').textContent = open ? 'Show less' : 'Show more';
    var det = card.querySelector('.acts .evx-det'); if (det && /less/i.test(det.textContent) !== open) det.click();
    if (!open) { var r = card.getBoundingClientRect(); if (r.top < 0) scrollBy({ top: r.top - 90, behavior: RM ? 'auto' : 'smooth' }); }
  }, true);
  document.addEventListener('click', function (ev) {
    if (!ev.target.closest) return;
    var hit = ev.target.closest('#mfe .grid > .card.evx-cp .evx-sum, #mfe .grid > .card.evx-cp .top');
    if (!hit || ev.target.closest('.up, button:not(.evx-sum), a')) return;
    var card = hit.closest('.card'), open = !card.classList.contains('evx-x');
    card.classList.toggle('evx-x', open);
    var sb = card.querySelector('.evx-sum'); if (sb) sb.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      var x = card.querySelector('.evx'); if (x) { sizePair(x); requestAnimationFrame(function () { sizePair(x); }); }
    } else {
      var r = card.getBoundingClientRect(); if (r.top < 0) scrollBy({ top: r.top - 90, behavior: RM ? 'auto' : 'smooth' });
    }
  });
  addEventListener('resize', function () { [].forEach.call(document.querySelectorAll('#mfe .evx'), sizePair); });
  if (!boot()) { var tries = 0, iv = setInterval(function () { if (boot() || ++tries > 120) clearInterval(iv); }, 250); }
  /* SPA navigation: Ecwid swaps pages without reload */
  new MutationObserver(function () { var r = document.getElementById('mfe'); if (r && !r.classList.contains('evx-on')) boot(); }).observe(document.body, { childList: true, subtree: true });
})();
