import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(40, [[5, 43.4]], { seed: 5, wick: 0.35, noise: 0.4 }), ...series(43.4, [[45.8, .3, .5], [45.3, .3, .2], [45.6, .2, .2], [46.8], [47.7], [47.3], [48.4]])],
			range: [38.8, 49.6],
			ticks: [40, 42, 44, 46, 48],
			marks: [
				{ type: 'line', tone: 'level', price: 46.1, from: 5, label: 'mhigh', labelAt: 'above', step: 1 },
				{ type: 'line', tone: 'level', price: 42.9, from: 5, label: 'mlow', labelAt: 'below', step: 1 },
				{ type: 'zone', low: 44.9, high: 46.0, from: 6, to: 7, step: 2 },
				{ type: 'ring', at: 8, price: 46.1, step: 3 },
			],
			steps: [{ until: 5, text: 's1' }, { until: 7, text: 's2' }, { until: 8, text: 's3' }, { until: 11, text: 's4' }],
		},
	},
];
