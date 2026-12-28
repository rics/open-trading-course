import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'ok',
		scene: {
			kind: 'candles',
			candles: walk(60, [[8, 53], [4, 56], [6, 50], [6, 55.8], [5, 52.8], [5, 57], [3, 56.5], [7, 62.8]], { seed: 47, wick: 0.4, noise: 0.35 }),
			range: [46.5, 65],
			ticks: [48, 52, 56, 60, 64],
			marks: [
				{ type: 'note', at: 7, price: 52.2, label: 'ls', place: 'below', step: 1 },
				{ type: 'note', at: 17, price: 49.1, label: 'head', place: 'below', step: 1 },
				{ type: 'note', at: 28, price: 52, label: 'rs', place: 'below', step: 1 },
				{ type: 'line', tone: 'entry', price: 56.3, from: 11, to: 43, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 52, from: 19, to: 43, label: 'stop', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'target', price: 63, from: 19, to: 43, label: 'target', labelAt: 'above', step: 2 },
			],
			steps: [{ until: 28, text: 's1' }, { until: 33, text: 's2' }, { until: 43, text: 'e.ok' }],
		},
	},
	{
		id: 'fail',
		scene: {
			kind: 'candles',
			candles: walk(60, [[8, 53], [4, 56], [6, 50], [6, 55.8], [5, 52.8], [5, 57], [9, 48.8]], { seed: 47, wick: 0.4, noise: 0.35 }),
			range: [46.5, 65],
			ticks: [48, 52, 56, 60, 64],
			marks: [
				{ type: 'note', at: 7, price: 52.2, label: 'ls', place: 'below', step: 1 },
				{ type: 'note', at: 17, price: 49.1, label: 'head', place: 'below', step: 1 },
				{ type: 'note', at: 28, price: 52, label: 'rs', place: 'below', step: 1 },
				{ type: 'line', tone: 'entry', price: 56.3, from: 11, to: 42, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 52, from: 19, to: 42, label: 'stop', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'target', price: 63, from: 19, to: 42, label: 'target', labelAt: 'above', step: 2 },
			],
			steps: [{ until: 28, text: 's1' }, { until: 33, text: 's2' }, { until: 42, text: 'e.fail' }],
		},
	},
];
