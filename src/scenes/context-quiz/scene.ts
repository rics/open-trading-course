import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'a',
		scene: {
			kind: 'candles',
			candles: [...walk(20, [[5, 24], [4, 22], [6, 27]], { seed: 4, wick: 0.4, noise: 0.5 }), ...series(27, [[26.1], [25.2], [24.4], [24.0, 0.2, 0.2], [24.4, 0.15, 1], [25.1], [25.9], [25.5], [26.6], [27.4]])],
			range: [19.2, 29.6],
			ticks: [20, 22, 24, 26, 28],
			marks: [
				{ type: 'zone', low: 23.4, high: 24.4, from: 4, step: 1 },
				{ type: 'ring', at: 19, price: 23.6, step: 1 },
			],
			steps: [{ until: 19, text: 'q' }, { until: 24, text: 'q' }],
		},
	},
	{
		id: 'b',
		scene: {
			kind: 'candles',
			candles: [...walk(24, [[4, 27], [5, 21], [5, 26.8], [4, 21.4]], { seed: 7, wick: 0.4, noise: 0.5 }), ...series(21.4, [[22.6], [23.7], [24.5], [23.9, 0.2, 0.2], [24.3, 0.15, 1], [24.6], [23.8], [24.4], [23.4], [22.5]])],
			range: [19.2, 29.6],
			ticks: [20, 22, 24, 26, 28],
			marks: [
				{ type: 'zone', low: 26.6, high: 27.4, from: 3, step: 1 },
				{ type: 'zone', low: 20.6, high: 21.4, from: 8, step: 1 },
				{ type: 'ring', at: 22, price: 23.4, step: 1 },
			],
			steps: [{ until: 22, text: 'q' }, { until: 27, text: 'q' }],
		},
	},
	{
		id: 'c',
		scene: {
			kind: 'candles',
			candles: [...walk(28.4, [[5, 24.4], [4, 26], [6, 21.6], [3, 23.4]], { seed: 5, wick: 0.4, noise: 0.5 }), ...series(23.4, [[22.9, 0.2, 0.2], [23.3, 0.15, 1], [23.0], [22.2], [21.4], [21.8], [20.7]])],
			range: [19.2, 29.6],
			ticks: [20, 22, 24, 26, 28],
			marks: [
				{ type: 'zone', low: 24.0, high: 24.8, from: 4, step: 1 },
				{ type: 'ring', at: 19, price: 22.4, step: 1 },
			],
			steps: [{ until: 19, text: 'q' }, { until: 24, text: 'q' }],
		},
	},
];
/** Right option of each chart, from 0. */
export const answers = { a: 0, b: 1, c: 2 };
