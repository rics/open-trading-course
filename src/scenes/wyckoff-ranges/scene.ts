import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'acc',
		scene: {
			kind: 'candles',
			candles: walk(62, [[8, 51], [5, 55.6], [6, 51.8], [6, 55.2], [6, 50.1], [6, 55.4], [4, 53.9], [7, 60.5]], { seed: 27, wick: 0.4, noise: 0.4 }),
			range: [48, 64],
			ticks: [50, 54, 58, 62],
			marks: [
				{ type: 'note', at: 7, price: 50, label: 'sc', place: 'below', step: 1 },
				{ type: 'note', at: 12, price: 56.6, label: 'ar', place: 'above', step: 1 },
				{ type: 'note', at: 30, price: 49, label: 'spring', place: 'below', step: 2 },
				{ type: 'note', at: 40, price: 53, label: 'lps', place: 'below', step: 3 },
				{ type: 'zone', low: 50.4, high: 56, from: 7, to: 36, label: 'range', step: 1 },
			],
			steps: [{ until: 24, text: 'a1' }, { until: 30, text: 'a2' }, { until: 47, text: 'a3' }],
		},
	},
	{
		id: 'dist',
		scene: {
			kind: 'candles',
			candles: walk(50, [[8, 61], [5, 56.4], [6, 60.2], [6, 56.8], [6, 61.9], [6, 56.6], [4, 58.1], [7, 51.5]], { seed: 28, wick: 0.4, noise: 0.4 }),
			range: [48, 64.5],
			ticks: [50, 54, 58, 62],
			marks: [
				{ type: 'note', at: 7, price: 62, label: 'bc', place: 'above', step: 1 },
				{ type: 'note', at: 30, price: 63, label: 'ut', place: 'above', step: 2 },
				{ type: 'note', at: 40, price: 59.2, label: 'lpsy', place: 'above', step: 3 },
				{ type: 'zone', low: 56, high: 61.6, from: 7, to: 36, label: 'range', labelAt: 'below', step: 1 },
			],
			steps: [{ until: 24, text: 'd1' }, { until: 30, text: 'd2' }, { until: 47, text: 'd3' }],
		},
	},
];
