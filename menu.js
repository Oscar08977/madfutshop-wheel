/* MadFutShop menu + header upgrade v1 (PREVIEW)
   Turn preview on:  madfutshop.com/?menupreview=1   off: ?menupreview=0
   When PREVIEW_ONLY is false every visitor gets it. */
(function () {
  if (window.__mfmLoaded) return; window.__mfmLoaded = 1;
  var PREVIEW_ONLY = true;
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
/* currency pill (header + menu) */
.mfm-cur { display: inline-flex; align-items: center; gap: 7px; height: 38px; padding: 0 12px 0 10px; border-radius: 999px; border: 1px solid rgba(20,16,43,.14); background: #fff; color: #14102b; font: inherit; font-size: 13.5px; font-weight: 700; letter-spacing: .02em; cursor: pointer; transition: border-color .2s, box-shadow .2s; white-space: nowrap; }
.mfm-cur:hover { border-color: rgba(20,16,43,.3); box-shadow: 0 4px 14px -6px rgba(20,16,43,.3); }
.mfm-cur .fflag { width: 20px !important; height: 14px !important; border-radius: 3px; flex: 0 0 20px !important; }
.mfm-cur svg { opacity: .6; }
#mfm .mfm-cur { background: rgba(255,255,255,.08); border-color: var(--mfm-line); color: var(--mfm-txt); height: 42px; }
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
  function pillHTML(cls) { var c = curNow(); return '<button type="button" class="mfm-cur ' + cls + '" aria-haspopup="listbox" aria-label="Currency: ' + c.code + '"><span class="fflag fflag-' + c.flag + '"></span>' + c.code + I.down + '</button>'; }

  function build() {
    if (document.getElementById('mfm')) return;
    var st = document.createElement('style'); st.id = 'mfm-css'; st.textContent = css; document.head.appendChild(st);
    H.classList.add('mfm-on');
    var logo = document.querySelector('.ins-header__logo-inner img');
    var logoSrc = logo ? (logo.currentSrc || logo.src) : '';
    var row = function (href, icon, color, title, sub, tag, attrs) {
      return '<a class="mfm-row" href="' + href + '"' + (attrs || '') + '><span class="mfm-ic" style="--c:' + color + '">' + icon + '</span><span class="mfm-t"><b>' + title + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</span>' + (tag || '') + I.chev + '</a>';
    };
    var html = '<div id="mfm-bg"></div><nav id="mfm" aria-label="Main menu" aria-hidden="true">' +
      '<div class="mfm-top">' + (logoSrc ? '<img class="mfm-logo" alt="" src="' + logoSrc + '">' : '') + '<div class="mfm-brand"><b>MadFut Shop</b><small>MadFut 27 coins, packs & cards</small></div><button type="button" class="mfm-close" aria-label="Close menu">' + I.x + '</button></div>' +
      '<div class="mfm-scroll">' +
        '<form class="mfm-search" role="search"><span>' + I.search + '</span><input type="search" enterkeyhint="search" placeholder="Search coins, packs, players…" aria-label="Search the shop"></form>' +
        '<div><a class="mfm-cta" href="/products">' + I.bag + 'Shop now</a><div class="mfm-trust"><span>' + I.check + '43,500+ orders</span><span>' + I.check + 'Same-day delivery</span></div></div>' +
        '<div class="mfm-h">Shop<a href="/products">View all</a></div>' +
        '<div class="mfm-cats">' + CATS.map(function (c) { return '<a class="mfm-cat" href="' + c[1] + '"><img alt="" loading="lazy" src="' + IMG + c[2] + '"><span>' + c[0] + '</span></a>'; }).join('') + '</div>' +
        '<div class="mfm-h">Free stuff</div>' +
        '<div class="mfm-list">' +
          row('/MadFutCodes', I.codes, 'linear-gradient(135deg,#ffcc4d,#ff9f1a)', 'Daily Codes', 'Free MadFut pack codes', '<span class="mfm-tag live">DAILY</span>') +
          row('#', I.wheel, 'linear-gradient(135deg,#8b5cf6,#d946ef)', 'Spin the Wheel', 'Free prize on orders of £25+', '<span class="mfm-tag">FREE</span>', ' data-act="wheel"') +
          row('/mfminigames', I.game, 'linear-gradient(135deg,#22d3ee,#3b82f6)', 'Daily Mini-Games', '') +
          row('/sbcsolutions', I.sbc, 'linear-gradient(135deg,#34d399,#059669)', 'SBC Solutions', '') +
          row('/evolutions', I.evo, 'linear-gradient(135deg,#f472b6,#e11d48)', 'MadFut Evolutions', '') +
        '</div>' +
        '<div class="mfm-h">Help</div>' +
        '<div class="mfm-list">' +
          row('/HowThisWorks', I.info, '#3a2d7a', 'How it works', '') +
          row('/DeliveryReturns', I.truck, '#3a2d7a', 'Delivery & returns', '') +
          row('/LoyaltySystem', I.star, '#3a2d7a', 'Loyalty system', '') +
          row('mailto:contact@madfutshop.com', I.mail, '#3a2d7a', 'Contact us', 'contact@madfutshop.com') +
        '</div>' +
        '<div class="mfm-h">Account</div>' +
        '<div class="mfm-list">' + row('/products/account', I.user, '#3a2d7a', 'My account', 'Your orders and details') + '</div>' +
        '<button type="button" class="mfm-help" data-act="chat">' + I.chat + 'Need help? Chat with us</button>' +
      '</div>' +
      '<div class="mfm-foot"><div class="mfm-soc">' +
        '<a class="mfm-ig" href="https://instagram.com/madfutstore27" target="_blank" rel="noopener" aria-label="Instagram">' + BRAND.ig + '</a>' +
        '<a class="mfm-wa" href="https://wa.me/353899479063" target="_blank" rel="noopener" aria-label="WhatsApp">' + BRAND.wa + '</a>' +
        '<a class="mfm-dc" href="https://discord.gg/Gkxj2jzgsv" target="_blank" rel="noopener" aria-label="Discord">' + BRAND.dc + '</a>' +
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
    headerPill(); badge();
  }

  /* ---------- open / close ---------- */
  var lastFocus = null;
  function open() {
    build(); lastFocus = document.activeElement;
    var nav = document.getElementById('mfm');
    var inMenu = nav.querySelector('.mfm-cur.in-menu'); if (inMenu) inMenu.outerHTML = pillHTML('in-menu');
    H.classList.add('mfm-open'); nav.setAttribute('aria-hidden', 'false');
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
  var sheetFor = null;
  function wireSheet(cs) {
    document.addEventListener('click', function (e) {
      var p = e.target.closest('.mfm-cur');
      if (p) { e.preventDefault(); e.stopPropagation(); if (cs.classList.contains('on') && sheetFor === p) hideSheet(); else showSheet(p); return; }
      if (cs.classList.contains('on') && !e.target.closest('#mfm-cs')) hideSheet();
    }, true);
    cs.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var code = b.getAttribute('data-c'); hideSheet();
      if (code === 'more') { var ob = document.querySelector('.InApp_currency_converter_header_new .InApp_currency_converter_btn'); close(); if (ob) setTimeout(function () { ob.click(); }, 200); return; }
      setCurrency(code);
    });
    window.addEventListener('resize', function () { if (cs.classList.contains('on')) hideSheet(); });
  }
  function showSheet(p) {
    var cs = document.getElementById('mfm-cs'), now = curNow().code; sheetFor = p;
    cs.innerHTML = '<div class="h">Show prices in</div>' + CURS.map(function (c) { return '<button type="button" role="option" data-c="' + c[0] + '"' + (c[0] === now ? ' class="sel" aria-selected="true"' : '') + '><span class="fflag fflag-' + c[1] + '"></span><b>' + c[0] + '</b><span class="nm">' + c[2] + '</span>' + (c[0] === now ? I.check : '') + '</button>'; }).join('') + '<button type="button" class="more" data-c="more">All currencies</button>';
    var r = p.getBoundingClientRect(), w = Math.min(280, innerWidth - 24);
    var left = Math.min(Math.max(12, r.right - w), innerWidth - w - 12);
    cs.style.left = left + 'px';
    var below = r.bottom + 8, h = 470;
    if (below + h > innerHeight && r.top - 8 - h > 0) { cs.style.top = 'auto'; cs.style.bottom = (innerHeight - r.top + 8) + 'px'; }
    else { cs.style.bottom = 'auto'; cs.style.top = below + 'px'; }
    cs.classList.add('on');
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
    if (window.Ecwid && Ecwid.OnCartChanged && Ecwid.Cart) {
      try { Ecwid.Cart.get(function (c) { count = (c.items || []).reduce(function (s, i) { return s + (i.quantity || 1); }, 0); badge(); }); } catch (e) {}
      Ecwid.OnCartChanged.add(function (c) { count = (c.items || []).reduce(function (s, i) { return s + (i.quantity || 1); }, 0); badge(); });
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
