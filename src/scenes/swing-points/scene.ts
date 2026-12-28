import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(50, [[6, 54], [5, 51.5], [6, 56], [6, 53], [4, 55]], { seed: 4, wick: 0.4, noise: 0.5 }),
			range: [49, 58],
			ticks: [50, 52, 54, 56],
			marks: [
				{ type: 'ring', at: 5, price: 54.4, step: 2 },
				{ type: 'note', at: 5, price: 54.4, label: 'high', place: 'above', step: 2 },
				{ type: 'ring', at: 10, price: 51.1, step: 3 },
				{ type: 'note', at: 10, price: 51.1, label: 'low', place: 'below', step: 3 },
				{ type: 'ring', at: 16, price: 56.4, step: 4 },
				{ type: 'ring', at: 22, price: 52.6, step: 4 },
				{ type: 'note', at: 26, price: 55.4, label: 'maybe', place: 'above', step: 5 },
			],
			steps: [{ until: 5, text: 's1' }, { until: 7, text: 's2' }, { until: 12, text: 's3' }, { until: 24, text: 's4' }, { until: 26, text: 's5' }],
		},
	},
];
