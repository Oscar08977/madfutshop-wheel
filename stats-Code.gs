/**
 * MadFutShop Pack Stats v7.3 (paid orders + pack deals + pack milestone rewards)
 * Backend for madfutshop.com/packs. Tabs: Totals, Daily, Top Players, Log, Exclusives, Pulls, Players, Cards, State.
 *
 * How it works
 *  - The page sends pack events in batches (one request per ~10 packs or every 15 s). Each batch is parked in the
 *    script cache in a few milliseconds, then folded into the sheet at most once every 45 s ("flush").
 *  - Stats, leaderboards and lists are served from ready-made snapshots, so a visitor request never reads the whole sheet.
 *  - Store Exclusives are decided HERE, not on the phone: the page asks for "tickets" (one per pack); the server rolls
 *    each ticket, enforces the global limits and returns a signed claim code. Codes that weren't issued here are fake.
 *    A ticket's prize is reserved for 90 min; if that pack is never opened, the prize goes back into the pool.
 *  - Cards added to the basket get a signed pull code (MFP-XXXXXX). Check codes from an order with ?v=CODE1,CODE2.
 *  - v7: syncOrders (every 5 min) reads PAID Ecwid orders, matches the MFP- codes on each item to the player who pulled
 *    them and fills Top spenders + Cards bought (weekly). Pack deals (?deal=1) are single-use 15-minute Ecwid coupons.
 *    Needs Script Property ECWID_TOKEN (Ecwid custom app: read_orders, read_catalog, *_discount_coupons).
 *  - v7.3: every player (named or not) gets a Players row, so lifetime packs count for everyone. Milestone rewards
 *    (?rw=TIER&pid=) give a single-use Ecwid coupon (min order £10) once a player has opened TIER packs. Tab: Rewards.
 *  - Events from the preview link are TEST and go to separate "(test)" tabs and counters.
 */
var SH = SpreadsheetApp.getActiveSpreadsheet();
var P = PropertiesService.getScriptProperties();
var C = CacheService.getScriptCache();
// MadFut Store Exclusives: id -> [name, limit, chance per pack]. Must match SHOP in packs.js.
var EXL = {
  year: ['Whole Shop For A Year', 1, 1 / 100000], pick91: ['Free 91+ Of Your Choice', 10, 1 / 8000],
  ubt: ['Unlimited Bot Trades', 12, 1 / 5000], upk: ['Unlimited Packs', 12, 1 / 5000],
  cr10: ['£10 Store Credit', 25, 1 / 2500], bt25: ['25 Free Bot Trades', 80, 1 / 1500],
  d25: ['25% Discount', 20, 1 / 1200], bt5: ['5 Free Bot Trades', 100, 1 / 600], d10: ['10% Discount', 50, 1 / 400]
};
var DISC = 0.2;
var TTL = 21600;              // cache lifetime (max 6 h)
var FLUSH_MS = 45000;         // fold queued events into the sheet at most this often
var EXPIRE_MS = 90 * 60000;   // unopened Exclusive tickets go back into the pool after this
var TK_HOUR = 900, TK_DAY = 6000;   // max packs (tickets) per player per hour / day
var PSH = 256;                // "me" rank shards in cache
var LBS = { today: 9, week: 12, day: 10, spent: 3, bought: 17, walk: 4, best: 6, ex: 5 };  // player row column per board
var PH = ['Player ID', 'Name', 'Packs', 'Spent (£)', 'Walkouts', 'Exclusives', 'Best score', 'Best pull', 'Day', 'Packs that day', 'Record day', 'Week', 'Packs that week', 'First seen', 'Last seen', 'Cards bought', 'Bought week', 'Bought this week'];
var API = 'https://app.ecwid.com/api/v3/71178600/';
var CARD_PIDS = [883647060, 883610726, 883585928, 883593665, 883587678, 883618566, 883612277];   // pulled-card products (never a deal)
// Pack milestone rewards: packs opened -> [reward, code prefix]. Must match RWD in packs.js.
var RW = { 50: ['x5 Bot Trades', 'BT5'], 100: ['x20 91+ Packs', 'P91X20'], 250: ['x25 Bot Trades', 'BT25'], 500: ['x200 91+ Packs', 'P91X200'], 1000: ['x50 Bot Trades', 'BT50'] };
var RW_MIN = 10;   // minimum order (£) for a reward code
var DEAL_EVERY = 5, DEAL_DAY = 6, DEAL_MIN = 15, DEAL_HOUR_ALL = 500;   // site-wide pack deals per hour (anti-farming)

// ---------------------------------------------------------------- web endpoints
function doGet(e) {
  var q = (e && e.parameter) || {}, pf = q.test ? 't_' : '';
  if (q.hq) return hqGet_(q);   // MadFutShop HQ add-on (hq-code.gs, other chat)
  try {
    if (q.tk) return json_(tickets_(q, pf));
    if (q.sg) return json_(sign_(q, pf));
    if (q.xp) return json_(xpClaim_(q, pf));
    if (q.xpl) return json_({ left: xpLeft_(pf), lim: XP_LIM, mine: !!(q.pid && P.getProperty(pf + 'xp|' + cleanPid_(q.pid))) });
    if (q.deal) return json_(deal_(q, pf));
    if (q.rw !== undefined) return json_(reward_(q, pf));
    if (q.v) return verifyPage_(String(q.v));
    if (q.lb) {
      var lb = JSON.parse(snap_(pf, 'lb') || 'null') || emptyLb_();
      lb.me = q.pid ? me_(pf, cleanPid_(q.pid)) : null;
      return json_(lb);
    }
    if (q.list) return text_(snap_(pf, 'list') || '{"top":[],"best":[]}');
    return text_(snap_(pf, 'tot') || JSON.stringify(emptyTot_(pf)));
  } catch (err) {
    return json_({ ok: false, err: String(err) });
  }
}

function doPost(e) {
  var d;
  try { d = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (x) { return json_({ ok: false }); }
  if (d.hq) return hqPost_(d);   // MadFutShop HQ add-on (hq-code.gs, other chat)
  var pf = d.test ? 't_' : '', b = batch_(d), ok = true;
  if (b) ok = enqueue_(pf, b);
  try { maybeFlush_(pf); } catch (x) { console.error(x); }
  return json_({ ok: ok });
}

// ---------------------------------------------------------------- queue
/** Normalise a batch (or a single event from an older page) into {p, n, e:[...]}. Never trusts Exclusives sent by the page. */
function batch_(d) {
  var pid = cleanPid_(d.p || d.pid), name = String(d.n || d.name || '').slice(0, 32), ev = [];
  var list = d.t === 'b' ? (d.e || []) : [d];
  list.slice(0, 40).forEach(function (x) {
    if (!x) return;
    var at = Math.min(+x.at || Date.now(), Date.now());
    if (x.t === 'o' || x.t === 'open') {
      var cards = (x.c || x.cards || []).slice(0, 9).filter(function (c) { return c && typeof c[0] === 'string' && c[1] >= 40 && c[1] <= 99; })
        .map(function (c) { return [String(c[0]).slice(0, 40), +c[1], c[2] === 'sp' || c[2] === 'pr' ? c[2] : 'g', Math.min(Math.max(+c[3] || 0, 0), 7), String(c[4] || 'Gold').slice(0, 24)]; });
      if (cards.length) ev.push({ t: 'o', at: at, k: String(x.k || x.pack || '').slice(0, 30), c: cards, x: x.x ? String(x.x).slice(0, 40) : '' });
    } else if (x.t === 'a' || x.t === 'add') {
      ev.push({ t: 'a', at: at, n: Math.min(Math.max(+x.n || 0, 0), 9), v: Math.min(Math.max(+x.v || 0, 0), 60) });
    } else if (x.t === 'n' || x.t === 'name') {
      ev.push({ t: 'n', at: at });
    }
  });
  return ev.length ? { p: pid, n: name, e: ev } : null;
}

function enqueue_(pf, b) {
  var s = JSON.stringify(b);
  if (s.length > 95000) return false;
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return false;
  try {
    var i = (+C.get(pf + 'qi') || 0) + 1;
    C.put(pf + 'q' + i, s, TTL);
    C.put(pf + 'qi', String(i), TTL);
    return true;
  } finally { lock.releaseLock(); }
}

function maybeFlush_(pf) {
  // the 1-minute timer (flushAll) does this; a visitor only steps in if the timer hasn't run for 3 minutes
  if (Date.now() - (+C.get(pf + 'ft') || 0) < 120000 || (+C.get(pf + 'qi') || 0) <= (+C.get(pf + 'qf') || 0)) return;
  flush_(pf, false);
}
/** Runs every minute (trigger made by setupV72): saves queued pack results and rebuilds the stats, so visitors never wait for it. */
function flushAll() {
  // Google gives free accounts ~90 min/day of timer time, so skip quickly when nothing is waiting
  ['', 't_'].forEach(function (pf) {
    try {
      var g = C.getAll([pf + 'qi', pf + 'qf', pf + 'ft']), idle = (+g[pf + 'qi'] || 0) <= (+g[pf + 'qf'] || 0);
      if (idle && Date.now() - (+g[pf + 'ft'] || 0) < 600000) return;   // still rebuild every 10 min to release expired tickets
      flush_(pf, true);
    } catch (x) { console.error(x); }
  });
}
/** Run once from the editor: adds the 1-minute save timer (keeps the 5-minute order check). */
function setupV72() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'flushAll') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('flushAll').timeBased().everyMinutes(1).create();
  flushAll();
  return ScriptApp.getProjectTriggers().map(function (t) { return t.getHandlerFunction(); }).join(', ');
}

