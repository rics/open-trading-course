import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'ok',
		scene: {
			kind: 'candles',
			candles: walk(50, [[9, 60], [6, 56], [6, 59.8], [6, 55], [3, 55.4], [7, 50.6]], { seed: 41, wick: 0.4, noise: 0.35 }),
			range: [48.5, 63.5],
			ticks: [50, 54, 58, 62],
			marks: [
				{ type: 'note', at: 8, price: 60.9, label: 'a', place: 'above', step: 1 },
				{ type: 'note', at: 20, price: 60.7, label: 'b', place: 'above', step: 1 },
				{ type: 'line', tone: 'entry', price: 55.6, from: 14, to: 36, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 60.9, from: 22, to: 36, label: 'stop', labelAt: 'above', step: 2 },
				{ type: 'line', tone: 'target', price: 50.8, from: 22, to: 36, label: 'target', labelAt: 'below', step: 2 },
			],
			steps: [{ until: 20, text: 's1' }, { until: 26, text: 's2' }, { until: 36, text: 'e.ok' }],
		},
	},
	{
		id: 'fail',
		scene: {
			kind: 'candles',
			candles: walk(50, [[9, 60], [6, 56], [6, 59.8], [6, 55], [8, 62]], { seed: 41, wick: 0.4, noise: 0.35 }),
			range: [48.5, 63.5],
			ticks: [50, 54, 58, 62],
			marks: [
				{ type: 'note', at: 8, price: 60.9, label: 'a', place: 'above', step: 1 },
				{ type: 'note', at: 20, price: 60.7, label: 'b', place: 'above', step: 1 },
				{ type: 'line', tone: 'entry', price: 55.6, from: 14, to: 34, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 60.9, from: 22, to: 34, label: 'stop', labelAt: 'above', step: 2 },
				{ type: 'line', tone: 'target', price: 50.8, from: 22, to: 34, label: 'target', labelAt: 'below', step: 2 },
			],
			steps: [{ until: 20, text: 's1' }, { until: 26, text: 's2' }, { until: 34, text: 'e.fail' }],
		},
	},
];
