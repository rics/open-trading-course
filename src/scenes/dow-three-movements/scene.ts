import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(40, [[8, 48], [5, 44.5], [9, 55], [6, 50.5], [9, 62], [7, 56.8], [6, 64]], { seed: 21, wick: 0.4, noise: 0.5 }),
			range: [38, 67],
			ticks: [40, 46, 52, 58, 64],
			marks: [
				{ type: 'trend', tone: 'target', from: [0, 40], to: [49, 63], label: 'primary', step: 1 },
				{ type: 'trend', tone: 'stop', from: [22, 55], to: [27, 50.5], label: 'secondary', labelAt: 'below', step: 2 },
				{ type: 'trend', tone: 'stop', from: [37, 62], to: [43, 56.8], step: 2 },
				{ type: 'ring', at: 33, price: 56.8, step: 3 },
				{ type: 'ring', at: 24, price: 53.3, step: 3 },
				{ type: 'ring', at: 39, price: 60.4, step: 3 },
			],
			steps: [{ until: 49, text: 's1' }, { until: 49, text: 's2' }, { until: 49, text: 's3' }],
		},
	},
];
