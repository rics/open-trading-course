import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(30, [[3, 31.6], [4, 30.4], [3, 31.4]], { seed: 6, wick: 0.4, noise: 0.5 }), ...series(31.4, [[34.0, .03, .03], [33.7], [33.0], [32.6, .2, .3], [33.4], [34.3], [34.9]])],
			range: [29.2, 35.8],
			ticks: [30, 31, 32, 33, 34, 35],
			marks: [
				{ type: 'note', at: 10, price: 34.1, label: 'full', place: 'above', step: 1 },
				{ type: 'line', tone: 'level', price: 32.7, from: 10, label: 'half', labelAt: 'below', step: 2 },
				{ type: 'ring', at: 13, price: 32.4, step: 3 },
			],
			steps: [{ until: 10, text: 's1' }, { until: 12, text: 's2' }, { until: 13, text: 's3' }, { until: 16, text: 's4' }],
		},
	},
];