/** Fold every queued batch into the sheet, release expired Exclusive tickets, rebuild the snapshots. */
function flush_(pf, force) {
  var lock = LockService.getScriptLock(), from, to;
  if (!lock.tryLock(3000)) return;
  try {
    if (C.get(pf + 'fl')) return;
    if (!force && Date.now() - (+C.get(pf + 'ft') || 0) < FLUSH_MS) return;
    to = +C.get(pf + 'qi') || 0; from = +C.get(pf + 'qf') || 0;
    if (to < from) from = 0;                       // queue counter was reset
    if (to - from > 1500) to = from + 1500;        // cap per run; the rest goes next time
    C.put(pf + 'fl', '1', 300); C.put(pf + 'ft', String(Date.now()), TTL); C.put(pf + 'qf', String(to), TTL);
  } finally { lock.releaseLock(); }
  try { process_(pf, from, to); } finally { C.remove(pf + 'fl'); }
}

function process_(pf, from, to) {
  var test = !!pf, now = new Date(), keys = [], batches = [];
  for (var i = from + 1; i <= to; i++) keys.push(pf + 'q' + i);
  for (var j = 0; j < keys.length; j += 100) {
    var got = C.getAll(keys.slice(j, j + 100));
    Object.keys(got).forEach(function (k) { try { batches.push(JSON.parse(got[k])); } catch (x) {} });
  }
  var st = state_(), T = st[pf + 'T'] || emptyT_(), bests = st[pf + 'bests'] || [], bestEver = st[pf + 'best'] || null, feed = st[pf + 'feed'] || [];
  var pt = tab_(test ? 'Players (test)' : 'Players', PH), pv = rows_(pt, PH.length), pmap = {};
  pv.forEach(function (r, ix) { pmap[r[0]] = ix; });
  var ct = tab_(test ? 'Cards (test)' : 'Cards', ['Player', 'Rating', 'Card type', 'Times packed']), cv = rows_(ct, 4), cmap = {};
  cv.forEach(function (r, ix) { cmap[r[0] + '|' + r[1] + '|' + r[2]] = ix; });
  var logRows = [], confirm = [], daily = {}, dk = pk_(dayKey_(now)), wk = pk_(weekKey_(now));

  function player(pid, name) {
    if (!pid) return null;
    var ix = pmap[pid];
    if (ix === undefined) {
      pv.push([pid, name, 0, 0, 0, 0, 0, '', '', 0, 0, '', 0, now, now, 0, '', 0]); ix = pmap[pid] = pv.length - 1;
    }
    var r = pv[ix];
    if (name) r[1] = name;
    r[14] = now;
    return r;
  }

  batches.forEach(function (b) {
    var name = nameOk_(b.n) ? cleanName_(b.n) : '', pid = b.p;
    (b.e || []).forEach(function (x) {
      if (x.t === 'o') {
        var value = 0, walk = 0, sp = 0, pr = 0, best = null;
        x.c.forEach(function (c) {
          value += c[3]; if (c[1] >= 91) walk++; if (c[2] === 'sp') sp++; if (c[2] === 'pr') pr++;
          var score = c[1] + (c[2] === 'sp' ? 20 : c[2] === 'pr' ? 10 : 0);
          if (!best || score > best.score) best = { n: c[0], r: c[1], s: c[4], score: score };
          var ck = c[0] + '|' + c[1] + '|' + c[4];
          if (cmap[ck] === undefined) { cv.push([c[0], c[1], c[4], 0]); cmap[ck] = cv.length - 1; }
          cv[cmap[ck]][3]++;
        });
        T.packs++; T.cards += x.c.length; T.value = round_(T.value + value); T.walkouts += walk; T.untradeables += sp; T.promos += pr;
        var d = dayKey_(new Date(x.at)); daily[d] = daily[d] || [0, 0, 0]; daily[d][0]++; daily[d][1] += x.c.length; daily[d][2] += value;
        if (!test || logRows.length < 300) logRows.push([new Date(x.at), test ? 'TEST' : 'LIVE', x.k, x.c.length, round_(value), best.n + ' ' + best.r, x.c.map(function (c) { return c[0] + ' ' + c[1]; }).join(', ')]);
        var bk = best.n + '|' + best.r + '|' + best.s, have = bests.filter(function (q) { return q.n + '|' + q.r + '|' + q.s === bk; })[0];
        if (have) have.c = (have.c || 1) + 1;
        else if (bests.length < 15 || best.score > bests[bests.length - 1].score) bests.push({ n: best.n, r: best.r, s: best.s, score: best.score, at: new Date(x.at).toISOString(), c: 1 });
        bests.sort(function (a, c) { return c.score - a.score || (a.at < c.at ? 1 : -1); }); bests = bests.slice(0, 15);
        if (!bestEver || best.score > bestEver.score) bestEver = { n: best.n, r: best.r, s: best.s, score: best.score, at: new Date(x.at).toISOString() };
        if (x.x) confirm.push({ code: x.x, pid: pid, pack: x.k });
        if (best.r >= 89 || sp || (best.s !== 'Gold' && best.r >= 87)) feed.push([best.n, best.r, best.s, new Date(x.at).toISOString(), name || '']);   // live pull feed
        var r = player(pid, name);
        if (r) {
          if (String(r[11]) !== wk) { r[11] = wk; r[12] = 0; }
          r[12]++; r[2]++; r[4] += walk; if (x.x) r[5]++;
          if (best.score > r[6]) { r[6] = best.score; r[7] = best.n + ' ' + best.r + (best.s && best.s !== 'Gold' ? ' (' + best.s + ')' : ''); }
          if (String(r[8]) !== dk) { r[8] = dk; r[9] = 0; }
          r[9]++; if (r[9] > r[10]) r[10] = r[9];
        }
      } else if (x.t === 'a') {
        if (!x.n) return;
        T.added += x.n; T.addedValue = round_(T.addedValue + x.v);
        player(pid, name);
      } else if (x.t === 'n') {
        player(pid, name);
      } else if (x.t === 'g') {
        T.signed = (T.signed || 0) + 1;
      }
    });
  });

  // pull codes signed since the last flush
  var pulls = JSON.parse(C.get(pf + 'pulls') || '[]');
  if (pulls.length) { C.remove(pf + 'pulls'); }
  // Store Exclusives: confirm opened tickets, release expired ones
  var exUpd = exSettle_(pf, confirm);

  // paid orders (from syncOrders) -> Spent, Cards bought, Bought this week
  var buy = buyers_(test);
  pv.forEach(function (r) { var b = buy[r[0]]; r[3] = b ? b.v : 0; r[15] = b ? b.n : 0; r[16] = b ? b.wk : ''; r[17] = b ? b.wn : 0; });

  // ---- write sheet
  if (pv.length) pt.getRange(2, 1, pv.length, PH.length).setValues(pv);
  if (cv.length) ct.getRange(2, 1, cv.length, 4).setValues(cv);
  if (logRows.length) {
    var lt = log_();
    lt.getRange(lt.getLastRow() + 1, 1, logRows.length, 7).setValues(logRows);
    if (lt.getLastRow() > 150000) lt.deleteRows(2, 50000);
  }
  if (pulls.length) { var pl = tab_(test ? 'Pulls (test)' : 'Pulls', ['Time', 'Pull code', 'Card', 'Price paid (£)', 'Player ID']); pl.getRange(pl.getLastRow() + 1, 1, pulls.length, 5).setValues(pulls.map(function (p) { return [new Date(p[0]), p[1], p[2], p[3], p[4]]; })); }
  if (exUpd.length) {
    var xt = exTab_();
    exUpd.forEach(function (u) {
      var f = xt.createTextFinder(u.code).matchEntireCell(true).findNext();
      if (f) { var row = f.getRow(); xt.getRange(row, 8).setValue(u.status); if (u.pack) xt.getRange(row, 5).setValue(u.pack); if (u.number) xt.getRange(row, 6).setValue(u.number); }
    });
  }
  if (!test) Object.keys(daily).forEach(function (d) { daily_(d, daily[d]); });

  // ---- snapshots
  var exc = JSON.parse(P.getProperty(pf + 'exc') || '{}');
  var top = cv.length ? cv.reduce(function (a, r) { return !a || r[3] > a[3] ? r : a; }, null) : null;
  feed.sort(function (a, c) { return a[3] < c[3] ? 1 : -1; }); feed = feed.slice(0, 12);
  var tot = {
    packs: T.packs, cards: T.cards, value: round_(T.value), walkouts: T.walkouts, untradeables: T.untradeables, promos: T.promos, added: T.added,
    top: top ? { n: top[0], r: +top[1], s: top[2], c: top[3] } : null, best: bestEver ? { n: bestEver.n, r: bestEver.r, s: bestEver.s } : null,
    ex: Object.keys(EXL).reduce(function (o, id) { o[id] = +exc[id] || 0; return o; }, {}), feed: feed, updated: now.toISOString()
  };
  var cl = cv.slice().sort(function (a, b) { return b[3] - a[3] || b[1] - a[1]; });
  var list = { top: cl.slice(0, 20).map(function (r) { return [r[0], +r[1], r[2], r[3]]; }), best: bests.map(function (b) { return [b.n, b.r, b.s, b.c || 1, b.at || '']; }), updated: now.toISOString() };
  var lb = boards_(pv, dk, wk, pf);
  var put = {}; put[pf + 's_tot'] = JSON.stringify(tot); put[pf + 's_list'] = JSON.stringify(list); put[pf + 's_lb'] = JSON.stringify(lb.lb);
  Object.keys(lb.me).forEach(function (sh) { var js = JSON.stringify(lb.me[sh]); if (js.length < 99000) put[pf + 'me' + sh] = js; });
  putMany_(put, TTL);
  saveState_(pf, { T: T, bests: bests, best: bestEver, feed: feed, s_tot: tot, s_list: list, s_lb: lb.lb });
  if (!test) { writeTotals_(tot, T, lb.lb); writeTopPlayers_(cl); }
}

