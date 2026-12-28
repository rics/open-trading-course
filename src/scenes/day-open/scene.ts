import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'trend',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[10, 53]], { seed: 3, wick: 0.4, noise: 0.4 }), ...walk(53.8, [[5, 55.2], [5, 54.2], [6, 56.2], [5, 55], [8, 57.6]], { seed: 5, wick: 0.35, noise: 0.4 })],
			range: [49, 59],
			ticks: [50, 52, 54, 56, 58],
			marks: [
				{ type: 'line', tone: 'level', price: 53.8, from: 10, to: 38, label: 'open', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 19, price: 53.9, step: 2 },
			],
			steps: [{ until: 11, text: 'a1' }, { until: 20, text: 'a2' }, { until: 38, text: 'a3' }],
		},
	},
	{
		id: 'chop',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[10, 53]], { seed: 3, wick: 0.4, noise: 0.4 }), ...walk(53.8, [[5, 54.9], [6, 52.9], [5, 54.7], [6, 52.8], [5, 54.5], [2, 53.7]], { seed: 6, wick: 0.35, noise: 0.4 })],
			range: [49, 57],
			ticks: [50, 52, 54, 56],
			marks: [
				{ type: 'line', tone: 'level', price: 53.8, from: 10, to: 38, label: 'open', labelAt: 'below', step: 1 },
			],
			steps: [{ until: 20, text: 'b1' }, { until: 38, text: 'b2' }],
		},
	},
];
