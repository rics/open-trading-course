import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[5, 51.5], [5, 50.2], [5, 51.0]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(54.5, [[55.2, .2, .3], [55.0, .2, .2], [55.1, .2, .3], [54.9, .2, .2], [55.7, .1, .2], [56.4, .2, .2], [56.1], [56.9], [57.6], [57.3], [58.0], [58.4, .2]])],
			range: [48.8, 59.8],
			ticks: [50, 52, 54, 56, 58],
			marks: [
				{ type: 'line', tone: 'level', price: 51.0, from: 14, label: 'yc', labelAt: 'below', step: 1 },
				{ type: 'zone', low: 54.7, high: 55.4, from: 15, to: 19, label: 'pause', labelAt: 'above', step: 1, hide: 3 },
				{ type: 'ring', at: 19, price: 55.7, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 55.9, from: 19, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 54.6, from: 19, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 20, to: 26, p1: 55.9, p2: 54.6, step: 4 },
				{ type: 'line', tone: 'target', price: 58.5, from: 15, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 20, to: 26, p1: 55.9, p2: 58.5, step: 4 },
			],
			steps: [{ until: 18, text: 's1' }, { until: 19, text: 's2' }, { until: 20, text: 's3' }, { until: 20, text: 's4' }, { until: 26, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[5, 51.5], [5, 50.2], [5, 51.0]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(54.5, [[55.2, .2, .3], [55.0, .2, .2], [55.1, .2, .3], [54.9, .2, .2], [55.7, .1, .2], [56.2, .2, .2], [55.6], [55.7], [55.0], [54.2]])],
			range: [48.8, 59.8],
			ticks: [50, 52, 54, 56, 58],
			marks: [
				{ type: 'line', tone: 'level', price: 51.0, from: 14, label: 'yc', labelAt: 'below', step: 1 },
				{ type: 'zone', low: 54.7, high: 55.4, from: 15, to: 19, label: 'pause', labelAt: 'above', step: 1, hide: 3 },
				{ type: 'ring', at: 19, price: 55.7, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 55.9, from: 19, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 54.6, from: 19, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 20, to: 24, p1: 55.9, p2: 54.6, step: 4 },
				{ type: 'line', tone: 'target', price: 58.5, from: 15, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 20, to: 24, p1: 55.9, p2: 58.5, step: 4 },
			],
			steps: [{ until: 18, text: 's1' }, { until: 19, text: 's2' }, { until: 20, text: 's3' }, { until: 20, text: 's4' }, { until: 24, text: 'b5' }],
		},
	},
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[5, 51.5], [5, 50.2], [5, 51.0]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(54.5, [[54.9, .5, .2], [54.2], [53.6], [53.8], [52.9], [52.1], [51.4]])],
			range: [48.8, 59.8],
			ticks: [50, 52, 54, 56, 58],
			marks: [
				{ type: 'line', tone: 'level', price: 51.0, from: 14, label: 'yc', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 16, price: 54.4, step: 2 },
			],
			steps: [{ until: 15, text: 'k1' }, { until: 16, text: 'k2' }, { until: 21, text: 'k3' }],
		},
	},
];
