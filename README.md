# How Secrets Are Kept
An interactive course by MND Academy: 8 courses, 80 chapters, 13 labs, 10 puzzles, 8 real cases, 400 quiz questions.

**Open it:** double-click `index.html`. **Put it on Vercel:** upload this folder as a static project. There is no build command and no backend.

| Folder | What it holds |
|---|---|
| `content/` | The lesson text, one file for each course |
| `data/` | The same lessons as JSON, made from `content/` |
| `js/` | Pages, diagrams, labs, quizzes, search, progress |
| `css/` | Styles, animations, phone and tablet layout. `retro.css` is the retro-technical look |

**To edit a lesson:** change it in `content/`, then run `node build.mjs`. The script reports any chapter that is incomplete.

Line codes in `content/`: `@` chapter, `I` introduction, `O` objectives, `S` section, `H` history, `C` and `:` code, `P` demonstration, `A` uses, `T` term, `K` knowledge check, `Q` quiz (question, right answer, three wrong answers, explanation), `X` exercise, `M` summary, `Y` takeaways, `R` reading, `N` diagram object, `G` diagram step.

Puzzles are in `js/puzzles.js` and real cases in `js/cases.js`.

The site name appears in `index.html`, `js/app.js`, `js/navigation.js` and `js/settings.js`.

`css/professional.css` holds the default look. Retro-technical and Classic book are in Settings, under Design style.
