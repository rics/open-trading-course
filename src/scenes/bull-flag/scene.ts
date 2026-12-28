import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'ok',
		scene: {
			kind: 'candles',
			candles: walk(48, [[8, 58], [3, 56.2], [3, 57.2], [3, 55.2], [3, 56.2], [2, 54.6], [4, 57.9], [8, 64]], { seed: 50, wick: 0.4, noise: 0.35 }),
			range: [46, 66],
			ticks: [48, 52, 56, 60, 64],
			marks: [
				{ type: 'trend', tone: 'entry', from: [7, 58.4], to: [22, 56.1], label: 'flag', step: 1 },
				{ type: 'trend', tone: 'entry', from: [10, 55.8], to: [22, 54], step: 1 },
				{ type: 'box', tone: 'reward', from: 0, to: 7, p1: 48, p2: 58, label: 'pole', step: 1 },
				{ type: 'line', tone: 'entry', price: 56.5, from: 19, to: 33, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 53.9, from: 27, to: 33, label: 'stop', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'target', price: 64.2, from: 27, to: 33, label: 'target', labelAt: 'above', step: 2 },
			],
			steps: [{ until: 21, text: 's1' }, { until: 25, text: 's2' }, { until: 33, text: 'e.ok' }],
		},
	},
	{
		id: 'fail',
		scene: {
			kind: 'candles',
			candles: walk(48, [[8, 58], [3, 56.2], [3, 57.2], [3, 55.2], [3, 56.2], [2, 54.6], [4, 57.9], [8, 50.4]], { seed: 50, wick: 0.4, noise: 0.35 }),
			range: [46, 66],
			ticks: [48, 52, 56, 60, 64],
			marks: [
				{ type: 'trend', tone: 'entry', from: [7, 58.4], to: [22, 56.1], label: 'flag', step: 1 },
				{ type: 'trend', tone: 'entry', from: [10, 55.8], to: [22, 54], step: 1 },
				{ type: 'box', tone: 'reward', from: 0, to: 7, p1: 48, p2: 58, label: 'pole', step: 1 },
				{ type: 'line', tone: 'entry', price: 56.5, from: 19, to: 33, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 53.9, from: 27, to: 33, label: 'stop', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'target', price: 64.2, from: 27, to: 33, label: 'target', labelAt: 'above', step: 2 },
			],
			steps: [{ until: 21, text: 's1' }, { until: 25, text: 's2' }, { until: 33, text: 'e.fail' }],
		},
	},
];
