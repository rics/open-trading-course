import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'line',
		scene: {
			kind: 'candles',
			candles: walk(90, [[5, 86.2], [5, 89.5], [5, 85.5], [6, 90.4], [6, 85.9], [6, 89.8]], { seed: 6, wick: 0.4, noise: 0.5 }),
			range: [83.6, 92],
			ticks: [84, 86, 88, 90],
			marks: [
				{ type: 'line', tone: 'level', price: 85.8, from: 4, label: 'line', labelAt: 'below', step: 1 },
				{ type: 'note', at: 14, price: 85.1, label: 'over', place: 'below', step: 2 },
				{ type: 'note', at: 26, price: 85.5, label: 'over2', place: 'below', step: 3 },
			],
			steps: [{ until: 4, text: 'a1' }, { until: 14, text: 'a2' }, { until: 26, text: 'a3' }],
		},
	},
	{
		id: 'zone',
		scene: {
			kind: 'candles',
			candles: walk(90, [[5, 86.2], [5, 89.5], [5, 85.5], [6, 90.4], [6, 85.9], [6, 89.8]], { seed: 6, wick: 0.4, noise: 0.5 }),
			range: [83.6, 92],
			ticks: [84, 86, 88, 90],
			marks: [
				{ type: 'zone', low: 85.1, high: 86.2, from: 4, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 4, price: 85.8, step: 1 },
				{ type: 'ring', at: 14, price: 85.1, step: 2 },
				{ type: 'ring', at: 26, price: 85.5, step: 2 },
			],
			steps: [{ until: 4, text: 'b1' }, { until: 26, text: 'b2' }, { until: 32, text: 'b3' }],
		},
	},
];
