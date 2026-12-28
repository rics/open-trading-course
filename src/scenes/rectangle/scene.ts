import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'ok',
		scene: {
			kind: 'candles',
			candles: walk(48, [[7, 56], [5, 52], [5, 55.8], [5, 52.1], [5, 56], [4, 53], [4, 57.5], [2, 56.9], [7, 61.4]], { seed: 53, wick: 0.4, noise: 0.35 }),
			range: [46.5, 63],
			ticks: [48, 52, 56, 60],
			marks: [
				{ type: 'zone', low: 51.6, high: 56.4, from: 6, to: 30, label: 'box', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'entry', price: 56.4, from: 6, to: 43, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 54, from: 14, to: 43, label: 'stop', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'target', price: 61.2, from: 14, to: 43, label: 'target', labelAt: 'above', step: 2 },
			],
			steps: [{ until: 30, text: 's1' }, { until: 34, text: 's2' }, { until: 43, text: 'e.ok' }],
		},
	},
	{
		id: 'fail',
		scene: {
			kind: 'candles',
			candles: walk(48, [[7, 56], [5, 52], [5, 55.8], [5, 52.1], [5, 56], [4, 53], [4, 57.5], [9, 50.6]], { seed: 53, wick: 0.4, noise: 0.35 }),
			range: [46.5, 63],
			ticks: [48, 52, 56, 60],
			marks: [
				{ type: 'zone', low: 51.6, high: 56.4, from: 6, to: 30, label: 'box', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'entry', price: 56.4, from: 6, to: 43, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 54, from: 14, to: 43, label: 'stop', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'target', price: 61.2, from: 14, to: 43, label: 'target', labelAt: 'above', step: 2 },
			],
			steps: [{ until: 30, text: 's1' }, { until: 34, text: 's2' }, { until: 43, text: 'e.fail' }],
		},
	},
];
