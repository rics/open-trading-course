import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'a',
		scene: {
			kind: 'candles',
			candles: [...walk(30, [[5, 34], [4, 31], [5, 34.1], [4, 31.8], [3, 33.4]], { seed: 4, wick: 0.3 }), ...series(33.4, [[35.7, 0.2, 0.2], [35.4], [36.0], [36.4], [36.1], [36.9], [37.2]])],
			range: [28.4, 38.4],
			ticks: [30, 32, 34, 36, 38],
			marks: [
				{ type: 'zone', low: 33.8, high: 34.6, from: 4, label: 'zone', labelAt: 'below', step: 1 },
			],
			steps: [{ until: 22, text: 'q' }, { until: 27, text: 'q' }],
		},
	},
	{
		id: 'b',
		scene: {
			kind: 'candles',
			candles: [...walk(30, [[5, 34], [4, 31], [5, 34.1], [4, 31.8], [3, 33.4]], { seed: 4, wick: 0.3 }), ...series(33.4, [[33.9, 1.8, 0.2], [33.1], [32.6], [33.0], [32.2], [31.9], [32.3]])],
			range: [28.4, 38.4],
			ticks: [30, 32, 34, 36, 38],
			marks: [
				{ type: 'zone', low: 33.8, high: 34.6, from: 4, label: 'zone', labelAt: 'below', step: 1 },
			],
			steps: [{ until: 21, text: 'q' }, { until: 27, text: 'q' }],
		},
	},
	{
		id: 'c',
		scene: {
			kind: 'candles',
			candles: [...walk(30, [[5, 34], [4, 31], [5, 34.1], [4, 31.8], [3, 33.4]], { seed: 4, wick: 0.3 }), ...series(33.4, [[35.3, 0.3, 0.2], [35.0, 0.4, 0.3], [34.0, 0.3, 0.3], [32.9], [32.2], [32.6], [31.6]])],
			range: [28.4, 38.4],
			ticks: [30, 32, 34, 36, 38],
			marks: [
				{ type: 'zone', low: 33.8, high: 34.6, from: 4, label: 'zone', labelAt: 'below', step: 1 },
			],
			steps: [{ until: 23, text: 'q' }, { until: 27, text: 'q' }],
		},
	},
	{
		id: 'd',
		scene: {
			kind: 'candles',
			candles: [...walk(30, [[5, 34], [4, 31], [5, 34.1], [4, 31.8], [3, 33.4]], { seed: 4, wick: 0.3 }), ...series(33.4, [[34.3, 0.2, 0.2], [34.2, 0.3, 0.3], [34.4, 0.2, 0.3], [34.1], [33.4], [33.0], [32.6]])],
			range: [28.4, 38.4],
			ticks: [30, 32, 34, 36, 38],
			marks: [
				{ type: 'zone', low: 33.8, high: 34.6, from: 4, label: 'zone', labelAt: 'below', step: 1 },
			],
			steps: [{ until: 23, text: 'q' }, { until: 27, text: 'q' }],
		},
	},
];
/** Right option of each chart, from 0. */
export const answers = { a: 0, b: 2, c: 1, d: 2 };
