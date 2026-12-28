import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: [...walk(30, [[8, 36], [5, 33.3], [8, 39], [6, 34.2]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(34.2, [[34.5, .2, 1.1], [35.5, .2, .1], [35.2], [36.1], [36.9], [36.6], [37.7], [38.6, .3]])],
			range: [29.4, 42],
			ticks: [30, 33, 36, 39],
			marks: [
				{ type: 'zone', low: 32.8, high: 33.8, from: 12, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 27, price: 33.5, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 34.8, from: 27, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 32.5, from: 27, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 28, to: 34, p1: 34.8, p2: 32.5, step: 4 },
				{ type: 'line', tone: 'target', price: 38.8, from: 23, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 28, to: 34, p1: 34.8, p2: 38.8, step: 4 },
			],
			steps: [{ until: 26, text: 's1' }, { until: 27, text: 's2' }, { until: 28, text: 's3' }, { until: 28, text: 's4' }, { until: 34, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: [...walk(30, [[8, 36], [5, 33.3], [8, 39], [6, 34.2]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(34.2, [[34.5, .2, 1.1], [35.3, .2, .2], [35.0], [34.2]]), ...series(31.8, [[31.4]])],
			range: [29.4, 42],
			ticks: [30, 33, 36, 39],
			marks: [
				{ type: 'zone', low: 32.8, high: 33.8, from: 12, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 27, price: 33.5, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 34.8, from: 27, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 32.5, from: 27, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 28, to: 32, p1: 34.8, p2: 32.5, step: 4 },
				{ type: 'line', tone: 'target', price: 38.8, from: 23, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 28, to: 32, p1: 34.8, p2: 38.8, step: 4 },
			],
			steps: [{ until: 26, text: 's1' }, { until: 27, text: 's2' }, { until: 28, text: 's3' }, { until: 28, text: 's4' }, { until: 31, text: 'b5' }],
		},
	},
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: [...walk(41, [[5, 37], [4, 38.4], [6, 33.4], [4, 35.2], [5, 33.9]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(33.9, [[34.2, .2, .9], [33.4], [32.8], [33.1], [31.9], [31.0]])],
			range: [29.4, 42],
			ticks: [30, 33, 36, 39],
			marks: [
				{ type: 'zone', low: 32.8, high: 33.8, from: 14, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 24, price: 33.4, step: 2 },
			],
			steps: [{ until: 23, text: 'k1' }, { until: 24, text: 'k2' }, { until: 29, text: 'k3' }],
		},
	},
];
