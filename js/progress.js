/* Learning tracker: completed chapters, quiz scores, last chapter, reading position, preferences. */
(() => {
  const KEY = 'mnd-secrets-v1';
  const blank = () => ({ done: {}, quiz: {}, marks: [], last: null, read: {}, theme: 'auto', size: 'm', motion: 'on', style: 'pro', name: '', puz: {}, cases: {} });
  let mem = blank();
  try { mem = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch {} };
  K.store = { get: k => mem[k], set: (k, v) => { mem[k] = v; save(); }, clear() { const { theme, size, motion, style } = mem; mem = Object.assign(blank(), { theme, size, motion, style }); save(); } };
  K.progress = {
    isDone: n => !!mem.done[n],
    toggle(n, on = !mem.done[n]) { if (on) mem.done[n] = Date.now(); else delete mem.done[n]; save(); K.progress.paint(); return on; },
    score: n => mem.quiz[n],
    setScore(n, right, total) { const old = mem.quiz[n]; mem.quiz[n] = { best: Math.max(right, old ? old.best : 0), last: right, total, tries: (old ? old.tries : 0) + 1 }; save(); },
    visit(n) { mem.last = n; save(); },
    setRead(n, p) { if (p > (mem.read[n] || 0)) { mem.read[n] = p; save(); } },
    read: n => mem.done[n] ? 100 : (mem.read[n] || 0),
    course: c => Math.round(c.chapters.filter(x => mem.done[x.n]).length / c.chapters.length * 100),
    count: () => Object.keys(mem.done).length,
    total: () => Math.round(Object.keys(mem.done).length / 80 * 100),
    paint() { const p = K.progress.total(), e = K.$('#overall'); if (e) { e.style.setProperty('--p', p + '%'); e.setAttribute('aria-valuenow', p); K.$('#overall-n').textContent = `${K.progress.count()} of 80`; } }
  };
})();
