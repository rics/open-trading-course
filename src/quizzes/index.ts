import type { Locale } from '../lib/course';

export interface QuizSet {
	title: string;
	ask?: string;
	options?: string[];
	items: { q: string; options?: string[]; answer: number; why: string }[];
}
const sets = import.meta.glob<{ default: QuizSet }>('./*/*.json', { eager: true });

export function quizFor(name: string, locale: Locale): QuizSet {
	const set = sets[`./${name}/${locale}.json`]?.default;
	if (!set) throw new Error(`Missing quiz ${name}/${locale}.json`);
	for (const item of set.items) {
		const options = item.options ?? set.options ?? [];
		if (!options[item.answer]) throw new Error(`Quiz ${name}/${locale}: bad answer in "${item.q}"`);
	}
	return set;
}
