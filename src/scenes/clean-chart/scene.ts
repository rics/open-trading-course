import { closes, ema, sma, walk, type CandleScene } from '../../lib/chart';

const candles = walk(70, [[7, 74], [5, 71.6], [8, 77], [6, 73.8], [7, 78.6], [5, 76.4]], { seed: 11, wick: 0.4 });
const price = closes(candles);
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'full',
		scene: {
			kind: 'candles',
			candles: candles,
			range: [68, 81],
			overlays: [{ values: ema(price, 3), label: 'm1', tone: 'entry' }, { values: sma(price, 6), label: 'm2', tone: 'down' }, { values: ema(price, 9), label: 'm3', tone: 'up' }, { values: sma(price, 14), label: 'm4', tone: 'level' }],
			panel: { min: -2.6, max: 2.6, label: 'osc', levels: [0], lines: [{ values: price.map((p, i) => (i < 9 ? null : p - price[i - 5]) ).map((v) => (v === null ? null : v / 1.8)), tone: 'entry' }, { values: price.map((p, i) => (i < 9 ? null : (p - price[i - 9]) / 2.6)), tone: 'down' }] },
			ticks: [70, 72, 74, 76, 78, 80],
			marks: [

			],
			steps: [{ until: 37, text: 'a1' }],
		},
	},
	{
		id: 'clean',
		scene: {
			kind: 'candles',
			candles: candles,
			range: [68, 81],
			ticks: [70, 72, 74, 76, 78, 80],
			marks: [
				{ type: 'zone', low: 76.4, high: 77.4, from: 19, label: 'zone', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'level', price: 78.6, from: 34, label: 'high', step: 2 },
			],
			steps: [{ until: 37, text: 'b1' }, { until: 37, text: 'b2' }],
		},
	},
];
