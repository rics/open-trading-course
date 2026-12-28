# Open Trading Course: how to work here

Free trading course: 473 lessons in Brazilian Portuguese (source) and English, static site on GitHub Pages.

## Starting or resuming work

1. Read `ROADMAP.md`. It says which stage we are in, what is approved and what to do next.
2. Run `npm ci` if `node_modules` is missing, then `npm run status`. It reads the files and lists progress and the next lessons.
3. Run `git status` and `git log -5`. Finish anything left half done before starting something new.

Work can stop at any moment when credits run out, so **finish, commit and push one lesson at a time**, in both languages. Never leave more than one lesson uncommitted. If a decision or a stage changes, update `ROADMAP.md` in the same commit.

## Making a lesson

1. Find its number and title in `src/data/curriculum.json`. Numbers never change after publication.
2. Read `docs/WRITING.md` and `docs/DESIGN.md`. Use 04.08 (concept), 14.04 (setup) and 19.04 (tax) as models.
3. Make the chart scene in `src/scenes/<name>/`: `scene.ts` plus `pt-br.json` and `en.json`.
4. Write `src/content/docs/pt-br/MM/LL.mdx`, then the English version. Adapt, do not translate word for word.
5. Add new terms to `src/data/glossary.json`.
6. Run `npm run stamp -- MM.LL`, `npm run build` and `npm run check`. Look at the page in light, dark and phone width.
7. Commit as `Lesson MM.LL: <title>` and push.

If you edit a Portuguese lesson, update the English one and stamp it again. An unstamped translation shows an "out of date" notice on the site.

## Rules that must not be broken

- No promise of profit or of a win rate. Every technique shows where it fails.
- Do not copy from paid courses. Credit terms that belong to an author or school.
- Laws, taxes, costs and contracts need sources, a `reviewed` date and a fresh check on official sites.
- Chart data is fictional and labelled as such, unless a licence for real data has been checked.
- The site was launched on 2026-12-28 and is open to search engines (`LAUNCHED` in `src/lib/site.mjs`).

The approved scope and production decisions are in `docs/plano-de-aulas.md`.
