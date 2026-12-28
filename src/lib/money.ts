import type { Amount, Unit } from './calc';

const DIGITS: Record<Unit, number> = { cur: 2, cur0: 0, brl: 2, brl0: 0, usd: 2, usd0: 0, pct: 0, pct1: 1, pct2: 2, int: 0, dec1: 1, dec2: 2, dec4: 4 };

/** Writes an amount in the language of the page. `cur` is the reader's currency: reais in Portuguese, dollars in English. */
export function formatAmount([value, unit]: Amount, lang: string): string {
	const d = DIGITS[unit];
	const pt = lang.startsWith('pt');
	const text = Math.abs(value).toLocaleString(lang, { minimumFractionDigits: unit === 'dec4' ? 4 : unit.startsWith('pct') || unit.startsWith('dec') ? 0 : d, maximumFractionDigits: d });
	const sign = value < 0 && /[1-9]/.test(text) ? '\u2212' : '';
	const real = pt ? 'R$\u00a0' : 'R$';
	const dollar = pt ? 'US$\u00a0' : '$';
	const money = unit.startsWith('brl') ? real : unit.startsWith('usd') ? dollar : unit.startsWith('cur') ? (pt ? real : '$') : '';
	return `${sign}${money}${text}${unit.startsWith('pct') ? '%' : ''}`;
}
