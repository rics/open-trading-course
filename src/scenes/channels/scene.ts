import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'up',
		scene: {
			kind: 'candles',
			candles: walk(50, [[6, 55], [5, 52.4], [7, 58.2], [5, 55.3], [7, 61.2], [5, 58.2]], { seed: 4, wick: 0.4, noise: 0.4 }),
			range: [48.5, 64],
			ticks: [50, 54, 58, 62],
			marks: [
				{ type: 'trend', tone: 'level', from: [5, 55.4], to: [34, 62.8], label: 'top', step: 1 },
				{ type: 'trend', tone: 'level', from: [10, 52], to: [34, 57.8], label: 'bottom', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 29, price: 61.6, step: 2 },
				{ type: 'ring', at: 34, price: 57.8, step: 2 },
			],
			steps: [{ until: 22, text: 'u1' }, { until: 34, text: 'u2' }],
		},
	},
	{
		id: 'down',
		scene: {
			kind: 'candles',
			candles: walk(60, [[6, 55], [5, 57.6], [7, 51.8], [5, 54.7], [7, 48.8], [5, 51.8]], { seed: 4, wick: 0.4, noise: 0.4 }),
			range: [46, 61.5],
			ticks: [48, 52, 56, 60],
			marks: [
				{ type: 'trend', tone: 'level', from: [10, 58], to: [34, 52.2], label: 'top', step: 1 },
				{ type: 'trend', tone: 'level', from: [5, 54.6], to: [34, 47.2], label: 'bottom', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 34, price: 52.2, step: 2 },
			],
			steps: [{ until: 22, text: 'd1' }, { until: 34, text: 'd2' }],
		},
	},
	{
		id: 'flat',
		scene: {
			kind: 'candles',
			candles: walk(52, [[5, 54], [6, 50.5], [6, 54.1], [6, 50.4], [5, 54], [6, 50.6]], { seed: 6, wick: 0.4, noise: 0.4 }),
			range: [48.5, 56.5],
			ticks: [50, 52, 54, 56],
			marks: [
				{ type: 'line', tone: 'level', price: 54.5, from: 3, to: 33, label: 'top', step: 1 },
				{ type: 'line', tone: 'level', price: 50.1, from: 9, to: 33, label: 'bottom', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 27, price: 54.4, step: 2 },
			],
			steps: [{ until: 22, text: 'f1' }, { until: 33, text: 'f2' }],
		},
	},
];
