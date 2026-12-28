// Turns content/c1.txt ... c8.txt into data/course-N.js (JSON lesson data). Run: node build.mjs
import fs from 'fs';
const list = s => s.split(' ; ').map(x => x.trim()).filter(Boolean), bar = s => s.split(/\s\|(?=\s)/).map(x => x.trim()), err = [];
const act = s => { s = s.trim(); const m = s.match(/^(\w)([>#*!])(\w)(?:=(.*))?$/); return m ? { f: m[1], t: m[3], k: { '>': 'open', '#': 'lock', '*': 'key', '!': 'bad' }[m[2]], l: m[4] || '' } : /^\w$/.test(s) ? { f: s } : (err.push('action ' + s), null); };
// commas separate actions only when followed by "x>", "x#", "x*", "x!" or a lone letter
const acts = s => s.split(/,\s*(?=\w[>#*!]\w|\w\s*(?:,|$))/).map(act).filter(Boolean);
for (let id = 1; id <= 8; id++) {
  const c = { id, chapters: [] }; let k = null;
  for (const line of fs.readFileSync(new URL(`content/c${id}.txt`, import.meta.url), 'utf8').split('\n')) {
    if (!line.trim()) continue; const m = line.match(/^(OB|PR|OUT|[#@A-Z:])(?: (.*))?$/); if (!m) { err.push(`c${id}: ${line.slice(0, 60)}`); continue; }
    const [, t, r = ''] = m, b = bar(r);
    if (t === '#') { c.title = b[1]; c.level = b[2]; } else if (t === '@') { k = { n: +b[0], title: b[1], desc: b[2], keys: b[3], lab: b[4] || null, related: b[5].split(',').map(Number), sections: [], history: [], terms: [], check: [], quiz: [], practice: [], scene: { n: [], s: [] } }; if (k.lab) k.lab = k.lab.trim(); c.chapters.push(k); }
    else if (!k) { if (t === 'D') c.desc = r; else c[{ OB: 'objectives', PR: 'prereq', OUT: 'outcomes' }[t]] = list(r); }
    else if (t === 'I') k.intro = r; else if (t === 'O') k.obj = list(r); else if (t === 'S') k.sections.push({ h: b[0], t: b.slice(1).join(' | ') }); else if (t === 'H') k.history.push({ y: b[0], t: b[1] });
    else if (t === 'C') k.code = { h: r, t: '' }; else if (t === ':') k.code.t += (k.code.t ? '\n' : '') + r; else if (t === 'P') k.demo = { h: b[0], s: list(b[1]) }; else if (t === 'A') k.apps = list(r);
    else if (t === 'T') { const i = r.indexOf(' = '); k.terms.push({ t: r.slice(0, i), d: r.slice(i + 3) }); } else if (t === 'K') k.check.push({ q: b[0], a: b[1] });
    else if (t === 'Q') { if (b.length !== 6 || new Set(b.slice(1, 5)).size !== 4) err.push(`quiz ${k.n}: ${r.slice(0, 50)} (${b.length})`); k.quiz.push({ q: b[0], a: b[1], w: b.slice(2, 5), why: b[5] }); }
    else if (t === 'X') k.practice.push({ q: b[0], a: b[1] }); else if (t === 'M') k.summary = r; else if (t === 'Y') k.take = list(r); else if (t === 'R') k.reading = list(r);
    else if (t === 'N') { const w = b[0].match(/^(\w) (\w+) ([\d.]+),([\d.]+) (.+)$/); if (!w) err.push(`node ${k.n}: ${r}`); else k.scene.n.push([w[1], w[2], +w[3], +w[4], w[5], b[1]]); } else if (t === 'G') k.scene.s.push([acts(b[0]), b[1], b[2]]);
  }
  const yr = s => { const y = +(s.replace(/,/g, '').match(/\d+/) || [0])[0], v = /century/.test(s) ? (/BCE/.test(s) ? y * 100 - 50 : y * 100 - 50) : y; return /BCE/.test(s) ? -v : v; };
  for (const k of c.chapters) {
    k.history.sort((a, b) => yr(a.y) - yr(b.y)); k.words = JSON.stringify(k).split(/\s+/).length; k.mins = Math.round(k.words / 130 / 1) + 4;
    const ids = k.scene.n.map(n => n[0]); for (const s of k.scene.s) for (const a of s[0]) for (const x of [a.f, a.t]) if (x && !ids.includes(x)) err.push(`scene ${k.n}: unknown ${x}`);
    if (k.quiz.length !== 5 || k.sections.length !== 3 || k.terms.length !== 4 || k.scene.s.length < 4 || !k.code?.t || !k.demo || !k.intro || !k.summary || k.practice.length < 2 || k.check.length < 2 || !k.reading || k.history.length < 3) err.push(`chapter ${k.n} incomplete`);
    for (const r of k.related) if (!(r >= 1 && r <= 80)) err.push(`related ${k.n}`);
  }
  if (c.chapters.length !== 10) err.push(`course ${id}: ${c.chapters.length} chapters`);
  fs.writeFileSync(new URL(`data/course-${id}.js`, import.meta.url), `K.courses.push(${JSON.stringify(c, null, 1)});\n`);
}
console.log(err.length ? err.join('\n') : 'All 80 chapters complete');
