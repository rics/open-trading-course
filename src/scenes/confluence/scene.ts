import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(91, [[4, 95], [3, 92.6], [6, 99.2]], { seed: 4, wick: 0.4, noise: 0.5 }), ...series(99.2, [[98.3], [97.4], [97.7], [96.4], [95.7, 0.2, 0.3], [95.9, 0.2, 1.1], [96.9], [97.8], [97.4], [98.8], [99.9]])],
			range: [89.6, 101.6],
			ticks: [91, 94, 97, 100],
			marks: [
				{ type: 'note', at: 3, price: 95.4, label: 'h1', place: 'above', step: 1, hide: 2 },
				{ type: 'note', at: 6, price: 92.2, label: 'l1', place: 'below', step: 1 },
				{ type: 'note', at: 12, price: 99.6, label: 'h2', place: 'above', step: 1 },
				{ type: 'zone', low: 94.7, high: 95.8, from: 3, label: 'zone', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'level', price: 95.9, from: 7, label: 'half', labelAt: 'above', step: 3, hide: 5 },
				{ type: 'ring', at: 18, price: 95.1, step: 4 },
			],
			steps: [{ until: 12, text: 's1' }, { until: 12, text: 's2' }, { until: 12, text: 's3' }, { until: 18, text: 's4' }, { until: 23, text: 's5' }],
		},
	},
];