/** Leaderboards (top 10 per board) plus each named player's own rank, sharded for the cache. */
function boards_(pv, dk, wk, pf) {
  var res = { players: pv.length, updated: new Date().toISOString() }, me = {};
  var cur = pv.filter(function (r) { return String(r[1] || ''); }).map(function (r) {
    var x = r.slice();
    if (String(x[8]) !== dk) x[9] = 0;
    if (String(x[11]) !== wk) x[12] = 0;
    if (String(x[16]) !== wk) x[17] = 0;
    return x;
  });
  var sorted = {};
  Object.keys(LBS).forEach(function (b) {
    var i = LBS[b];
    var list = cur.filter(function (p) { return +p[i] > 0; }).sort(function (a, c) { return c[i] - a[i] || c[2] - a[2]; });
    res[b] = list.slice(0, 10).map(function (p) { return [p[1], b === 'best' ? p[7] : +p[i], String(p[0]).slice(-6)]; });
    sorted[b] = list.map(function (p) { return +p[i]; });   // descending
  });
  cur.forEach(function (p) {
    var m = { name: p[1], tag: String(p[0]).slice(-6) };
    Object.keys(LBS).forEach(function (b) {
      var v = +p[LBS[b]];
      m[b] = [b === 'best' ? p[7] : v, v > 0 ? 1 + countAbove_(sorted[b], v) : 0];
    });
    var sh = shard_(String(p[0]), PSH);
    (me[sh] = me[sh] || {})[p[0]] = m;
  });
  return { lb: res, me: me };
}
function countAbove_(desc, v) { var lo = 0, hi = desc.length; while (lo < hi) { var mid = (lo + hi) >> 1; if (desc[mid] > v) lo = mid + 1; else hi = mid; } return lo; }
function me_(pf, pid) {
  if (!pid) return null;
  var m = JSON.parse(C.get(pf + 'me' + shard_(pid, PSH)) || '{}');
  return m[pid] || null;
}

// ---------------------------------------------------------------- Store Exclusives
/** One ticket per pack. The server rolls the Exclusive chance for each ticket and enforces the global limits. */
function tickets_(q, pf) {
  var pid = cleanPid_(q.pid);
  if (!pid) return { tk: [] };
  var n = Math.min(Math.max(+q.n || 10, 1), 12), now = new Date();
  var kh = pf + 'rh' + pid + Math.floor(now.getTime() / 3600000), kd = pf + 'rd' + pid + dayKey_(now);
  var got = C.getAll([kh, kd]), h = +got[kh] || 0, d = +got[kd] || 0;
  if (h + n > TK_HOUR || d + n > TK_DAY) return { tk: [], slow: 1 };
  var put = {}; put[kh] = String(h + n); put[kd] = String(d + n); C.putAll(put, TTL);
  var out = [], ids = Object.keys(EXL);
  for (var i = 0; i < n; i++) {
    var x = null;
    if (q.force && pf && i === 0) x = issue_(pf, pid, q.force === 'year' ? 'year' : ids[1 + Math.floor(Math.random() * (ids.length - 1))], d + n, true);
    else {
      var r = Math.random();
      for (var k = 0; k < ids.length; k++) { if ((r -= EXL[ids[k]][2]) <= 0) { x = issue_(pf, pid, ids[k], d + n, false); break; } }
    }
    out.push(x || 0);
  }
  return { tk: out };
}

function issue_(pf, pid, id, reqs, forced) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(8000)) return null;
  try {
    var exc = JSON.parse(P.getProperty(pf + 'exc') || '{}'), n = +exc[id] || 0, lim = EXL[id][1];
    if (n >= lim) return null;                     // sold out: this pack simply doesn't get it
    var t = Date.now(), code = exCode_(pf, id, n + 1, pid, t);
    P.setProperty('R|' + pf + code, JSON.stringify({ i: id, t: t, p: pid }));   // reservation, one small entry each
    exc[id] = n + 1; P.setProperty(pf + 'exc', JSON.stringify(exc));
    exTab_().appendRow([new Date(t), pf ? 'TEST' : 'LIVE', EXL[id][0], code, '', (n + 1) + ' of ' + lim, '', 'Reserved, pack not opened yet', pid, reqs + (forced ? ' (forced)' : '')]);
    return { id: id, code: code, no: n + 1, lim: lim };
  } finally { lock.releaseLock(); }
}

/** Mark opened tickets as packed; put tickets that were never opened back into the pool. */
function exSettle_(pf, confirm) {
  var upd = [], lock = LockService.getScriptLock();
  if (!lock.tryLock(8000)) return upd;
  try {
    var all = P.getProperties(), pre = 'R|' + pf, now = Date.now(), exc = null;
    Object.keys(all).forEach(function (k) {
      if (k.indexOf(pre) !== 0 || (pf === '' && k.indexOf('R|t_') === 0)) return;
      var r; try { r = JSON.parse(all[k]); } catch (x) { P.deleteProperty(k); return; }
      var code = k.slice(pre.length);
      var hit = confirm.filter(function (c) { return c.code === code && (!c.pid || c.pid === r.p); })[0];
      if (hit) { upd.push({ code: code, status: 'PACKED ✓ valid', pack: hit.pack }); P.deleteProperty(k); return; }
      if (now - r.t > EXPIRE_MS) {
        exc = exc || JSON.parse(all[pf + 'exc'] || '{}'); exc[r.i] = Math.max(0, (+exc[r.i] || 0) - 1);
        upd.push({ code: code, status: 'Expired, pack never opened (back in the pool)', number: 'not valid' }); P.deleteProperty(k);
      }
    });
    if (exc) P.setProperty(pf + 'exc', JSON.stringify(exc));
  } finally { lock.releaseLock(); }
  return upd;
}

