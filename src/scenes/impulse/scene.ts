import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(70, [[8, 78], [6, 75], [8, 83.5], [6, 80.4]], { seed: 12, wick: 0.4, noise: 0.5 }),
			range: [68.4, 86],
			ticks: [70, 74, 78, 82],
			marks: [
				{ type: 'trend', tone: 'target', from: [0, 70], to: [7, 78], label: 'i1', step: 1 },
				{ type: 'trend', tone: 'stop', from: [8, 78], to: [13, 75], label: 'c1', labelAt: 'below', step: 2 },
				{ type: 'trend', tone: 'target', from: [14, 75], to: [21, 83.5], label: 'i2', step: 3 },
			],
			steps: [{ until: 7, text: 's1' }, { until: 13, text: 's2' }, { until: 21, text: 's3' }, { until: 27, text: 's4' }],
		},
	},
];
