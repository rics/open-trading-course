import { closes, series, sma, walk, type Candle, type CandleScene } from '../../lib/chart';

import { deviation } from '../../lib/indicators';

const band = (p: Candle[], k: number, cut = 0) => {
	const c = closes(p);
	const spread = deviation(c, 20);
	return sma(c, 20).map((m, i) => (m === null ? null : m + k * spread[i])).slice(cut);
};
const good = [...walk(50, [[5, 52.5], [5, 48], [5, 52], [5, 48], [5, 51.8], [5, 47.6]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(47.6, [[48.1, .1, .4], [48.7, .2, .2], [48.5, .2, .2], [49.1], [49.8]])];
const bad = [...walk(50, [[5, 52.5], [5, 48], [5, 52], [5, 48], [5, 51.8], [5, 47.6]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(47.6, [[48.1, .1, .4], [48.6, .2, .2], [48.0], [47.5], [46.7]])];
const skip = [...walk(50, [[5, 52.5], [5, 48], [5, 52], [5, 49], [5, 51.5]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(51.5, [[50.2], [48.8], [47.4], [47.9], [46.6], [45.4], [45.8], [44.3]])];
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: good,
			range: [43.4, 54.2],
			overlays: [{ values: band(good, 2), label: 'up', tone: 'level' }, { values: band(good, 0), label: 'mid', tone: 'entry' }, { values: band(good, -2), label: 'lo', tone: 'level' }],
			ticks: [44, 46, 48, 50, 52],
			marks: [
				{ type: 'ring', at: 30, price: 47.9, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 48.3, from: 30, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 47.0, from: 30, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 31, to: 35, p1: 48.3, p2: 47.0, step: 4 },
				{ type: 'line', tone: 'target', price: 49.7, from: 26, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 31, to: 35, p1: 48.3, p2: 49.7, step: 4 },
			],
			steps: [{ until: 29, text: 's1' }, { until: 30, text: 's2' }, { until: 31, text: 's3' }, { until: 31, text: 's4' }, { until: 34, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: bad,
			range: [43.4, 54.2],
			overlays: [{ values: band(bad, 2), label: 'up', tone: 'level' }, { values: band(bad, 0), label: 'mid', tone: 'entry' }, { values: band(bad, -2), label: 'lo', tone: 'level' }],
			ticks: [44, 46, 48, 50, 52],
			marks: [
				{ type: 'ring', at: 30, price: 47.9, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 48.3, from: 30, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 47.0, from: 30, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 31, to: 35, p1: 48.3, p2: 47.0, step: 4 },
				{ type: 'line', tone: 'target', price: 49.7, from: 26, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 31, to: 35, p1: 48.3, p2: 49.7, step: 4 },
			],
			steps: [{ until: 29, text: 's1' }, { until: 30, text: 's2' }, { until: 31, text: 's3' }, { until: 31, text: 's4' }, { until: 34, text: 'b5' }],
		},
	},
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: skip,
			range: [43.4, 54.2],
			overlays: [{ values: band(skip, 2), label: 'up', tone: 'level' }, { values: band(skip, 0), label: 'mid', tone: 'entry' }, { values: band(skip, -2), label: 'lo', tone: 'level' }],
			ticks: [44, 46, 48, 50, 52],
			marks: [
				{ type: 'ring', at: 27, price: 47.4, step: 2 },
			],
			steps: [{ until: 25, text: 'k1' }, { until: 28, text: 'k2' }, { until: 32, text: 'k3' }],
		},
	},
];