function exCode_(pf, id, no, pid, t) {
  var sig = sig_([pf, id, no, pid, t].join('|'));
  return 'MFX-' + (pf ? 'TEST-' : '') + id.toUpperCase() + '-' + ('00' + no).slice(-3) + '-' + sig;
}

// ---------------------------------------------------------------- Exclusive Pack (limited, worldwide)
var XP_LIM = 25, XP_POOL = [['d10', 60], ['bt5', 30], ['d25', 10]];   // only the low-tier Exclusives
function xpLeft_(pf) { return Math.max(0, XP_LIM - (+P.getProperty(pf + 'xp_n') || 0)); }
/** Claim one Exclusive Pack: 1 per player, XP_LIM worldwide, each with a guaranteed low-tier Store Exclusive ticket. */
function xpClaim_(q, pf) {
  var pid = cleanPid_(q.pid);
  if (!pid) return { ok: false, left: xpLeft_(pf) };
  var lock = LockService.getScriptLock(), n;
  if (!lock.tryLock(8000)) return { ok: false, busy: 1, left: xpLeft_(pf) };
  try {
    n = +P.getProperty(pf + 'xp_n') || 0;
    if (n >= XP_LIM) return { ok: false, sold: 1, left: 0 };
    if (P.getProperty(pf + 'xp|' + pid)) return { ok: false, mine: 1, left: XP_LIM - n };
    P.setProperty(pf + 'xp_n', String(n + 1)); P.setProperty(pf + 'xp|' + pid, String(Date.now()));
  } finally { lock.releaseLock(); }
  var tot = XP_POOL.reduce(function (s, x) { return s + x[1]; }, 0), r = Math.random() * tot, order = [];
  for (var i = 0; i < XP_POOL.length; i++) { if ((r -= XP_POOL[i][1]) <= 0) { order.push(XP_POOL[i][0]); break; } }
  XP_POOL.forEach(function (x) { if (order.indexOf(x[0]) < 0) order.push(x[0]); });
  var got = null;
  for (var k = 0; k < order.length && !got; k++) got = issue_(pf, pid, order[k], 'Exclusive Pack ' + (n + 1) + '/' + XP_LIM, false);
  if (!got) {   // no stock left of any low-tier Exclusive: give the pack back
    if (lock.tryLock(8000)) { try { P.setProperty(pf + 'xp_n', String(Math.max(0, (+P.getProperty(pf + 'xp_n') || 1) - 1))); P.deleteProperty(pf + 'xp|' + pid); } finally { lock.releaseLock(); } }
    return { ok: false, nostock: 1, left: xpLeft_(pf) };
  }
  return { ok: true, tk: got, left: XP_LIM - n - 1 };
}

// ---------------------------------------------------------------- basket pull codes
/** Price check + signed code for each card added to the basket. c = JSON [[label, rating, type, setId, price], ...] */
function sign_(q, pf) {
  var pid = cleanPid_(q.pid), list;
  try { list = JSON.parse(q.c || '[]').slice(0, 9); } catch (x) { return { ok: false }; }
  if (!pid || !list.length) return { ok: false };
  var kd = pf + 'sd' + pid + dayKey_(new Date()), used = +C.get(kd) || 0;
  var packs = +C.get(pf + 'rd' + pid + dayKey_(new Date())) || 0;
  if (used + list.length > packs * 9 + 18) return { ok: false, slow: 1 };
  C.put(kd, String(used + list.length), TTL);
  var out = [], rows = [], t = Date.now();
  list.forEach(function (c) {
    var label = String(c[0] || '').slice(0, 80), r = +c[1], exp = price_(r, String(c[2] || ''), String(c[3] || ''));
    if (!label || !(r >= 40 && r <= 99) || Math.abs(exp - (+c[4] || 0)) > 0.001) { out.push(0); return; }
    var paid = Math.round(exp * (1 - DISC) * 100) / 100, code = 'MFP-' + sig_([pf, label, paid, pid, t, out.length].join('|'));
    out.push({ code: code, price: paid });
    rows.push([t, code, label, paid, pid]);
  });
  if (rows.length) {
    var lock = LockService.getScriptLock();
    if (!lock.tryLock(5000)) return { ok: false };
    try { var p = JSON.parse(C.get(pf + 'pulls') || '[]'); C.put(pf + 'pulls', JSON.stringify(p.concat(rows).slice(-400)), TTL); }
    finally { lock.releaseLock(); }
    enqueue_(pf, { p: pid, n: '', e: [{ t: 'g', at: t }] });
  }
  return { ok: true, c: out };
}
/** Shop price of a pulled card (same rules as priceOf in packs.js). */
function price_(r, ty, set) {
  if (ty === 'sp') return 7;
  if (ty === 'pr') return set === 'icons' || set === 'futicon' ? 2 : (set === 'hero' || set === 'otw' || r >= 88) ? 1 : 0.35;
  if (r < 65) return 0.05; if (r < 75) return 0.075; if (r >= 91) return 7; if (r >= 85) return 0.35; return 0.2;
}

// ---------------------------------------------------------------- code checker (?v=CODE1,CODE2)
function verifyPage_(v) {
  try { flush_('', false); } catch (x) {}
  var pend = JSON.parse(C.get('pulls') || '[]');
  var codes = v.split(/[\s,;]+/).map(function (c) { return c.trim().toUpperCase(); }).filter(String).slice(0, 30);
  var rows = codes.map(function (c) {
    if (/^MFX-/.test(c)) {
      var f = SH.getSheetByName('Exclusives') && SH.getSheetByName('Exclusives').createTextFinder(c).matchEntireCell(true).findNext();
      if (!f) return [c, '✗ Not a real code', 'This Store Exclusive code was never issued. Don\'t honour it.'];
      var r = f.getSheet().getRange(f.getRow(), 1, 1, 10).getValues()[0];
      if (r[1] === 'TEST') return [c, '✗ Test code', 'Made with the preview tools. Not a real prize.'];
      var ok = String(r[7]).indexOf('PACKED') === 0;
      return [c, ok ? '✓ Valid' : '⚠ ' + r[7], r[2] + ' · #' + r[5] + ' · ' + fmtT_(r[0]) + (r[6] ? ' · Claimed: ' + r[6] : ' · not claimed yet')];
    }
    if (/^MFP-/.test(c)) {
      var pp = pend.filter(function (x) { return x[1] === c; })[0];
      if (pp) return [c, '✓ Real pull', pp[2] + ' · should cost £' + pp[3] + ' · ' + fmtT_(pp[0])];
      var t = SH.getSheetByName('Pulls'), g = t && t.createTextFinder(c).matchEntireCell(true).findNext();
      if (!g) return [c, '✗ Not found', 'No card was pulled with this code. Check the order before sending.'];
      var p = t.getRange(g.getRow(), 1, 1, 5).getValues()[0];
      return [c, '✓ Real pull', p[2] + ' · should cost £' + p[3] + ' · ' + fmtT_(p[0])];
    }
    return [c, '?', 'Codes start with MFX- (Store Exclusive) or MFP- (pulled card).'];
  });
  var h = '<meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font:15px system-ui;margin:20px;background:#0b0720;color:#fff}td{padding:10px;border-bottom:1px solid #333;vertical-align:top}b{font-family:monospace}</style>'
    + '<h2>MadFutShop code check</h2><table>' + rows.map(function (r) { return '<tr><td><b>' + esc_(r[0]) + '</b></td><td>' + esc_(r[1]) + '</td><td>' + esc_(r[2]) + '</td></tr>'; }).join('') + '</table>';
  return HtmlService.createHtmlOutput(h).setTitle('Code check');
}

