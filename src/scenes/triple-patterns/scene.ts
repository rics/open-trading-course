import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'top',
		scene: {
			kind: 'candles',
			candles: walk(50, [[8, 60], [5, 56.5], [5, 59.7], [5, 56.3], [5, 59.9], [6, 55], [2, 55.6], [7, 51.8]], { seed: 43, wick: 0.4, noise: 0.35 }),
			range: [49, 62.5],
			ticks: [50, 54, 58, 62],
			marks: [
				{ type: 'note', at: 7, price: 60.9, label: 'a', place: 'above', step: 1 },
				{ type: 'note', at: 17, price: 60.6, label: 'b', place: 'above', step: 1 },
				{ type: 'note', at: 27, price: 60.8, label: 'c', place: 'above', step: 1 },
				{ type: 'line', tone: 'entry', price: 55.9, from: 12, to: 42, label: 'line', step: 2 },
				{ type: 'line', tone: 'target', price: 51.7, from: 20, to: 42, label: 'target', labelAt: 'below', step: 2 },
			],
			steps: [{ until: 27, text: 't1' }, { until: 33, text: 't2' }, { until: 42, text: 't3' }],
		},
	},
	{
		id: 'bottom',
		scene: {
			kind: 'candles',
			candles: walk(62, [[8, 52], [5, 55.5], [5, 52.2], [5, 55.7], [5, 52.1], [6, 57], [2, 56.4], [8, 50]], { seed: 44, wick: 0.4, noise: 0.35 }),
			range: [48.5, 63.5],
			ticks: [50, 54, 58, 62],
			marks: [
				{ type: 'note', at: 7, price: 51.1, label: 'a', place: 'below', step: 1 },
				{ type: 'note', at: 17, price: 51.3, label: 'b', place: 'below', step: 1 },
				{ type: 'note', at: 27, price: 51.2, label: 'c', place: 'below', step: 1 },
				{ type: 'line', tone: 'entry', price: 56.1, from: 12, to: 43, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 51.3, from: 34, to: 43, label: 'stop', labelAt: 'above', step: 2 },
			],
			steps: [{ until: 27, text: 'b1' }, { until: 33, text: 'b2' }, { until: 43, text: 'b3' }],
		},
	},
];
