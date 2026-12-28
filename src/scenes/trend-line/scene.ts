import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(50, [[6, 54], [5, 51.6], [7, 58], [6, 54], [6, 59.5], [5, 55.9], [5, 59], [6, 55]], { seed: 5, wick: 0.4, noise: 0.4 }),
			range: [48.5, 61.5],
			ticks: [50, 53, 56, 59],
			marks: [
				{ type: 'trend', tone: 'level', from: [10, 51.2], to: [45, 57.66], label: 'line', step: 1 },
				{ type: 'ring', at: 10, price: 51.2, step: 1 },
				{ type: 'ring', at: 23, price: 53.6, step: 1 },
				{ type: 'ring', at: 34, price: 55.5, step: 2 },
				{ type: 'note', at: 45, price: 54.3, label: 'out', place: 'below', step: 3 },
			],
			steps: [{ until: 27, text: 's1' }, { until: 37, text: 's2' }, { until: 45, text: 's3' }],
		},
	},
];
