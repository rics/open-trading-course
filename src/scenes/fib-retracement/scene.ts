import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(50, [[11, 60], [8, 55.1], [9, 63.5]], { seed: 23, wick: 0.35, noise: 0.4 }),
			range: [48.5, 65],
			ticks: [50, 53, 56, 59, 62],
			marks: [
				{ type: 'trend', tone: 'level', from: [0, 50], to: [10, 60], label: 'leg', step: 1 },
				{ type: 'line', tone: 'level', price: 56.2, from: 10, to: 27, label: 'a', step: 2 },
				{ type: 'line', tone: 'level', price: 55, from: 10, to: 27, label: 'b', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'level', price: 53.8, from: 10, to: 27, label: 'c', labelAt: 'below', step: 2 },
				{ type: 'ring', at: 18, price: 54.75, step: 3 },
			],
			steps: [{ until: 10, text: 's1' }, { until: 18, text: 's2' }, { until: 27, text: 's3' }],
		},
	},
];
