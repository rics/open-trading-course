import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'ok',
		scene: {
			kind: 'candles',
			candles: walk(48, [[7, 56], [5, 51], [5, 55.9], [4, 53], [4, 56], [3, 54.4], [4, 57.6], [2, 56.9], [7, 62.2]], { seed: 48, wick: 0.4, noise: 0.35 }),
			range: [46.5, 64],
			ticks: [48, 52, 56, 60, 64],
			marks: [
				{ type: 'trend', tone: 'level', from: [11, 50.6], to: [27, 54.2], label: 'lows', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'entry', price: 56.4, from: 6, to: 40, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 53.6, from: 14, to: 40, label: 'stop', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'target', price: 62.2, from: 14, to: 40, label: 'target', labelAt: 'above', step: 2 },
			],
			steps: [{ until: 27, text: 's1' }, { until: 31, text: 's2' }, { until: 40, text: 'e.ok' }],
		},
	},
	{
		id: 'fail',
		scene: {
			kind: 'candles',
			candles: walk(48, [[7, 56], [5, 51], [5, 55.9], [4, 53], [4, 56], [3, 54.4], [4, 57.6], [9, 50]], { seed: 48, wick: 0.4, noise: 0.35 }),
			range: [46.5, 64],
			ticks: [48, 52, 56, 60, 64],
			marks: [
				{ type: 'trend', tone: 'level', from: [11, 50.6], to: [27, 54.2], label: 'lows', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'entry', price: 56.4, from: 6, to: 40, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 53.6, from: 14, to: 40, label: 'stop', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'target', price: 62.2, from: 14, to: 40, label: 'target', labelAt: 'above', step: 2 },
			],
			steps: [{ until: 27, text: 's1' }, { until: 31, text: 's2' }, { until: 40, text: 'e.fail' }],
		},
	},
];
