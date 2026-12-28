import { walk, type CandleScene } from '../../lib/chart';

const before = walk(100, [[6, 112], [5, 104], [7, 120]], { seed: 4, wick: 1.2, noise: 0.45 });
const after = walk(30, [[5, 31.8], [4, 30.4], [5, 32.6]], { seed: 6, wick: 0.3, noise: 0.45 });
const cut = (k: Candle): Candle => ({ o: k.o / 4, h: k.h / 4, l: k.l / 4, c: k.c / 4 });
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'raw',
		scene: {
			kind: 'candles',
			candles: [...before, ...after],
			range: [10, 130],
			ticks: [20, 50, 80, 110],
			marks: [
				{ type: 'note', at: 18, price: 34, label: 'day', place: 'above', step: 2 },
			],
			steps: [{ until: 17, text: 'a1' }, { until: 18, text: 'a2' }, { until: 31, text: 'a3' }],
		},
	},
	{
		id: 'adjusted',
		scene: {
			kind: 'candles',
			candles: [...before.map(cut), ...after],
			range: [23, 35],
			ticks: [24, 26, 28, 30, 32, 34],
			marks: [
				{ type: 'note', at: 18, price: 31.2, label: 'day', place: 'above', step: 2 },
			],
			steps: [{ until: 17, text: 'b1' }, { until: 18, text: 'b2' }, { until: 31, text: 'b3' }],
		},
	},
];
