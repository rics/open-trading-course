import { closes, series, sma, walk, type CandleScene } from '../../lib/chart';

const good = [...walk(40, [[12, 47], [4, 45.6], [8, 51], [4, 50.1]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(50.1, [[49.9, .2, .2], [50.3, .1, .6], [51.3, .2, .2], [51.0, .2, .3], [51.9], [51.7], [52.6], [52.4], [53.2, .2]])];
const bad = [...walk(40, [[12, 47], [4, 45.6], [8, 51], [4, 50.1]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(50.1, [[49.9, .2, .2], [50.3, .1, .6], [50.9, .2, .2], [50.5], [50.7], [49.9], [49.3, .2, .1], [48.7]])];
const skip = [...walk(48, [[4, 50], [5, 47.6], [5, 50.1], [5, 47.8], [4, 48.7]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(48.7, [[48.8, .1, .6], [49.2, .1, .5], [48.5], [47.9], [48.6], [49.6], [48.9]])];
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: good,
			range: [39, 54.6],
			overlays: [{ values: sma(closes(good), 10), label: 'avg', tone: 'level' }],
			ticks: [40, 43, 46, 49, 52],
			marks: [
				{ type: 'ring', at: 29, price: 49.7, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 50.5, from: 29, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 49.1, from: 29, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 30, to: 36, p1: 50.5, p2: 49.1, step: 4 },
				{ type: 'line', tone: 'target', price: 53.3, from: 25, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 30, to: 36, p1: 50.5, p2: 53.3, step: 4 },
			],
			steps: [{ until: 28, text: 's1' }, { until: 29, text: 's2' }, { until: 30, text: 's3' }, { until: 30, text: 's4' }, { until: 36, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: bad,
			range: [39, 54.6],
			overlays: [{ values: sma(closes(bad), 10), label: 'avg', tone: 'level' }],
			ticks: [40, 43, 46, 49, 52],
			marks: [
				{ type: 'ring', at: 29, price: 49.7, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 50.5, from: 29, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 49.1, from: 29, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 30, to: 35, p1: 50.5, p2: 49.1, step: 4 },
				{ type: 'line', tone: 'target', price: 53.3, from: 25, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 30, to: 35, p1: 50.5, p2: 53.3, step: 4 },
			],
			steps: [{ until: 28, text: 's1' }, { until: 29, text: 's2' }, { until: 30, text: 's3' }, { until: 30, text: 's4' }, { until: 35, text: 'b5' }],
		},
	},
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: skip,
			range: [39, 54.6],
			overlays: [{ values: sma(closes(skip), 10), label: 'avg', tone: 'level' }],
			ticks: [40, 43, 46, 49, 52],
			marks: [
				{ type: 'ring', at: 24, price: 48.8, step: 2 },
			],
			steps: [{ until: 22, text: 'k1' }, { until: 24, text: 'k2' }, { until: 29, text: 'k3' }],
		},
	},
];
