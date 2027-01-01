# MadFutShop bundle builder: python3 build.py build  (writes mf.js + on-demand pieces), python3 build.py check
import sys
MODS=['lazy.js','wheel.js','chat.js','checkout.js','menu.js','hero.js','sbc.js','packsback.js','heal.js','reveal.js','minicart.js','pagezoom.js','prodlinks.js','polish.js','nyover.js','onecolour.js']
CHUNKS={'mfcodes.js':['stats.js','votes.js','codesdeal.js','packart.js','codesfaq.js'],'mfpages.js':['aboutpg.js'],'mfgal.js':['galcss.js','gallery.js'],'mfgive.js':['untrade.js'],'mffree.js':['freepacks.js']}
PRE = r"""/* Scroll-friendly timers: the modules' repeating checks skip their turn while the visitor is scrolling or swiping
   (and while the tab is hidden), then carry on as soon as it stops. On phones those checks measured the page in the
   middle of scrolling, which made scrolling stutter. Page-transition timing is left alone. */
(function () {
  if (window.__mfSI) return;
  var last = 0, mark = function () { last = Date.now(); };
  addEventListener('scroll', mark, { passive: true, capture: true });
  addEventListener('touchmove', mark, { passive: true });
  addEventListener('wheel', mark, { passive: true });
  var si = window.setInterval.bind(window);
  window.__mfSI = function (fn, ms) {
    if (typeof fn !== 'function') return si.apply(window, arguments);
    var a = [].slice.call(arguments, 2);
    return si(function () { if (document.hidden || Date.now() - last < 220) return; fn.apply(this, a); }, ms);
  };
})();
/* Wait for Ecwid: Instant Site builds the page on its server, then its own script "hydrates" it in the browser.
   This bundle runs before that script, so any section a module changed early no longer matched what Ecwid expected,
   and Ecwid "repaired" it (the cause of rows going blank now and then). Modules that change Ecwid's sections now
   start only once Ecwid has mounted the page (usually a fraction of a second; at most 4 seconds). */
(function () {
  if (window.__mfRun) return;
  var q = [], done = false, t0 = Date.now();
  function ready() { var r = document.getElementById('ec-instantsite-website'); return !r || !!r.__vue_app__; }
  function run(name, fn) { try { fn(); } catch (e) { if (window.console) console.error('mf ' + name, e); } }
  function flush() { if (done) return; done = true; window.__mfReadyAt = Date.now() - t0; q.splice(0).forEach(function (x) { run(x[0], x[1]); }); window.__mfFlushAt = Date.now(); }
  window.__mfRun = function (name, fn) { if (done) run(name, fn); else q.push([name, fn]); };
  (function wait() { if (ready() || Date.now() - t0 > 4000) flush(); else setTimeout(wait, 15); })();
})();
"""
NOPAUSE = ('pagezoom.js',)
UNGATED = ('pagezoom.js','lazy.js','onecolour.js')
def wrap(m,get):
    body=get(m) if m in NOPAUSE else '(function (setInterval) {\n%s\n})(window.__mfSI || setInterval);'%get(m)
    if m not in UNGATED: body='(window.__mfRun || function (n, f) { f(); })(%s, function () {\n%s\n});'%(repr(m),body)
    return '/* ==== %s ==== */\ntry {\n%s\n} catch (e) { if (window.console) console.error("mf %s", e); }'%(m,body,m)
def chunk(name,get):
    return '/* MadFutShop on-demand piece %s: %s (loaded by lazy.js) */\n'%(name,', '.join(CHUNKS[name]))+'\n'.join(wrap(m,get) for m in CHUNKS[name])+'\n'
def build(get):
    out=['/* MadFutShop bundle: wheel, chat, checkout, votes, menu, hero, sbc, stats */', PRE]
    for i,m in enumerate(MODS):
        if i: out.append('' if m not in ('stats.js','packsback.js','heal.js','reveal.js','minicart.js','pagezoom.js') else None)
        out.append(wrap(m,get))
    return '\n'.join(x for x in out if x is not None)+'\n'
if __name__=='__main__':
    import subprocess
    if sys.argv[1]=='check':
        g=lambda m: subprocess.run(['git','show','HEAD:'+m],capture_output=True,text=True).stdout
        b=build(g); h=subprocess.run(['git','show','HEAD:mf.js'],capture_output=True,text=True).stdout
        for c in CHUNKS:
            hc=subprocess.run(['git','show','HEAD:'+c],capture_output=True,text=True).stdout
            if chunk(c,g)!=hc: print(c,'DIFF')
        print('identical' if b==h else 'DIFF'); 
        if b!=h:
            import difflib; print(''.join(list(difflib.unified_diff(h.splitlines(1),b.splitlines(1)))[:40]))
    else:
        rd=lambda m: open(m).read()
        open('mf.js','w').write(build(rd))
        for c in CHUNKS: open(c,'w').write(chunk(c,rd))
