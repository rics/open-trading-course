import type { Scene, Strings } from '../lib/chart';
import type { Locale } from '../lib/course';

/** Every folder in src/scenes is a scene: scene.ts plus one JSON of text per language. */
const drawings = import.meta.glob<{ views: { id: string; scene: Scene }[]; answers?: Record<string, number> }>('./*/scene.ts', { eager: true });
const texts = import.meta.glob<{ default: Strings }>('./*/*.json', { eager: true });

export function sceneFor(name: string, locale: Locale) {
	const drawing = drawings[`./${name}/scene.ts`];
	const t = texts[`./${name}/${locale}.json`]?.default;
	if (!drawing || !t) throw new Error(`Scene "${name}" is missing scene.ts or ${locale}.json`);
	return { views: drawing.views, answers: drawing.answers, t };
}
export function stringsFor(name: string, locale: Locale): Strings {
	const t = texts[`./${name}/${locale}.json`]?.default;
	if (!t) throw new Error(`Missing ${name}/${locale}.json`);
	return t;
}
