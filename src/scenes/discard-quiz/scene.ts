import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'a',
		scene: {
			kind: 'candles',
			candles: [...walk(20.6, [[5, 24], [4, 22.2], [6, 28]], { seed: 4, wick: 0.3, noise: 0.5 }), ...series(28, [[26.9], [25.8], [24.5], [24.2, 0.2, 0.9], [24.7], [25.4], [24.6], [23.7], [22.9], [22.4]])],
			range: [20, 30],
			ticks: [22, 24, 26, 28],
			marks: [
				{ type: 'zone', low: 23.2, high: 24.1, from: 4, step: 1 },
				{ type: 'line', tone: 'entry', price: 24.5, from: 19, label: 'entry', labelAt: 'above', step: 1 },
				{ type: 'line', tone: 'stop', price: 22.8, from: 19, label: 'stop', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'target', price: 27.6, from: 16, label: 'target', labelAt: 'above', step: 1 },
			],
			steps: [{ until: 20, text: 'q' }, { until: 25, text: 'q' }],
		},
	},
	{
		id: 'b',
		scene: {
			kind: 'candles',
			candles: [...walk(29.4, [[5, 26.6], [3, 27.6], [6, 23.4]], { seed: 6, wick: 0.3, noise: 0.5 }), ...series(23.4, [[22.9], [23.3], [23.6], [24.3], [25.0], [25.6], [25.2], [26.0]])],
			range: [20, 30],
			ticks: [22, 24, 26, 28],
			marks: [
				{ type: 'line', tone: 'entry', price: 23.6, from: 16, label: 'entry', labelAt: 'above', step: 1 },
				{ type: 'line', tone: 'stop', price: 22.3, from: 16, label: 'stop', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'target', price: 26.2, from: 13, label: 'target', labelAt: 'above', step: 1 },
			],
			steps: [{ until: 17, text: 'q' }, { until: 22, text: 'q' }],
		},
	},
	{
		id: 'c',
		scene: {
			kind: 'candles',
			candles: [...walk(23.4, [[4, 25.4], [4, 23.3], [4, 25.5], [3, 23.8]], { seed: 8, wick: 0.3, noise: 0.5 }), ...series(23.8, [[23.4], [23.6, 0.2, 0.7], [24.1], [24.6], [25.2], [25.4], [24.9], [25.1]])],
			range: [20, 30],
			ticks: [22, 24, 26, 28],
			marks: [
				{ type: 'zone', low: 25.3, high: 26.0, from: 4, step: 1 },
				{ type: 'line', tone: 'entry', price: 23.9, from: 17, label: 'entry', labelAt: 'above', step: 1 },
				{ type: 'line', tone: 'stop', price: 22.4, from: 17, label: 'stop', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'target', price: 25.2, from: 14, label: 'target', labelAt: 'above', step: 1 },
			],
			steps: [{ until: 18, text: 'q' }, { until: 23, text: 'q' }],
		},
	},
	{
		id: 'd',
		scene: {
			kind: 'candles',
			candles: [...walk(20.6, [[5, 24], [4, 22.2], [6, 28]], { seed: 4, wick: 0.3, noise: 0.5 }), ...series(28, [[26.6, 0.4, 0.5], [25.2, 0.5, 0.4], [24.4, 0.4, 0.6], [24.2, 0.5, 1.1], [24.9, 0.3, 0.6], [24.3, 0.4, 0.7], [25.4, 0.3, 0.3], [26.3], [27.2], [27.9]])],
			range: [20, 30],
			ticks: [22, 24, 26, 28],
			marks: [
				{ type: 'zone', low: 23.2, high: 24.1, from: 4, step: 1 },
				{ type: 'line', tone: 'entry', price: 24.8, from: 18, label: 'entry', labelAt: 'above', step: 1 },
				{ type: 'line', tone: 'stop', price: 24.4, from: 18, label: 'stop', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'target', price: 27.6, from: 15, label: 'target', labelAt: 'above', step: 1 },
			],
			steps: [{ until: 19, text: 'q' }, { until: 25, text: 'q' }],
		},
	},
];
/** Right option of each chart, from 0. */
export const answers = { a: 0, b: 1, c: 2, d: 3 };
