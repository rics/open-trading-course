import { closes, series, walk, type CandleScene } from '../../lib/chart';

import { rsi } from '../../lib/indicators';

const hole = (v: number) => (Number.isNaN(v) ? null : v);
const good = [...walk(40, [[8, 45], [5, 43], [9, 50], [5, 45.2]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(45.2, [[44.6, .2, .3], [45.4, .2, .4], [46.4, .2, .2], [46.1], [47.2], [48.0], [47.7], [48.9], [49.9, .2]])];
const bad = [...walk(40, [[8, 45], [5, 43], [9, 50], [5, 45.2]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(45.2, [[44.6, .2, .3], [45.4, .2, .4], [46.1, .2, .2], [45.5], [45.7], [44.7], [43.7]])];
const skip = [...walk(54, [[6, 51], [3, 52.5], [8, 47], [3, 48.2], [6, 44]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(44, [[43.1], [43.6], [42.4], [41.6], [42.2], [40.9]])];
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: good,
			range: [38.6, 55],
			panel: { min: 0, max: 100, label: 'rsi', levels: [40], lines: [{ values: rsi(closes(good), 7).map(hole), tone: 'entry' }] },
			ticks: [40, 43, 46, 49, 52],
			marks: [
				{ type: 'ring', at: 28, price: 45.0, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 45.7, from: 28, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 44.0, from: 28, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 29, to: 35, p1: 45.7, p2: 44.0, step: 4 },
				{ type: 'line', tone: 'target', price: 50.0, from: 24, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 29, to: 35, p1: 45.7, p2: 50.0, step: 4 },
			],
			steps: [{ until: 27, text: 's1' }, { until: 28, text: 's2' }, { until: 29, text: 's3' }, { until: 29, text: 's4' }, { until: 35, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: bad,
			range: [38.6, 55],
			panel: { min: 0, max: 100, label: 'rsi', levels: [40], lines: [{ values: rsi(closes(bad), 7).map(hole), tone: 'entry' }] },
			ticks: [40, 43, 46, 49, 52],
			marks: [
				{ type: 'ring', at: 28, price: 45.0, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 45.7, from: 28, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 44.0, from: 28, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 29, to: 33, p1: 45.7, p2: 44.0, step: 4 },
				{ type: 'line', tone: 'target', price: 50.0, from: 24, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 29, to: 33, p1: 45.7, p2: 50.0, step: 4 },
			],
			steps: [{ until: 27, text: 's1' }, { until: 28, text: 's2' }, { until: 29, text: 's3' }, { until: 29, text: 's4' }, { until: 33, text: 'b5' }],
		},
	},
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: skip,
			range: [38.6, 55],
			panel: { min: 0, max: 100, label: 'rsi', levels: [40], lines: [{ values: rsi(closes(skip), 7).map(hole), tone: 'entry' }] },
			ticks: [40, 43, 46, 49, 52],
			marks: [
				{ type: 'ring', at: 20, price: 48.2, step: 2 },
			],
			steps: [{ until: 18, text: 'k1' }, { until: 21, text: 'k2' }, { until: 31, text: 'k3' }],
		},
	},
];
