/* Saved lessons */
K.marks = {
  has: n => K.store.get('marks').includes(n),
  toggle(n) { const m = K.store.get('marks'), on = !m.includes(n); K.store.set('marks', on ? [...m, n] : m.filter(x => x !== n)); K.say(on ? 'Bookmarked' : 'Bookmark removed'); return on; },
  button: n => `<button class="mark" data-mark="${n}" aria-pressed="${K.marks.has(n)}" aria-label="Bookmark chapter ${n}">${K.ico.mark}<span>${K.marks.has(n) ? 'Bookmarked' : 'Bookmark'}</span></button>`
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-mark]'); if (!b) return;
  const n = +b.dataset.mark, on = K.marks.toggle(n);
  K.$$(`[data-mark="${n}"]`).forEach(x => { x.setAttribute('aria-pressed', on); K.$('span', x).textContent = on ? 'Bookmarked' : 'Bookmark'; });
  if (location.hash === '#bookmarks') K.route();
});
K.views.bookmarks = () => {
  const m = K.store.get('marks').map(K.chapter).filter(Boolean);
  return { title: 'Bookmarks', html: `<div class="wrap page"><h1>Bookmarks</h1>${m.length ? `<p class="lede">${m.length} saved ${m.length === 1 ? 'lesson' : 'lessons'}, kept in this browser.</p><div class="rows">${m.map(K.row).join('')}</div>` : `<p class="lede">Nothing saved yet. Press Bookmark at the top of any chapter and it will wait for you here.</p><a class="btn" href="#chapters">Browse all chapters</a>`}</div>` };
};
