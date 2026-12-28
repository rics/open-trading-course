import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(50, [[6, 51], [6, 50.2], [5, 57], [7, 60], [9, 53.4], [6, 51.3], [8, 56.6]], { seed: 14, wick: 0.4, noise: 0.4 }),
			range: [48.5, 61.5],
			ticks: [50, 52, 54, 56, 58, 60],
			marks: [
				{ type: 'zone', low: 50, high: 51.4, from: 0, to: 46, label: 'base', labelAt: 'below', step: 1 },
				{ type: 'note', at: 24, price: 60.8, label: 'top', place: 'above', step: 2 },
				{ type: 'ring', at: 38, price: 51, step: 3 },
			],
			steps: [{ until: 17, text: 's1' }, { until: 24, text: 's2' }, { until: 46, text: 's3' }],
		},
	},
];
