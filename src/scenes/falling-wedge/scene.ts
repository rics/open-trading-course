import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'ok',
		scene: {
			kind: 'candles',
			candles: walk(60, [[8, 52], [4, 57], [6, 50.5], [4, 54.2], [6, 49.2], [4, 51.7], [5, 48.4], [6, 53], [2, 52.4], [7, 57.1]], { seed: 53, wick: 0.4, noise: 0.35 }),
			range: [43, 61.5],
			ticks: [44, 48, 52, 56, 60],
			marks: [
				{ type: 'trend', tone: 'entry', from: [7, 51.4], to: [36, 47.7], step: 1 },
				{ type: 'trend', tone: 'entry', from: [11, 57.4], to: [38, 50.3], label: 'wedge', step: 1 },
				{ type: 'line', tone: 'entry', price: 52.1, from: 32, to: 51, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 47.3, from: 40, to: 51, label: 'stop', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'target', price: 57, from: 40, to: 51, label: 'target', labelAt: 'above', step: 2 },
			],
			steps: [{ until: 36, text: 's1' }, { until: 42, text: 's2' }, { until: 51, text: 'e.ok' }],
		},
	},
	{
		id: 'fail',
		scene: {
			kind: 'candles',
			candles: walk(60, [[8, 52], [4, 57], [6, 50.5], [4, 54.2], [6, 49.2], [4, 51.7], [5, 48.4], [6, 53], [9, 45]], { seed: 53, wick: 0.4, noise: 0.35 }),
			range: [43, 61.5],
			ticks: [44, 48, 52, 56, 60],
			marks: [
				{ type: 'trend', tone: 'entry', from: [7, 51.4], to: [36, 47.7], step: 1 },
				{ type: 'trend', tone: 'entry', from: [11, 57.4], to: [38, 50.3], label: 'wedge', step: 1 },
				{ type: 'line', tone: 'entry', price: 52.1, from: 32, to: 51, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 47.3, from: 40, to: 51, label: 'stop', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'target', price: 57, from: 40, to: 51, label: 'target', labelAt: 'above', step: 2 },
			],
			steps: [{ until: 36, text: 's1' }, { until: 42, text: 's2' }, { until: 51, text: 'e.fail' }],
		},
	},
];
