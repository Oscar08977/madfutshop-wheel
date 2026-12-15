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
