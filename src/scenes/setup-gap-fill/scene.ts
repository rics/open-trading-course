import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[5, 51.5], [5, 50.2], [5, 51.0]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(54.5, [[54.8, .2, .2], [54.4, .2, .2], [54.0, .2, .1], [53.4, .2, .2], [53.6], [52.9], [52.2], [52.5], [51.8], [51.3, .2]])],
			range: [48.8, 58.8],
			ticks: [50, 52, 54, 56, 58],
			marks: [
				{ type: 'line', tone: 'level', price: 51.0, from: 14, label: 'yc', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 17, price: 54.2, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 53.8, from: 17, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 55.1, from: 17, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 18, to: 24, p1: 53.8, p2: 55.1, step: 4 },
				{ type: 'line', tone: 'target', price: 51.2, from: 13, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 18, to: 24, p1: 53.8, p2: 51.2, step: 4 },
			],
			steps: [{ until: 15, text: 's1' }, { until: 17, text: 's2' }, { until: 18, text: 's3' }, { until: 18, text: 's4' }, { until: 24, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[5, 51.5], [5, 50.2], [5, 51.0]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(54.5, [[54.8, .2, .2], [54.4, .2, .2], [54.0, .2, .1], [53.5, .2, .2], [53.9], [54.3], [54.8], [55.2]])],
			range: [48.8, 58.8],
			ticks: [50, 52, 54, 56, 58],
			marks: [
				{ type: 'line', tone: 'level', price: 51.0, from: 14, label: 'yc', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 17, price: 54.2, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 53.8, from: 17, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 55.1, from: 17, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 18, to: 22, p1: 53.8, p2: 55.1, step: 4 },
				{ type: 'line', tone: 'target', price: 51.2, from: 13, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 18, to: 22, p1: 53.8, p2: 51.2, step: 4 },
			],
			steps: [{ until: 15, text: 's1' }, { until: 17, text: 's2' }, { until: 18, text: 's3' }, { until: 18, text: 's4' }, { until: 22, text: 'b5' }],
		},
	},
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[5, 51.5], [5, 50.2], [5, 51.0]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(54.5, [[55.3, .2, .2], [55.9], [55.6], [56.5], [57.1], [56.8], [57.7]])],
			range: [48.8, 58.8],
			ticks: [50, 52, 54, 56, 58],
			marks: [
				{ type: 'line', tone: 'level', price: 51.0, from: 14, label: 'yc', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 15, price: 54.9, step: 2 },
			],
			steps: [{ until: 14, text: 'k1' }, { until: 15, text: 'k2' }, { until: 21, text: 'k3' }],
		},
	},
];
