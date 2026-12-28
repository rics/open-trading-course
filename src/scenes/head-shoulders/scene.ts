import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'ok',
		scene: {
			kind: 'candles',
			candles: walk(50, [[8, 57], [4, 54], [6, 60], [6, 54.2], [5, 57.2], [5, 53], [3, 53.6], [7, 47.4]], { seed: 46, wick: 0.4, noise: 0.35 }),
			range: [45, 63.5],
			ticks: [48, 52, 56, 60],
			marks: [
				{ type: 'note', at: 7, price: 57.8, label: 'ls', place: 'above', step: 1 },
				{ type: 'note', at: 17, price: 60.9, label: 'head', place: 'above', step: 1 },
				{ type: 'note', at: 28, price: 58, label: 'rs', place: 'above', step: 1 },
				{ type: 'line', tone: 'entry', price: 53.7, from: 11, to: 43, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 57.9, from: 19, to: 43, label: 'stop', labelAt: 'above', step: 2 },
				{ type: 'line', tone: 'target', price: 47.2, from: 19, to: 43, label: 'target', labelAt: 'below', step: 2 },
			],
			steps: [{ until: 28, text: 's1' }, { until: 33, text: 's2' }, { until: 43, text: 'e.ok' }],
		},
	},
	{
		id: 'fail',
		scene: {
			kind: 'candles',
			candles: walk(50, [[8, 57], [4, 54], [6, 60], [6, 54.2], [5, 57.2], [5, 53], [9, 61.5]], { seed: 46, wick: 0.4, noise: 0.35 }),
			range: [45, 63.5],
			ticks: [48, 52, 56, 60],
			marks: [
				{ type: 'note', at: 7, price: 57.8, label: 'ls', place: 'above', step: 1 },
				{ type: 'note', at: 17, price: 60.9, label: 'head', place: 'above', step: 1 },
				{ type: 'note', at: 28, price: 58, label: 'rs', place: 'above', step: 1 },
				{ type: 'line', tone: 'entry', price: 53.7, from: 11, to: 42, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 57.9, from: 19, to: 42, label: 'stop', labelAt: 'above', step: 2 },
				{ type: 'line', tone: 'target', price: 47.2, from: 19, to: 42, label: 'target', labelAt: 'below', step: 2 },
			],
			steps: [{ until: 28, text: 's1' }, { until: 33, text: 's2' }, { until: 42, text: 'e.fail' }],
		},
	},
];
