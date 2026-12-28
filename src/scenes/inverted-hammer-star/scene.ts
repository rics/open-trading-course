import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'fall',
		scene: {
			kind: 'candles',
			candles: [...walk(46, [[8, 36.2]], { seed: 3, wick: 0.4, noise: 0.5 }), ...series(36.2, [[36.5, 2.2, .15], [37.6], [38.4], [37.9], [39.2], [40.1]])],
			range: [31, 48],
			ticks: [32, 36, 40, 44],
			marks: [
				{ type: 'note', at: 8, price: 39.1, label: 'shape', place: 'above', step: 1 },
			],
			steps: [{ until: 8, text: 'd1' }, { until: 13, text: 'd2' }],
		},
	},
	{
		id: 'rise',
		scene: {
			kind: 'candles',
			candles: [...walk(34, [[8, 43.8]], { seed: 3, wick: 0.4, noise: 0.5 }), ...series(43.8, [[43.5, 2.2, .15], [42.4], [41.3], [41.9], [40.2], [39.4]])],
			range: [31, 48],
			ticks: [32, 36, 40, 44],
			marks: [
				{ type: 'note', at: 8, price: 46.699999999999996, label: 'shape', place: 'above', step: 1 },
			],
			steps: [{ until: 8, text: 'u1' }, { until: 13, text: 'u2' }],
		},
	},
];
