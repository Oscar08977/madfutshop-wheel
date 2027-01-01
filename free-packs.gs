// ================================================================ 5 Free Packs (/FreePacks, Jan 2027)
/** ?gv=fpk -> live count + my claim. ?gv=fpclaim&name= -> claims once per player and once per Discord name. Separate from the Christmas bot trades,
 *  so people who claimed those can claim this too. Every claim gets its own MFP5- code in the "Free packs" tab. Staff type YES in "Given?" when sent.
 *  Needs this line at the top of gvGet_:  if (q.gv === 'fpk' || q.gv === 'fpclaim') return fpGet_(q);
 *  To stop new claims set FP.on to false and deploy a new version. */
var FP = { on: true, n: 5, hour: 500 };
function fpTab_(tf) { return tab_('Free packs' + (tf ? ' (test)' : ''), FBH); }
function fpGet_(q) {
  var tf = q.gt ? 't_' : '', pid = cleanPid_(q.pid);
  if (q.lite) { var k = 'fp_n' + tf, v = C.get(k); if (v === null) { v = String(rows_(fpTab_(tf), 6).length); C.put(k, v, 15); } return { ok: true, on: FP.on, n: FP.n, claimed: +v }; }
  if (q.gv === 'fpclaim') { var c = fpClaim_(tf, pid, q.name, q.pk); if (!c.ok) return c; }
  var a = rows_(fpTab_(tf), 6), r = pid && a.filter(function (x) { return x[3] === pid; })[0];
  return { ok: true, on: FP.on, n: FP.n, claimed: a.length, me: r ? { code: r[0], name: r[1], packs: r[4], given: /^y/i.test(String(r[5])) } : null };
}
function fpClaim_(tf, pid, name, pk) {
  var n = gvName_(name);
  if (!pid || !/^@[a-z0-9._]{2,32}$/.test(n)) return { ok: false, err: 'name' };
  pk = String(pk || '').replace(/[^A-Za-z0-9+%, ]/g, '').slice(0, 160);
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(12000)) return { ok: false, err: 'busy' };
  try {
    var t = fpTab_(tf), all = rows_(t, 6), i, now = new Date(), hr = 0;
    for (i = 0; i < all.length; i++) if (all[i][3] === pid) return { ok: true };
    for (i = 0; i < all.length; i++) if (all[i][1] === n) return { ok: false, err: 'taken' };
    if (!FP.on) return { ok: false, err: 'off' };
    for (i = all.length - 1; i >= 0 && now - new Date(all[i][2]) < 36e5; i--) hr++;
    if (hr >= FP.hour) return { ok: false, err: 'busy' };
    t.appendRow(['MFP5-' + (tf ? 'TEST-' : '') + sig_(['fp', tf, pid, n, now.getTime()].join('|')), n, now, pid, FP.n + ' Packs' + (pk ? ': ' + pk : ''), '']);
    SpreadsheetApp.flush();
  } finally { lock.releaseLock(); }
  return { ok: true };
}
