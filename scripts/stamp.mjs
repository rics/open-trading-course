/** Marks a translation as matching the current source: npm run stamp -- 04.08 [more ids] */
import { writeFileSync } from 'node:fs';
import { LOCALES, SOURCE_LOCALE, readLesson, sourceHash } from './lib.mjs';

const ids = process.argv.slice(2);
if (!ids.length) throw new Error('Usage: npm run stamp -- 04.08');
for (const id of ids) {
	const source = readLesson(SOURCE_LOCALE, id);
	if (!source) throw new Error(`${id} has no ${SOURCE_LOCALE} source`);
	for (const locale of LOCALES.filter((l) => l !== SOURCE_LOCALE)) {
		const t = readLesson(locale, id);
		if (!t) continue;
		const line = `sourceHash: "${sourceHash(source.text)}"`;
		const front = /^sourceHash:.*$/m.test(t.front) ? t.front.replace(/^sourceHash:.*$/m, line) : `${t.front}\n${line}`;
		writeFileSync(t.file, t.text.replace(t.front, () => front));
		console.log(`${locale} ${id} stamped`);
	}
}