// ---------------------------------------------------------------- Ecwid: paid orders, bestsellers, pack deals
function ecwid_(method, path, body) {
  var tok = P.getProperty('ECWID_TOKEN');
  if (!tok) return { ok: false, code: 'no token' };
  var o = { method: method, headers: { Authorization: 'Bearer ' + tok }, muteHttpExceptions: true };
  if (body) { o.contentType = 'application/json'; o.payload = JSON.stringify(body); }
  var r = UrlFetchApp.fetch(API + path, o), c = r.getResponseCode(), d = null;
  try { d = JSON.parse(r.getContentText()); } catch (x) {}
  return { ok: c >= 200 && c < 300, code: c, data: d };
}
function ecTime_(d) { return Utilities.formatDate(d, 'UTC', "yyyy-MM-dd HH:mm:ss '+0000'"); }

/** Pull code -> [prefix, player id, price]. Reads both Pulls tabs plus codes still waiting in the cache. */
function codeMap_() {
  var m = {};
  ['', 't_'].forEach(function (pf) {
    var t = SH.getSheetByName(pf ? 'Pulls (test)' : 'Pulls');
    if (t) rows_(t, 5).forEach(function (r) { if (r[1]) m[r[1]] = [pf, String(r[4]), +r[3] || 0, String(r[2])]; });
    JSON.parse(C.get(pf + 'pulls') || '[]').forEach(function (r) { m[r[1]] = [pf, String(r[4]), +r[3] || 0, String(r[2])]; });
  });
  return m;
}
function ordTab_() { return tab_('Orders', ['Order', 'Time', 'Status', 'Player ID', 'Mode', 'Cards', 'Value (£)', 'Pull codes', 'Week']); }

/** Per player, from the Orders tab: {v: £ spent (paid), n: cards bought, wk: this week key, wn: cards bought this week}. */
function buyers_(test) {
  var t = SH.getSheetByName('Orders'), o = {}, wk = pk_(weekKey_(new Date()));
  if (!t) return o;
  rows_(t, 9).forEach(function (r) {
    if (r[2] !== 'PAID' || (r[4] === 'TEST') !== test) return;
    var b = o[r[3]] = o[r[3]] || { v: 0, n: 0, wk: wk, wn: 0 };
    b.v = round_(b.v + (+r[6] || 0)); b.n += +r[5] || 0;
    if (String(r[8]) === wk) b.wn += +r[5] || 0;
  });
  return o;
}

/** Runs every 5 minutes (trigger made by setupV7). Reads orders changed since last run, credits the pulls in them. */
function syncOrders() {
  if (!P.getProperty('ECWID_TOKEN')) return 'no token';
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return 'busy';
  var out = '', changed = 0;
  try {
    var start = Math.floor(Date.now() / 1000), since = +P.getProperty('ord_since') || start - 30 * 86400, orders = [], off = 0, r;
    do {
      r = ecwid_('get', 'orders?updatedFrom=' + (since - 300) + '&limit=100&offset=' + off);
      if (!r.ok) return 'orders error ' + r.code;
      orders = orders.concat(r.data.items || []); off += 100;
    } while ((r.data.total || 0) > off && off < 3000);
    var codes = codeMap_(), ot = ordTab_(), ov = rows_(ot, 9), oix = {};
    ov.forEach(function (x, i) { oix[String(x[0])] = i; });
    orders.forEach(function (o) {
      var paid = o.paymentStatus === 'PAID' || o.paymentStatus === 'PARTIALLY_REFUNDED', found = {};
      (o.items || []).forEach(function (it) {
        var txt = (it.name || '') + ' ' + (it.selectedOptions || []).map(function (s) { return s.value || ''; }).join(' ');
        var m = txt.match(/MFP-[A-Z2-9]{6}/g) || [], q = m.length === 1 ? Math.max(1, +it.quantity || 1) : 1;
        m.forEach(function (c) {
          var h = codes[c]; if (!h) return;
          var k = h[0] + '|' + h[1], f = found[k] = found[k] || { pf: h[0], pid: h[1], n: 0, v: 0, c: [] };
          if (f.c.indexOf(c) >= 0) return;   // same code twice in one order counts once
          if (h[2] >= 0.15) f.n += q;   // Cards bought: gold (75+) and better only, bronze/silver don't count
          f.v += h[2] * q; f.c.push(c);
        });
      });
      var when = new Date((o.createTimestamp || start) * 1000);
      Object.keys(found).forEach(function (k) {
        var f = found[k], key = String(o.id || o.orderNumber) + '|' + f.pid;
        var row = [key, when, paid ? 'PAID' : String(o.paymentStatus || ''), f.pid, f.pf ? 'TEST' : 'LIVE', f.n, round_(f.v), f.c.join(' '), pk_(weekKey_(when))];
        if (oix[key] === undefined) { ov.push(row); oix[key] = ov.length - 1; } else ov[oix[key]] = row;
        changed++;
      });
    });
    if (ov.length) ot.getRange(2, 1, ov.length, 9).setValues(ov);
    var flagged = checkCards_(orders, codes);
    P.setProperty('ord_since', String(start));
    out = orders.length + ' orders checked, ' + changed + ' with pulled cards, ' + flagged + ' card(s) flagged';
    try { if (Date.now() - (+P.getProperty('best_t') || 0) > 3600000) out += ' · ' + refreshBest_(); } catch (x) { out += ' · bestsellers: ' + x; }
  } finally { lock.releaseLock(); }
  try { cleanupDeals_(); } catch (x) { console.error(x); }
  if (changed) ['', 't_'].forEach(function (pf) { C.remove(pf + 'ft'); flush_(pf, true); });
  return out;
}

/** Checks every pulled card in an order against the server's pull records, so fake or edited cards get flagged.
 *  Tab "Card checks": one row per card. Anything not ✓ needs a look before you deliver. */
function checkCards_(orders, codes) {
  var t = tab_('Card checks', ['Order', 'Time', 'Payment', 'Card in order', 'Pull code', 'Paid (£)', 'Result']), v = rows_(t, 7), ix = {}, used = {}, bad = 0;
  v.forEach(function (r, i) { ix[r[0] + '|' + r[4] + '|' + r[3]] = i; if (r[4] && String(r[6]).indexOf('✓') === 0) used[r[4]] = used[r[4]] || String(r[0]); });
  orders.forEach(function (o) {
    var oid = String(o.orderNumber || o.id), when = new Date((o.createTimestamp || 0) * 1000);
    (o.items || []).forEach(function (it) {
      if (CARD_PIDS.indexOf(+it.productId) < 0) return;
      var opt = (it.selectedOptions || []).map(function (x) { return x.value || ''; }).join(' ').trim() || String(it.name || '');
      var m = opt.match(/MFP-[A-Z2-9]{6}/), code = m ? m[0] : '', h = code ? codes[code] : null, label = opt.split(' \u00b7 ')[0].trim(), price = +it.price || 0, q = +it.quantity || 1, res;
      if (!code) res = '✗ No pull code: not pulled from a pack';
      else if (!h) res = '✗ Fake code: never issued';
      else if (h[0]) res = '✗ Test code from the preview, not a real pull';
      else if (h[3] && h[3] !== label) res = '✗ Card was changed: code is for ' + h[3];
      else if (Math.abs(price - h[2]) > 0.005) res = '✗ Wrong price: paid £' + price + ', should be £' + h[2];
      else if (q > 1) res = '✗ Quantity ' + q + ': one code = one card';
      else if (used[code] && used[code] !== oid) res = '✗ Code already used in order ' + used[code];
      else { res = '✓ OK'; used[code] = oid; }
      if (res.indexOf('✓') !== 0) bad++;
      var row = [oid, when, String(o.paymentStatus || ''), opt.slice(0, 120), code, price, res], k = oid + '|' + code + '|' + row[3];
      if (ix[k] === undefined) { v.push(row); ix[k] = v.length - 1; } else v[ix[k]] = row;
    });
  });
  if (v.length) t.getRange(2, 1, v.length, 7).setValues(v);
  return bad;
}

