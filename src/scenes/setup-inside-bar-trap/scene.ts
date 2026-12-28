import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: [...walk(48, [[5, 51.8], [4, 50.5], [8, 56], [4, 52.6]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(52.6, [[51.2, .2, .2], [51.7, .2, .1], [51.8, .2, 1.5], [52.7, .2, .2], [52.4], [53.4], [54.2], [54.0], [55.1], [55.8, .2]])],
			range: [47, 57.6],
			ticks: [48, 50, 52, 54, 56],
			marks: [
				{ type: 'zone', low: 50.0, high: 50.8, from: 3, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'level', price: 51.0, from: 21, label: 'mb', labelAt: 'above', step: 1, hide: 3 },
				{ type: 'ring', at: 23, price: 50.6, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 52.1, from: 23, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 49.9, from: 23, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 24, to: 30, p1: 52.1, p2: 49.9, step: 4 },
				{ type: 'line', tone: 'target', price: 55.8, from: 19, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 24, to: 30, p1: 52.1, p2: 55.8, step: 4 },
			],
			steps: [{ until: 22, text: 's1' }, { until: 23, text: 's2' }, { until: 24, text: 's3' }, { until: 24, text: 's4' }, { until: 30, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: [...walk(48, [[5, 51.8], [4, 50.5], [8, 56], [4, 52.6]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(52.6, [[51.2, .2, .2], [51.7, .2, .1], [51.8, .2, 1.5], [52.5, .2, .2], [52.0], [52.2], [51.1], [50.6], [49.7]])],
			range: [47, 57.6],
			ticks: [48, 50, 52, 54, 56],
			marks: [
				{ type: 'zone', low: 50.0, high: 50.8, from: 3, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'level', price: 51.0, from: 21, label: 'mb', labelAt: 'above', step: 1, hide: 3 },
				{ type: 'ring', at: 23, price: 50.6, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 52.1, from: 23, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 49.9, from: 23, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 24, to: 29, p1: 52.1, p2: 49.9, step: 4 },
				{ type: 'line', tone: 'target', price: 55.8, from: 19, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 24, to: 29, p1: 52.1, p2: 55.8, step: 4 },
			],
			steps: [{ until: 22, text: 's1' }, { until: 23, text: 's2' }, { until: 24, text: 's3' }, { until: 24, text: 's4' }, { until: 29, text: 'b5' }],
		},
	},
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: [...walk(48, [[5, 51.8], [4, 50.5], [8, 56], [4, 52.6]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(52.6, [[51.2, .2, .2], [51.7, .2, .1], [50.6, .1, .2], [50.9], [50.2], [49.6], [48.9]])],
			range: [47, 57.6],
			ticks: [48, 50, 52, 54, 56],
			marks: [
				{ type: 'zone', low: 50.0, high: 50.8, from: 3, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'level', price: 51.0, from: 21, label: 'mb', labelAt: 'above', step: 1 },
				{ type: 'ring', at: 23, price: 50.7, step: 2 },
			],
			steps: [{ until: 22, text: 'k1' }, { until: 23, text: 'k2' }, { until: 27, text: 'k3' }],
		},
	},
];
