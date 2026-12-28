import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'start',
		scene: {
			kind: 'candles',
			candles: [...walk(40, [[4, 36.4], [4, 37.2]], { seed: 7, wick: 0.35, noise: 0.4 }), ...series(37.2, [[38.8, .2, .2], [40.3, .2, .2], [41.9, .2, .2], [42.7], [42.1], [43.4], [44.2]])],
			range: [34.6, 46],
			ticks: [36, 38, 40, 42, 44],
			marks: [
				{ type: 'zone', low: 37.2, high: 41.9, from: 8, to: 10, step: 1 },
			],
			steps: [{ until: 10, text: 'g1' }, { until: 14, text: 'g2' }],
		},
	},
	{
		id: 'late',
		scene: {
			kind: 'candles',
			candles: [...walk(28, [[8, 36.6]], { seed: 4, wick: 0.35, noise: 0.4 }), ...series(36.6, [[39.2, .3, .3], [41.4, .6, .3], [42.6, 1.3, .3], [41.0], [39.4], [39.9], [38.3]])],
			range: [26.6, 45],
			ticks: [28, 32, 36, 40, 44],
			marks: [
				{ type: 'zone', low: 36.6, high: 42.6, from: 8, to: 10, step: 1 },
				{ type: 'ring', at: 10, price: 43.4, step: 1 },
			],
			steps: [{ until: 10, text: 'l1' }, { until: 14, text: 'l2' }],
		},
	},
];
