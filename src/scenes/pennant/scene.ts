import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'ok',
		scene: {
			kind: 'candles',
			candles: walk(48, [[8, 58], [3, 54.6], [3, 57], [3, 55.4], [2, 56.5], [2, 55.8], [3, 58], [2, 57.7], [7, 64]], { seed: 50, wick: 0.4, noise: 0.35 }),
			range: [46, 66.5],
			ticks: [48, 52, 56, 60, 64],
			marks: [
				{ type: 'trend', tone: 'entry', from: [7, 58.4], to: [20, 56.4], label: 'flag', step: 1 },
				{ type: 'trend', tone: 'entry', from: [10, 54.2], to: [20, 55.5], step: 1 },
				{ type: 'box', tone: 'reward', from: 0, to: 7, p1: 48, p2: 58, label: 'pole', step: 1 },
				{ type: 'line', tone: 'entry', price: 56.8, from: 17, to: 32, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 54.1, from: 25, to: 32, label: 'stop', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'target', price: 64.4, from: 25, to: 32, label: 'target', labelAt: 'above', step: 2 },
			],
			steps: [{ until: 20, text: 's1' }, { until: 23, text: 's2' }, { until: 32, text: 'e.ok' }],
		},
	},
	{
		id: 'fail',
		scene: {
			kind: 'candles',
			candles: walk(48, [[8, 58], [3, 54.6], [3, 57], [3, 55.4], [2, 56.5], [2, 55.8], [3, 58], [9, 50.4]], { seed: 50, wick: 0.4, noise: 0.35 }),
			range: [46, 66.5],
			ticks: [48, 52, 56, 60, 64],
			marks: [
				{ type: 'trend', tone: 'entry', from: [7, 58.4], to: [20, 56.4], label: 'flag', step: 1 },
				{ type: 'trend', tone: 'entry', from: [10, 54.2], to: [20, 55.5], step: 1 },
				{ type: 'box', tone: 'reward', from: 0, to: 7, p1: 48, p2: 58, label: 'pole', step: 1 },
				{ type: 'line', tone: 'entry', price: 56.8, from: 17, to: 32, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 54.1, from: 25, to: 32, label: 'stop', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'target', price: 64.4, from: 25, to: 32, label: 'target', labelAt: 'above', step: 2 },
			],
			steps: [{ until: 20, text: 's1' }, { until: 23, text: 's2' }, { until: 32, text: 'e.fail' }],
		},
	},
];
