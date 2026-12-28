import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(40, [[5, 44.4], [4, 42.2], [6, 48]], { seed: 4, wick: 0.4, noise: 0.5 }), ...series(48, [[47], [46.2], [45.3], [44.7, 0.2, 0.3], [45.2, 0.2, 1.3], [46.1], [46.8], [46.4], [47.6], [48.7], [49.4]])],
			range: [38.8, 50.8],
			ticks: [40, 42, 44, 46, 48],
			marks: [
				{ type: 'note', at: 4, price: 44.8, label: 'h1', place: 'above', step: 1 },
				{ type: 'note', at: 8, price: 41.8, label: 'l1', place: 'below', step: 1 },
				{ type: 'note', at: 14, price: 48.4, label: 'h2', place: 'above', step: 1 },
				{ type: 'zone', low: 43.9, high: 44.9, from: 5, label: 'zone', labelAt: 'below', step: 2 },
				{ type: 'ring', at: 19, price: 44.1, step: 3 },
			],
			steps: [{ until: 14, text: 's1' }, { until: 18, text: 's2' }, { until: 19, text: 's3' }, { until: 25, text: 's4' }],
		},
	},
];
