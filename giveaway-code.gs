/**
 * MadFutShop Giveaways (add-on to the Pack Stats project). Hook lines in Code.gs:
 *   doGet:       if (q.gv) return json_(gvGet_(q));
 *   syncOrders:  try { gvOrders_(orders); } catch (x) { console.error(x); }
 *
 * Entries = 1 for joining + 1 per 100 packs opened (server-counted, all time) + 1 per £10 spent since GV.start.
 * The same entries count in every prize draw. Orders link to a player through the hidden mfp_pid order field,
 * or by order number + the email on that order (the email is only compared, never stored).
 *
 * Owner steps: run gvSetup once (makes the closing trigger). After closing, run gvDraw. Winners are saved as
 * CHECK in "Giveaway winners"; change a row to LIVE to show it on the page.
 */
var GV = { id: 'xmas26', start: '2026-12-23T00:00:00Z', end: '2026-12-25T00:00:00Z', packs: 100, pounds: 10, join: 1,
  prizes: { bt500: 'x500 Bot Trades', pk500: 'x500 Packs' } };
var GVH = ['Player ID', '@', 'Joined', 'Giveaway', 'Final packs', 'Final spent (£)', 'Final entries'];
var GVO = ['Order', 'Time', 'Status', 'Paid (£)', 'Player ID', 'Linked by'];
function gvTab_(tf) { return tab_('Giveaway' + (tf ? ' (test)' : ''), GVH); }
function gvOrdTab_(tf) { return tab_('Giveaway orders' + (tf ? ' (test)' : ''), GVO); }
function gvWinTab_() { return tab_('Giveaway winners', ['Drawn', 'Giveaway', 'Prize', '@', 'Player ID', 'Entries', 'Out of', 'Show on page (CHECK / LIVE)']); }
function gvClosed_() { return Date.now() >= new Date(GV.end).getTime(); }
function gvEntries_(packs, spent) {
  var e = { join: GV.join, packs: Math.floor((+packs || 0) / GV.packs), spend: Math.floor((+spent || 0) / GV.pounds + 1e-9) };
  e.total = e.join + e.packs + e.spend;
  return e;
}
function gvName_(n) { return '@' + String(n || '').trim().replace(/^@+/, '').toLowerCase(); }
function gvRows_(tf) { return rows_(gvTab_(tf), 7).filter(function (r) { return r[3] === GV.id; }); }
function gvSpent_(tf) {
  var o = {};
  rows_(gvOrdTab_(tf), 6).forEach(function (r) { if (r[4] && r[2] === 'PAID') o[r[4]] = round_((o[r[4]] || 0) + (+r[3] || 0)); });
  return o;
}

/** ?gv=feed -> live count + newest entrants (cheap, polled by the page). ?gv=1 -> status, ?gv=join&name=, ?gv=order&o=&em=. Always with &pid=. &gt=1 is the preview (test tabs). */
function gvGet_(q) {
  var tf = q.gt ? 't_' : '', pid = cleanPid_(q.pid), out = { ok: true, end: GV.end, closed: gvClosed_() };
  if (q.gv === 'feed') return gvFeed_(tf);
  if (q.gv === 'join') { var j = gvJoin_(tf, pid, q.name); if (!j.ok) return j; }
  if (q.gv === 'order') { var c = gvClaim_(tf, pid, q.o, q.em); if (!c.ok) return c; out.added = c.added; }
  out.me = pid ? gvMe_(tf, pid) : null;
  var tot = gvFeed_(tf); out.players = tot.players; out.recent = tot.recent;
  out.winners = gvWinners_();
  return out;
}
function gvMe_(tf, pid) {
  var row = gvRows_(tf).filter(function (r) { return r[0] === pid; })[0];
  if (row && row[6] !== '') { var f = gvEntries_(row[4], row[5]); return { joined: true, name: row[1], packs: +row[4], spent: +row[5], e: f }; }
  var packs = packsOf_('', pid), spent = gvSpent_(tf)[pid] || 0;
  return { joined: !!row, name: row ? row[1] : '', packs: packs, spent: spent, e: gvEntries_(packs, spent) };
}
function gvJoin_(tf, pid, name) {
  if (gvClosed_()) return { ok: false, err: 'closed' };
  var n = gvName_(name);
  if (!pid || !/^@[a-z0-9._]{2,32}$/.test(n) || !nameOk_(n)) return { ok: false, err: 'name' };
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return { ok: false, err: 'busy' };
  try {
    var t = gvTab_(tf), all = rows_(t, 7), mine = -1, taken = false;
    all.forEach(function (r, i) { if (r[3] !== GV.id) return; if (r[0] === pid) mine = i; else if (r[1] === n) taken = true; });
    if (taken) return { ok: false, err: 'taken' };
    if (mine >= 0) t.getRange(mine + 2, 2).setValue(n);
    else { t.appendRow([pid, n, new Date(), GV.id, '', '', '']); gvStale_(tf); }
  } finally { lock.releaseLock(); }
  return { ok: true };
}