/** Bestsellers (last 30 days of paid orders, pulled-card products left out), cached in a property for pack deals. */
function refreshBest_() {
  var from = Math.floor(Date.now() / 1000) - 30 * 86400, cnt = {}, off = 0, r;
  do {
    r = ecwid_('get', 'orders?paymentStatus=PAID&createdFrom=' + from + '&limit=100&offset=' + off);
    if (!r.ok) break;
    (r.data.items || []).forEach(function (o) { (o.items || []).forEach(function (it) { if (CARD_PIDS.indexOf(+it.productId) < 0) cnt[it.productId] = (cnt[it.productId] || 0) + (+it.quantity || 1); }); });
    off += 100;
  } while ((r.data.total || 0) > off && off < 600);
  var ids = Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; }).slice(0, 20), list = [];
  if (ids.length) { var p = ecwid_('get', 'products?productId=' + ids.join(',') + '&limit=100'); if (p.ok) list = p.data.items || []; list.sort(function (a, b) { return (cnt[b.id] || 0) - (cnt[a.id] || 0); }); }
  var ok = function (x) { return x && x.enabled !== false && (x.inStock !== false || x.unlimited) && +x.price >= 0.5 && CARD_PIDS.indexOf(+x.id) < 0; };
  list = list.filter(ok);
  if (list.length < 4) {
    var f = ecwid_('get', 'products?enabled=true&inStock=true&sortBy=DEFINED_BY_STORE_OWNER&limit=40');
    if (f.ok) (f.data.items || []).filter(ok).forEach(function (x) { if (list.length < 12 && !list.some(function (y) { return y.id === x.id; })) list.push(x); });
  }
  // required options: pick the free "No thanks" style choice so the deal can go straight into the basket; skip products that need typed input
  var opts = function (x) {
    var o = {}, bad = false;
    (x.options || []).forEach(function (op) {
      if (!op.required) return;
      var ch = op.choices || [];
      if (!ch.length) { bad = true; return; }
      var c = ch.filter(function (k) { return /no\s*thank/i.test(k.text || ''); })[0] || ch.filter(function (k) { return !+k.priceModifier; })[0] || ch[op.defaultChoice || 0] || ch[0];
      o[op.name] = c.text;
    });
    return bad ? null : o;
  };
  list = list.filter(function (x) { return opts(x) !== null; });
  var best = list.slice(0, 12).map(function (x) { return { id: x.id, n: String(x.name || '').slice(0, 80), p: +x.price, img: x.thumbnailUrl || x.imageUrl || x.smallThumbnailUrl || '', u: x.url || '', o: opts(x) }; });
  if (best.length) P.setProperty('best', JSON.stringify(best));
  P.setProperty('best_t', String(Date.now()));
  return best.length + ' deal products';
}

/** Every 5th pack: one single-use coupon, 15 minutes, on a bestseller (5-45% off) or a pair of them. */
function deal_(q, pf) {
  var pid = cleanPid_(q.pid);
  if (!pid || !P.getProperty('ECWID_TOKEN')) return { ok: false };
  var now = new Date(), day = dayKey_(now), kd = pf + 'dl' + pid + day, kh = 'dlh' + Math.floor(now.getTime() / 3600000);
  var got = C.getAll([kd, kh, pf + 'rd' + pid + day]), used = +got[kd] || 0, hour = +got[kh] || 0, packs = +got[pf + 'rd' + pid + day] || 0;
  if (used >= DEAL_DAY || hour >= DEAL_HOUR_ALL) return { ok: false, wait: 1 };
  if (packs < (used + 1) * DEAL_EVERY) return { ok: false, wait: 1 };   // same rules in preview: test coupons are real coupons
  var L = JSON.parse(P.getProperty('best') || '[]');
  if (!L.length) { try { refreshBest_(); L = JSON.parse(P.getProperty('best') || '[]'); } catch (x) {} }
  if (!L.length) return { ok: false };
  var pick = function () { return L[Math.floor(Math.random() * L.length)]; };
  var a = pick(), items = [a], pct, bundle = L.length > 1 && Math.random() < 0.3;
  if (bundle) { var b; do { b = pick(); } while (b.id === a.id); items.push(b); pct = [15, 20, 20, 25, 25, 30][Math.floor(Math.random() * 6)]; }
  else { var W = [22, 20, 16, 13, 10, 8, 5, 4, 2], x = Math.random() * 100, i = 0; while (i < 8 && (x -= W[i]) > 0) i++; pct = 5 * (i + 1); }
  var code = 'MFD' + (pf ? 'T' : '') + '-' + sig_([pf, pid, now.getTime(), Math.random()].join('|')), exp = new Date(now.getTime() + DEAL_MIN * 60000);
  var full = round_(items.reduce(function (s, x) { return s + x.p; }, 0));
  var body = { name: (pf ? 'TEST ' : '') + 'Pack deal ' + pct + '% off ' + items.map(function (x) { return x.n; }).join(' + ').slice(0, 60), code: code, discountType: 'PERCENT', status: 'ACTIVE', discount: pct,
    launchDate: ecTime_(new Date(now.getTime() - 120000)), expirationDate: ecTime_(new Date(exp.getTime() + 60000)), usesLimit: 'SINGLE', applicationLimit: 'UNLIMITED', catalogLimit: { products: items.map(function (x) { return x.id; }), categories: [] } };
  if (bundle) body.totalLimit = full;
  var r = ecwid_('post', 'discount_coupons', body);
  if (!r.ok) return { ok: false, err: r.code };
  var put = {}; put[kd] = String(used + 1); put[kh] = String(hour + 1); C.putAll(put, TTL);
  var lock = LockService.getScriptLock();
  if (lock.tryLock(5000)) {
    try { var dl = JSON.parse(C.get('dl') || '[]'); dl.push([r.data.id, exp.getTime() + 60000]); C.put('dl', JSON.stringify(dl.slice(-3000)), TTL); } finally { lock.releaseLock(); }
  }
  tab_('Deals', ['Time', 'Mode', 'Code', 'Deal', 'Products', 'Full price (£)', 'Expires', 'Player ID']).appendRow([now, pf ? 'TEST' : 'LIVE', code, pct + '% off' + (bundle ? ' (pair)' : ''), items.map(function (x) { return x.n; }).join(' + '), full, exp, pid]);
  return { ok: true, code: code, pct: pct, pair: bundle, exp: exp.getTime(), items: items.map(function (x) { return { id: x.id, n: x.n, p: x.p, np: round_(x.p * (1 - pct / 100)), img: x.img, u: x.u, o: x.o || {} }; }) };
}

// ---------------------------------------------------------------- pack milestone rewards
/** Lifetime packs for one player, straight from the Players tab. */
function packsOf_(pf, pid) {
  var t = SH.getSheetByName(pf ? 'Players (test)' : 'Players');
  if (!t || t.getLastRow() < 2) return 0;
  var f = t.getRange(2, 1, t.getLastRow() - 1, 1).createTextFinder(pid).matchEntireCell(true).findNext();
  return f ? +t.getRange(f.getRow(), 3).getValue() || 0 : 0;
}
function rwTab_(pf) { return tab_(pf ? 'Rewards (test)' : 'Rewards', ['Time', 'Mode', 'Code', 'Reward', 'Milestone', 'Packs then', 'Player ID']); }
function rwMine_(t, pid) {
  var got = {};
  if (t.getLastRow() < 2) return got;
  t.getRange(2, 7, t.getLastRow() - 1, 1).createTextFinder(pid).matchEntireCell(true).findAll().forEach(function (c) {
    var r = t.getRange(c.getRow(), 3, 1, 3).getValues()[0]; got[+r[2]] = String(r[0]);
  });
  return got;
}
/** ?rw=0 -> {packs, got}. ?rw=TIER -> claims that milestone once: a single-use Ecwid coupon, min order RW_MIN. */
function reward_(q, pf) {
  var pid = cleanPid_(q.pid), tier = +q.rw || 0;
  if (!pid) return { ok: false };
  var t = rwTab_(pf), got = rwMine_(t, pid), packs = packsOf_(pf, pid);
  if (!tier) return { ok: true, packs: packs, got: got };
  if (!RW[tier]) return { ok: false, err: 'tier' };
  if (got[tier]) return { ok: true, packs: packs, got: got, code: got[tier] };
  if (packs < tier) { try { flush_(pf, true); } catch (x) {} packs = packsOf_(pf, pid); }   // fold in the last few packs
  if (packs < tier) return { ok: false, packs: packs, need: tier, got: got, wait: 1 };
  if (!P.getProperty('ECWID_TOKEN')) return { ok: false, err: 'no token' };
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return { ok: false, busy: 1 };
  try {
    got = rwMine_(t, pid);
    if (got[tier]) return { ok: true, packs: packs, got: got, code: got[tier] };
    var now = new Date(), code = RW[tier][1] + (pf ? 'T' : '') + '-' + sig_(['rw', pf, pid, tier, now.getTime()].join('|'));
    var r = ecwid_('post', 'discount_coupons', { name: (pf ? 'TEST ' : '') + 'Pack reward: ' + RW[tier][0] + ' (' + tier + ' packs)', code: code, discountType: 'PERCENT', discount: 1, status: 'ACTIVE',
      launchDate: ecTime_(new Date(now.getTime() - 120000)), usesLimit: 'SINGLE', applicationLimit: 'UNLIMITED', totalLimit: RW_MIN });
    if (!r.ok) return { ok: false, err: r.code };
    t.appendRow([now, pf ? 'TEST' : 'LIVE', code, RW[tier][0], tier, packs, pid]);
    got[tier] = code;
    return { ok: true, packs: packs, got: got, code: code };
  } finally { lock.releaseLock(); }
}

