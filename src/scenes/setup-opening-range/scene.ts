import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[2, 50.9], [2, 49.8], [2, 50.5], [3, 49.9], [3, 50.8]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(50.8, [[51.6, .1, .2], [52.3, .2, .2], [52.0], [52.8], [53.5], [53.2], [54.0], [54.6, .3]])],
			range: [47, 56],
			ticks: [48, 50, 52, 54],
			marks: [
				{ type: 'zone', low: 49.4, high: 51.3, from: 0, label: 'or', labelAt: 'above', step: 1 },
				{ type: 'ring', at: 12, price: 51.6, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 51.8, from: 12, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 50.3, from: 12, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 13, to: 19, p1: 51.8, p2: 50.3, step: 4 },
				{ type: 'line', tone: 'target', price: 54.8, from: 8, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 13, to: 19, p1: 51.8, p2: 54.8, step: 4 },
			],
			steps: [{ until: 11, text: 's1' }, { until: 12, text: 's2' }, { until: 13, text: 's3' }, { until: 13, text: 's4' }, { until: 19, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[2, 50.9], [2, 49.8], [2, 50.5], [3, 49.9], [3, 50.8]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(50.8, [[51.6, .1, .2], [52.1, .2, .2], [51.5], [51.7], [51.0], [50.6], [50.0]])],
			range: [47, 56],
			ticks: [48, 50, 52, 54],
			marks: [
				{ type: 'zone', low: 49.4, high: 51.3, from: 0, label: 'or', labelAt: 'above', step: 1 },
				{ type: 'ring', at: 12, price: 51.6, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 51.8, from: 12, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 50.3, from: 12, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 13, to: 18, p1: 51.8, p2: 50.3, step: 4 },
				{ type: 'line', tone: 'target', price: 54.8, from: 8, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 13, to: 18, p1: 51.8, p2: 54.8, step: 4 },
			],
			steps: [{ until: 11, text: 's1' }, { until: 12, text: 's2' }, { until: 13, text: 's3' }, { until: 13, text: 's4' }, { until: 18, text: 'b5' }],
		},
	},
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[2, 53.2], [2, 48.4], [2, 51]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(51, [[51.8], [50.9], [51.5], [50.6], [51.1], [50.4]])],
			range: [47, 56],
			ticks: [48, 50, 52, 54],
			marks: [
				{ type: 'zone', low: 48.0, high: 53.6, from: 0, label: 'or', labelAt: 'above', step: 1 },
			],
			steps: [{ until: 5, text: 'k1' }, { until: 6, text: 'k2' }, { until: 11, text: 'k3' }],
		},
	},
];
