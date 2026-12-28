/* Real search over titles, descriptions, keywords, lesson text and glossary terms. Ctrl+K or / opens it. */
(() => {
  let idx, hits = [], cur = 0;
  const build = () => idx = [
    ...K.chapters().map(c => ({ kind: `Chapter ${c.n}`, title: c.title, sub: c.desc, keys: c.keys, body: [c.intro, ...c.sections.map(s => s.h + ' ' + s.t), c.summary].join(' ').replace(/ \/\/ |[`*]/g, ' '), href: `#chapter-${K.pad(c.n)}` })),
    ...K.courses.map(c => ({ kind: `Course ${c.id}`, title: c.title, sub: c.desc, keys: '', body: '', href: `#course-${c.id}` })),
    ...K.glossary().map(t => ({ kind: 'Term', title: t.t, sub: t.d, keys: '', body: '', href: `#chapter-${K.pad(t.n)}` })),
    ...Object.entries(K.labs).map(([id, l]) => ({ kind: 'Lab', title: l.title, sub: l.blurb, keys: '', body: '', href: `#lab-${id}` })),
    ...K.puzzles.map((p, i) => ({ kind: 'Puzzle', title: p.t, sub: p.story, keys: 'puzzle challenge', body: '', href: `#puzzle-${i + 1}` })),
    ...K.cases.map((c, i) => ({ kind: 'Real case', title: c.t, sub: c.sub, keys: 'case incident ' + c.y, body: c.steps.map(s => s[1]).join(' '), href: `#case-${i + 1}` }))];
  const rx = w => new RegExp('(' + w.map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'ig');
  const hl = (s, w) => s.split(rx(w)).map((x, i) => i % 2 ? `<mark>${K.esc(x)}</mark>` : K.esc(x)).join('');
  K.find = q => {
    if (!idx) build(); const w = q.toLowerCase().split(/\s+/).filter(Boolean); if (!w.length) return [];
    return idx.map(e => { let s = 0; const T = e.title.toLowerCase(), D = e.sub.toLowerCase(), Y = e.keys.toLowerCase(), B = e.body.toLowerCase(); for (const x of w) { const p = (T.startsWith(x) ? 12 : 0) + (T.includes(x) ? 10 : 0) + (Y.includes(x) ? 6 : 0) + (D.includes(x) ? 4 : 0) + (B.includes(x) ? 2 : 0); if (!p) return null; s += p; } if (T === q.toLowerCase().trim()) s += 30; let sub = e.sub; if (!w.some(x => D.includes(x)) && w.some(x => B.includes(x))) { const at = B.indexOf(w.find(x => B.includes(x))); sub = '…' + e.body.slice(Math.max(0, at - 50), at + 90).trim() + '…'; } return { ...e, s, sub }; }).filter(Boolean).sort((a, b) => b.s - a.s).slice(0, 30);
  };
  const dlg = () => K.$('#search'), inp = () => K.$('#q');
  const paint = () => {
    const q = inp().value, box = K.$('#hits'), w = q.trim().toLowerCase().split(/\s+/).filter(Boolean); hits = K.find(q); cur = 0;
    if (!w.length) box.innerHTML = `<p class="hint">Try one of these</p><div class="sug">${['Caesar', 'HTTPS', 'password', 'quantum', 'private key', 'ransomware', 'entropy', 'Bitcoin'].map(s => `<button data-sug="${s}">${s}</button>`).join('')}</div>`;
    else if (!hits.length) box.innerHTML = `<p class="hint">Nothing matches “${K.esc(q)}”. Check the spelling, or try one shorter word such as “key” or “hash”.</p>`;
    else box.innerHTML = `<ul role="listbox" id="hl" aria-label="Results">${hits.map((h, i) => `<li role="option" id="h${i}" aria-selected="${!i}"><a href="${h.href}" tabindex="-1"><small>${h.kind}</small><b>${hl(h.title, w)}</b><span>${hl(h.sub, w)}</span></a></li>`).join('')}</ul>`;
    inp().setAttribute('aria-activedescendant', hits.length ? 'h0' : '');
  };
  const move = d => { if (!hits.length) return; K.$('#h' + cur).setAttribute('aria-selected', false); cur = (cur + d + hits.length) % hits.length; const e = K.$('#h' + cur); e.setAttribute('aria-selected', true); e.scrollIntoView({ block: 'nearest' }); inp().setAttribute('aria-activedescendant', 'h' + cur); };
  K.openSearch = () => { const d = dlg(); if (!d.open) d.showModal(); inp().select(); paint(); };
  K.initSearch = () => {
    inp().addEventListener('input', paint);
    dlg().addEventListener('keydown', e => { if (e.key === 'ArrowDown') { e.preventDefault(); move(1); } else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); } else if (e.key === 'Enter' && e.target === inp() && hits[cur]) { e.preventDefault(); dlg().close(); location.hash = hits[cur].href; } });
    dlg().addEventListener('click', e => { if (e.target === dlg()) return dlg().close(); const s = e.target.closest('[data-sug]'); if (s) { inp().value = s.dataset.sug; paint(); inp().focus(); } if (e.target.closest('a') || e.target.closest('[data-x]')) dlg().close(); });
    addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' || e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) { e.preventDefault(); K.openSearch(); } });
  };
})();
