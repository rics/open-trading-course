import { walk, type CandleScene } from '../../lib/chart';

const candles = walk(30, [[6, 34], [4, 32], [5, 35.5], [6, 31.5], [5, 33.5]], { seed: 7, wick: 0.4, noise: 0.5 });
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'a',
		scene: {
			kind: 'candles',
			candles: candles,
			range: [29, 37.5],
			ticks: [30, 32, 34, 36],
			marks: [
				{ type: 'ring', at: 5, price: 34.4, step: 1 },
			],
			steps: [{ until: 8, text: 'q' }, { until: 25, text: 'q' }],
		},
	},
	{
		id: 'b',
		scene: {
			kind: 'candles',
			candles: candles,
			range: [29, 37.5],
			ticks: [30, 32, 34, 36],
			marks: [
				{ type: 'ring', at: 20, price: 31.1, step: 1 },
			],
			steps: [{ until: 23, text: 'q' }, { until: 25, text: 'q' }],
		},
	},
	{
		id: 'c',
		scene: {
			kind: 'candles',
			candles: candles,
			range: [29, 37.5],
			ticks: [30, 32, 34, 36],
			marks: [
				{ type: 'ring', at: 18, price: candles[18].h, step: 1 },
			],
			steps: [{ until: 21, text: 'q' }, { until: 25, text: 'q' }],
		},
	},
	{
		id: 'd',
		scene: {
			kind: 'candles',
			candles: candles,
			range: [29, 37.5],
			ticks: [30, 32, 34, 36],
			marks: [
				{ type: 'ring', at: 25, price: 33.9, step: 1 },
			],
			steps: [{ until: 25, text: 'q' }, { until: 25, text: 'q' }],
		},
	},
];
/** Right option of each chart, from 0. */
export const answers = { a: 0, b: 1, c: 2, d: 2 };
