import type { APIRoute } from 'astro';
import { lessonEntry, lessons, type Locale } from '../../lib/course';
import { LOCALES } from '../../lib/site.mjs';

/** Extra words the index filter matches: the title in the other languages, synonyms and tags. */
export const getStaticPaths = () => LOCALES.map((locale) => ({ params: { locale } }));

export const GET: APIRoute = ({ params }) => {
	const others = LOCALES.filter((l) => l !== params.locale) as Locale[];
	const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
	const out = Object.fromEntries(
		lessons.map((l) => {
			const own = lessonEntry(params.locale!, l.id)?.data;
			const words = [...others.map((o) => l.title[o]), ...(own?.synonyms ?? []), ...(own?.tags ?? [])];
			return [l.id, plain(words.join(' '))];
		}),
	);
	return new Response(JSON.stringify(out), { headers: { 'Content-Type': 'application/json' } });
};
