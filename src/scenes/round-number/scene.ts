import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(46, [[9, 49.6], [4, 48.3], [5, 49.7], [4, 48.5], [5, 50.6], [3, 51.8], [4, 50.3], [5, 53]], { seed: 8, wick: 0.4, noise: 0.4 }),
			range: [45, 54.5],
			ticks: [46, 48, 50, 52, 54],
			marks: [
				{ type: 'line', tone: 'level', price: 50, from: 0, to: 38, label: 'fifty', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 8, price: 50, step: 1 },
				{ type: 'ring', at: 17, price: 50.1, step: 1 },
				{ type: 'note', at: 25, price: 52.2, label: 'stops', place: 'above', step: 2 },
				{ type: 'ring', at: 33, price: 49.9, step: 3 },
			],
			steps: [{ until: 21, text: 's1' }, { until: 26, text: 's2' }, { until: 38, text: 's3' }],
		},
	},
];
