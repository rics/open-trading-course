import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: [...walk(41, [[7, 45.5], [4, 43.8], [6, 48]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(48, [[49.8, .2, .1], [49.4, .1, .3], [50.7, .2, .2], [50.4, .2, .3], [51.3], [51.1], [52.0], [52.5, .2]])],
			range: [40, 53.6],
			ticks: [42, 44, 46, 48, 50, 52],
			marks: [
				{ type: 'line', tone: 'level', price: 50.0, from: 17, to: 20, label: 'mt', labelAt: 'above', step: 2, hide: 3 },
				{ type: 'ring', at: 18, price: 49.5, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 50.1, from: 18, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 48.9, from: 18, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 19, to: 24, p1: 50.1, p2: 48.9, step: 4 },
				{ type: 'line', tone: 'target', price: 52.5, from: 14, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 19, to: 24, p1: 50.1, p2: 52.5, step: 4 },
			],
			steps: [{ until: 17, text: 's1' }, { until: 18, text: 's2' }, { until: 19, text: 's3' }, { until: 19, text: 's4' }, { until: 24, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: [...walk(41, [[7, 45.5], [4, 43.8], [6, 48]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(48, [[49.8, .2, .1], [49.4, .1, .3], [50.4, .2, .2], [50.0], [50.1], [49.4, .1, .2], [48.6]])],
			range: [40, 53.6],
			ticks: [42, 44, 46, 48, 50, 52],
			marks: [
				{ type: 'line', tone: 'level', price: 50.0, from: 17, to: 20, label: 'mt', labelAt: 'above', step: 2, hide: 3 },
				{ type: 'ring', at: 18, price: 49.5, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 50.1, from: 18, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 48.9, from: 18, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 19, to: 23, p1: 50.1, p2: 48.9, step: 4 },
				{ type: 'line', tone: 'target', price: 52.5, from: 14, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 19, to: 23, p1: 50.1, p2: 52.5, step: 4 },
			],
			steps: [{ until: 17, text: 's1' }, { until: 18, text: 's2' }, { until: 19, text: 's3' }, { until: 19, text: 's4' }, { until: 23, text: 'b5' }],
		},
	},
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: [...walk(47, [[5, 49.6], [5, 46.6], [5, 49.3], [2, 48]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(48, [[46.8, .2, .2], [47.4, .2, .3], [48.1, .4, .2], [46.9, .2, .3], [47.8], [46.5]])],
			range: [40, 53.6],
			ticks: [42, 44, 46, 48, 50, 52],
			marks: [
				{ type: 'line', tone: 'level', price: 48.2, from: 17, label: 'mt', labelAt: 'above', step: 2 },
				{ type: 'line', tone: 'level', price: 46.6, from: 17, label: 'mb', labelAt: 'below', step: 2 },
				{ type: 'ring', at: 18, price: 47.1, step: 2 },
			],
			steps: [{ until: 17, text: 'k1' }, { until: 18, text: 'k2' }, { until: 22, text: 'k3' }],
		},
	},
];
