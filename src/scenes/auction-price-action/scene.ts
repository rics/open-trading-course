import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(50, [[5, 51], [5, 49.6], [5, 50.8], [5, 55], [5, 54.1], [5, 55.6], [5, 54.2], [5, 55.4]], { seed: 12, wick: 0.35, noise: 0.4 }),
			range: [48.5, 57],
			ticks: [49, 51, 53, 55, 57],
			marks: [
				{ type: 'zone', low: 49.2, high: 51.4, from: 0, to: 14, label: 'fair', labelAt: 'below', step: 1 },
				{ type: 'box', tone: 'reward', from: 15, to: 19, p1: 50.8, p2: 55, step: 2 },
				{ type: 'zone', low: 53.7, high: 56, from: 20, to: 39, label: 'fair2', labelAt: 'below', step: 3 },
			],
			steps: [{ until: 14, text: 's1' }, { until: 19, text: 's2' }, { until: 39, text: 's3' }],
		},
	},
];
