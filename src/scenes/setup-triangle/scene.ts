import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[6, 55.8], [5, 51.6], [5, 55.7], [4, 53.2], [4, 55.6], [3, 54.5]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(54.5, [[55.3], [56.8, .2, .1], [57.6, .2, .2], [57.2], [58.1], [59.0], [58.7], [59.8], [60.7, .2]])],
			range: [48.8, 62.4],
			ticks: [50, 52, 54, 56, 58, 60],
			marks: [
				{ type: 'line', tone: 'level', price: 56.1, from: 5, label: 'top', labelAt: 'above', step: 1 },
				{ type: 'trend', tone: 'level', from: [10, 51.25], to: [19, 52.9], extend: true, step: 1 },
				{ type: 'ring', at: 28, price: 56.8, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 57.1, from: 28, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 55.0, from: 28, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 29, to: 35, p1: 57.1, p2: 55.0, step: 4 },
				{ type: 'line', tone: 'target', price: 60.8, from: 24, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 29, to: 35, p1: 57.1, p2: 60.8, step: 4 },
			],
			steps: [{ until: 27, text: 's1' }, { until: 28, text: 's2' }, { until: 29, text: 's3' }, { until: 29, text: 's4' }, { until: 35, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[6, 55.8], [5, 51.6], [5, 55.7], [4, 53.2], [4, 55.6], [3, 54.5]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(54.5, [[55.3], [56.8, .2, .1], [57.5, .2, .2], [56.9], [57.2], [56.0], [55.4], [54.6]])],
			range: [48.8, 62.4],
			ticks: [50, 52, 54, 56, 58, 60],
			marks: [
				{ type: 'line', tone: 'level', price: 56.1, from: 5, label: 'top', labelAt: 'above', step: 1 },
				{ type: 'trend', tone: 'level', from: [10, 51.25], to: [19, 52.9], extend: true, step: 1 },
				{ type: 'ring', at: 28, price: 56.8, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 57.1, from: 28, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 55.0, from: 28, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 29, to: 34, p1: 57.1, p2: 55.0, step: 4 },
				{ type: 'line', tone: 'target', price: 60.8, from: 24, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 29, to: 34, p1: 57.1, p2: 60.8, step: 4 },
			],
			steps: [{ until: 27, text: 's1' }, { until: 28, text: 's2' }, { until: 29, text: 's3' }, { until: 29, text: 's4' }, { until: 34, text: 'b5' }],
		},
	},
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[6, 55.8], [5, 51.6], [5, 55.7], [4, 53.2], [4, 55.6], [3, 54.5]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(54.5, [[55.3], [54.9, .2, .2], [55.4, .2, .2], [55.1, .2, .1], [55.5, .2, .1], [55.3], [54.6], [53.8], [52.9]])],
			range: [48.8, 62.4],
			ticks: [50, 52, 54, 56, 58, 60],
			marks: [
				{ type: 'line', tone: 'level', price: 56.1, from: 5, label: 'top', labelAt: 'above', step: 1 },
				{ type: 'trend', tone: 'level', from: [10, 51.25], to: [19, 52.9], step: 1 },
				{ type: 'ring', at: 31, price: 55.5, step: 2 },
			],
			steps: [{ until: 26, text: 'k1' }, { until: 31, text: 'k2' }, { until: 35, text: 'k3' }],
		},
	},
];