/** Deletes pack-deal coupons once they've expired, so the coupon list stays clean. Used coupons stay on their orders. */
function cleanupDeals_() {
  var tok = P.getProperty('ECWID_TOKEN'), lock = LockService.getScriptLock();
  if (!tok || !lock.tryLock(5000)) return;
  var dl, due, keep;
  try {
    dl = JSON.parse(C.get('dl') || '[]'); var now = Date.now() - 600000;
    due = dl.filter(function (d) { return d[1] < now; }).slice(0, 150);
    keep = dl.filter(function (d) { return due.indexOf(d) < 0; });
    C.put('dl', JSON.stringify(keep), TTL);
  } finally { lock.releaseLock(); }
  if (!due.length) return;
  // expired coupons can't be used anyway; this only keeps the coupon list tidy, so failures are simply dropped
  UrlFetchApp.fetchAll(due.map(function (d) { return { url: API + 'discount_coupons/' + d[0], method: 'delete', headers: { Authorization: 'Bearer ' + tok }, muteHttpExceptions: true }; }));
}

/** Run once from the editor after deploying v7: adds the new columns, the 5-minute order check and a first sync. */
function setupV7() {
  ['Players', 'Players (test)'].forEach(function (n) { var s = SH.getSheetByName(n); if (s) s.getRange(1, 1, 1, PH.length).setValues([PH]).setFontWeight('bold'); });
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'syncOrders') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('syncOrders').timeBased().everyMinutes(5).create();
  ordTab_();
  var r = syncOrders();
  ['', 't_'].forEach(function (pf) { C.remove(pf + 'ft'); flush_(pf, true); });
  return r + ' · deal products: ' + (JSON.parse(P.getProperty('best') || '[]').map(function (x) { return x.n + ' £' + x.p; }).join(', '));
}

// ---------------------------------------------------------------- names
var BAD_SUB = ['fuck', 'fuk', 'shit', 'cunt', 'bitch', 'nigg', 'niga', 'faggot', 'retard', 'whore', 'slut', 'pussy', 'penis', 'vagina', 'porn', 'hitler', 'wank', 'twat', 'bastard', 'bollock', 'tranny', 'motherf', 'asshole', 'dildo', 'jizz', 'pedo', 'paedo', 'molest', 'rapist', 'nazi', 'kkk', 'cock', 'dick'];
var BAD_TOK = ['ass', 'fag', 'cum', 'anal', 'sex', 'rape', 'paki', 'chink', 'spic', 'kike', 'nonce', 'tit', 'tits', 'coon', 'gay', 'homo'];
var IMP = ['madfutshop', 'madfutstore', 'madfutofficial', 'officialmadfut', 'madfutteam', 'madfutsupport', 'futcentral', 'fc27central', 'futtheory', 'admin', 'moderator', 'claude', 'anthropic', 'ecwid'];
function nameOk_(n) {
  n = cleanName_(n); if (!n) return false;
  var low = n.toLowerCase(), lt = low.replace(/[0@]/g, 'o').replace(/[1!|]/g, 'i').replace(/3/g, 'e').replace(/4/g, 'a').replace(/[5$]/g, 's').replace(/7/g, 't').replace(/8/g, 'b');
  var flat = lt.replace(/[^a-z]/g, ''), squash = flat.replace(/(.)\1+/g, '$1');
  if (BAD_SUB.some(function (w) { return flat.indexOf(w) >= 0 || squash.indexOf(w) >= 0; })) return false;
  if (IMP.some(function (w) { return flat.indexOf(w) >= 0; })) return false;
  var toks = low.split(/[^a-z0-9@$!|]+/).filter(function (t) { return /[a-z]/.test(t); }).map(function (t) { return t.replace(/[0@]/g, 'o').replace(/[1!|]/g, 'i').replace(/3/g, 'e').replace(/4/g, 'a').replace(/[5$]/g, 's').replace(/7/g, 't').replace(/8/g, 'b').replace(/[^a-z]/g, ''); });
  if (toks.some(function (t) { return BAD_TOK.indexOf(t) >= 0 || t === 'mod' || t === 'mods'; })) return false;
  return true;
}
function cleanName_(n) { n = String(n || '').replace(/[^A-Za-z0-9 _.@\-]/g, '').replace(/\s+/g, ' ').trim().slice(0, 31); return n.replace(/@/g, '').length >= 2 ? n : ''; }
function cleanPid_(p) { return String(p || '').replace(/[^a-z0-9]/gi, '').slice(0, 24); }

/** Run once from the editor: wipes ALL pack stats (live + test) and the Store Exclusive counts, so everything starts from 0.
 *  Keeps Orders, Rewards and settings (token, signing key). Added 20 Dec 2026 before launch. */
function resetAllStats() {
  var lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    ['', 't_'].forEach(function (pf) {
      C.put(pf + 'qf', String(+C.get(pf + 'qi') || 0), TTL);      // drop anything still queued
      var ks = [pf + 's_tot', pf + 's_list', pf + 's_lb', pf + 'pulls', pf + 'fl'];
      for (var i = 0; i < PSH; i++) ks.push(pf + 'me' + i);
      for (var j = 0; j < ks.length; j += 100) C.removeAll(ks.slice(j, j + 100));
      P.deleteProperty(pf + 'exc');
    });
    var all = P.getProperties();
    Object.keys(all).forEach(function (k) { if (k.indexOf('R|') === 0) P.deleteProperty(k); });   // open Exclusive reservations
    ['State', 'Players', 'Players (test)', 'Cards', 'Cards (test)', 'Log', 'Pulls', 'Pulls (test)', 'Exclusives', 'Daily', 'Top Players', 'Totals'].forEach(function (n) {
      var s = SH.getSheetByName(n); if (s && s.getLastRow() > 1) s.getRange(2, 1, s.getLastRow() - 1, Math.max(1, s.getLastColumn())).clearContent();
    });
  } finally { lock.releaseLock(); }
  flush_('', true); flush_('t_', true);
  return 'reset done: ' + (snap_('', 'tot') || '');
}

