import { closes, series, sma, walk, type Candle, type CandleScene } from '../../lib/chart';

import { deviation } from '../../lib/indicators';

const band = (p: Candle[], k: number, cut = 0) => {
	const c = closes(p);
	const spread = deviation(c, 20);
	return sma(c, 20).map((m, i) => (m === null ? null : m + k * spread[i])).slice(cut);
};
const width = (p: Candle[]) => band(p, 2).map((v, i) => (v === null ? null : (200 * (v - sma(closes(p), 20)[i]!)) / sma(closes(p), 20)[i]!)).slice(19);
const good = [...walk(50, [[6, 54], [6, 49], [5, 52.4], [4, 50.9], [4, 51.7], [4, 51.0], [4, 51.5], [3, 51.2], [3, 51.4]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(51.4, [[52.3, .1, .1], [53.0, .2, .2], [52.7, .2, .3], [53.6], [54.4], [54.2], [55.1], [55.8, .2]])];
const bad = [...walk(50, [[6, 54], [6, 49], [5, 52.4], [4, 50.9], [4, 51.7], [4, 51.0], [4, 51.5], [3, 51.2], [3, 51.4]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(51.4, [[52.3, .1, .1], [52.9, .2, .2], [52.3], [51.7], [51.2], [50.5]])];
const skip = [...walk(50, [[6, 54], [6, 48.5], [6, 53.5], [5, 50]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(50, [[52.4], [55.8, .2, .1], [53.9], [52.0], [50.6], [51.2]])];
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: good.slice(19),
			range: [47.6, 57.4],
			overlays: [{ values: band(good, 2, 19), label: 'up', tone: 'level' }, { values: band(good, 0, 19), label: 'mid', tone: 'entry' }, { values: band(good, -2, 19), label: 'lo', tone: 'level' }],
			panel: { min: 0, max: 14, label: 'width', lines: [{ values: width(good), tone: 'entry' }] },
			ticks: [48, 50, 52, 54, 56],
			marks: [
				{ type: 'ring', at: 20, price: 52.3, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 52.5, from: 20, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 50.8, from: 20, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 21, to: 27, p1: 52.5, p2: 50.8, step: 4 },
				{ type: 'line', tone: 'target', price: 55.9, from: 16, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 21, to: 27, p1: 52.5, p2: 55.9, step: 4 },
			],
			steps: [{ until: 19, text: 's1' }, { until: 20, text: 's2' }, { until: 21, text: 's3' }, { until: 21, text: 's4' }, { until: 27, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: bad.slice(19),
			range: [47.6, 57.4],
			overlays: [{ values: band(bad, 2, 19), label: 'up', tone: 'level' }, { values: band(bad, 0, 19), label: 'mid', tone: 'entry' }, { values: band(bad, -2, 19), label: 'lo', tone: 'level' }],
			panel: { min: 0, max: 14, label: 'width', lines: [{ values: width(bad), tone: 'entry' }] },
			ticks: [48, 50, 52, 54, 56],
			marks: [
				{ type: 'ring', at: 20, price: 52.3, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 52.5, from: 20, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 50.8, from: 20, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 21, to: 25, p1: 52.5, p2: 50.8, step: 4 },
				{ type: 'line', tone: 'target', price: 55.9, from: 16, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 21, to: 25, p1: 52.5, p2: 55.9, step: 4 },
			],
			steps: [{ until: 19, text: 's1' }, { until: 20, text: 's2' }, { until: 21, text: 's3' }, { until: 21, text: 's4' }, { until: 25, text: 'b5' }],
		},
	},
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: skip.slice(19),
			range: [47.6, 57.4],
			overlays: [{ values: band(skip, 2, 19), label: 'up', tone: 'level' }, { values: band(skip, 0, 19), label: 'mid', tone: 'entry' }, { values: band(skip, -2, 19), label: 'lo', tone: 'level' }],
			panel: { min: 0, max: 14, label: 'width', lines: [{ values: width(skip), tone: 'entry' }] },
			ticks: [48, 50, 52, 54, 56],
			marks: [
				{ type: 'ring', at: 5, price: 55.8, step: 2 },
			],
			steps: [{ until: 4, text: 'k1' }, { until: 5, text: 'k2' }, { until: 9, text: 'k3' }],
		},
	},
];
