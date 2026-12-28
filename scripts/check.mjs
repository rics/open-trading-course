/** Course rules that the build does not enforce. Exits with an error if any is broken. */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { LOCALES, SOURCE_LOCALE, files, json, lessons, readLesson, root, translationState } from './lib.mjs';

const errors = [];
const warnings = [];
const byId = new Map(lessons.map((l) => [l.id, l]));
const NEEDS_REVIEW_DATE = (id) => /^(16|17|18|19)\./.test(id) || ['00.18', '01.19'].includes(id);

for (const [locale, id] of files) {
	const at = `${locale} ${id}`;
	const lesson = byId.get(id);
	const f = readLesson(locale, id);
	if (!lesson) { errors.push(`${at}: not in curriculum.json`); continue; }
	if (f.field('lesson') !== id) errors.push(`${at}: "lesson" must be ${id}`);
	if (f.field('title') !== lesson.title[locale]) errors.push(`${at}: title differs from curriculum.json ("${lesson.title[locale]}")`);
	for (const name of ['question', 'description', 'level', 'minutes']) if (!f.field(name)) errors.push(`${at}: missing "${name}"`);
	for (const p of f.field('prerequisites')?.match(/\d{2}\.\d{2}/g) ?? []) if (!byId.has(p)) errors.push(`${at}: unknown prerequisite ${p}`);
	for (const block of ['<Mistake>', '<Exercise>']) if (!f.body.includes(block)) errors.push(`${at}: missing ${block}`);
	if (NEEDS_REVIEW_DATE(id) && !f.field('reviewed')) errors.push(`${at}: needs a "reviewed" date`);
	if (id.startsWith('19.') && !f.body.includes('<Sources>')) errors.push(`${at}: needs <Sources>`);
	if (/\u2014/.test(f.body)) warnings.push(`${at}: has an em dash`);
	if (locale === SOURCE_LOCALE) {
		for (const o of LOCALES.filter((l) => l !== SOURCE_LOCALE)) if (translationState(o, id) !== 'ok') warnings.push(`${o} ${id}: translation ${translationState(o, id)}`);
	} else if (!readLesson(SOURCE_LOCALE, id)) errors.push(`${at}: translation without a ${SOURCE_LOCALE} source`);
}

const scenes = join(root, 'src/scenes');
for (const d of readdirSync(scenes, { withFileTypes: true }).filter((e) => e.isDirectory())) {
	const keys = LOCALES.map((l) => {
		const file = join(scenes, d.name, `${l}.json`);
		if (!existsSync(file)) { errors.push(`scene ${d.name}: missing ${l}.json`); return ''; }
		return Object.keys(JSON.parse(readFileSync(file, 'utf8'))).sort().join();
	});
	if (new Set(keys).size > 1) errors.push(`scene ${d.name}: languages have different keys`);
}
for (const g of json('src/data/glossary.json')) {
	for (const l of LOCALES) if (!g[l]?.term || !g[l]?.definition) errors.push(`glossary ${g.id}: incomplete in ${l}`);
	for (const id of g.lessons) if (!byId.has(id)) errors.push(`glossary ${g.id}: unknown lesson ${id}`);
}

// Internal links, when the site has been built.
const dist = join(root, 'dist');
if (existsSync(dist)) {
	const base = '/open-trading-course/';
	const broken = new Map();
	for (const file of readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.html'))) {
		for (const [, href] of readFileSync(join(dist, file), 'utf8').matchAll(/\shref="(\/[^"#?]*)/g)) {
			const target = join(dist, href.startsWith(base) ? href.slice(base.length) : `../${href}`);
			if (!existsSync(href.endsWith('/') ? join(target, 'index.html') : target)) broken.set(href, file);
		}
	}
	for (const [href, file] of broken) errors.push(`broken link ${href} (in ${file})`);
} else warnings.push('dist/ not found: internal links were not checked. Run the build first.');

for (const w of warnings) console.log(`warning  ${w}`);
for (const e of errors) console.log(`error    ${e}`);
console.log(`${files.length} lesson files, ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
