import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: [...walk(49, [[4, 52.2], [4, 49.1], [4, 52.4], [3, 50.8]], { seed: 3, wick: 0.35, noise: 0.5 }), ...series(50.8, [[51.7], [52.3], [53.8, 0.2, 0.1], [54.4], [53.8], [53.1], [53.4, 0.2, 0.8], [54.2], [54.9], [54.5], [55.6], [55.2], [56.2], [57.2]])],
			range: [47.6, 58.4],
			ticks: [48, 50, 52, 54, 56],
			marks: [
				{ type: 'zone', low: 52.0, high: 52.8, from: 3, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 17, price: 53.4, step: 1, hide: 2 },
				{ type: 'ring', at: 21, price: 52.7, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 53.7, from: 21, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 51.7, from: 21, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'line', tone: 'target', price: 56.9, from: 18, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'risk', from: 22, to: 28, p1: 53.7, p2: 51.7, step: 4 },
				{ type: 'box', tone: 'reward', from: 22, to: 28, p1: 53.7, p2: 56.9, step: 4 },
			],
			steps: [{ until: 17, text: 's1' }, { until: 21, text: 's2' }, { until: 22, text: 's3' }, { until: 22, text: 's4' }, { until: 28, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: [...walk(49, [[4, 52.2], [4, 49.1], [4, 52.4], [3, 50.8]], { seed: 3, wick: 0.35, noise: 0.5 }), ...series(50.8, [[51.7], [52.3], [53.8, 0.2, 0.1], [54.4], [53.8], [53.1], [53.4, 0.2, 0.8], [54.2], [54.6], [53.9], [53.0], [52.5], [52.2], [51.2, 0.2, 0.3]])],
			range: [47.6, 58.4],
			ticks: [48, 50, 52, 54, 56],
			marks: [
				{ type: 'zone', low: 52.0, high: 52.8, from: 3, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 17, price: 53.4, step: 1, hide: 2 },
				{ type: 'ring', at: 21, price: 52.7, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 53.7, from: 21, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 51.7, from: 21, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'line', tone: 'target', price: 56.9, from: 18, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'risk', from: 22, to: 28, p1: 53.7, p2: 51.7, step: 4 },
				{ type: 'box', tone: 'reward', from: 22, to: 28, p1: 53.7, p2: 56.9, step: 4 },
			],
			steps: [{ until: 17, text: 's1' }, { until: 21, text: 's2' }, { until: 22, text: 's3' }, { until: 22, text: 's4' }, { until: 28, text: 'b5' }],
		},
	},
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: [...walk(49, [[4, 52.2], [4, 49.1], [4, 52.4], [3, 50.8]], { seed: 3, wick: 0.35, noise: 0.5 }), ...series(50.8, [[51.7], [52.3], [53.6, 0.6, 0.1], [53.1], [52.3], [51.4], [51.9], [50.7], [50.1], [50.6], [49.6]])],
			range: [47.6, 58.4],
			ticks: [48, 50, 52, 54, 56],
			marks: [
				{ type: 'zone', low: 52.0, high: 52.8, from: 3, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 17, price: 53.6, step: 1, hide: 2 },
				{ type: 'ring', at: 19, price: 52.4, step: 2 },
			],
			steps: [{ until: 17, text: 'k1' }, { until: 19, text: 'k2' }, { until: 25, text: 'k3' }],
		},
	},
];