// ---------------------------------------------------------------- sheet helpers
function state_() {
  var s = tab_('State', ['Key', 'Value (JSON)']), v = rows_(s, 2), o = {};
  v.forEach(function (r) { try { o[r[0]] = JSON.parse(r[1]); } catch (x) {} });
  return o;
}
function saveState_(pf, obj) {
  var s = tab_('State', ['Key', 'Value (JSON)']), v = rows_(s, 2), idx = {};
  v.forEach(function (r, i) { idx[r[0]] = i; });
  Object.keys(obj).forEach(function (k) {
    var key = pf + k, val = JSON.stringify(obj[k]);
    if (idx[key] === undefined) { v.push([key, val]); idx[key] = v.length - 1; } else v[idx[key]][1] = val;
  });
  s.getRange(2, 1, v.length, 2).setValues(v);
}
function snap_(pf, k) {
  var key = pf + 's_' + k, hit = C.get(key);
  if (hit) return hit;
  var st = state_()[key];
  if (!st) return null;
  var s = JSON.stringify(st); C.put(key, s, 600);
  return s;
}
function putMany_(o, ttl) {
  var ks = Object.keys(o), chunk = {}, size = 0, n = 0;
  ks.forEach(function (k, i) {
    chunk[k] = o[k]; size += o[k].length; n++;
    if (n >= 20 || size > 400000 || i === ks.length - 1) { try { C.putAll(chunk, ttl); } catch (x) { console.error('cache', x); } chunk = {}; size = 0; n = 0; }
  });
}
function rows_(s, w) { var n = s.getLastRow() - 1; return n > 0 ? s.getRange(2, 1, n, w).getValues() : []; }
function emptyT_() { return { packs: 0, cards: 0, value: 0, walkouts: 0, untradeables: 0, promos: 0, added: 0, addedValue: 0, signed: 0 }; }
function emptyTot_(pf) { var exc = JSON.parse(P.getProperty((pf || '') + 'exc') || '{}'); var t = emptyT_(); t.top = null; t.best = null; t.ex = exc; t.updated = new Date().toISOString(); return t; }
function emptyLb_() { var o = { players: 0, updated: new Date().toISOString() }; Object.keys(LBS).forEach(function (b) { o[b] = []; }); return o; }

function writeTotals_(t, T, lb) {
  var s = tab_('Totals', ['Stat', 'Value']);
  var top3 = function (b) { return (lb[b] || []).slice(0, 3).map(function (p, i) { return '#' + (i + 1) + ' ' + p[0] + ' (' + p[1] + ' packs)'; }).join('   '); };
  var rows = [
    ['Packs opened', t.packs], ['Cards pulled', t.cards], ['Value pulled (shop price, £)', t.value],
    ['Walkouts (91+)', t.walkouts], ['Untradeables packed', t.untradeables], ['Promos packed', t.promos],
    ['Cards added to basket', t.added], ['Value added to basket (£)', round_(T.addedValue || 0)],
    ['Most packed player', t.top ? t.top.n + ' ' + t.top.r + ' (' + t.top.s + ') x' + t.top.c : ''],
    ['Best pull ever', t.best ? t.best.n + ' ' + t.best.r + ' (' + t.best.s + ')' : ''],
    ['Store Exclusives packed', Object.keys(EXL).map(function (id) { return EXL[id][0] + ' ' + (t.ex[id] || 0) + '/' + EXL[id][1]; }).join(' · ')],
    ['Shout-out: most packs today', top3('today')], ['Shout-out: most packs this week', top3('week')],
    ['Last updated', new Date()]
  ];
  s.getRange(2, 1, rows.length, 2).setValues(rows);
}
function writeTopPlayers_(cl) {
  var s = tab_('Top Players', ['Player', 'Rating', 'Card type', 'Times packed']);
  if (s.getLastRow() > 1) s.getRange(2, 1, s.getLastRow() - 1, 4).clearContent();
  var top = cl.slice(0, 100).map(function (r) { return [r[0], r[1], r[2], r[3]]; });
  if (top.length) s.getRange(2, 1, top.length, 4).setValues(top);
}
function daily_(day, d) {
  var s = tab_('Daily', ['Date', 'Packs', 'Cards', 'Value (£)']), last = s.getLastRow();
  var f = last > 1 ? s.getRange(2, 1, last - 1, 1).getDisplayValues().map(function (r) { return r[0]; }).lastIndexOf(day) : -1;
  if (f >= 0) { var rg = s.getRange(f + 2, 2, 1, 3), r = rg.getValues()[0]; rg.setValues([[r[0] + d[0], r[1] + d[1], round_(r[2] + d[2])]]); }
  else s.appendRow([day, d[0], d[1], round_(d[2])]);
}
function log_() { return tab_('Log', ['Time', 'Mode', 'Pack', 'Cards', 'Value (£)', 'Best card', 'All cards']); }
function exTab_() {
  var s = tab_('Exclusives', ['Time', 'Mode', 'Exclusive', 'Claim code', 'Pack', 'Number', 'Claimed?', 'Status', 'Player ID', 'Packs requested today']);
  if (s.getRange(1, 8).getValue() !== 'Status') s.getRange(1, 8, 1, 3).setValues([['Status', 'Player ID', 'Packs requested today']]).setFontWeight('bold');
  return s;
}
function tab_(name, head) {
  var s = SH.getSheetByName(name);
  if (!s) { s = SH.insertSheet(name); s.appendRow(head); s.setFrozenRows(1); s.getRange(1, 1, 1, head.length).setFontWeight('bold'); }
  return s;
}
function sig_(msg) {
  var key = P.getProperty('hsec');
  if (!key) { key = Utilities.getUuid() + Utilities.getUuid(); P.setProperty('hsec', key); }
  var b = Utilities.computeHmacSha256Signature(msg, key), a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', o = '';
  for (var i = 0; i < 6; i++) o += a[(b[i] + 256) % 32];
  return o;
}
function weekKey_(now) { var u = +Utilities.formatDate(now, 'Europe/London', 'u'); return Utilities.formatDate(new Date(now.getTime() - (u - 1) * 86400000), 'Europe/London', 'yyyy-MM-dd'); }
function pk_(k) { return k.replace(/-/g, ''); }   // 20261217: stays a plain number in the sheet
function dayKey_(now) { return Utilities.formatDate(now, 'Europe/London', 'yyyy-MM-dd'); }
function fmtT_(d) { try { return Utilities.formatDate(new Date(d), 'Europe/London', 'd MMM HH:mm'); } catch (x) { return ''; } }
function shard_(k, n) { var h = 0; for (var i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) >>> 0; return h % n; }
function round_(n) { return Math.round(n * 100) / 100; }
function esc_(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function text_(s) { return ContentService.createTextOutput(s).setMimeType(ContentService.MimeType.JSON); }

// ---------------------------------------------------------------- one-off setup / migration
/** Run once from the editor after deploying v6: moves the old counters into the new tabs, then rebuilds snapshots. */
function migrateV6() {
  ['', 't_'].forEach(function (pf) {
    var st = state_();
    if (!st[pf + 'T']) {
      var g = function (k) { return +P.getProperty(pf + k) || 0; };
      var T = { packs: g('packs'), cards: g('cards'), value: round_(g('value')), walkouts: g('walkouts'), untradeables: g('untradeables'), promos: g('promos'), added: g('added'), addedValue: round_(g('addedValue')), signed: 0 };
      var bests = JSON.parse(P.getProperty(pf + 'bests') || '[]'), best = JSON.parse(P.getProperty(pf + 'best') || 'null');
      saveState_(pf, { T: T, bests: bests, best: best });
      // card counts
      var ct = tab_(pf ? 'Cards (test)' : 'Cards', ['Player', 'Rating', 'Card type', 'Times packed']), rows = [];
      if (ct.getLastRow() < 2) {
        for (var i = 0; i < 16; i++) { var m = JSON.parse(P.getProperty(pf + 'pc' + i) || '{}'); Object.keys(m).forEach(function (k) { var q = k.split('|'); rows.push([q[0], +q[1], q[2], m[k]]); }); }
        if (rows.length) ct.getRange(2, 1, rows.length, 4).setValues(rows);
      }
      // players
      var pt = tab_(pf ? 'Players (test)' : 'Players', PH), pr = [];
      if (pt.getLastRow() < 2) {
        for (var j = 0; j < 32; j++) { var pm = JSON.parse(P.getProperty(pf + 'pl' + j) || '{}'); Object.keys(pm).forEach(function (id) { var r = pm[id]; pr.push([id, r[0], r[1], r[2], r[3], r[4], r[5], r[6], r[7], r[8], r[9], r[10] || '', r[11] || 0, new Date(), new Date()]); }); }
        if (pr.length) pt.getRange(2, 1, pr.length, PH.length).setValues(pr);
      }
      // exclusive counts
      if (!P.getProperty(pf + 'exc')) { var exc = {}; Object.keys(EXL).forEach(function (id) { exc[id] = +P.getProperty(pf + 'ex_' + id) || 0; }); P.setProperty(pf + 'exc', JSON.stringify(exc)); }
    }
    C.remove(pf + 'ft');
    flush_(pf, true);
  });
  exTab_();
  return 'ok';
}

/** Run from the editor to rebuild the pack-deal product list now (normally hourly). */
function refreshDeals() { return refreshBest_(); }
