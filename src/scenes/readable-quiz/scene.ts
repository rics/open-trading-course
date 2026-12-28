import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'a',
		scene: {
			kind: 'candles',
			candles: [...walk(20.4, [[5, 24], [4, 22.2], [6, 27]], { seed: 9, wick: 0.3, noise: 0.5 }), ...series(27, [[26.2], [25.3], [24.6], [24.3, 0.2, 0.7], [25.2], [26.0], [26.8], [27.9]])],
			range: [19.2, 29.6],
			ticks: [20, 22, 24, 26, 28],
			marks: [
				{ type: 'zone', low: 23.4, high: 24.4, from: 4, step: 1 },
			],
			steps: [{ until: 18, text: 'q' }, { until: 22, text: 'q' }],
		},
	},
	{
		id: 'b',
		scene: {
			kind: 'candles',
			candles: series(24, [[24.36,  1.0,  0.9], [23.73,  0.9,  1.2], [24.54,  1.3,  0.6], [24.09,  0.8,  1.1], [23.46,  0.9,  0.7], [24.27,  1.1,  1.3], [24.00,  1.4,  0.8], [24.81,  0.6,  1.0], [24.18,  1.2,  1.1], [23.64,  0.7,  1.4], [24.45,  1.2,  0.8], [23.91,  1.0,  0.9], [24.63,  0.9,  1.2], [24.09,  1.5,  0.7], [23.55,  0.8,  1.1], [24.18,  1.0,  1.3], [24.72,  1.1,  0.7], [24.00,  0.9,  1.2], [24.36,  1.3,  0.9], [23.82,  0.8,  1.0], [24.27,  1.1,  0.8]]),
			range: [19.2, 29.6],
			ticks: [20, 22, 24, 26, 28],
			marks: [

			],
			steps: [{ until: 16, text: 'q' }, { until: 20, text: 'q' }],
		},
	},
	{
		id: 'c',
		scene: {
			kind: 'candles',
			candles: [...walk(25, [[5, 28], [5, 22], [5, 27.8], [5, 22]], { seed: 6, wick: 0.3, noise: 0.5 }), ...series(22, [[22.5, 0.2, 0.7], [23.4], [24.6], [24.2], [25.6]])],
			range: [19.2, 29.6],
			ticks: [20, 22, 24, 26, 28],
			marks: [
				{ type: 'zone', low: 27.7, high: 28.4, from: 4, step: 1 },
				{ type: 'zone', low: 21.3, high: 22.1, from: 9, step: 1 },
			],
			steps: [{ until: 20, text: 'q' }, { until: 24, text: 'q' }],
		},
	},
	{
		id: 'd',
		scene: {
			kind: 'candles',
			candles: [...walk(26, [[4, 28], [6, 23], [4, 25.6], [3, 24.4], [3, 25.7]], { seed: 5, wick: 0.3, noise: 0.5 }), ...series(25.7, [[25.1], [25.5], [24.9], [25.4], [25.0]])],
			range: [19.2, 29.6],
			ticks: [20, 22, 24, 26, 28],
			marks: [
				{ type: 'zone', low: 26.0, high: 26.7, from: 5, step: 1 },
				{ type: 'zone', low: 23.9, high: 24.4, from: 10, step: 1 },
			],
			steps: [{ until: 19, text: 'q' }, { until: 23, text: 'q' }],
		},
	},
];
/** Right option of each chart, from 0. */
export const answers = { a: 0, b: 1, c: 0, d: 1 };
