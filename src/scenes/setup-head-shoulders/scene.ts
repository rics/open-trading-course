import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[5, 55], [3, 53.0], [5, 58], [5, 53.2], [4, 55.6], [3, 54.0]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(54.0, [[52.2, .1, .2], [51.3, .2, .2], [51.8, .3, .2], [50.8], [49.9], [50.2], [49.0], [48.2], [47.6, .2, .2]])],
			range: [46.4, 60],
			ticks: [48, 50, 52, 54, 56, 58],
			marks: [
				{ type: 'trend', tone: 'level', from: [7, 52.65], to: [17, 52.85], extend: true, label: 'neck', labelAt: 'below', step: 1, hide: 3 },
				{ type: 'note', at: 4, price: 55.35, label: 'ls', place: 'above', step: 1 },
				{ type: 'note', at: 12, price: 58.35, label: 'hd', place: 'above', step: 1 },
				{ type: 'note', at: 21, price: 55.95, label: 'rs', place: 'above', step: 1, hide: 4 },
				{ type: 'ring', at: 25, price: 52.2, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 51.9, from: 25, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 54.3, from: 25, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 26, to: 33, p1: 51.9, p2: 54.3, step: 4 },
				{ type: 'line', tone: 'target', price: 47.5, from: 21, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 26, to: 33, p1: 51.9, p2: 47.5, step: 4 },
			],
			steps: [{ until: 24, text: 's1' }, { until: 25, text: 's2' }, { until: 26, text: 's3' }, { until: 26, text: 's4' }, { until: 33, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[5, 55], [3, 53.0], [5, 58], [5, 53.2], [4, 55.6], [3, 54.0]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(54.0, [[52.2, .1, .2], [51.5, .2, .2], [52.1], [51.9], [53.0], [53.6], [54.5]])],
			range: [46.4, 60],
			ticks: [48, 50, 52, 54, 56, 58],
			marks: [
				{ type: 'trend', tone: 'level', from: [7, 52.65], to: [17, 52.85], extend: true, label: 'neck', labelAt: 'below', step: 1, hide: 3 },
				{ type: 'note', at: 4, price: 55.35, label: 'ls', place: 'above', step: 1 },
				{ type: 'note', at: 12, price: 58.35, label: 'hd', place: 'above', step: 1 },
				{ type: 'note', at: 21, price: 55.95, label: 'rs', place: 'above', step: 1, hide: 4 },
				{ type: 'ring', at: 25, price: 52.2, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 51.9, from: 25, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 54.3, from: 25, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 26, to: 31, p1: 51.9, p2: 54.3, step: 4 },
				{ type: 'line', tone: 'target', price: 47.5, from: 21, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 26, to: 31, p1: 51.9, p2: 47.5, step: 4 },
			],
			steps: [{ until: 24, text: 's1' }, { until: 25, text: 's2' }, { until: 26, text: 's3' }, { until: 26, text: 's4' }, { until: 31, text: 'b5' }],
		},
	},
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[5, 55], [3, 53.0], [5, 58], [5, 53.2], [4, 55.6], [3, 54.0]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(54.0, [[53.3, .2, .9], [54.1], [55.0], [56.2], [55.8], [57.4], [58.7]])],
			range: [46.4, 60],
			ticks: [48, 50, 52, 54, 56, 58],
			marks: [
				{ type: 'trend', tone: 'level', from: [7, 52.65], to: [17, 52.85], extend: true, label: 'neck', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 25, price: 52.6, step: 2 },
				{ type: 'note', at: 4, price: 55.35, label: 'ls', place: 'above', step: 1 },
				{ type: 'note', at: 12, price: 58.35, label: 'hd', place: 'above', step: 1 },
				{ type: 'note', at: 21, price: 55.95, label: 'rs', place: 'above', step: 1 },
			],
			steps: [{ until: 24, text: 'k1' }, { until: 25, text: 'k2' }, { until: 31, text: 'k3' }],
		},
	},
];
