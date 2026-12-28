import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: [...walk(58, [[6, 50.6], [5, 54.8], [6, 50.9], [5, 54.3]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(54.3, [[56.0, .2, .1], [56.9, .2, .2], [56.4, .2, .3], [57.4], [58.3], [58.0], [59.2], [60.0, .2]])],
			range: [48.6, 61.6],
			ticks: [50, 52, 54, 56, 58, 60],
			marks: [
				{ type: 'zone', low: 50.2, high: 51.0, from: 5, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'level', price: 55.2, from: 10, to: 21, label: 'neck', labelAt: 'above', step: 1, hide: 3 },
				{ type: 'ring', at: 22, price: 56.0, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 56.3, from: 22, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 54.0, from: 22, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 23, to: 29, p1: 56.3, p2: 54.0, step: 4 },
				{ type: 'line', tone: 'target', price: 60.1, from: 18, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 23, to: 29, p1: 56.3, p2: 60.1, step: 4 },
			],
			steps: [{ until: 21, text: 's1' }, { until: 22, text: 's2' }, { until: 23, text: 's3' }, { until: 23, text: 's4' }, { until: 29, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: [...walk(58, [[6, 50.6], [5, 54.8], [6, 50.9], [5, 54.3]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(54.3, [[56.0, .2, .1], [56.7, .2, .2], [55.9], [56.1], [55.0], [54.4], [53.6]])],
			range: [48.6, 61.6],
			ticks: [50, 52, 54, 56, 58, 60],
			marks: [
				{ type: 'zone', low: 50.2, high: 51.0, from: 5, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'level', price: 55.2, from: 10, to: 21, label: 'neck', labelAt: 'above', step: 1, hide: 3 },
				{ type: 'ring', at: 22, price: 56.0, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 56.3, from: 22, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 54.0, from: 22, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 23, to: 28, p1: 56.3, p2: 54.0, step: 4 },
				{ type: 'line', tone: 'target', price: 60.1, from: 18, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 23, to: 28, p1: 56.3, p2: 60.1, step: 4 },
			],
			steps: [{ until: 21, text: 's1' }, { until: 22, text: 's2' }, { until: 23, text: 's3' }, { until: 23, text: 's4' }, { until: 28, text: 'b5' }],
		},
	},
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: [...walk(58, [[6, 50.6], [5, 54.8], [6, 50.9], [5, 54.3]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(54.3, [[54.9, .5, .2], [54.0], [53.1], [53.4], [52.1], [51.0], [49.7]])],
			range: [48.6, 61.6],
			ticks: [50, 52, 54, 56, 58, 60],
			marks: [
				{ type: 'zone', low: 50.2, high: 51.0, from: 5, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'level', price: 55.2, from: 10, label: 'neck', labelAt: 'above', step: 1 },
				{ type: 'ring', at: 22, price: 55.3, step: 2 },
			],
			steps: [{ until: 21, text: 'k1' }, { until: 22, text: 'k2' }, { until: 28, text: 'k3' }],
		},
	},
];
