import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: [...walk(20, [[8, 28], [6, 24.6], [5, 27.9], [5, 25.3], [5, 28.0]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(28.0, [[29.3, .2, .1], [30.2, .2, .2], [29.9], [30.8], [31.6], [31.3], [32.3], [32.8, .2]])],
			range: [18.6, 35],
			ticks: [20, 23, 26, 29, 32],
			marks: [
				{ type: 'zone', low: 27.9, high: 28.5, from: 7, label: 'zone', labelAt: 'above', step: 1, hide: 4 },
				{ type: 'ring', at: 29, price: 29.3, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 29.6, from: 29, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 27.5, from: 29, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 30, to: 36, p1: 29.6, p2: 27.5, step: 4 },
				{ type: 'line', tone: 'target', price: 32.8, from: 25, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 30, to: 36, p1: 29.6, p2: 32.8, step: 4 },
			],
			steps: [{ until: 28, text: 's1' }, { until: 29, text: 's2' }, { until: 30, text: 's3' }, { until: 30, text: 's4' }, { until: 36, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: [...walk(20, [[8, 28], [6, 24.6], [5, 27.9], [5, 25.3], [5, 28.0]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(28.0, [[29.3, .2, .1], [30.0, .2, .2], [29.4], [29.6], [28.6], [27.9], [27.1]])],
			range: [18.6, 35],
			ticks: [20, 23, 26, 29, 32],
			marks: [
				{ type: 'zone', low: 27.9, high: 28.5, from: 7, label: 'zone', labelAt: 'above', step: 1, hide: 4 },
				{ type: 'ring', at: 29, price: 29.3, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 29.6, from: 29, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 27.5, from: 29, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 30, to: 35, p1: 29.6, p2: 27.5, step: 4 },
				{ type: 'line', tone: 'target', price: 32.8, from: 25, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 30, to: 35, p1: 29.6, p2: 32.8, step: 4 },
			],
			steps: [{ until: 28, text: 's1' }, { until: 29, text: 's2' }, { until: 30, text: 's3' }, { until: 30, text: 's4' }, { until: 35, text: 'b5' }],
		},
	},
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: [...walk(20, [[8, 28], [6, 24.6], [5, 27.9], [5, 25.3], [5, 28.0]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(28.0, [[27.6, 1.4, .3], [26.8], [27.2], [26.0], [25.2]])],
			range: [18.6, 35],
			ticks: [20, 23, 26, 29, 32],
			marks: [
				{ type: 'zone', low: 27.9, high: 28.5, from: 7, label: 'zone', labelAt: 'above', step: 1 },
				{ type: 'ring', at: 29, price: 29.2, step: 2 },
			],
			steps: [{ until: 28, text: 'k1' }, { until: 29, text: 'k2' }, { until: 33, text: 'k3' }],
		},
	},
];
