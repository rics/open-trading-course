import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(30, [[5, 32.4], [5, 35.4], [4, 38.6]], { seed: 3, wick: 0.35, noise: 0.4 }), ...series(38.6, [[42.4, .9, .2], [41.6, .4, .5], [40.2], [40.8], [38.9], [37.8]])],
			range: [28.6, 44.6],
			ticks: [30, 33, 36, 39, 42],
			marks: [
				{ type: 'note', at: 14, price: 43.3, label: 'last', place: 'above', step: 2 },
				{ type: 'ring', at: 15, price: 41.6, step: 3 },
			],
			steps: [{ until: 13, text: 's1' }, { until: 14, text: 's2' }, { until: 15, text: 's3' }, { until: 19, text: 's4' }],
		},
	},
];
