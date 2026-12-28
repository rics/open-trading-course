import { series, walk, type Candle, type CandleScene } from '../../lib/chart';

import { vwap, vwapDeviation } from '../../lib/indicators';

const session = (p: Candle[]) => p.map((k, i) => ({ ...k, v: 100 / (1 + i * 0.12) }));
const first = (i: number) => i === 0;
const dev = (p: Candle[], k: number) => {
	const spread = vwapDeviation(session(p), first);
	return vwap(session(p), first).map((v, i) => v + k * spread[i]);
};
const good = [...walk(50, [[4, 51.2], [5, 49], [4, 50.6], [5, 49.3], [4, 50.4], [4, 48.6]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(48.6, [[48.9, .1, .4], [49.3, .1, .2], [49.2, .1, .2], [49.7], [50.0]])];
const bad = [...walk(50, [[4, 51.2], [5, 49], [4, 50.6], [5, 49.3], [4, 50.4], [4, 48.6]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(48.6, [[48.9, .1, .4], [49.2, .1, .2], [48.8], [48.5], [47.7]])];
const skip = [...walk(52, [[4, 52.6], [4, 51.4], [3, 51.8], [5, 49.8], [3, 50.1]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(50.1, [[49.4], [48.9], [49.0], [48.3], [48.0], [47.4], [47.6], [46.9]])];
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: good,
			range: [46.2, 54.4],
			overlays: [{ values: dev(good, 2), label: 'up', tone: 'level' }, { values: dev(good, 0), label: 'vwap', tone: 'entry' }, { values: dev(good, -2), label: 'lo', tone: 'level' }],
			ticks: [47, 48, 49, 50, 51, 52, 53],
			marks: [
				{ type: 'ring', at: 26, price: 48.6, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 49.1, from: 26, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 48.0, from: 26, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 27, to: 31, p1: 49.1, p2: 48.0, step: 4 },
				{ type: 'line', tone: 'target', price: 50.0, from: 22, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 27, to: 31, p1: 49.1, p2: 50.0, step: 4 },
			],
			steps: [{ until: 25, text: 's1' }, { until: 26, text: 's2' }, { until: 27, text: 's3' }, { until: 27, text: 's4' }, { until: 30, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: bad,
			range: [46.2, 54.4],
			overlays: [{ values: dev(bad, 2), label: 'up', tone: 'level' }, { values: dev(bad, 0), label: 'vwap', tone: 'entry' }, { values: dev(bad, -2), label: 'lo', tone: 'level' }],
			ticks: [47, 48, 49, 50, 51, 52, 53],
			marks: [
				{ type: 'ring', at: 26, price: 48.6, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 49.1, from: 26, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 48.0, from: 26, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 27, to: 31, p1: 49.1, p2: 48.0, step: 4 },
				{ type: 'line', tone: 'target', price: 50.0, from: 22, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 27, to: 31, p1: 49.1, p2: 50.0, step: 4 },
			],
			steps: [{ until: 25, text: 's1' }, { until: 26, text: 's2' }, { until: 27, text: 's3' }, { until: 27, text: 's4' }, { until: 30, text: 'b5' }],
		},
	},
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: skip,
			range: [46.2, 54.4],
			overlays: [{ values: dev(skip, 2), label: 'up', tone: 'level' }, { values: dev(skip, 0), label: 'vwap', tone: 'entry' }, { values: dev(skip, -2), label: 'lo', tone: 'level' }],
			ticks: [47, 48, 49, 50, 51, 52, 53],
			marks: [
				{ type: 'ring', at: 20, price: 48.9, step: 2 },
			],
			steps: [{ until: 18, text: 'k1' }, { until: 20, text: 'k2' }, { until: 26, text: 'k3' }],
		},
	},
];
