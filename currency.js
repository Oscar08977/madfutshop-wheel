/* MadFutShop currency switcher v1: shows prices in the visitor's chosen currency (display only, checkout charges GBP).
   Stands in for the old currency converter app: it provides the same page elements that the site menu (mf.js) looks for,
   so the existing currency pill and list keep working. Rates: open.er-api.com (GBP base), cached 12 h on the device.
   Battery: nothing runs while GBP is selected; otherwise only changed parts of the page are checked, in batches. */
(function () {
  'use strict';
  if (window.__mfCur) return; window.__mfCur = 1;
  var LIST = [['GBP','GB','British Pound'],['EUR','EU','Euro'],['USD','US','US Dollar'],['CAD','CA','Canadian Dollar'],['AUD','AU','Australian Dollar'],['SEK','SE','Swedish Krona'],['NOK','NO','Norwegian Krone'],['PLN','PL','Polish Zloty'],
    ['DKK','DK','Danish Krone'],['CHF','CH','Swiss Franc'],['NZD','NZ','New Zealand Dollar'],['IEP','',''],['CZK','CZ','Czech Koruna'],['HUF','HU','Hungarian Forint'],['RON','RO','Romanian Leu'],['BGN','BG','Bulgarian Lev'],
    ['TRY','TR','Turkish Lira'],['ZAR','ZA','South African Rand'],['AED','AE','UAE Dirham'],['SAR','SA','Saudi Riyal'],['QAR','QA','Qatari Riyal'],['KWD','KW','Kuwaiti Dinar'],['EGP','EG','Egyptian Pound'],['MAD','MA','Moroccan Dirham'],
    ['NGN','NG','Nigerian Naira'],['GHS','GH','Ghanaian Cedi'],['KES','KE','Kenyan Shilling'],['INR','IN','Indian Rupee'],['PKR','PK','Pakistani Rupee'],['BDT','BD','Bangladeshi Taka'],['LKR','LK','Sri Lankan Rupee'],
    ['SGD','SG','Singapore Dollar'],['MYR','MY','Malaysian Ringgit'],['IDR','ID','Indonesian Rupiah'],['PHP','PH','Philippine Peso'],['THB','TH','Thai Baht'],['VND','VN','Vietnamese Dong'],['HKD','HK','Hong Kong Dollar'],
    ['JPY','JP','Japanese Yen'],['KRW','KR','South Korean Won'],['CNY','CN','Chinese Yuan'],['TWD','TW','New Taiwan Dollar'],['MXN','MX','Mexican Peso'],['BRL','BR','Brazilian Real'],['ARS','AR','Argentine Peso'],
    ['CLP','CL','Chilean Peso'],['COP','CO','Colombian Peso'],['PEN','PE','Peruvian Sol'],['ILS','IL','Israeli Shekel'],['ISK','IS','Icelandic Krona'],['UAH','UA','Ukrainian Hryvnia'],['RSD','RS','Serbian Dinar']]
    .filter(function (c) { return c[1]; });
  var KC = 'mf_cur', KR = 'mf_rates', DAY = 864e5;
  var LS = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; };
  var cur = LS(KC) || 'GBP', rates = null, fmt = null;
  try { var rc = JSON.parse(LS(KR) || 'null'); if (rc && Date.now() - rc.at < DAY / 2 && rc.r) rates = rc.r; } catch (e) {}
  var byCode = {}; LIST.forEach(function (c) { byCode[c[0]] = c; });
  try { (JSON.parse(LS('mfm_curs') || '[]') || []).forEach(function (c) { if (c && c[0] && !byCode[c[0]]) byCode[c[0]] = [c[0], c[1] || '', c[2] || c[0]]; }); } catch (e) {}
  if (!byCode[cur]) cur = 'GBP';

  function getRates(cb) {
    if (rates) return cb(true);
    fetch('https://open.er-api.com/v6/latest/GBP').then(function (r) { return r.json(); }).then(function (d) {
      if (d && d.rates && d.rates.USD) { rates = d.rates; LS(KR, JSON.stringify({ at: Date.now(), r: rates })); cb(true); } else cb(false);
    }).catch(function () { cb(false); });
  }
  function makeFmt() {
    var dec = { JPY: 0, KRW: 0, VND: 0, IDR: 0, CLP: 0, HUF: 0, ISK: 0, COP: 0, PKR: 0, NGN: 0 }[cur];
    try { fmt = new Intl.NumberFormat(navigator.language || 'en-GB', { style: 'currency', currency: cur, minimumFractionDigits: dec === 0 ? 0 : 2, maximumFractionDigits: dec === 0 ? 0 : 2 }); }
    catch (e) { fmt = { format: function (n) { return cur + ' ' + n.toFixed(2); } }; }
  }

  // ---------- price rewriting
  var RE = /£\s?(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d{1,2}))?/g, SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, NOSCRIPT: 1, OPTION: 1 };
  var touched = new Set();
  function conv(t) {
    return t.replace(RE, function (m, a, b) { var v = parseFloat(a.replace(/,/g, '') + '.' + (b || '0')); return fmt.format(v * rates[cur]); });
  }
  function doNode(n) {
    if (n.nodeType === 3) {
      var p = n.parentNode; if (!p || SKIP[p.nodeName] || (p.closest && p.closest('[data-mfcur-skip],[contenteditable=""],[contenteditable="true"],[class*="title"],[class*="product-name"],[class*="__name"],h1,h2,h3'))) return;
      var v = n.nodeValue; if (v === n.__mfSet || v.indexOf('£') < 0) return;
      n.__mfOrig = v; var nv = conv(v); n.__mfSet = nv; n.nodeValue = nv; touched.add(n);
    } else if (n.nodeType === 1 && !SKIP[n.nodeName]) {
      var w = document.createTreeWalker(n, 4, null), x, list = [];
      while ((x = w.nextNode())) if (x.nodeValue.indexOf('£') >= 0) list.push(x);
      list.forEach(doNode);
    }
  }
  function restore() { touched.forEach(function (n) { if (n.__mfOrig != null && n.nodeValue === n.__mfSet) n.nodeValue = n.__mfOrig; n.__mfSet = null; }); touched.clear(); }
  var mo = null, pend = [], tmr = 0;
  function flush() { tmr = 0; var q = pend; pend = []; for (var i = 0; i < q.length; i++) if (q[i].isConnected !== false) doNode(q[i]); }
  function watch(on) {
    if (on && !mo) {
      mo = new MutationObserver(function (ms) {
        for (var i = 0; i < ms.length; i++) { var m = ms[i]; if (m.type === 'characterData') pend.push(m.target); else for (var j = 0; j < m.addedNodes.length; j++) pend.push(m.addedNodes[j]); }
        if (pend.length && !tmr) tmr = setTimeout(flush, 60);
      });
      mo.observe(document.body, { childList: true, subtree: true, characterData: true });
    } else if (!on && mo) { mo.disconnect(); mo = null; }
  }
  function apply(code, done) {
    if (code === 'GBP') { cur = 'GBP'; LS(KC, cur); watch(false); restore(); updateFake(); note(); done && done(true); return; }
    getRates(function (ok) {
      if (!ok || !rates[code]) { done && done(false); return; }
      cur = code; LS(KC, cur); makeFmt(); restore(); doNode(document.body); watch(true); updateFake(); note(); done && done(true);
    });
  }

  // ---------- note on basket/checkout: estimates, charged in GBP
  function note() {
    var old = document.getElementById('mfcur-note'); if (old) old.remove();
    if (cur === 'GBP') return;
    var host = document.querySelector('.ec-cart, .ec-confirmation, .ec-store__content-wrapper .ec-cart'); if (!host) return;
    var d = document.createElement('div'); d.id = 'mfcur-note'; d.setAttribute('data-mfcur-skip', '');
    d.style.cssText = 'margin:0 0 12px;padding:10px 14px;border-radius:12px;background:rgba(255,204,77,.12);border:1px solid rgba(255,204,77,.35);color:#ffe7a3;font-size:13.5px;line-height:1.4';
    d.textContent = 'Prices in ' + cur + ' are estimates. You\u2019ll pay in British pounds (\u00a3) at checkout.';
    host.insertBefore(d, host.firstChild);
  }

  // ---------- stand-in for the old currency app's page elements (read by the site menu)
  var hdr = null, modal = null;
  function updateFake() {
    if (!hdr) return; var c = byCode[cur] || byCode.GBP;
    hdr.querySelector('.InApp_currency_converter_btn_code').textContent = '(' + c[0] + ')';
    hdr.querySelector('.InApp_currency_converter_btn_flag').className = 'InApp_currency_converter_btn_flag fflag fflag-' + c[1];
  }
  function buildFake() {
    if (document.querySelector('.InApp_currency_converter_header_new')) { hdr = document.querySelector('.InApp_currency_converter_header_new'); if (!hdr.__mf) return; }
    if (!document.body) return setTimeout(buildFake, 30);
    hdr = document.createElement('div'); hdr.__mf = 1; hdr.className = 'InApp_currency_converter_header_new'; hdr.setAttribute('data-mfcur-skip', '');
    hdr.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);';
    hdr.innerHTML = '<button type="button" class="InApp_currency_converter_btn" tabindex="-1" aria-hidden="true"><span class="InApp_currency_converter_btn_flag"></span><span class="InApp_currency_converter_btn_code"></span></button>';
    document.body.appendChild(hdr); updateFake();
    hdr.querySelector('button').addEventListener('click', function () {
      if (!modal) {
        modal = document.createElement('div'); modal.className = 'InApp_currency_converter_modal'; modal.setAttribute('data-mfcur-skip', '');
        modal.style.cssText = 'display:none';
        var all = LIST.slice(), seen = {}; all.forEach(function (c) { seen[c[0]] = 1; });
        try { (JSON.parse(LS('mfm_curs') || '[]') || []).forEach(function (c) { if (c && c[0] && !seen[c[0]]) { seen[c[0]] = 1; all.push([c[0], c[1] || '', c[2] || c[0]]); byCode[c[0]] = all[all.length - 1]; } }); } catch (e) {}
        modal.innerHTML = '<button type="button" class="InApp_currency_converter_modal_close"></button>' + all.map(function (c) {
          return '<button type="button" class="InApp_currency_converter_modal_btn" data-c="' + c[0] + '"><span class="fflag fflag-' + c[1] + '"></span><span class="InApp_currency_converter_modal_btn_label">' + c[2] + '</span><span class="InApp_currency_converter_modal_btn_code">(' + c[0] + ')</span></button>';
        }).join('');
        modal.addEventListener('click', function (e) {
          var b = e.target.closest('button'); if (!b) return;
          if (b.classList.contains('InApp_currency_converter_modal_close')) { modal.classList.remove('InApp_currency_converter_modal-visible'); return; }
          var code = b.getAttribute('data-c');
          // show the new code at once so the menu's pill updates; prices follow when rates arrive
          var prev = cur; cur = code; updateFake();
          apply(code, function (ok) { if (!ok) { cur = prev; updateFake(); } });
        });
        document.body.appendChild(modal);
      }
      modal.classList.add('InApp_currency_converter_modal-visible');
    });
  }
  function start() {
    buildFake();
    if (cur !== 'GBP') apply(cur);
    try { if (window.Ecwid && Ecwid.OnPageLoaded) Ecwid.OnPageLoaded.add(function () { setTimeout(note, 300); }); else setTimeout(function () { if (window.Ecwid && Ecwid.OnPageLoaded) Ecwid.OnPageLoaded.add(function () { setTimeout(note, 300); }); }, 3000); } catch (e) {}
  }
  window.mfCurrency = { set: function (c) { apply(String(c).toUpperCase()); }, get: function () { return cur; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