/** An order made on another phone: needs the order number AND the email on it. */
function gvClaim_(tf, pid, no, em) {
  if (gvClosed_()) return { ok: false, err: 'closed' };
  no = String(no || '').replace(/[^A-Za-z0-9]/g, '').toUpperCase().slice(0, 14); em = String(em || '').trim().toLowerCase();
  if (!pid || !no || !em) return { ok: false, err: 'order' };
  var k = 'gv_try' + pid, n = +C.get(k) || 0;
  if (n >= 8) return { ok: false, err: 'slow' };
  C.put(k, String(n + 1), 3600);
  if (!gvRows_(tf).some(function (r) { return r[0] === pid; })) return { ok: false, err: 'join' };
  var r = ecwid_('get', 'orders/' + encodeURIComponent(no)), o = r.ok && r.data;
  if (!o || String(o.email || '').trim().toLowerCase() !== em) return { ok: false, err: 'order' };
  if (!gvPaid_(o)) return { ok: false, err: 'unpaid' };
  if ((o.createTimestamp || 0) * 1000 < new Date(GV.start).getTime()) return { ok: false, err: 'old' };
  return gvLink_(tf, [{ o: o, pid: pid, how: 'order number' }], true);
}
function gvPaid_(o) { return o.paymentStatus === 'PAID' || o.paymentStatus === 'PARTIALLY_REFUNDED'; }
function gvPidOf_(o) {
  var v = '';
  (o.orderExtraFields || []).forEach(function (f) { if (f && (f.id === 'mfp_pid' || f.name === 'mfp_pid')) v = f.value; });
  if (!v && o.extraFields) v = o.extraFields.mfp_pid;
  return cleanPid_(v);
}
function gvLink_(tf, list, claim) {
  var t = gvOrdTab_(tf), v = rows_(t, 6), ix = {}, added = 0, dirty = false;
  v.forEach(function (r, i) { ix[String(r[0])] = i; });
  for (var i = 0; i < list.length; i++) {
    var o = list[i].o, id = String(o.id || o.orderNumber), at = ix[id];
    var paid = round_(Math.max(0, (+o.total || 0) - (+o.refundedAmount || 0)));
    if (at !== undefined && claim) return { ok: false, err: v[at][4] === list[i].pid ? 'already' : 'used' };
    if (at === undefined && !list[i].pid) continue;
    var row = [id, new Date((o.createTimestamp || 0) * 1000), gvPaid_(o) ? 'PAID' : String(o.paymentStatus || ''), paid, at === undefined ? list[i].pid : v[at][4], at === undefined ? list[i].how : v[at][5]];
    if (at === undefined) { v.push(row); ix[id] = v.length - 1; added += paid; } else v[at] = row;
    dirty = true;
  }
  if (dirty) { t.getRange(2, 1, v.length, 6).setValues(v); gvStale_(tf); }
  return { ok: true, added: added };
}
/** Called by syncOrders every 5 minutes with every order that changed. */
function gvOrders_(orders) {
  var s = new Date(GV.start).getTime(), e = new Date(GV.end).getTime();
  var l = orders.filter(function (o) { var c = (o.createTimestamp || 0) * 1000; return c >= s && c < e; })
    .map(function (o) { return { o: o, pid: gvPidOf_(o), how: 'same phone' }; });
  if (l.length) gvLink_('', l, false);
}

/** Everyone in the draw: [[pid, @, packs, spent, entries], ...] */
function gvAll_(tf) {
  var packs = {}, sp = gvSpent_(tf), t = SH.getSheetByName('Players');
  if (t) rows_(t, 3).forEach(function (r) { packs[r[0]] = +r[2] || 0; });
  return gvRows_(tf).map(function (r) {
    if (r[6] !== '') return [r[0], r[1], +r[4], +r[5], +r[6]];
    var p = packs[r[0]] || 0, s = sp[r[0]] || 0;
    return [r[0], r[1], p, s, gvEntries_(p, s).total];
  });
}
/** Number of players in + the newest 50 as [@, seconds since 1970, entries]. Kept in the cache; when it is over 15 s old
 *  one visitor's request rebuilds it and everyone else keeps getting the last copy, so the sheet is read at most 4x a minute. */
