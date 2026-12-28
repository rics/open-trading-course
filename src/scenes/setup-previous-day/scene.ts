import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[5, 53.4], [5, 51.5], [5, 52.4], [4, 50.6], [5, 53.1]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(53.1, [[53.2, 1.0, .2], [52.5, .2, .2], [52.7], [52.0], [51.3], [51.6], [50.9], [50.4, .2]])],
			range: [49, 57],
			ticks: [50, 52, 54, 56],
			marks: [
				{ type: 'line', tone: 'level', price: 53.8, from: 4, label: 'yh', labelAt: 'above', step: 1, hide: 4 },
				{ type: 'ring', at: 24, price: 53.9, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 52.8, from: 24, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 54.4, from: 24, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 25, to: 31, p1: 52.8, p2: 54.4, step: 4 },
				{ type: 'line', tone: 'target', price: 50.4, from: 20, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 25, to: 31, p1: 52.8, p2: 50.4, step: 4 },
			],
			steps: [{ until: 23, text: 's1' }, { until: 24, text: 's2' }, { until: 25, text: 's3' }, { until: 25, text: 's4' }, { until: 31, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[5, 53.4], [5, 51.5], [5, 52.4], [4, 50.6], [5, 53.1]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(53.1, [[53.2, 1.0, .2], [52.6, .2, .2], [52.9], [53.4], [53.9], [54.6]])],
			range: [49, 57],
			ticks: [50, 52, 54, 56],
			marks: [
				{ type: 'line', tone: 'level', price: 53.8, from: 4, label: 'yh', labelAt: 'above', step: 1, hide: 4 },
				{ type: 'ring', at: 24, price: 53.9, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 52.8, from: 24, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 54.4, from: 24, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 25, to: 29, p1: 52.8, p2: 54.4, step: 4 },
				{ type: 'line', tone: 'target', price: 50.4, from: 20, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 25, to: 29, p1: 52.8, p2: 50.4, step: 4 },
			],
			steps: [{ until: 23, text: 's1' }, { until: 24, text: 's2' }, { until: 25, text: 's3' }, { until: 25, text: 's4' }, { until: 29, text: 'b5' }],
		},
	},
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[5, 53.4], [5, 51.5], [5, 52.4], [4, 50.6], [5, 53.1]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(53.1, [[54.4, .2, .1], [54.1], [54.9], [55.6], [55.3], [56.0]])],
			range: [49, 57],
			ticks: [50, 52, 54, 56],
			marks: [
				{ type: 'line', tone: 'level', price: 53.8, from: 4, label: 'yh', labelAt: 'above', step: 1 },
				{ type: 'ring', at: 24, price: 54.4, step: 2 },
			],
			steps: [{ until: 23, text: 'k1' }, { until: 24, text: 'k2' }, { until: 29, text: 'k3' }],
		},
	},
];
