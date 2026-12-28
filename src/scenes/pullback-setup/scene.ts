import { series, type Candle, type CandleScene, type Mark } from '../../lib/chart';

type Row = [close: number, up?: number, down?: number];
/** Uptrend, first reaction, new high and a pullback that ends in a rejection candle (21). */
const setup: Row[] = [
	[98.9], [99.7], [99.3], [100.8], [102.0], [103.1, 0.4], [102.7], [101.6], [101.3, 0.3, 0.7],
	[102.4], [103.6], [104.9], [104.5], [106.1], [107.3, 0.5], [106.5], [105.4], [105.8], [104.1],
	[102.9], [102.0], [102.3, 0.2, 1.3], [103.4],
];
const ENTRY = 102.6;
const STOP = 100.1;
const TARGET = 107.6;
const good = series(98, [...setup, [104.2], [103.7], [105.0], [106.2], [105.8], [107.0], [107.9]]);
const bad = series(98, [...setup, [103.0, 0.5], [103.3], [102.2], [101.4], [101.7], [99.6, 0.2, 0.4], [98.8]]);

const plan: Mark[] = [
	{ type: 'zone', from: 7, low: 100.5, high: 101.7, label: 'zone', step: 1 },
	{ type: 'ring', at: 21, price: 101, step: 2, hide: 3 },
	{ type: 'line', tone: 'entry', price: ENTRY, from: 21, label: 'entry', labelAt: 'above', step: 3 },
	{ type: 'line', tone: 'stop', price: STOP, from: 21, label: 'stop', labelAt: 'below', step: 4 },
	{ type: 'line', tone: 'target', price: TARGET, from: 14, label: 'target', labelAt: 'above', step: 4 },
	{ type: 'box', tone: 'risk', from: 22, to: 29, p1: ENTRY, p2: STOP, step: 4 },
	{ type: 'box', tone: 'reward', from: 22, to: 29, p1: ENTRY, p2: TARGET, step: 4 },
];
const view = (candles: Candle[], prefix: string): CandleScene => ({
	kind: 'candles',
	candles,
	range: [96.5, 109.5],
	ticks: [98, 101, 104, 107],
	marks: plan,
	steps: [
		{ until: 20, text: 's1' },
		{ until: 21, text: 's2' },
		{ until: 22, text: 's3' },
		{ until: 22, text: 's4' },
		{ until: 29, text: `${prefix}5` },
	],
});

/** Same level, but no context: a downtrend, strong candles and resistance right above. */
const skip = series(110, [
	[109.1], [109.5], [107.8], [106.4], [106.9], [105.2], [103.6], [101.9], [101.4, 0.2, 0.7], [102.4], [103.0, 0.3],
	[102.6], [103.1, 0.2], [102.5], [101.8], [102.7], [102.9, 0.4], [102.0], [101.2], [100.2], [98.9], [99.3], [97.8],
]);

export const views: { id: string; scene: CandleScene }[] = [
	{ id: 'good', scene: view(good, 'g') },
	{ id: 'bad', scene: view(bad, 'b') },
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: skip,
			range: [96.5, 111],
			ticks: [98, 101, 104, 107, 110],
			marks: [
				{ type: 'zone', from: 8, low: 100.5, high: 101.7, label: 'zone', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'level', price: 103.4, from: 9, label: 'ceiling', step: 3 },
			],
			steps: [
				{ until: 7, text: 'k1' },
				{ until: 10, text: 'k2' },
				{ until: 18, text: 'k3' },
				{ until: 22, text: 'k4' },
			],
		},
	},
];
