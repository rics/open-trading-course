import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: [...walk(45.6, [[6, 46.5], [5, 51.5], [2, 50.4], [2, 51.05], [2, 49.9], [2, 50.6], [2, 49.6]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(49.6, [[51.0, .2, .1], [51.9, .2, .2], [51.6], [52.5], [53.3], [53.0], [54.1], [54.9], [55.5, .2]])],
			range: [44.6, 57],
			ticks: [46, 48, 50, 52, 54, 56],
			marks: [
				{ type: 'trend', tone: 'level', from: [10, 51.9], to: [18, 50.95], extend: true, step: 1 },
				{ type: 'trend', tone: 'level', from: [12, 50.05], to: [20, 49.2], extend: true, step: 1 },
				{ type: 'ring', at: 21, price: 51.0, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 51.3, from: 21, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 49.0, from: 21, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 22, to: 29, p1: 51.3, p2: 49.0, step: 4 },
				{ type: 'line', tone: 'target', price: 55.5, from: 17, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 22, to: 29, p1: 51.3, p2: 55.5, step: 4 },
			],
			steps: [{ until: 20, text: 's1' }, { until: 21, text: 's2' }, { until: 22, text: 's3' }, { until: 22, text: 's4' }, { until: 29, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: [...walk(45.6, [[6, 46.5], [5, 51.5], [2, 50.4], [2, 51.05], [2, 49.9], [2, 50.6], [2, 49.6]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(49.6, [[51.0, .2, .1], [51.6, .2, .2], [51.2], [50.4], [50.6], [49.7], [48.8]])],
			range: [44.6, 57],
			ticks: [46, 48, 50, 52, 54, 56],
			marks: [
				{ type: 'trend', tone: 'level', from: [10, 51.9], to: [18, 50.95], extend: true, step: 1 },
				{ type: 'trend', tone: 'level', from: [12, 50.05], to: [20, 49.2], extend: true, step: 1 },
				{ type: 'ring', at: 21, price: 51.0, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 51.3, from: 21, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 49.0, from: 21, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 22, to: 27, p1: 51.3, p2: 49.0, step: 4 },
				{ type: 'line', tone: 'target', price: 55.5, from: 17, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 22, to: 27, p1: 51.3, p2: 55.5, step: 4 },
			],
			steps: [{ until: 20, text: 's1' }, { until: 21, text: 's2' }, { until: 22, text: 's3' }, { until: 22, text: 's4' }, { until: 27, text: 'b5' }],
		},
	},
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: [...walk(45.6, [[6, 46.5], [5, 51.5], [2, 50.2], [2, 50.6], [4, 47.8]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(47.8, [[48.4], [47.7], [48.3], [47.2], [46.3]])],
			range: [44.6, 57],
			ticks: [46, 48, 50, 52, 54, 56],
			marks: [
				{ type: 'line', tone: 'level', price: 49.0, from: 6, label: 'half', labelAt: 'above', step: 1 },
				{ type: 'ring', at: 18, price: 47.8, step: 2 },
			],
			steps: [{ until: 14, text: 'k1' }, { until: 18, text: 'k2' }, { until: 23, text: 'k3' }],
		},
	},
];
