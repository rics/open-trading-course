import { series, type CandleScene } from '../../lib/chart';

export const ENTRY = 102.6;
export const TARGET = 107.6;
export const ZONE_LOW = 100.5;
/** Candle where the entry fills. Lows after it can hit the stop. */
export const ENTRY_AT = 13;
export const scene: CandleScene = {
	kind: 'candles',
	candles: series(103, [
		[104.4], [105.9], [107.2, 0.5], [106.4], [105.1], [105.5], [104.0], [102.8], [102.0], [101.6, 0.3, 0.6], [102.1, 0.2, 0.4],
		[101.8], [102.3, 0.2, 1.1], [103.3], [102.5], [101.7, 0.3, 0.9], [102.9], [104.1], [103.8], [105.2], [106.4], [106.0], [107.8, 0.3],
	]),
	range: [96.8, 109],
	ticks: [98, 101, 104, 107],
	marks: [
		{ type: 'zone', from: 8, low: ZONE_LOW, high: 101.7, label: 'zone', labelAt: 'below' },
		{ type: 'line', tone: 'entry', price: ENTRY, from: ENTRY_AT, label: 'entry' },
		{ type: 'line', tone: 'target', price: TARGET, from: ENTRY_AT, label: 'target' },
	],
	steps: [{ until: 22, text: '' }],
};
