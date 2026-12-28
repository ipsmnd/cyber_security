/* Hash router, top bar, drawer. Routes are plain names (#chapter-04) so they work on any static host. */
(() => {
  const LINKS = [['chapters', 'Learn'], ['puzzles', 'Puzzles'], ['labs', 'Labs'], ['cases', 'Real cases'], ['timeline', 'Timeline'], ['glossary', 'Glossary']], MORE = [['diagrams', 'Diagrams'], ['bookmarks', 'Bookmarks'], ['progress', 'Progress'], ['preferences', 'Settings'], ['about', 'About']];
  K.route = () => {
    const h = location.hash.slice(1) || 'home', m = h.match(/^([a-z]+)(?:-(.+))?$/) || [], view = K.views[m[1]]; let v = view && view(m[2]);
    if (!v) v = { title: 'Not found', html: '<div class="wrap page"><h1>That page is not here</h1><p class="lede">The link may be old.</p><a class="btn" href="#chapters">See all chapters</a></div>' };
    K.leave && K.leave(); K.leave = null;
    const main = K.$('main'); main.className = 'v-' + (m[1] || 'none'); main.innerHTML = v.html; document.title = (v.title ? v.title + ', ' : '') + 'How Secrets Are Kept';
    K.$$('nav.top a').forEach(a => a.toggleAttribute('aria-current', a.hash === '#' + m[1]));
    v.after && v.after(); K.progress.paint(); scrollTo(0, 0); if (K.route.n++) main.focus({ preventScroll: true });
    const d = K.$('#drawer'); if (d.open) d.close();
  };
  K.route.n = 0;
  K.initNav = () => {
    K.$('nav.top').innerHTML = LINKS.map(([h, t]) => `<a href="#${h}">${t}</a>`).join('');
    const d = K.$('#drawer');
    const fill = () => { const cur = (location.hash.match(/^#chapter-(\d+)/) || [])[1]; K.$('#dlist').innerHTML = `<div class="dl">${[['home', 'Home'], ...LINKS, ...MORE].map(([h, t]) => `<a href="#${h}">${t}</a>`).join('')}</div>${K.courses.map(c => `<details${cur && K.courseOf(cur) === c ? ' open' : ''}><summary>${K.chev}${K.folder(c.id)}<span>${K.pad(c.id)}. ${K.esc(c.title)}</span></summary><ol start="${c.chapters[0].n}">${c.chapters.map(x => `<li><a href="#chapter-${K.pad(x.n)}"${x.n === +cur ? ' aria-current="page"' : ''}>${K.esc(x.title)}${K.progress.isDone(x.n) ? K.ico.check : ''}</a></li>`).join('')}</ol></details>`).join('')}`; };
    document.addEventListener('click', e => { if (e.target.closest('[data-menu]')) { fill(); d.showModal(); } if (e.target.closest('[data-search]')) K.openSearch(); if (e.target === d || e.target.closest('#drawer [data-x]') || e.target.closest('#drawer a')) d.close(); const j = e.target.closest('[data-jump]'); if (j) { const t = document.getElementById(j.dataset.jump); t && t.scrollIntoView({ behavior: K.calm() ? 'auto' : 'smooth', block: 'start' }); } });
    addEventListener('hashchange', K.route);
  };
})();
