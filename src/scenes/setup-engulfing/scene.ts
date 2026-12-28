import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: [...walk(54, [[6, 60.4], [6, 55.4], [5, 59.6]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(59.6, [[60.2, .4, .2], [59.2, .2, .1], [58.4, .3, .2], [58.7], [57.8], [57.2], [57.5], [56.4], [55.7, .2, .2]])],
			range: [53.4, 62.6],
			ticks: [54, 56, 58, 60, 62],
			marks: [
				{ type: 'zone', low: 60.0, high: 60.8, from: 4, label: 'zone', labelAt: 'above', step: 1 },
				{ type: 'ring', at: 18, price: 59.7, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 59.0, from: 18, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 61.0, from: 18, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 19, to: 25, p1: 59.0, p2: 61.0, step: 4 },
				{ type: 'line', tone: 'target', price: 55.6, from: 14, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 19, to: 25, p1: 59.0, p2: 55.6, step: 4 },
			],
			steps: [{ until: 17, text: 's1' }, { until: 18, text: 's2' }, { until: 19, text: 's3' }, { until: 19, text: 's4' }, { until: 25, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: [...walk(54, [[6, 60.4], [6, 55.4], [5, 59.6]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(59.6, [[60.2, .4, .2], [59.2, .2, .1], [58.7, .3, .2], [59.1], [59.8], [60.3], [61.0, .2]])],
			range: [53.4, 62.6],
			ticks: [54, 56, 58, 60, 62],
			marks: [
				{ type: 'zone', low: 60.0, high: 60.8, from: 4, label: 'zone', labelAt: 'above', step: 1 },
				{ type: 'ring', at: 18, price: 59.7, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 59.0, from: 18, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 61.0, from: 18, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 19, to: 23, p1: 59.0, p2: 61.0, step: 4 },
				{ type: 'line', tone: 'target', price: 55.6, from: 14, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 19, to: 23, p1: 59.0, p2: 55.6, step: 4 },
			],
			steps: [{ until: 17, text: 's1' }, { until: 18, text: 's2' }, { until: 19, text: 's3' }, { until: 19, text: 's4' }, { until: 23, text: 'b5' }],
		},
	},
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: [...walk(54, [[6, 60.4], [6, 55.4], [3, 57.6]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(57.6, [[58.1, .2, .2], [57.4, .2, .1], [57.9], [58.6], [58.3], [59.4], [60.1]])],
			range: [53.4, 62.6],
			ticks: [54, 56, 58, 60, 62],
			marks: [
				{ type: 'zone', low: 60.0, high: 60.8, from: 4, label: 'zone', labelAt: 'above', step: 1 },
				{ type: 'ring', at: 16, price: 57.8, step: 2 },
			],
			steps: [{ until: 15, text: 'k1' }, { until: 16, text: 'k2' }, { until: 21, text: 'k3' }],
		},
	},
];
