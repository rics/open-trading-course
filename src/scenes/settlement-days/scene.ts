import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(40, [[6, 41.2], [6, 40.4], [6, 42.0], [6, 42.6]], { seed: 4, wick: 0.3, noise: 0.45 }),
			range: [38.6, 44.4],
			ticks: [39, 40, 41, 42, 43, 44],
			marks: [
				{ type: 'note', at: 2, price: 41.2, label: 'd0', place: 'above', step: 1 },
				{ type: 'ring', at: 2, price: 40.4, step: 1 },
				{ type: 'note', at: 9, price: 41.5, label: 'd1', place: 'above', step: 2 },
				{ type: 'note', at: 15, price: 42.0, label: 'd2', place: 'above', step: 3 },
				{ type: 'zone', low: 38.7, high: 44.3, from: 0, to: 5, step: 1, hide: 9 },
				{ type: 'zone', low: 38.7, high: 44.3, from: 12, to: 17, step: 3 },
			],
			steps: [{ until: 5, text: 's1' }, { until: 11, text: 's2' }, { until: 17, text: 's3' }, { until: 23, text: 's4' }],
		},
	},
];
