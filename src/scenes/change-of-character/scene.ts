import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(50, [[6, 55], [4, 53], [6, 58], [4, 56], [5, 59], [7, 54.6], [4, 56.4], [7, 52]], { seed: 17, wick: 0.4, noise: 0.4 }),
			range: [48.5, 61],
			ticks: [50, 52, 54, 56, 58, 60],
			marks: [
				{ type: 'line', tone: 'level', price: 55.6, from: 19, to: 35, label: 'low', labelAt: 'below', step: 1 },
				{ type: 'note', at: 29, price: 58.4, label: 'choch', place: 'above', step: 2 },
				{ type: 'note', at: 35, price: 57.6, label: 'lower', place: 'above', step: 3 },
				{ type: 'ring', at: 35, price: 56.8, step: 3 },
			],
			steps: [{ until: 24, text: 's1' }, { until: 31, text: 's2' }, { until: 35, text: 's3' }, { until: 42, text: 's4' }],
		},
	},
];
