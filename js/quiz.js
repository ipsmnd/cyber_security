/* Quiz player: one question at a time, instant feedback, explanations, score, retry, best score saved. */
K.quiz = (host, ch) => {
  let qs, i, right, log;
  const start = () => { qs = K.shuffle(ch.quiz).map(q => ({ q: q.q, why: q.why, a: q.a, o: K.shuffle([q.a, ...q.w]) })); i = 0; right = 0; log = []; ask(); };
  const ask = () => {
    const q = qs[i];
    host.innerHTML = `<div class="qbar"><i style="width:${i / qs.length * 100}%"></i></div><p class="count">Question ${i + 1} of ${qs.length}. Score ${right}</p><h3 tabindex="-1">${K.md(q.q)}</h3><div class="opts">${q.o.map((o, j) => `<button data-o="${j}">${K.md(o)}</button>`).join('')}</div><div class="why" aria-live="polite"></div>`;
    if (i) K.$('h3', host).focus({ preventScroll: true });
  };
  const answer = b => {
    const q = qs[i], ok = q.o[+b.dataset.o] === q.a; if (ok) right++; log.push({ q: q.q, a: q.a, ok });
    K.$$('.opts button', host).forEach((x, j) => { x.disabled = true; if (q.o[j] === q.a) x.classList.add('ok'); }); if (!ok) b.classList.add('no');
    K.$('.why', host).innerHTML = `<p><b>${ok ? 'Correct.' : 'Not this time.'}</b> ${ok ? '' : `The answer is: ${K.md(q.a)}. `}${K.md(q.why)}</p><button class="btn" data-next>${i + 1 < qs.length ? 'Next question' : 'See results'}${K.ico.next}</button>`;
    K.$('[data-next]', host).focus({ preventScroll: true });
  };
  const end = () => {
    K.progress.setScore(ch.n, right, qs.length); const s = K.progress.score(ch.n), p = right / qs.length;
    host.innerHTML = `<p class="count">Final result</p><h3 class="bigscore">${right} of ${qs.length}</h3><p>${p === 1 ? 'Every answer right.' : p >= .6 ? 'A pass. Look over the ones you missed.' : 'Read the explanation section again, then retry.'} Best score so far: ${s.best} of ${s.total}, after ${s.tries} ${s.tries === 1 ? 'try' : 'tries'}.</p><ul class="log">${log.map(l => `<li class="${l.ok ? 'ok' : 'no'}"><span>${l.ok ? 'Right' : 'Missed'}</span><div>${K.md(l.q)}<br><b>${K.md(l.a)}</b></div></li>`).join('')}</ul><button class="btn" data-retry>${K.ico.replay}Retry the quiz</button>`;
  };
  host.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.o) answer(b); else if ('next' in b.dataset) { i++; i < qs.length ? ask() : end(); } else if ('retry' in b.dataset) start(); };
  start();
};
