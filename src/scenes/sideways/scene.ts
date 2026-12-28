import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(60, [[5, 64], [5, 60.6], [5, 63.8], [5, 60.4], [5, 64.1], [5, 60.8]], { seed: 3, wick: 0.4 }),
			range: [57.6, 67.6],
			ticks: [58, 60, 62, 64, 66],
			marks: [
				{ type: 'zone', low: 63.6, high: 64.6, from: 3, label: 'top', labelAt: 'above', step: 2 },
				{ type: 'zone', low: 59.8, high: 60.8, from: 3, label: 'bottom', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'entry', price: 62.3, from: 3, label: 'mid', step: 3 },
			],
			steps: [{ until: 9, text: 's1' }, { until: 19, text: 's2' }, { until: 29, text: 's3' }],
		},
	},
];
