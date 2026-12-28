import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(50, [[10, 60], [7, 55], [9, 62.9], [3, 61.4], [5, 65]], { seed: 24, wick: 0.35, noise: 0.4 }),
			range: [48.5, 73],
			ticks: [50, 55, 60, 65, 70],
			marks: [
				{ type: 'trend', tone: 'level', from: [0, 50], to: [9, 60], label: 'leg', step: 1 },
				{ type: 'ring', at: 16, price: 54.7, step: 1 },
				{ type: 'line', tone: 'target', price: 65, from: 17, to: 33, label: 'p100', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'target', price: 71.2, from: 17, to: 33, label: 'p162', step: 2 },
				{ type: 'ring', at: 33, price: 65.3, step: 3 },
			],
			steps: [{ until: 16, text: 's1' }, { until: 17, text: 's2' }, { until: 33, text: 's3' }],
		},
	},
];
