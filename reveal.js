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