function gvFeed_(tf) {
  var k = 'gv_feed' + tf, hit = JSON.parse(C.get(k) || 'null'), now = Date.now();
  if (hit && ((now - hit.t < 15000 && !C.get(k + 's')) || C.get(k + 'l'))) return hit;
  C.put(k + 'l', '1', 10); C.remove(k + 's');
  try {
    var when = {}, a = gvAll_(tf);
    gvRows_(tf).forEach(function (r) { when[r[0]] = Math.floor(new Date(r[2]).getTime() / 1000) || 0; });
    var o = { ok: true, t: now, players: a.length, recent: a.map(function (r) { return [r[1], when[r[0]], r[4]]; }).sort(function (x, y) { return y[1] - x[1]; }).slice(0, 50) };
    C.put(k, JSON.stringify(o), 3600);
    return o;
  } catch (x) { if (hit) return hit; throw x; } finally { C.remove(k + 'l'); }
}
function gvStale_(tf) { C.put('gv_feed' + tf + 's', '1', 600); }
function gvWinners_() {
  var hit = C.get('gv_win'); if (hit) return JSON.parse(hit);
  var t = SH.getSheetByName('Giveaway winners'), o = {};
  if (t) rows_(t, 8).forEach(function (r) { if (r[1] === GV.id && String(r[7]).toUpperCase() === 'LIVE') o[r[2]] = r[3]; });
  C.put('gv_win', JSON.stringify(o), 120);
  return o;
}

/** Runs at closing time: folds in the last packs and orders, then writes everyone's final entries. */
function gvClose() {
  try { syncOrders(); } catch (x) { console.error(x); }
  try { flush_('', true); } catch (x) { console.error(x); }
  var fin = {}, t = gvTab_('');
  gvAll_('').forEach(function (r) { fin[r[0]] = r; });
  rows_(t, 7).forEach(function (r, i) { var f = fin[r[0]]; if (r[3] === GV.id && r[6] === '' && f) t.getRange(i + 2, 5, 1, 3).setValues([[f[2], f[3], f[4]]]); });
  gvStale_('');
}
/** Weighted random pick: more entries, more chance. x is a number from 0 up to (not including) the total entries. */
function gvPick_(list, x) { for (var i = 0; i < list.length; i++) { x -= list[i][4]; if (x < 0) return list[i]; } return list[list.length - 1]; }
/** One winner per prize, nobody wins twice. */
function gvDraw() {
  if (!gvClosed_()) return 'Not closed yet';
  gvClose();
  var pool = gvAll_(''), t = gvWinTab_(), done = {}, out = [];
  rows_(t, 8).forEach(function (r) { if (r[1] === GV.id) { done[r[2]] = 1; pool = pool.filter(function (p) { return p[0] !== r[4]; }); } });
  Object.keys(GV.prizes).forEach(function (k) {
    if (done[k] || !pool.length) return;
    var tot = pool.reduce(function (n, r) { return n + r[4]; }, 0), w = gvPick_(pool, Math.random() * tot);
    t.appendRow([new Date(), GV.id, k, w[1], w[0], w[4], tot, 'CHECK']);
    pool = pool.filter(function (p) { return p[0] !== w[0]; });
    out.push(GV.prizes[k] + ': ' + w[1]);
  });
  Logger.log(out.join('\n'));
  return out.join(', ');
}
function gvSetup() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'gvClose') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('gvClose').timeBased().at(new Date(new Date(GV.end).getTime() + 60000)).create();
  var fixed = 0;
  [[gvTab_(''), GVH], [gvTab_('t_'), GVH], [gvOrdTab_(''), GVO], [gvOrdTab_('t_'), GVO], [gvWinTab_(), ['Drawn', 'Giveaway', 'Prize', '@', 'Player ID', 'Entries', 'Out of', 'Show on page (CHECK / LIVE)']]].forEach(function (x) {
    if (x[0].getRange(1, 1).getValue() !== x[1][0]) { x[0].getRange(1, 1, 1, x[1].length).setValues([x[1]]).setFontWeight('bold'); x[0].setFrozenRows(1); fixed++; }   // a timed-out run can leave a tab without its header
  });
  Logger.log('headers fixed: ' + fixed);
  Logger.log('giveaway ready');
  return 'giveaway ready';
}
