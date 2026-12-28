/* Chapter explorer, course page and the full lesson page */
(() => {
  const { esc, md, paras, pad, ico } = K, link = n => `#chapter-${pad(n)}`;
  const state = n => K.progress.isDone(n) ? 'Completed' : K.progress.read(n) ? `${K.progress.read(n)}% read` : 'Not started';
  K.row = c => { const s = K.progress.score(c.n); return `<a class="row" href="${link(c.n)}"><b class="num">${c.n}</b><div><h3>${esc(c.title)}</h3><p>${esc(c.desc)}</p></div><small>${c.mins} min<br>${state(c.n)}${s ? `<br>Quiz ${s.best}/${s.total}` : ''}</small></a>`; };
  let F = { q: '', course: '', status: '', sort: 'n' };
  K.views.chapters = () => ({
    title: 'All chapters', html: `<div class="wrap page"><h1>All 80 chapters</h1><div class="filters">
      <label class="f" for="fq">Filter by word<input id="fq" value="${esc(F.q)}" placeholder="key, hash, Rome"></label>
      <label class="f" for="fc">Course<select id="fc"><option value="">All courses</option>${K.courses.map(c => `<option value="${c.id}">${c.id}. ${esc(c.title)}</option>`).join('')}</select></label>
      <label class="f" for="fs">Status<select id="fs"><option value="">Any</option><option value="todo">Not started</option><option value="now">In progress</option><option value="done">Completed</option><option value="mark">Bookmarked</option></select></label>
      <label class="f" for="fo">Sort by<select id="fo"><option value="n">Chapter number</option><option value="a">Title A to Z</option><option value="t">Shortest first</option><option value="p">Most read first</option></select></label></div><p id="fn" aria-live="polite"></p><div class="rows" id="fl"></div></div>`,
    after() {
      const ids = { fq: 'q', fc: 'course', fs: 'status', fo: 'sort' }; for (const i in ids) K.$('#' + i).value = F[ids[i]];
      const paint = () => { for (const i in ids) F[ids[i]] = K.$('#' + i).value; const w = F.q.toLowerCase().trim(); let l = K.chapters().filter(c => (!w || (c.title + c.desc + c.keys + c.terms.map(t => t.t).join()).toLowerCase().includes(w)) && (!F.course || Math.ceil(c.n / 10) === +F.course) && (!F.status || { todo: !K.progress.read(c.n), now: K.progress.read(c.n) && !K.progress.isDone(c.n), done: K.progress.isDone(c.n), mark: K.marks.has(c.n) }[F.status])); l.sort({ n: (a, b) => a.n - b.n, a: (a, b) => a.title.localeCompare(b.title), t: (a, b) => a.mins - b.mins, p: (a, b) => K.progress.read(b.n) - K.progress.read(a.n) || a.n - b.n }[F.sort]); K.$('#fn').textContent = `${l.length} ${l.length === 1 ? 'chapter' : 'chapters'}`; K.$('#fl').innerHTML = l.map(K.row).join('') || '<p>No chapter matches these filters. Clear one to see more.</p>'; };
      K.$('.filters').addEventListener('input', paint); paint();
    }
  });
  K.views.course = id => {
    const c = K.courses[id - 1]; if (!c) return null; const p = K.progress.course(c), ul = a => `<ul>${a.map(x => `<li>${md(x)}</li>`).join('')}</ul>`, go = c.chapters.find(x => !K.progress.isDone(x.n)) || c.chapters[0];
    return { title: c.title, html: `<section class="band lin l${c.id}"><div class="wrap"><div class="slip"><nav class="crumb" aria-label="Breadcrumb"><a href="#home">Home</a><span>Course ${c.id}</span></nav><h1>${esc(c.title)}</h1><p>${esc(c.desc)}</p><p class="meta"><span>${c.level}</span><span>About ${(c.chapters.reduce((s, x) => s + x.mins, 0) / 60).toFixed(1)} hours</span><span>10 chapters</span><span>${p}% complete</span></p><div class="bar" role="progressbar" aria-label="Course progress" aria-valuenow="${p}"><i style="width:${p}%"></i></div><div class="go"><a class="btn" href="${link(go.n)}">${p === 0 ? 'Start' : p === 100 ? 'Read again' : 'Continue'} chapter ${go.n}</a>${p === 100 ? `<a class="btn ghost" href="#certificate-${c.id}">Get certificate</a>` : ''}</div></div></div></section>
      <div class="wrap page"><div class="cols three"><section><h2>Objectives</h2>${ul(c.objectives)}</section><section><h2>Before you start</h2>${ul(c.prereq)}</section><section><h2>You will be able to</h2>${ul(c.outcomes)}</section></div><h2>Chapters</h2><div class="rows">${c.chapters.map(K.row).join('')}</div></div>` };
  };
  const secs = [['scene', 'Animated diagram'], ['intro', 'Introduction'], ['explain', 'Explanation'], ['history', 'History'], ['example', 'Technical example'], ['demo', 'Practical demonstration'], ['apps', 'Real-world uses'], ['terms', 'Terms'], ['check', 'Knowledge check'], ['quiz', 'Quiz'], ['practice', 'Practice'], ['summary', 'Summary'], ['reading', 'Related reading']];
  K.views.chapter = id => {
    const n = parseInt(id, 10), c = K.chapter(n); if (!c) return null; const k = K.courseOf(n), P = K.chapter(n - 1), N = K.chapter(n + 1), done = K.progress.isDone(n);
    const tree = `<aside class="tree"><p>${K.folder(0)}<b>Course</b><span>80 chapters</span></p><div>${K.courses.map(z => { const d = z.chapters.filter(x => K.progress.isDone(x.n)).length; return `<details${z === k ? ' open' : ''}><summary title="${esc(z.title)}">${K.chev}${K.folder(z.id)}<span>${pad(z.id)}. ${esc(K.short[z.id])}</span><small>${d}/10</small></summary><ol>${z.chapters.map(x => `<li><a href="${link(x.n)}"${x.n === n ? ' aria-current="page"' : ''}><b>${x.n}</b><span>${esc(x.title)}</span>${K.progress.isDone(x.n) ? ico.check : ''}</a></li>`).join('')}</ol></details>`; }).join('')}</div><a class="tp" href="#progress">Progress<b>${K.progress.count()} / 80</b></a></aside>`;
    const TABS = [['scene', 'Diagram'], ['read', 'Lesson'], ['do', 'Practice'], ['quiz', 'Quiz']];
    const head = `<header class="lh"><i class="lin l${k.id}"></i><div class="lt"><nav class="crumb" aria-label="Breadcrumb"><a href="#home">Home</a><a href="#course-${k.id}">${esc(k.title)}</a><span>Chapter ${(n - 1) % 10 + 1} of 10</span></nav><h1>${esc(c.title)}</h1><p>${esc(c.desc)}</p></div><div class="lm">${K.marks.button(n)}<button class="mark" data-done aria-pressed="${done}">${ico.check}<span>${done ? 'Completed' : 'Mark as completed'}</span></button></div><div class="tabs" role="tablist" aria-label="Parts of this chapter">${TABS.map((t, i) => `<button role="tab" id="t-${t[0]}" data-tab="${t[0]}" aria-controls="p-${t[0]}" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${t[1]}</button>`).join('')}<p class="meta"><span>${c.mins} min</span><span>${k.level}</span></p></div></header>`;
    const S = (i, body) => `<section id="${i}"><h2>${secs.find(s => s[0] === i)[1]}</h2>${body}</section>`;
    const foot = `<nav class="pn" aria-label="Chapters">${P ? `<a href="${link(n - 1)}">${ico.prev}<span><small>Previous</small>${esc(P.title)}</span></a>` : '<span></span>'}${N ? `<a href="${link(n + 1)}"><span><small>Next</small>${esc(N.title)}</span>${ico.next}</a>` : ''}</nav>`;
    const to = (t, s) => `<button class="btn full" data-tab="${t}">${s}${ico.next}</button>`, inRead = secs.filter(s => 'intro explain history example apps terms summary reading'.includes(s[0]));
    const html = `<div class="lesson">${tree}<div class="lmain">${head}<div class="readbar"><i></i></div>
    <div class="pane" id="p-scene" role="tabpanel" aria-labelledby="t-scene"><div id="sc" class="desk"></div></div>
    <div class="pane" id="p-read" role="tabpanel" aria-labelledby="t-read" hidden><div class="read"><article>
      ${S('intro', `<div class="first">${paras(c.intro)}</div><h3>What you will learn</h3><ul class="ticks">${c.obj.map(o => `<li>${md(o)}</li>`).join('')}</ul>`)}
      ${S('explain', c.sections.map(s => `<h3>${esc(s.h)}</h3>${paras(s.t)}`).join(''))}
      ${S('history', `<div class="tl" role="group" aria-label="Interactive timeline"><div class="years">${c.history.map((h, i) => `<button data-h="${i}" aria-pressed="${!i}">${esc(h.y)}</button>`).join('')}</div><p aria-live="polite">${md(c.history[0].t)}</p></div>`)}
      ${S('example', `<h3>${esc(c.code.h)}</h3><div class="code"><button class="btn ghost small" data-cc>Copy</button><pre tabindex="0"><code>${esc(c.code.t)}</code></pre></div>`)}
      ${S('apps', `<ul>${c.apps.map(a => `<li>${md(a)}</li>`).join('')}</ul>`)}
      ${S('terms', `<dl>${c.terms.map(t => `<div><dt>${esc(t.t)}</dt><dd>${md(t.d)}</dd></div>`).join('')}</dl>`)}
      ${S('summary', `${paras(c.summary)}<h3>Key takeaways</h3><ul class="ticks">${c.take.map(t => `<li>${md(t)}</li>`).join('')}</ul>`)}
      ${S('reading', `<ul>${c.reading.map(r => `<li>${md(r)}</li>`).join('')}</ul><h3>Related chapters</h3><p class="rel">${c.related.map(r => `<a href="${link(r)}">${r}. ${esc(K.chapter(r).title)}</a>`).join('')}</p>`)}
      ${to('do', 'Go to practice')}${foot}</article><aside class="toc"><p>In this lesson</p>${inRead.map(s => `<button data-jump="${s[0]}">${s[1]}</button>`).join('')}</aside></div></div>
    <div class="pane" id="p-do" role="tabpanel" aria-labelledby="t-do" hidden><article>
      ${S('demo', `<h3>${esc(c.demo.h)}</h3><ol class="steps">${c.demo.s.map(s => `<li>${md(s)}</li>`).join('')}</ol>${c.lab ? `<div class="lab"><h3>${K.labs[c.lab].title}</h3><div id="clab"></div></div>` : ''}`)}
      ${S('practice', `<ol class="steps">${c.practice.map(x => `<li>${md(x.q)}<details><summary>Show a worked answer</summary><p>${md(x.a)}</p></details></li>`).join('')}</ol>`)}
      ${S('check', c.check.map(q => `<details><summary>${md(q.q)}</summary><p>${md(q.a)}</p></details>`).join(''))}
      ${to('quiz', 'Take the quiz')}${foot}</article></div>
    <div class="pane" id="p-quiz" role="tabpanel" aria-labelledby="t-quiz" hidden><article><section id="quiz"><h2>Quiz</h2><div class="quiz" id="qz"></div></section>
      <button class="btn full" data-done aria-pressed="${done}">${ico.check}<span>${done ? 'Completed' : 'Mark as completed'}</span></button>${foot}</article></div>
    </div></div>`;
    return { title: c.title, html, after() {
      K.progress.visit(n); let offKeys = () => {};
      const tab = t => { K.$$('.pane').forEach(p => { p.hidden = p.id !== 'p-' + t; if (!p.hidden) p.scrollTop = 0; }); K.$$('.tabs [data-tab]').forEach(b => { const on = b.dataset.tab === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; }); if (scrollY > 0) scrollTo(0, 0); onS(); }; K.scene(K.$('#sc'), c.scene, { label: c.title, goals: c.obj, off: f => offKeys = f, finish: () => tab('read') }); K.quiz(K.$('#qz'), c); if (c.lab) K.labs[c.lab].run(K.$('#clab'));
      const now = K.$('.tree [aria-current]'), tb = K.$('.tree>div'); if (now && now.offsetParent) tb.scrollTop += now.getBoundingClientRect().top - tb.getBoundingClientRect().top - tb.clientHeight / 2;
      const main = K.$('main').firstElementChild.parentNode, art = K.$('article');
      const click = e => { const h = e.target.closest('[data-h]'); if (h) { K.$$('[data-h]', art).forEach(x => x.setAttribute('aria-pressed', x === h)); K.$('.tl p', art).innerHTML = md(c.history[+h.dataset.h].t); } if (e.target.closest('[data-cc]')) K.copy(c.code.t); const tb2 = e.target.closest('[data-tab]'); if (tb2) { tab(tb2.dataset.tab); K.$('#t-' + tb2.dataset.tab).focus({ preventScroll: true }); } if (e.target.closest('[data-done]')) { const on = K.progress.toggle(n); K.$$('[data-done]').forEach(x => { x.setAttribute('aria-pressed', on); K.$('span', x).textContent = on ? 'Completed' : 'Mark as completed'; }); K.say(on ? (K.progress.course(k) === 100 ? `Course ${k.id} finished. Your certificate is ready.` : `Chapter ${n} completed`) : 'Marked as not completed'); } };
      main.addEventListener('click', click);
      /* the reading pane scrolls inside the screen on a computer; on a phone the whole page scrolls */
      const pane = K.$('#p-read'), toc = K.$$('.toc button'), S = inRead.map(s => document.getElementById(s[0])), bar = K.$('.readbar i'); let q = 0;
      function onS() { if (q) return; q = requestAnimationFrame(() => { q = 0; if (!pane.isConnected) return; if (pane.hidden) { bar.style.width = 0; return; } const inner = pane.scrollHeight > pane.clientHeight + 4, max = inner ? pane.scrollHeight - pane.clientHeight : document.documentElement.scrollHeight - innerHeight, at = inner ? pane.scrollTop : scrollY, p = max > 0 ? Math.round(at / max * 100) : 100; bar.style.width = p + '%'; K.progress.setRead(n, Math.max(5, Math.min(99, p))); const top = inner ? pane.getBoundingClientRect().top + 90 : 160; let a = 0; S.forEach((s, i) => { if (s.getBoundingClientRect().top < top) a = i; }); toc.forEach((b, i) => b.classList.toggle('on', i === a)); }); }
      const arrows = e => { if (!e.target.matches('[role=tab]') || !/Arrow(Left|Right)/.test(e.key)) return; e.preventDefault(); e.stopPropagation(); const T = K.$$('.tabs [data-tab]'), t = T[(T.indexOf(e.target) + (e.key === 'ArrowRight' ? 1 : T.length - 1)) % T.length]; tab(t.dataset.tab); t.focus(); };
      K.$('.tabs').addEventListener('keydown', arrows); pane.addEventListener('scroll', onS, { passive: true }); addEventListener('scroll', onS, { passive: true });
      K.leave = () => { offKeys(); removeEventListener('scroll', onS); main.removeEventListener('click', click); };
    } };
  };
})();
