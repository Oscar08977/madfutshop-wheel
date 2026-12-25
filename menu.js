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
      return '<a class="mfm-row mfm-prow" href="' + href + '"' + (attrs || '') + ' style="--gl:' + glow + '"><span class="mfm-pic"><img alt="" src="' + (/^https?:/.test(img) ? img : PIC + img) + '"></span><span class="mfm-t"><b>' + title + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</span>' + (tag || '') + I.chev + '</a>';
    };
    var st2 = function (txt, id) { return '<span class="mfm-st"' + (id ? ' id="' + id + '"' : '') + '><i></i>' + txt + '</span>'; };
    var html = '<div id="mfm-bg"></div><nav id="mfm" aria-label="Main menu" aria-hidden="true">' +
      '<div class="mfm-top">' + (logoSrc ? '<img class="mfm-logo" alt="" src="' + logoSrc + '">' : '') + '<div class="mfm-brand"><b>MadFut 27 Store</b></div><button type="button" class="mfm-close" aria-label="Close menu">' + I.x + '</button></div>' +
      '<div class="mfm-scroll">' +
        '<form class="mfm-search" role="search"><span>' + I.search + '</span><input type="search" enterkeyhint="search" placeholder="Search coins, packs, players…" aria-label="Search the shop"></form>' +
        '<div><a class="mfm-cta" href="/products">' + I.bag + 'Shop now</a><div class="mfm-trust"><span>' + I.check + '43,500+ orders</span><span>' + I.check + 'Automatic delivery</span></div></div>' +
        '<div class="mfm-h">Shop<a href="/products">View all</a></div>' +
        '<div class="mfm-cats">' + CATS.map(function (c) { return '<a class="mfm-cat" href="' + c[1] + '"><img alt="" loading="lazy" src="' + IMG + c[2] + '"><span>' + c[0] + '</span></a>'; }).join('') + '</div>' +
        '<div class="mfm-h">Free stuff</div>' +
        '<div class="mfm-list">' +
          (window.__mfGV && __mfGV.on ? prow('/giveaways', 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@0ed5ae1adddca4587456202cf4a7aeea62ba7e4e/give/gift.png', 'rgba(255,170,60,.8)', '5 Free Bot Trades', '', '<span class="mfm-tag">CLAIM NOW</span>') : '') +
          prow('/MadFutCodes', 'codes-gift.png', 'rgba(34,211,238,.7)', 'Daily Codes', '') +
          prow('#', 'wheel.png', 'rgba(255,184,0,.7)', 'Spin the Wheel', '', '<span class="mfm-tag">£25+ orders</span>', ' data-act="wheel"') +
          (window.__mfGV && __mfGV.on ? '' : prow('/mfminigames', 'games.png', 'rgba(109,93,252,.75)', 'Daily Mini-Games', '')) +
          prow('/sbcsolutions', 'sbc.png', 'rgba(232,38,214,.7)', 'SBC Solutions', '') +
          prow('/evolutions', 'evo.png', 'rgba(34,197,94,.7)', 'MadFut Evolutions', '') +
          prow('/fatal', 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@193a15ce342ffb359af74be8a81a3c97ad4144cb/fatal/fatal-icon-cut.png', 'rgba(255,106,40,.75)', 'Fatal Teams', '') +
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
        '<a class="mfm-ig" href="https://instagram.com/madfut.apps" target="_blank" rel="noopener" aria-label="Instagram">' + BRAND.ig + '</a>' +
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
