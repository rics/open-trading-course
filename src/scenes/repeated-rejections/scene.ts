import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(50, [[7, 55], [5, 51.6], [5, 55], [4, 52.6], [4, 55], [3, 53.8], [3, 55], [4, 57.6]], { seed: 10, wick: 0.4, noise: 0.4 }),
			range: [49, 59],
			ticks: [50, 52, 54, 56, 58],
			marks: [
				{ type: 'zone', low: 54.9, high: 55.6, from: 3, to: 34, label: 'zone', step: 1 },
				{ type: 'ring', at: 6, price: 55.4, step: 1 },
				{ type: 'ring', at: 16, price: 55.4, step: 1 },
				{ type: 'ring', at: 24, price: 55.4, step: 1 },
				{ type: 'ring', at: 30, price: 55.4, step: 2 },
				{ type: 'trend', tone: 'level', from: [11, 51.2], to: [27, 53.4], label: 'rise', labelAt: 'below', step: 2 },
				{ type: 'note', at: 34, price: 58.2, label: 'out', place: 'above', step: 3 },
			],
			steps: [{ until: 24, text: 's1' }, { until: 30, text: 's2' }, { until: 34, text: 's3' }],
		},
	},
];
