/* Shared helpers. Everything lives on one global object, K. */
const K = { courses: [], views: {}, labs: {} };
K.$ = (s, r = document) => r.querySelector(s);
K.$$ = (s, r = document) => [...r.querySelectorAll(s)];
K.esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
/* tiny inline markup used in lesson text: `code`, **bold** and *emphasis* */
K.md = s => K.esc(s).split(/`([^`]+)`/).map((x, i) => i % 2 ? `<code>${x}</code>` : x.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\*([^*\s][^*]*)\*/g, '<em>$1</em>')).join('');
K.paras = s => s.split(' // ').map(p => `<p>${K.md(p)}</p>`).join('');
K.pad = n => String(n).padStart(2, '0');
K.chapters = () => K.courses.flatMap(c => c.chapters);
K.chapter = n => K.chapters().find(c => c.n === +n);
K.courseOf = n => K.courses[Math.floor((n - 1) / 10)];
K.calm = () => K.store.get('motion') === 'off' || matchMedia('(prefers-reduced-motion:reduce)').matches;
K.say = t => { const e = K.$('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(K.say.t); K.say.t = setTimeout(() => e.classList.remove('on'), 2200); };
K.copy = async t => { try { await navigator.clipboard.writeText(t); K.say('Copied'); } catch { K.say('Copy was blocked. Select the text instead.'); } };
K.shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const I = (d, x = '') => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true" ${x}><path d="${d}"/></svg>`;
K.ico = {
  menu: I('M4 7h16M4 12h16M4 17h16'), search: I('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5'), close: I('M6 6l12 12M18 6L6 18'),
  mark: I('M6 4h12v17l-6-5-6 5z'), next: I('M5 12h14M13 6l6 6-6 6'), prev: I('M19 12H5M11 6l-6 6 6 6'),
  sun: I('M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2'), moon: I('M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z'),
  play: I('M8 5l11 7-11 7z'), pause: I('M8 5v14M16 5v14'), replay: I('M4 12a8 8 0 1 0 3-6M4 4v4h4'), check: I('M5 12l5 5 9-11')
};
/* one set of line icons, 24 x 24, same stroke */
K.line = Object.fromEntries(Object.entries({
  caesar: 'M20 11a8 8 0 0 0-14.5-4L3 9M3 4v5h5M4 13a8 8 0 0 0 14.5 4L21 15M21 20v-5h-5', vigenere: 'M4 5h16v14H4zM4 10h16M10 5v14', xor: 'M9 5a7 7 0 1 0 0 14A7 7 0 0 0 9 5zM15 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14z', binary: 'M7.5 4a2.500 3.500 0 1 0 0 7 2.500 3.500 0 0 0 0-7zM15 4h2v7M5.500 13h2v7M16.500 13a2.500 3.500 0 1 0 0 7 2.500 3.500 0 0 0 0-7z',
  aes: 'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3', rsa: 'M8 11a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM11 12l8-8M16 7l3 3', hash: 'M5 9h14M5 15h14M10 4L8 20M16 4l-2 16', signature: 'M14 4l6 6L9 21H3v-6zM12 6l6 6', https: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4', dh: 'M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4',
  blockchain: 'M12 3l8 4.5v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9', password: 'M4 7h16v10H4zM8 12h.01M12 12h.01M16 12h.01', quantum: 'M12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2zM5 5c3-3 17 11 14 14S2 8 5 5zM19 5C16 2 2 16 5 19S22 8 19 5z',
  puzzle: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.3-1 .8-1 1.700M12 17h.01', cases: 'M4 8h16v12H4zM9 8V5h6v3M4 13h16'
}).map(([k, d]) => [k, `<span class="li">${I(d)}</span>`]));

/* folder icon, one colour for each course */
K.folder = id => { const c = ['#171b26', '#3b6fe0', '#8a56d6', '#2f9e6b', '#e08a2e', '#d4537a', '#c39a1f', '#5a6b85', '#2a9db3'][id]; return `<svg class="fold" viewBox="0 0 24 20" aria-hidden="true" style="color:${id ? c : 'var(--ink)'}"><path d="M2.500 0h5.800c.7 0 1.300.3 1.800.8L11.600 2.500h9.900A2.500 2.500 0 0 1 24 5v2H0V2.500A2.500 2.500 0 0 1 2.500 0z" fill="currentColor"/><path d="M2.500 0h5.800c.7 0 1.300.3 1.800.8L11.600 2.500h9.900A2.500 2.500 0 0 1 24 5v2H0V2.500A2.500 2.500 0 0 1 2.500 0z" fill="#000" opacity=".22"/><path d="M0 6.200h24v11.300a2.500 2.500 0 0 1-2.500 2.500h-19A2.500 2.500 0 0 1 0 17.500z" fill="currentColor"/></svg>`; };
K.short = ['', 'Foundations', 'Classical Codes', 'Modern Ciphers', 'Internet & HTTPS', 'Passwords & Privacy', 'Bitcoin & Blockchain', 'Cyber & Power Grids', 'AI & Quantum'];
K.chev = '<svg class="i chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
