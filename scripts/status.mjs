/** Shows what is written, what is outdated and which lesson comes next. The files are the only source. */
import { LOCALES, SOURCE_LOCALE, lessons, modules, readLesson, translationState } from './lib.mjs';

const others = LOCALES.filter((l) => l !== SOURCE_LOCALE);
const written = (l) => Boolean(readLesson(SOURCE_LOCALE, l.id));
const complete = (l) => written(l) && others.every((o) => translationState(o, l.id) === 'ok');
const count = (list) => `${list.filter(complete).length}/${list.length}`;

console.log(`Lessons complete in every language: ${count(lessons)}   core: ${count(lessons.filter((l) => l.core))}\n`);
for (const m of modules) {
	console.log(`${String(m.module).padStart(2, '0')}  ${count(m.lessons).padStart(6)}  core ${count(m.lessons.filter((l) => l.core)).padStart(6)}  ${m.title.en}`);
}
const todo = lessons.flatMap((l) =>
	written(l) ? others.filter((o) => translationState(o, l.id) !== 'ok').map((o) => `${l.id} ${o}: ${translationState(o, l.id)}`) : [],
);
if (todo.length) console.log(`\nTranslations to finish first:\n  ${todo.join('\n  ')}`);
const next = [...lessons.filter((l) => l.core), ...lessons.filter((l) => !l.core)].filter((l) => !written(l)).slice(0, 5);
console.log(`\nNext lessons:\n  ${next.map((l) => `${l.id} ${l.title[SOURCE_LOCALE]}`).join('\n  ')}`);
