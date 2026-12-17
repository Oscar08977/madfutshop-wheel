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
