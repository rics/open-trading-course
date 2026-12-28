import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(50, [[7, 55], [5, 52.8], [7, 58], [5, 55.4], [7, 60.6], [5, 58.2], [6, 62]], { seed: 18, wick: 0.4, noise: 0.4 }),
			range: [48.5, 63.5],
			ticks: [50, 54, 58, 62],
			marks: [
				{ type: 'ring', at: 11, price: 52.4, step: 1 },
				{ type: 'ring', at: 23, price: 55, step: 1 },
				{ type: 'ring', at: 35, price: 57.8, step: 1 },
				{ type: 'box', tone: 'reward', from: 12, to: 18, p1: 52.8, p2: 58, step: 2 },
				{ type: 'box', tone: 'reward', from: 24, to: 30, p1: 55.4, p2: 60.6, step: 2 },
				{ type: 'note', at: 18, price: 59, label: 'late', place: 'above', step: 3 },
				{ type: 'note', at: 30, price: 61.6, label: 'late', place: 'above', step: 3 },
			],
			steps: [{ until: 35, text: 's1' }, { until: 35, text: 's2' }, { until: 41, text: 's3' }],
		},
	},
];
