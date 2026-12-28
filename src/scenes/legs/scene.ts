import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(60, [[8, 68], [5, 65], [8, 73.5], [6, 69.5], [9, 75]], { seed: 3, wick: 0.4, noise: 0.4 }),
			range: [58, 78],
			ticks: [60, 64, 68, 72, 76],
			marks: [
				{ type: 'trend', tone: 'target', from: [0, 60], to: [7, 68], label: 'l1', step: 1 },
				{ type: 'trend', tone: 'stop', from: [8, 68], to: [12, 65], label: 'c1', labelAt: 'below', step: 2 },
				{ type: 'trend', tone: 'target', from: [13, 65], to: [20, 73.5], label: 'l2', step: 3 },
				{ type: 'trend', tone: 'stop', from: [21, 73.5], to: [26, 69.5], label: 'c2', labelAt: 'below', step: 4 },
				{ type: 'trend', tone: 'target', from: [27, 69.5], to: [35, 75], label: 'l3', step: 4 },
			],
			steps: [{ until: 7, text: 's1' }, { until: 12, text: 's2' }, { until: 20, text: 's3' }, { until: 35, text: 's4' }],
		},
	},
];
