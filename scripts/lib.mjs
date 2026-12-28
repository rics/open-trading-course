import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { sourceHash } from '../src/lib/hash.mjs';
import { LOCALES, SOURCE_LOCALE } from '../src/lib/site.mjs';

export { LOCALES, SOURCE_LOCALE, sourceHash };
export const root = join(import.meta.dirname, '..');
export const docs = join(root, 'src/content/docs');
export const json = (path) => JSON.parse(readFileSync(join(root, path), 'utf8'));
export const modules = json('src/data/curriculum.json');
export const lessons = modules.flatMap((m) => m.lessons.map((l) => ({ ...l, module: m.module })));
export const fileOf = (locale, id) => join(docs, locale, `${id.replace('.', '/')}.mdx`);

export function readLesson(locale, id) {
	const file = fileOf(locale, id);
	if (!existsSync(file)) return undefined;
	const text = readFileSync(file, 'utf8');
	const front = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
	const field = (name) => front.match(new RegExp(`^${name}:\\s*(.*)$`, 'm'))?.[1].trim().replace(/^"(.*)"$/, (quoted) => JSON.parse(quoted));
	return { file, text, front, field, body: text.slice(front.length + 8) };
}
/** missing | outdated | ok */
export function translationState(locale, id) {
	const t = readLesson(locale, id);
	if (!t) return 'missing';
	const source = readLesson(SOURCE_LOCALE, id);
	return source && t.field('sourceHash') === sourceHash(source.text) ? 'ok' : 'outdated';
}
/** Every lesson file on disk, as [locale, id]. */
export const files = LOCALES.flatMap((locale) =>
	readdirSync(join(docs, locale), { withFileTypes: true })
		.filter((d) => d.isDirectory())
		.flatMap((d) => readdirSync(join(docs, locale, d.name)).filter((f) => /^\d\d\.mdx$/.test(f)).map((f) => [locale, `${d.name}.${f.replace(/\.mdx$/, '')}`])),
);
