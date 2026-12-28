import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'ok',
		scene: {
			kind: 'candles',
			candles: walk(48, [[8, 56], [4, 51], [6, 57.5], [4, 53.8], [6, 58.8], [4, 56.3], [5, 59.6], [6, 55], [2, 55.7], [7, 50.9]], { seed: 51, wick: 0.4, noise: 0.35 }),
			range: [46.5, 65],
			ticks: [48, 52, 56, 60, 64],
			marks: [
				{ type: 'trend', tone: 'entry', from: [7, 56.6], to: [36, 60.3], step: 1 },
				{ type: 'trend', tone: 'entry', from: [11, 50.6], to: [38, 57.7], label: 'wedge', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'entry', price: 55.9, from: 32, to: 51, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 60.7, from: 40, to: 51, label: 'stop', labelAt: 'above', step: 2 },
				{ type: 'line', tone: 'target', price: 51, from: 40, to: 51, label: 'target', labelAt: 'below', step: 2 },
			],
			steps: [{ until: 36, text: 's1' }, { until: 42, text: 's2' }, { until: 51, text: 'e.ok' }],
		},
	},
	{
		id: 'fail',
		scene: {
			kind: 'candles',
			candles: walk(48, [[8, 56], [4, 51], [6, 57.5], [4, 53.8], [6, 58.8], [4, 56.3], [5, 59.6], [6, 55], [9, 63]], { seed: 51, wick: 0.4, noise: 0.35 }),
			range: [46.5, 65],
			ticks: [48, 52, 56, 60, 64],
			marks: [
				{ type: 'trend', tone: 'entry', from: [7, 56.6], to: [36, 60.3], step: 1 },
				{ type: 'trend', tone: 'entry', from: [11, 50.6], to: [38, 57.7], label: 'wedge', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'entry', price: 55.9, from: 32, to: 51, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 60.7, from: 40, to: 51, label: 'stop', labelAt: 'above', step: 2 },
				{ type: 'line', tone: 'target', price: 51, from: 40, to: 51, label: 'target', labelAt: 'below', step: 2 },
			],
			steps: [{ until: 36, text: 's1' }, { until: 42, text: 's2' }, { until: 51, text: 'e.fail' }],
		},
	},
];
