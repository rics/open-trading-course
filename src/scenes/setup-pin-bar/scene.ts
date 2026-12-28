import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: [...walk(54, [[6, 50.5], [8, 56], [5, 51.6]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(51.6, [[51.5, .2, 1.5], [52.6, .2, .1], [52.2, .2, .4], [53.1], [53.9], [53.6], [54.8], [55.6, .2]])],
			range: [48.4, 57.6],
			ticks: [49, 51, 53, 55, 57],
			marks: [
				{ type: 'zone', low: 50.0, high: 50.8, from: 4, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 19, price: 50.5, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 51.9, from: 19, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 49.7, from: 19, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 20, to: 26, p1: 51.9, p2: 49.7, step: 4 },
				{ type: 'line', tone: 'target', price: 55.6, from: 15, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 20, to: 26, p1: 51.9, p2: 55.6, step: 4 },
			],
			steps: [{ until: 18, text: 's1' }, { until: 19, text: 's2' }, { until: 20, text: 's3' }, { until: 20, text: 's4' }, { until: 26, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: [...walk(54, [[6, 50.5], [8, 56], [5, 51.6]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(51.6, [[51.5, .2, 1.5], [52.3, .2, .2], [52.0], [51.3], [51.6], [50.4], [49.4]])],
			range: [48.4, 57.6],
			ticks: [49, 51, 53, 55, 57],
			marks: [
				{ type: 'zone', low: 50.0, high: 50.8, from: 4, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 19, price: 50.5, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 51.9, from: 19, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 49.7, from: 19, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 20, to: 25, p1: 51.9, p2: 49.7, step: 4 },
				{ type: 'line', tone: 'target', price: 55.6, from: 15, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 20, to: 25, p1: 51.9, p2: 55.6, step: 4 },
			],
			steps: [{ until: 18, text: 's1' }, { until: 19, text: 's2' }, { until: 20, text: 's3' }, { until: 20, text: 's4' }, { until: 25, text: 'b5' }],
		},
	},
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: [...walk(54, [[6, 50.5], [8, 56], [2, 54.3]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(54.3, [[54.2, .2, 1.5], [53.6], [52.8], [53.0], [51.9], [51.2], [50.6]])],
			range: [48.4, 57.6],
			ticks: [49, 51, 53, 55, 57],
			marks: [
				{ type: 'zone', low: 50.0, high: 50.8, from: 4, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 16, price: 53.1, step: 2 },
			],
			steps: [{ until: 15, text: 'k1' }, { until: 16, text: 'k2' }, { until: 22, text: 'k3' }],
		},
	},
];
