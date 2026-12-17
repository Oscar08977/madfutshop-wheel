// MadFutShop pack stats cache (Cloudflare Worker).
// Serves totals, lists and leaderboards from memory for a few seconds, so thousands of players
// cause only a handful of requests to the Google Apps Script backend. Anything else is refused:
// pack results, tickets, pull codes and deals go straight to Google from the page.
const GAS = 'https://script.google.com/macros/s/AKfycbwW25Fz5r9Ywy0gLT3bxVHr2nO24osyCNZ5t5a-grEmX9FQ9h-SwcohUlLLR1L6gX8a/exec';
const TTL = 15000, TTL_ME = 60000, MAX = 5000;
const mem = new Map();   // key -> {t, body, p (in-flight promise)}
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, OPTIONS' };

function reply(body, status, age) {
  return new Response(body, { status, headers: Object.assign({ 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=' + age }, CORS) });
}

export default {
  async fetch(req) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
    if (req.method !== 'GET') return reply('{"ok":false}', 405, 0);
    const u = new URL(req.url), q = new URLSearchParams();
    // only these reads are cached; everything else must go to Google directly
    for (const k of ['test', 'lb', 'list', 'pid']) if (u.searchParams.has(k)) q.set(k, u.searchParams.get(k).slice(0, 30));
    for (const k of u.searchParams.keys()) if (!['test', 'lb', 'list', 'pid', '_'].includes(k)) return reply('{"ok":false,"err":"not cached"}', 400, 0);
    if (q.has('pid') && !q.has('lb')) q.delete('pid');
    const key = q.toString(), ttl = q.has('pid') ? TTL_ME : TTL, now = Date.now();
    let e = mem.get(key);
    if (e && e.body && now - e.t < ttl) return reply(e.body, 200, Math.ceil((ttl - (now - e.t)) / 1000));
    if (!e || !e.p) {
      e = e || {};
      e.p = fetch(GAS + (key ? '?' + key : ''), { redirect: 'follow' }).then(r => r.text()).then(body => {
        if (body.charAt(0) === '{' && body.indexOf('"ok":false') < 0) { e.body = body; e.t = Date.now(); }
        e.p = null; return e.body;
      }).catch(() => { e.p = null; return e.body; });
      mem.set(key, e);
      if (mem.size > MAX) mem.delete(mem.keys().next().value);
    }
    const body = await e.p;
    return body ? reply(body, 200, 5) : reply('{"ok":false}', 502, 0);
  }
};
