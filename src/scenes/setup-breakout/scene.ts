import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: [...walk(50.5, [[5, 48.3], [6, 52.2], [5, 48.2], [5, 52.0]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(52.0, [[53.5, .2, .1], [54.2, .2, .3], [54.0], [54.9], [55.6], [55.3], [56.4], [57.1, .2]])],
			range: [47, 58.5],
			ticks: [48, 50, 52, 54, 56],
			marks: [
				{ type: 'zone', low: 51.9, high: 52.6, from: 10, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 21, price: 53.5, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 53.8, from: 21, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 51.7, from: 21, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 22, to: 28, p1: 53.8, p2: 51.7, step: 4 },
				{ type: 'line', tone: 'target', price: 57.0, from: 17, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 22, to: 28, p1: 53.8, p2: 57.0, step: 4 },
			],
			steps: [{ until: 20, text: 's1' }, { until: 21, text: 's2' }, { until: 22, text: 's3' }, { until: 22, text: 's4' }, { until: 28, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: [...walk(50.5, [[5, 48.3], [6, 52.2], [5, 48.2], [5, 52.0]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(52.0, [[53.5, .2, .1], [54.0, .2, .2], [53.2], [52.6], [52.9], [51.9, .2, .05], [51.3]])],
			range: [47, 58.5],
			ticks: [48, 50, 52, 54, 56],
			marks: [
				{ type: 'zone', low: 51.9, high: 52.6, from: 10, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 21, price: 53.5, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 53.8, from: 21, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 51.7, from: 21, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 22, to: 27, p1: 53.8, p2: 51.7, step: 4 },
				{ type: 'line', tone: 'target', price: 57.0, from: 17, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 22, to: 27, p1: 53.8, p2: 57.0, step: 4 },
			],
			steps: [{ until: 20, text: 's1' }, { until: 21, text: 's2' }, { until: 22, text: 's3' }, { until: 22, text: 's4' }, { until: 27, text: 'b5' }],
		},
	},
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: [...walk(50.5, [[5, 48.3], [6, 52.2], [5, 48.2], [5, 52.0]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(52.0, [[52.4, 1.3, .2], [51.6], [51.9], [50.7], [49.8], [49.2]])],
			range: [47, 58.5],
			ticks: [48, 50, 52, 54, 56],
			marks: [
				{ type: 'zone', low: 51.9, high: 52.6, from: 10, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 21, price: 53.4, step: 2 },
			],
			steps: [{ until: 20, text: 'k1' }, { until: 21, text: 'k2' }, { until: 26, text: 'k3' }],
		},
	},
];
