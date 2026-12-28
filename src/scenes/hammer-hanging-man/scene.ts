import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'fall',
		scene: {
			kind: 'candles',
			candles: [...walk(46, [[8, 36.2]], { seed: 3, wick: 0.4, noise: 0.5 }), ...series(36.2, [[35.9, .15, 2.2], [37.0], [38.1], [37.7], [39.0], [39.8]])],
			range: [31, 48],
			ticks: [32, 36, 40, 44],
			marks: [
				{ type: 'note', at: 8, price: 33.5, label: 'shape', place: 'below', step: 1 },
			],
			steps: [{ until: 8, text: 'd1' }, { until: 13, text: 'd2' }],
		},
	},
	{
		id: 'rise',
		scene: {
			kind: 'candles',
			candles: [...walk(34, [[8, 43.8]], { seed: 3, wick: 0.4, noise: 0.5 }), ...series(43.8, [[43.5, .15, 2.2], [42.6], [41.4], [41.8], [40.3], [39.2]])],
			range: [31, 48],
			ticks: [32, 36, 40, 44],
			marks: [
				{ type: 'note', at: 8, price: 41.099999999999994, label: 'shape', place: 'below', step: 1 },
			],
			steps: [{ until: 8, text: 'u1' }, { until: 13, text: 'u2' }],
		},
	},
];
