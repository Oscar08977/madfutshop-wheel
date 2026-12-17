/**
 * MadFutShop Pack Stats
 * Receives pack-opening events from madfutshop.com/packs and keeps live totals.
 * Tabs: Totals (live numbers), Daily (per-day), Top Players (most packed), Log (every pack).
 * Events sent from the hidden preview link are marked TEST in the Log and go into separate test totals (doGet?test=1).
 */
var SH = SpreadsheetApp.getActiveSpreadsheet();
var P = PropertiesService.getScriptProperties();
var SHARDS = 16;
// MadFut Store Exclusives: id -> [name, limit]. Must match SHOP in packs.js.
var EXL = {
  year: ['Whole Shop For A Year', 1], pick91: ['Free 91+ Of Your Choice', 10], ubt: ['Unlimited Bot Trades', 12],
  upk: ['Unlimited Packs', 12], cr10: ['£10 Store Credit', 25], bt25: ['25 Free Bot Trades', 80],
  bt5: ['5 Free Bot Trades', 100], d25: ['25% Discount', 20], d10: ['10% Discount', 50]
};

function doGet(e) {
  var pf = e && e.parameter && e.parameter.test ? 't_' : '';
  if (e && e.parameter && e.parameter.lb) {
    var bc = CacheService.getScriptCache(), bk = 'lb' + pf, bh = bc.get(bk), base = bh ? JSON.parse(bh) : null;
    if (!base) { base = lb_(pf); bc.put(bk, JSON.stringify(base), 15); }
    var me = e.parameter.pid ? meOf_(pf, String(e.parameter.pid).slice(0, 24)) : null;
    base.me = me;
    return ContentService.createTextOutput(JSON.stringify(base)).setMimeType(ContentService.MimeType.JSON);
  }
  if (e && e.parameter && e.parameter.list) {
    var lc = CacheService.getScriptCache(), lk = 'list' + pf, lh = lc.get(lk);
    if (lh) return ContentService.createTextOutput(lh).setMimeType(ContentService.MimeType.JSON);
    var lo = JSON.stringify(lists_(pf));
    lc.put(lk, lo, 20);
    return ContentService.createTextOutput(lo).setMimeType(ContentService.MimeType.JSON);
  }
  var c = CacheService.getScriptCache(), k = 'tot' + pf, hit = c.get(k);
  if (hit) return ContentService.createTextOutput(hit).setMimeType(ContentService.MimeType.JSON);
  var out = JSON.stringify(totals_(pf));
  c.put(k, out, 4);
  return ContentService.createTextOutput(out).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try { lock.waitLock(20000); } catch (err) { return json_({ ok: false }); }
  try {
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.t === 'open') open_(d);
    else if (d.t === 'add') add_(d);
    else if (d.t === 'name') player_(d, function (r) {});
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, err: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function open_(d) {
  var cards = (d.cards || []).slice(0, 9).filter(function (c) {
    return c && typeof c[0] === 'string' && c[1] >= 40 && c[1] <= 99;
  });
  if (!cards.length) return;
  var value = 0, walk = 0, sp = 0, pr = 0, best = null;
  cards.forEach(function (c) {
    var price = Math.min(Math.max(+c[3] || 0, 0), 7);
    value += price;
    if (c[1] >= 91) walk++;
    if (c[2] === 'sp') sp++;
    if (c[2] === 'pr') pr++;
    var score = c[1] + (c[2] === 'sp' ? 20 : c[2] === 'pr' ? 10 : 0);
    if (!best || score > best.score) best = { n: c[0], r: c[1], s: c[4] || '', score: score };
  });
  var now = new Date();
  var test = !!d.test;
  if (d.ex && d.ex.id && EXL[d.ex.id]) ex_(d.ex, test, now, d.pack || '');
  log_().appendRow([now, test ? 'TEST' : 'LIVE', d.pack || '', cards.length, round_(value),
    best ? best.n + ' ' + best.r : '', cards.map(function (c) { return c[0] + ' ' + c[1]; }).join(', ')]);
  var pf = test ? 't_' : '';
  inc_(pf + 'packs', 1); inc_(pf + 'cards', cards.length); inc_(pf + 'value', value);
  inc_(pf + 'walkouts', walk); inc_(pf + 'untradeables', sp); inc_(pf + 'promos', pr);

  if (best) {
    var bl = JSON.parse(P.getProperty(pf + 'bests') || '[]'), bk = best.n + '|' + best.r + '|' + best.s;
    var have = bl.filter(function (b) { return b.n + '|' + b.r + '|' + b.s === bk; })[0];
    if (have) { have.c = (have.c || 1) + 1; }
    else if (bl.length < 15 || best.score > bl[bl.length - 1].score) bl.push({ n: best.n, r: best.r, s: best.s, score: best.score, at: now.toISOString(), c: 1 });
    bl.sort(function (a, b) { return b.score - a.score || (a.at < b.at ? 1 : -1); });
    P.setProperty(pf + 'bests', JSON.stringify(bl.slice(0, 15)));
  }
  var bestEver = JSON.parse(P.getProperty(pf + 'best') || 'null');
  if (best && (!bestEver || best.score > bestEver.score)) {
    P.setProperty(pf + 'best', JSON.stringify({ n: best.n, r: best.r, s: best.s, score: best.score, at: now.toISOString() }));
  }

  var top = JSON.parse(P.getProperty(pf + 'top') || 'null');
  var byShard = {};
  cards.forEach(function (c) {
    var k = c[0] + '|' + c[1] + '|' + (c[4] || 'Gold');
    var sh = shard_(k);
    (byShard[sh] = byShard[sh] || []).push(k);
  });
  Object.keys(byShard).forEach(function (sh) {
    var m = JSON.parse(P.getProperty(pf + 'pc' + sh) || '{}');
    byShard[sh].forEach(function (k) {
      m[k] = (m[k] || 0) + 1;
      if (!top || m[k] > top.c) top = { k: k, c: m[k] };
    });
    P.setProperty(pf + 'pc' + sh, JSON.stringify(m));
  });
  P.setProperty(pf + 'top', JSON.stringify(top));
  CacheService.getScriptCache().remove('tot' + pf);
  var exN = d.ex && d.ex.id && EXL[d.ex.id] ? 1 : 0;
  player_(d, function (r) {
    var day = dayKey_(now), wk = weekKey_(now);
    if (r[10] !== wk) { r[10] = wk; r[11] = 0; }
    r[11]++;
    r[1]++; r[3] += walk; r[4] += exN;
    if (best && best.score > r[5]) { r[5] = best.score; r[6] = best.n + ' ' + best.r + (best.s && best.s !== 'Gold' ? ' (' + best.s + ')' : ''); }
    if (r[7] !== day) { r[7] = day; r[8] = 0; }
    r[8]++; if (r[8] > r[9]) r[9] = r[8];
  });
  if (test) return;

  daily_(now, cards.length, value);
  writeTotals_();
  var n = +P.getProperty('packs') || 0;
  if (n % 25 === 1) writeTopPlayers_();
}

function ex_(x, test, now, pack) {
  var pf = test ? 't_' : '', k = pf + 'ex_' + x.id, n = +P.getProperty(k) || 0, lim = EXL[x.id][1];
  var ok = n < lim;
  if (ok) P.setProperty(k, String(n + 1));
  exTab_().appendRow([now, test ? 'TEST' : 'LIVE', EXL[x.id][0], String(x.code || '').slice(0, 40), pack,
    ok ? (n + 1) + ' of ' + lim : 'OVER LIMIT (not valid)', '']);
}
function exTab_() { return tab_('Exclusives', ['Time', 'Mode', 'Exclusive', 'Claim code', 'Pack', 'Number', 'Claimed?']); }

function add_(d) {
  var pf = d.test ? 't_' : '';
  var n = Math.min(Math.max(+d.n || 0, 0), 9);
  var v = Math.min(Math.max(+d.v || 0, 0), 60);
  if (!n) return;
  inc_(pf + 'added', n); inc_(pf + 'addedValue', v);
  player_(d, function (r) { r[2] = round_(r[2] + v); });
  CacheService.getScriptCache().remove('tot' + pf);
  if (!d.test) writeTotals_();
}

function totals_(pf) {
  pf = pf || '';
  var top = JSON.parse(P.getProperty(pf + 'top') || 'null');
  var best = JSON.parse(P.getProperty(pf + 'best') || 'null');
  var tp = top ? top.k.split('|') : null;
  return {
    packs: +P.getProperty(pf + 'packs') || 0,
    cards: +P.getProperty(pf + 'cards') || 0,
    value: round_(+P.getProperty(pf + 'value') || 0),
    walkouts: +P.getProperty(pf + 'walkouts') || 0,
    untradeables: +P.getProperty(pf + 'untradeables') || 0,
    promos: +P.getProperty(pf + 'promos') || 0,
    added: +P.getProperty(pf + 'added') || 0,
    top: tp ? { n: tp[0], r: +tp[1], s: tp[2], c: top.c } : null,
    best: best ? { n: best.n, r: best.r, s: best.s } : null,
    ex: Object.keys(EXL).reduce(function (o, id) { o[id] = +P.getProperty(pf + 'ex_' + id) || 0; return o; }, {}),
    updated: new Date().toISOString()
  };
}

function lists_(pf) {
  var all = [];
  for (var i = 0; i < SHARDS; i++) {
    var m = JSON.parse(P.getProperty(pf + 'pc' + i) || '{}');
    Object.keys(m).forEach(function (k) { var q = k.split('|'); all.push([q[0], +q[1], q[2], m[k]]); });
  }
  all.sort(function (a, b) { return b[3] - a[3] || b[1] - a[1]; });
  var bl = JSON.parse(P.getProperty(pf + 'bests') || '[]');
  if (!bl.length) { var b1 = JSON.parse(P.getProperty(pf + 'best') || 'null'); if (b1) bl = [b1]; }
  return { top: all.slice(0, 20), best: bl.map(function (b) { return [b.n, b.r, b.s, b.c || 1, b.at || '']; }), updated: new Date().toISOString() };
}

var PSH = 32;
function weekKey_(now) { var u = +Utilities.formatDate(now, 'Europe/London', 'u'); return Utilities.formatDate(new Date(now.getTime() - (u - 1) * 86400000), 'Europe/London', 'yyyy-MM-dd'); }
function dayKey_(now) { return Utilities.formatDate(now, 'Europe/London', 'yyyy-MM-dd'); }
function cleanName_(n) { n = String(n || '').replace(/[^A-Za-z0-9 _.@\-]/g, '').replace(/\s+/g, ' ').trim().slice(0, 20); return n.replace(/@/g, '').length >= 2 ? n : ''; }
// player record: [name, packs, addedValue, walkouts, exclusives, bestScore, bestLabel, day, dayPacks, maxDayPacks, week, weekPacks]
function player_(d, fn) {
  var pid = String(d.pid || '').replace(/[^a-z0-9]/gi, '').slice(0, 24), name = cleanName_(d.name);
  if (!pid || !name) return;
  var pf = d.test ? 't_' : '', k = pf + 'pl' + shard32_(pid), m = JSON.parse(P.getProperty(k) || '{}');
  var r = m[pid] || [name, 0, 0, 0, 0, 0, '', '', 0, 0, '', 0];
  if (r.length < 12) { r[10] = ''; r[11] = 0; }
  r[0] = name; fn(r); m[pid] = r;
  P.setProperty(k, JSON.stringify(m));
  CacheService.getScriptCache().remove('lb' + pf);
}
function shard32_(k) { var h = 0; for (var i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) >>> 0; return h % PSH; }
function allPlayers_(pf) {
  var out = [];
  for (var i = 0; i < PSH; i++) { var m = JSON.parse(P.getProperty(pf + 'pl' + i) || '{}'); Object.keys(m).forEach(function (id) { out.push([id].concat(m[id])); }); }
  return out;
}
var LBS = { today: 9, week: 12, day: 10, spent: 3, walk: 4, best: 6, ex: 5 };
function cur_(pf, p, b) { var now = new Date(); return b === 'today' ? (p[8] === dayKey_(now) ? p[9] : 0) : b === 'week' ? (p[11] === weekKey_(now) ? p[12] : 0) : p[LBS[b]]; }
function lb_(pf) {
  var all = allPlayers_(pf), res = { players: all.length, updated: new Date().toISOString() };
  var now = new Date(), wk = weekKey_(now), dk = dayKey_(now);
  all.forEach(function (p) { if (p[8] !== dk) p[9] = 0; if (p[11] !== wk) p[12] = 0; });
  Object.keys(LBS).forEach(function (b) {
    var i = LBS[b];
    res[b] = all.filter(function (p) { return p[i] > 0; }).sort(function (a, c) { return c[i] - a[i] || c[2] - a[2]; }).slice(0, 10)
      .map(function (p) { return [p[1], b === 'best' ? p[7] : p[i], p[0].slice(-6)]; });
  });
  return res;
}
function meOf_(pf, pid) {
  pid = pid.replace(/[^a-z0-9]/gi, '');
  var m = JSON.parse(P.getProperty(pf + 'pl' + shard32_(pid)) || '{}'), r = m[pid];
  if (!r) return null;
  var all = allPlayers_(pf), me = { name: r[0], tag: pid.slice(-6) }, now = new Date(), wk = weekKey_(now), dk = dayKey_(now);
  all.forEach(function (p) { if (p[8] !== dk) p[9] = 0; if (p[11] !== wk) p[12] = 0; });
  r = r.slice(); if (r[7] !== dk) r[8] = 0; if (r[10] !== wk) r[11] = 0;
  Object.keys(LBS).forEach(function (b) {
    var i = LBS[b] - 1, v = r[i];
    me[b] = [b === 'best' ? r[6] : v, v > 0 ? 1 + all.filter(function (p) { return p[i + 1] > v; }).length : 0];
  });
  return me;
}

function lbTop_(b) { try { var x = lb_('')[b] || []; return x.slice(0, 3).map(function (p, i) { return '#' + (i + 1) + ' ' + p[0] + ' (' + p[1] + ' packs)'; }).join('   '); } catch (e) { return ''; } }

function writeTotals_() {
  var t = totals_();
  var s = tab_('Totals', ['Stat', 'Value']);
  var rows = [
    ['Packs opened', t.packs], ['Cards pulled', t.cards], ['Value pulled (shop price, £)', t.value],
    ['Walkouts (91+)', t.walkouts], ['Untradeables packed', t.untradeables], ['Promos packed', t.promos],
    ['Cards added to basket', t.added], ['Value added to basket (£)', round_(+P.getProperty('addedValue') || 0)],
    ['Most packed player', t.top ? t.top.n + ' ' + t.top.r + ' (' + t.top.s + ') x' + t.top.c : ''],
    ['Best pull ever', t.best ? t.best.n + ' ' + t.best.r + ' (' + t.best.s + ')' : ''],
    ['Store Exclusives packed', Object.keys(EXL).map(function (id) { return EXL[id][0] + ' ' + (t.ex[id] || 0) + '/' + EXL[id][1]; }).join(' · ')],
    ['Shout-out: most packs today', lbTop_('today')],
    ['Shout-out: most packs this week', lbTop_('week')],
    ['Last updated', new Date()]
  ];
  s.getRange(2, 1, rows.length, 2).setValues(rows);
}

function writeTopPlayers_() {
  var all = [];
  for (var i = 0; i < SHARDS; i++) {
    var m = JSON.parse(P.getProperty('pc' + i) || '{}');
    Object.keys(m).forEach(function (k) { var p = k.split('|'); all.push([p[0], +p[1], p[2], m[k]]); });
  }
  all.sort(function (a, b) { return b[3] - a[3]; });
  var s = tab_('Top Players', ['Player', 'Rating', 'Card type', 'Times packed']);
  s.getRange(2, 1, Math.max(s.getLastRow() - 1, 1), 4).clearContent();
  var top = all.slice(0, 100);
  if (top.length) s.getRange(2, 1, top.length, 4).setValues(top);
}

function daily_(now, cards, value) {
  var s = tab_('Daily', ['Date', 'Packs', 'Cards', 'Value (£)']);
  var day = Utilities.formatDate(now, 'Europe/London', 'yyyy-MM-dd');
  var last = s.getLastRow();
  if (last > 1 && String(s.getRange(last, 1).getDisplayValue()) === day) {
    var r = s.getRange(last, 2, 1, 3).getValues()[0];
    s.getRange(last, 2, 1, 3).setValues([[r[0] + 1, r[1] + cards, round_(r[2] + value)]]);
  } else {
    s.appendRow([day, 1, cards, round_(value)]);
  }
}

function log_() { return tab_('Log', ['Time', 'Mode', 'Pack', 'Cards', 'Value (£)', 'Best card', 'All cards']); }
function tab_(name, head) {
  var s = SH.getSheetByName(name);
  if (!s) { s = SH.insertSheet(name); s.appendRow(head); s.setFrozenRows(1); s.getRange(1, 1, 1, head.length).setFontWeight('bold'); }
  return s;
}
function inc_(k, v) { P.setProperty(k, String((+P.getProperty(k) || 0) + v)); }
function shard_(k) { var h = 0; for (var i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) >>> 0; return h % SHARDS; }
function round_(n) { return Math.round(n * 100) / 100; }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/** Run once from the editor to create the tabs (also triggers Google's permission screen). */
function setup() {
  tab_('Totals', ['Stat', 'Value']); tab_('Daily', ['Date', 'Packs', 'Cards', 'Value (£)']);
  tab_('Top Players', ['Player', 'Rating', 'Card type', 'Times packed']); log_(); exTab_();
  var s1 = SH.getSheetByName('Sheet1'); if (s1 && SH.getSheets().length > 1) SH.deleteSheet(s1);
  writeTotals_();
}
