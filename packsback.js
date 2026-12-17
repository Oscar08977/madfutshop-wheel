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
