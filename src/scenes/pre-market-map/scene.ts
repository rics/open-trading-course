import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(80, [[5, 86], [5, 82.4], [6, 88.6], [5, 84.6], [5, 87.2]], { seed: 4, wick: 0.4, noise: 0.5 }),
			range: [78, 92],
			ticks: [80, 83, 86, 89],
			marks: [
				{ type: 'zone', low: 88.2, high: 89.2, from: 15, label: 'top', labelAt: 'above', step: 2 },
				{ type: 'zone', low: 83.8, high: 84.8, from: 8, label: 'bottom', labelAt: 'below', step: 2 },
			],
			steps: [{ until: 25, text: 's1' }, { until: 25, text: 's2' }, { until: 25, text: 's3' }, { until: 25, text: 's4' }],
		},
	},
];
