/* MadFutShop on-demand piece mfcodes.js: stats.js, votes.js, codesdeal.js, packart.js, codesfaq.js (loaded by lazy.js) */
/* ==== stats.js ==== */
try {
(window.__mfRun || function (n, f) { f(); })('stats.js', function () {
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
});
} catch (e) { if (window.console) console.error("mf stats.js", e); }
/* ==== votes.js ==== */
try {
(window.__mfRun || function (n, f) { f(); })('votes.js', function () {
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
});
} catch (e) { if (window.console) console.error("mf votes.js", e); }
/* ==== codesdeal.js ==== */
try {
(window.__mfRun || function (n, f) { f(); })('codesdeal.js', function () {
(function (setInterval) {
/* MadFutShop codes page deal card v1 (/MadFutCodes)
   A store discount code shown like one of the pack codes, second in the codes grid: copy NEWYEAR10 and paste it at checkout
   (10% off orders over £30, created in Ecwid > Discount coupons). Change DEAL to swap the offer. */
(function () {
  if (window.__mfDeal) return; window.__mfDeal = 1;
  var DEAL = { code: 'NEWYEAR10', name: '10% off over £30', pic: 'ut/deal10.webp', note: 'Paste it at checkout' };
  var ME = (document.currentScript && document.currentScript.src) || '', BASE = /mfcodes/.test(ME) ? ME.replace(/[^\/]*$/, '') : 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@main/';
  var CSS = [
    '#mfc .mfc-card.mfdeal{background:linear-gradient(160deg,#ffd76a,#ff8a3c 45%,#8b5cf6)!important}',
    '#mfc .mfdeal .mfdeal-art{display:block;aspect-ratio:9/10;overflow:hidden;border-radius:20px 20px 0 0;background:#1b0a42}#mfc .mfdeal .mfdeal-art img{display:block;width:100%;height:100%;object-fit:cover}',
    '#mfc .mfdeal .mfdeal-code{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;box-sizing:border-box;padding:12px 14px;border-radius:14px;border:1.5px dashed rgba(255,215,106,.75);background:rgba(255,215,106,.08);cursor:pointer;color:#fff;font:800 20px/1 "Clash Display",system-ui,sans-serif;letter-spacing:.14em;transition:background .2s,transform .15s}',
    '#mfc .mfdeal .mfdeal-code:active{transform:scale(.98)}',
    '#mfc .mfdeal .mfdeal-code i{font-style:normal;flex:none;padding:10px 14px;border-radius:9px;text-transform:uppercase;background:linear-gradient(135deg,#ffd76a,#ff8a3c);color:#1a1300;font:700 12px/1 "Clash Display",system-ui,sans-serif;letter-spacing:.02em}',
    '#mfc .mfdeal .mfdeal-code.ok{background:rgba(74,222,128,.12);border-color:rgba(74,222,128,.8)}',
    '#mfc .mfdeal .mfdeal-code.ok i{background:#4ade80}',
    '#mfc .mfdeal .mfdeal-note{margin:10px 0 0;font-size:12px;color:rgba(255,255,255,.55);text-align:center}',
    '#mfc .mfdeal .mfdeal-shop{display:block;margin:12px 0 0;padding:11px 12px;border-radius:999px;text-align:center;text-decoration:none!important;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);color:#fff!important;font:700 13px/1 "Clash Display",system-ui,sans-serif}',
    '@media (max-width:600px){#mfc .mfdeal .mfdeal-code{flex-direction:column;align-items:stretch;gap:12px;padding:14px 10px 10px;text-align:center;font-size:17px;letter-spacing:.05em}#mfc .mfdeal .mfdeal-code i{padding:9px 8px;font-size:11.5px}#mfc .mfdeal .mfdeal-shop{font-size:12px;padding:12px 8px}}'
  ].join('');
  function copy(t, b) {
    var done = function () { b.classList.add('ok'); b.querySelector('i').textContent = 'Copied ✓'; setTimeout(function () { b.classList.remove('ok'); b.querySelector('i').textContent = 'Copy'; }, 2200); };
    try { navigator.clipboard.writeText(t).then(done, fallback); } catch (e) { fallback(); }
    function fallback() { var x = document.createElement('textarea'); x.value = t; x.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(x); x.select(); try { document.execCommand('copy'); } catch (e) {} x.remove(); done(); }
    try { fetch('https://countapi.mileshilliard.com/api/v1/hit/madfutshop_st_deal_copy_' + DEAL.code, { keepalive: true }); } catch (e) {}
  }
  function card() {
    var c = document.createElement('div'); c.className = 'mfc-card mfdeal';
    c.innerHTML = '<div class="mfc-ci"><div class="mfdeal-art"><img alt="10% off your order over £30" src="' + BASE + DEAL.pic + '"></div>' +
      '<div class="mfc-body"><div class="mfc-pn">' + DEAL.name + '</div>' +
      '<button type="button" class="mfdeal-code" aria-label="Copy discount code ' + DEAL.code + '">' + DEAL.code + '<i>Copy</i></button>' +
      '<p class="mfdeal-note">' + DEAL.note + '</p><a class="mfdeal-shop" href="/products">Shop the store →</a></div></div>';
    c.querySelector('.mfdeal-code').addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); copy(DEAL.code, this); });
    return c;
  }
  /* codes people can use right now come first: "Coming Soon" cards go to the end of the grid,
     and the all-time stats box moves from the top of the page to below all the codes */
  function soon(c) { var b = c.querySelector('[data-c]'); return !!b && /^\s*coming soon\s*$/i.test(b.getAttribute('data-c') || ''); }
  function order(g) {
    var cards = [].filter.call(g.children, function (c) { return c.classList.contains('mfc-card') && !c.classList.contains('mfdeal'); });
    var seenReady = false, needs = false;
    for (var i = cards.length - 1; i >= 0; i--) { if (!soon(cards[i])) seenReady = true; else if (seenReady) { needs = true; break; } }
    if (needs) cards.filter(soon).forEach(function (c) { g.appendChild(c); });
    var st = document.querySelector('#mfc .mfst'), cta = g.parentNode.querySelector('.mfc-cta');
    if (st) {
      if (cta && st.nextElementSibling !== cta) cta.parentNode.insertBefore(st, cta);
      else if (!cta && st.parentNode !== g.parentNode) g.parentNode.appendChild(st);
      if (!st.classList.contains('mfst-below')) st.classList.add('mfst-below');
    }
  }
  function tick() {
    if (!/^\/madfutcodes/i.test(location.pathname)) return;
    var g = document.querySelector('#mfc .mfc-grid'); if (!g || !g.querySelector('.mfc-card:not(.mfdeal)')) return;
    if (!document.getElementById('mfdeal-css')) { var s = document.createElement('style'); s.id = 'mfdeal-css'; s.textContent = CSS; document.head.appendChild(s); }
    order(g);
    var d = g.querySelector('.mfdeal');
    var first = g.querySelector('.mfc-card:not(.mfdeal)');
    if (!d) { d = card(); first.parentNode.insertBefore(d, first.nextSibling); d.classList.add('on'); }
    else if (d.previousElementSibling !== first) first.parentNode.insertBefore(d, first.nextSibling);
  }
  setInterval(tick, 600); tick();
})();

})(window.__mfSI || setInterval);
});
} catch (e) { if (window.console) console.error("mf codesdeal.js", e); }
/* ==== packart.js ==== */
try {
(window.__mfRun || function (n, f) { f(); })('packart.js', function () {
(function (setInterval) {
/* MadFutShop codes page pack art (/MadFutCodes): every pack code shows the real MADFUT 27 pack cover, chosen from the pack's
   name, on the store's purple New Year background. New codes added later get the right cover by themselves.
   Covers live in pk/. "20% World POTM Nominee Pack" = the promo pack (pk/c-<card>.webp) + the % label (pk/pct20.webp). */
(function () {
  if (window.__mfPkArt) return; window.__mfPkArt = 1;
  var ME = (document.currentScript && document.currentScript.src) || '', BASE = (/mfcodes/.test(ME) ? ME.replace(/[^\/]*$/, '') : 'https://cdn.jsdelivr.net/gh/Oscar08977/madfutshop-wheel@main/') + 'pk/';
  var PROMO = [[/pro live/, 'fcpro'], [/nominee/, 'nominee'], [/potm/, 'potm'], [/wildcard.*icon/, 'wwi'], [/wildcard/, 'ww'], [/thunderstruck.*icon/, 'tsi'], [/thunder/, 'ts'], [/barclays/, 'bmh'], [/hero/, 'hero'], [/madfut icon/, 'icon'], [/icon/, 'icon2'],
    [/totw|team of the week/, 'totw'], [/future star/, 'fs'], [/ones to watch|otw/, 'otw'], [/ultimate scream|halloween/, 'us'], [/destined|glory/, 'dfg'], [/showdown/, 'sd']];
  function pick(n) {
    n = String(n || '').toLowerCase().replace(/\s+/g, ' '); var m, i;
    if (/random/.test(n)) return (m = n.match(/x\s?([1-9])\b|\b([1-9])\s?x/)) ? ['x' + (m[1] || m[2])] : ['random'];
    if ((m = n.match(/\b(8[5-9]|9[0-6]|80)\s?\+/))) return [m[1]];
    if ((m = n.match(/x\s?([1-9])\b|\b([1-9])\s?x/)) && /special/.test(n)) { i = m[1] || m[2]; return [i === '1' ? 'special' : i === '2' ? 'double' : i === '3' ? 'triple' : 'x' + i]; }
    for (i = 0; i < PROMO.length; i++) if (PROMO[i][0].test(n)) { m = n.match(/(\d+)\s?%/); if (PROMO[i][1] === 'totw' && !m) return ['totw']; return ['c-' + PROMO[i][1], m && /^(10|20|30|40|50|100)$/.test(m[1]) ? 'pct' + m[1] : '']; }
    if (/rainbow/.test(n)) return ['rainbow'];
    if (/\bop\b/.test(n)) return ['op'];
    if (/double/.test(n)) return ['double'];
    if (/triple/.test(n)) return ['triple'];
    if (/special/.test(n)) return ['special'];
    if (/super/.test(n)) return ['super'];
    if (/silver/.test(n)) return ['silver'];
    if (/bronze/.test(n)) return ['bronze'];
    if (/gold/.test(n)) return ['gold'];
    return ['color'];
  }
  var CSS = '#mfc#mfc .mfc-art.mfpk{background:#1a0a40 url(' + BASE + 'bg.webp) center/cover no-repeat!important}#mfc#mfc .mfc-art.mfpk>img{display:none!important}' +
    '#mfc#mfc .mfc-art .mfpk-i{position:absolute;left:50%;top:48%;height:78%;aspect-ratio:540/772;transform:translate(-50%,-50%);background:center/100% 100% no-repeat;filter:drop-shadow(0 10px 16px rgba(0,0,0,.55));transition:transform .35s}' +
    '#mfc#mfc .mfc-art.mfpk .mfc-new{left:10px!important;right:auto!important;top:10px!important;z-index:3;padding:5px 9px!important;border-radius:7px!important;background:linear-gradient(135deg,#ffd76a,#ff9f1a)!important;color:#1a1033!important;-webkit-text-fill-color:#1a1033;font-size:11px!important;line-height:1!important;letter-spacing:.08em!important;box-shadow:0 4px 10px rgba(0,0,0,.35)!important;animation:none!important}' +
    '@media(hover:hover){#mfc#mfc .mfc-card:hover .mfpk-i{transform:translate(-50%,-52%) scale(1.03)}}';
  function tick() {
    if (!/^\/madfutcodes/i.test(location.pathname)) return;
    var cs = document.querySelectorAll('#mfc .mfc-card:not(.mfdeal)'); if (!cs.length) return;
    if (!document.getElementById('mfpkart-css')) { var s = document.createElement('style'); s.id = 'mfpkart-css'; s.textContent = CSS; document.head.appendChild(s); }
    [].forEach.call(cs, function (c) {
      var a = c.querySelector('.mfc-art'), t = c.querySelector('.mfc-pn'); if (!a || !t) return;
      var k = pick(t.textContent), key = k.join('|'), d = a.querySelector('.mfpk-i');
      if (!d) { d = document.createElement('span'); d.className = 'mfpk-i'; d.setAttribute('aria-hidden', 'true'); a.appendChild(d); if (getComputedStyle(a).position === 'static') a.style.position = 'relative'; }
      if (d.getAttribute('data-k') !== key) { d.setAttribute('data-k', key); d.style.backgroundImage = (k[1] ? 'url(' + BASE + k[1] + '.webp),' : '') + 'url(' + BASE + k[0] + '.webp)'; }
      a.classList.add('mfpk');
    });
  }
  window.__mfPkPick = pick;
  setInterval(tick, 700); tick();
})();

})(window.__mfSI || setInterval);
});
} catch (e) { if (window.console) console.error("mf packart.js", e); }
/* ==== codesfaq.js ==== */
try {
(window.__mfRun || function (n, f) { f(); })('codesfaq.js', function () {
(function (setInterval) {
/* MadFutShop codes page for Google (/MadFutCodes): the big title becomes the page's main heading ("MadFut 27 Codes Today"),
   and a short FAQ sits at the bottom of the codes block. Edit FAQ below to change the questions. */
(function () {
  if (window.__mfCfaq) return; window.__mfCfaq = 1;
  var FAQ = [
    ['How do I redeem a MadFut 27 code?', 'Tap a code on this page to copy it, then enter it in MadFut 27 before it runs out.'],
    ['How often are new MadFut 27 codes added?', 'Every day. The date at the top of this page shows the last update.'],
    ['Why isn’t my MadFut code working?', 'It may have expired or run out. Try one of the backup codes under it, or check back later for new ones.'],
    ['Are the codes free?', 'Yes, every code on this page is free.']
  ];
  var CSS = '#mfcfaq{max-width:860px;margin:56px auto 0;text-align:left}#mfcfaq h2{margin:0 0 22px!important;text-align:center!important;font:700 min(30px,7vw)/1.2 "Clash Display",system-ui,sans-serif!important;color:#fff!important;-webkit-text-fill-color:#fff}' +
    '#mfcfaq details{margin:0 0 10px;border:1px solid rgba(255,255,255,.12);border-radius:16px;background:rgba(36,28,86,.55);overflow:hidden}#mfcfaq summary{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:52px;padding:10px 18px;box-sizing:border-box;cursor:pointer;list-style:none}#mfcfaq summary::-webkit-details-marker{display:none}' +
    '#mfcfaq summary h3{margin:0!important;font:600 16px/1.35 "Clash Display",system-ui,sans-serif!important;color:#fff!important;-webkit-text-fill-color:#fff;text-align:left!important}#mfcfaq summary::after{content:"+";flex:none;font:500 24px/1 system-ui,sans-serif;color:#ffd76a}#mfcfaq details[open] summary::after{content:"\\2212"}#mfcfaq summary:focus-visible{outline:2px solid #ffd76a;outline-offset:-3px;border-radius:16px}' +
    '#mfcfaq p{margin:0!important;padding:0 18px 16px!important;font:400 15px/1.55 "Clash Display",system-ui,sans-serif!important;color:#cfc9ea!important;-webkit-text-fill-color:#cfc9ea;text-align:left!important}';
  function tick() {
    if (!/^\/madfutcodes/i.test(location.pathname)) return;
    var r = document.getElementById('mfc'), cta = r && r.querySelector('.mfc-cta'); if (!cta) return;
    if (!r.querySelector('h1')) {
      var t = [].filter.call(r.querySelectorAll('div,h2,p'), function (e) { return !e.querySelector('div,p') && e.textContent.replace(/\s+/g, ' ').trim() === 'MadFut 27 Codes'; })[0];
      if (t) {
        var c = getComputedStyle(t), h = document.createElement('h1'), k = ['font', 'letterSpacing', 'margin', 'textAlign', 'color'];
        [].forEach.call(t.attributes, function (a) { h.setAttribute(a.name, a.value); });
        k.forEach(function (x) { h.style[x] = c[x]; }); h.style.fontSize = '';
        while (t.firstChild) h.appendChild(t.firstChild);
        var fs = c.fontSize; (h.lastElementChild || h).appendChild(document.createTextNode(' Today')); t.replaceWith(h);
        if (Math.abs(parseFloat(getComputedStyle(h).fontSize) - parseFloat(fs)) > 1) h.style.fontSize = fs;
      }
    }
    if (!document.getElementById('mfcfaq')) {
      if (!document.getElementById('mfcfaq-css')) { var s = document.createElement('style'); s.id = 'mfcfaq-css'; s.textContent = CSS; document.head.appendChild(s); }
      var b = document.createElement('section'); b.id = 'mfcfaq'; b.setAttribute('aria-label', 'MadFut 27 codes FAQ');
      b.innerHTML = '<h2>MadFut 27 Codes FAQ</h2>' + FAQ.map(function (q, i) { return '<details' + (i ? '' : ' open') + '><summary><h3>' + q[0] + '</h3></summary><p>' + q[1] + '</p></details>'; }).join('');
      cta.insertAdjacentElement('afterend', b);
    }
  }
  tick(); setInterval(tick, 800);
})();

})(window.__mfSI || setInterval);
});
} catch (e) { if (window.console) console.error("mf codesfaq.js", e); }
