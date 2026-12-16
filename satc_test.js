var st=document.createElement("style");st.textContent="#mf-satc{position:fixed;left:0;right:0;bottom:0;z-index:2147481000;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:rgba(15,11,36,.94);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border-top:1px solid rgba(255,215,106,.28);box-shadow:0 -18px 40px -20px rgba(0,0,0,.9);transform:translateY(115%);transition:transform .3s cubic-bezier(.2,.8,.2,1);font-family:\"Clash Display\",system-ui,sans-serif}#mf-satc.on{transform:none}#mf-satc .in{max-width:980px;margin:0 auto;display:flex;align-items:center;gap:12px}#mf-satc .im{flex:none;width:46px;height:46px;border-radius:12px;overflow:hidden;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12)}#mf-satc .im img{width:100%;height:100%;object-fit:cover;display:block}#mf-satc .tx{flex:1;min-width:0}#mf-satc .nm{display:block;color:#fff;font-weight:700;font-size:14px;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#mf-satc .pr{display:block;margin-top:3px;color:#ffd76a;font-weight:800;font-size:15px;line-height:1}#mf-satc button{flex:none;min-height:48px;padding:0 22px;border:0;border-radius:14px;cursor:pointer;font:800 15px/1 \"Clash Display\",system-ui,sans-serif;color:#1a1300;background:linear-gradient(135deg,#ffd76a,#ff8a3c);box-shadow:0 10px 26px -12px rgba(255,138,60,.95);white-space:nowrap;transition:transform .15s}#mf-satc button:active{transform:scale(.97)}#mf-satc button.ok{background:linear-gradient(135deg,#6ef5a8,#22c55e);color:#04210f}html.mf-satc-on body{padding-bottom:calc(76px + env(safe-area-inset-bottom))!important}html.mf-satc-on #mfq{bottom:calc(80px + env(safe-area-inset-bottom))!important;transition:bottom .3s}.mf-satc-flash{animation:mfSatcFlash 1.2s ease 2}@keyframes mfSatcFlash{50%{box-shadow:0 0 0 4px rgba(255,215,106,.55);border-radius:14px}}@media (min-width:769px){#mf-satc{padding:12px 24px}#mf-satc .im{width:52px;height:52px}#mf-satc .nm{font-size:16px}#mf-satc .pr{font-size:17px}#mf-satc button{min-height:52px;padding:0 34px;font-size:16px}}@media (max-width:360px){#mf-satc button{padding:0 16px;font-size:14px}}@media (prefers-reduced-motion:reduce){#mf-satc{transition:none}}";document.head.appendChild(st);    var SATC = null, satcQ = 0;
    function satcParts() {
      var pp = document.querySelector('.ec-store__product-page');
      var btn = pp && pp.querySelector('.details-product-purchase__add-to-bag .form-control__button, .details-product-purchase__add-to-bag button');
      return { pp: pp, btn: btn };
    }
    function satcPos() {
      satcQ = 0; if (!SATC) return;
      var de = document.documentElement, p = satcParts();
      var on = !!(p.btn && p.btn.offsetWidth && de.classList.contains('mfst-prod') && !de.classList.contains('mf-freepg') && !de.classList.contains('mfm-open'));
      if (on) { var r = p.btn.getBoundingClientRect(); on = r.bottom < 0 || r.top > window.innerHeight - 20; }
      SATC.classList.toggle('on', on); de.classList.toggle('mf-satc-on', on);
    }
    function satcGo() {
      var p = satcParts(); if (!p.btn) return;
      var need = [].slice.call(p.pp.querySelectorAll('.details-product-option')).filter(function (o) {
        if (!o.querySelector('.marker-required, [class*=required]')) return false;
        var sel = o.querySelector('select'); if (sel) { var t = sel.options[sel.selectedIndex]; return !sel.value || (t && /please choose/i.test(t.text)); }
        var ins = o.querySelectorAll('input[type=radio],input[type=checkbox]'); if (ins.length) return ![].some.call(ins, function (i) { return i.checked; });
        var tx = o.querySelector('input[type=text],textarea'); return tx ? !tx.value.trim() : false;
      })[0];
      if (need) { need.scrollIntoView({ behavior: 'smooth', block: 'center' }); need.classList.remove('mf-satc-flash'); void need.offsetWidth; need.classList.add('mf-satc-flash'); var f = need.querySelector('select,input,textarea'); if (f) setTimeout(function () { try { f.focus({ preventScroll: true }); } catch (e) {} }, 500); return; }
      p.btn.click();
      var b = SATC.querySelector('button'); b.classList.add('ok'); b.textContent = 'Added ✓';
      setTimeout(function () { b.classList.remove('ok'); b.textContent = 'Add to Bag'; }, 1600);
    }
    function satc() {
      var de = document.documentElement;
      if (!de.classList.contains('mfst-prod')) { if (SATC) { SATC.classList.remove('on'); de.classList.remove('mf-satc-on'); } return; }
      if (!SATC) {
        SATC = document.createElement('div'); SATC.id = 'mf-satc'; SATC.setAttribute('role', 'region'); SATC.setAttribute('aria-label', 'Quick add to bag');
        SATC.innerHTML = '<div class="in"><span class="im"></span><span class="tx"><b class="nm"></b><span class="pr"></span></span><button type="button">Add to Bag</button></div>';
        SATC.querySelector('button').addEventListener('click', satcGo);
        document.body.appendChild(SATC);
        var f = function () { if (!satcQ) satcQ = requestAnimationFrame(satcPos); };
        addEventListener('scroll', f, { passive: true }); addEventListener('resize', f);
      }
      var p = satcParts();
      if (p.pp) {
        var nm = p.pp.querySelector('.product-details__product-title'), pr = p.pp.querySelector('.details-product-price__value'), im = p.pp.querySelector('.details-gallery img, .product-details__gallery img');
        var n = nm ? nm.textContent.trim() : '', pt = pr ? pr.textContent.trim() : '';
        var a = SATC.querySelector('.nm'), b = SATC.querySelector('.pr'), c = SATC.querySelector('.im');
        if (a.textContent !== n) a.textContent = n;
        if (b.textContent !== pt) b.textContent = pt;
        var src = im ? (im.currentSrc || im.src) : '';
        if (src && c.getAttribute('data-s') !== src) { c.setAttribute('data-s', src); c.innerHTML = '<img alt="">'; c.firstChild.src = src; }
      }
      satcPos();
    }
satc();setInterval(satc,600);"ok"