import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'ok',
		scene: {
			kind: 'candles',
			candles: walk(62, [[7, 54], [5, 59], [5, 54.1], [4, 57], [4, 54], [3, 55.6], [4, 52.4], [2, 53.1], [7, 47.8]], { seed: 48, wick: 0.4, noise: 0.35 }),
			range: [45.5, 63.5],
			ticks: [48, 52, 56, 60],
			marks: [
				{ type: 'trend', tone: 'level', from: [11, 59.4], to: [27, 55.8], label: 'highs', step: 1 },
				{ type: 'line', tone: 'entry', price: 53.6, from: 6, to: 40, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 56.4, from: 14, to: 40, label: 'stop', labelAt: 'above', step: 2 },
				{ type: 'line', tone: 'target', price: 47.8, from: 14, to: 40, label: 'target', labelAt: 'below', step: 2 },
			],
			steps: [{ until: 27, text: 's1' }, { until: 31, text: 's2' }, { until: 40, text: 'e.ok' }],
		},
	},
	{
		id: 'fail',
		scene: {
			kind: 'candles',
			candles: walk(62, [[7, 54], [5, 59], [5, 54.1], [4, 57], [4, 54], [3, 55.6], [4, 52.4], [9, 60]], { seed: 48, wick: 0.4, noise: 0.35 }),
			range: [45.5, 63.5],
			ticks: [48, 52, 56, 60],
			marks: [
				{ type: 'trend', tone: 'level', from: [11, 59.4], to: [27, 55.8], label: 'highs', step: 1 },
				{ type: 'line', tone: 'entry', price: 53.6, from: 6, to: 40, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 56.4, from: 14, to: 40, label: 'stop', labelAt: 'above', step: 2 },
				{ type: 'line', tone: 'target', price: 47.8, from: 14, to: 40, label: 'target', labelAt: 'below', step: 2 },
			],
			steps: [{ until: 27, text: 's1' }, { until: 31, text: 's2' }, { until: 40, text: 'e.fail' }],
		},
	},
];
