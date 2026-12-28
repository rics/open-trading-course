import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'ok',
		scene: {
			kind: 'candles',
			candles: walk(60, [[9, 50], [6, 54], [6, 50.2], [6, 55], [3, 54.6], [7, 59.4]], { seed: 42, wick: 0.4, noise: 0.35 }),
			range: [46.5, 61.5],
			ticks: [48, 52, 56, 60],
			marks: [
				{ type: 'note', at: 8, price: 49.1, label: 'a', place: 'below', step: 1 },
				{ type: 'note', at: 20, price: 49.3, label: 'b', place: 'below', step: 1 },
				{ type: 'line', tone: 'entry', price: 54.4, from: 14, to: 36, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 49.1, from: 22, to: 36, label: 'stop', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'target', price: 59.2, from: 22, to: 36, label: 'target', labelAt: 'above', step: 2 },
			],
			steps: [{ until: 20, text: 's1' }, { until: 26, text: 's2' }, { until: 36, text: 'e.ok' }],
		},
	},
	{
		id: 'fail',
		scene: {
			kind: 'candles',
			candles: walk(60, [[9, 50], [6, 54], [6, 50.2], [6, 55], [8, 48]], { seed: 42, wick: 0.4, noise: 0.35 }),
			range: [46.5, 61.5],
			ticks: [48, 52, 56, 60],
			marks: [
				{ type: 'note', at: 8, price: 49.1, label: 'a', place: 'below', step: 1 },
				{ type: 'note', at: 20, price: 49.3, label: 'b', place: 'below', step: 1 },
				{ type: 'line', tone: 'entry', price: 54.4, from: 14, to: 34, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 49.1, from: 22, to: 34, label: 'stop', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'target', price: 59.2, from: 22, to: 34, label: 'target', labelAt: 'above', step: 2 },
			],
			steps: [{ until: 20, text: 's1' }, { until: 26, text: 's2' }, { until: 34, text: 'e.fail' }],
		},
	},
];
