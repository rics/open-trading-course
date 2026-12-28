import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { getCollection } from 'astro:content';
import curriculum from '../data/curriculum.json';
import { SOURCE_LOCALE } from './site.mjs';
import { sourceHash } from './hash.mjs';

export type Locale = 'pt-br' | 'en';
export type Localized = Record<Locale, string>;
export interface Lesson {
	id: string;
	core: boolean;
	title: Localized;
}
export interface Module {
	module: number;
	title: Localized;
	lessons: Lesson[];
}

export const modules = curriculum as Module[];
export const lessons = modules.flatMap((m) => m.lessons);
export const lessonById = new Map(lessons.map((l) => [l.id, l]));

/** Lessons about Brazilian rules outside the two all-Brazil modules. */
const BRAZIL_LESSONS = new Set(['00.18', '16.01', '17.03']);
export const isBrazilOnly = (id: string) => /^(18|19)\./.test(id) || BRAZIL_LESSONS.has(id);

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const localeUrl = (locale: string, path = '') =>
	`${base}/${locale}/${path ? `${path.replace(/^\/|\/$/g, '')}/` : ''}`;
export const lessonUrl = (locale: string, id: string) => localeUrl(locale, id.replace('.', '/'));

const entries = await getCollection('docs');
const written = new Map(entries.filter((e) => e.data.lesson).map((e) => [e.id, e]));

const entryId = (locale: string, id: string) => `${locale}/${id.replace('.', '/')}`;
/** The lesson's content entry in this locale, if it has been written. */
export const lessonEntry = (locale: string, id: string) => written.get(entryId(locale, id));
/** The quiz and practice page that closes a module, if it has been written. */
export const moduleReview = (locale: string, module: number) => {
	const path = `${String(module).padStart(2, '0')}/review`;
	return entries.some((e) => e.id === `${locale}/${path}`) ? localeUrl(locale, path) : undefined;
};
/** True if the lesson has a page: its own, or the source-language fallback. */
export const hasPage = (locale: string, id: string) =>
	written.has(entryId(locale, id)) || written.has(entryId(SOURCE_LOCALE, id));

/** True when the Portuguese source changed after this translation was made. */
export function isOutdated(locale: string, id: string): boolean {
	if (locale === SOURCE_LOCALE) return false;
	const file = join(process.cwd(), 'src/content/docs', `${entryId(SOURCE_LOCALE, id)}.mdx`);
	const stamp = lessonEntry(locale, id)?.data.sourceHash;
	return Boolean(stamp) && existsSync(file) && sourceHash(readFileSync(file, 'utf8')) !== stamp;
}

export const formatDate = (date: Date, lang: string) =>
	date.toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
