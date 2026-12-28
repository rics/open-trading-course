import { series, walk, type Candle, type CandleScene } from '../../lib/chart';

import { vwap } from '../../lib/indicators';

const session = (p: Candle[]) => p.map((k, i) => ({ ...k, v: 100 / (1 + i * 0.12) }));
const first = (i: number) => i === 0;
const good = [...walk(50, [[8, 53.5], [4, 52.6], [4, 54.9], [6, 52.7]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(52.7, [[53.0, .1, .5], [53.7, .2, .2], [53.5, .2, .2], [54.1], [54.7], [54.5], [55.0]])];
const bad = [...walk(50, [[8, 53.5], [4, 52.6], [4, 54.9], [6, 52.7]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(52.7, [[53.0, .1, .5], [53.5, .2, .2], [53.0], [53.1], [52.5], [51.8]])];
const skip = [...walk(51, [[3, 51.6], [4, 50.2], [4, 51.7], [4, 50.3], [4, 51.4]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(51.4, [[50.8, .1, .3], [51.2, .1, .6], [50.5], [50.1], [51.2], [50.6]])];
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: good,
			range: [49.2, 56],
			overlays: [{ values: vwap(session(good), first), label: 'vwap', tone: 'entry' }],
			ticks: [50, 51, 52, 53, 54, 55],
			marks: [
				{ type: 'ring', at: 22, price: 52.7, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 53.2, from: 22, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 52.0, from: 22, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 23, to: 28, p1: 53.2, p2: 52.0, step: 4 },
				{ type: 'line', tone: 'target', price: 55.0, from: 18, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 23, to: 28, p1: 53.2, p2: 55.0, step: 4 },
			],
			steps: [{ until: 21, text: 's1' }, { until: 22, text: 's2' }, { until: 23, text: 's3' }, { until: 23, text: 's4' }, { until: 28, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: bad,
			range: [49.2, 56],
			overlays: [{ values: vwap(session(bad), first), label: 'vwap', tone: 'entry' }],
			ticks: [50, 51, 52, 53, 54, 55],
			marks: [
				{ type: 'ring', at: 22, price: 52.7, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 53.2, from: 22, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 52.0, from: 22, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 23, to: 27, p1: 53.2, p2: 52.0, step: 4 },
				{ type: 'line', tone: 'target', price: 55.0, from: 18, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 23, to: 27, p1: 53.2, p2: 55.0, step: 4 },
			],
			steps: [{ until: 21, text: 's1' }, { until: 22, text: 's2' }, { until: 23, text: 's3' }, { until: 23, text: 's4' }, { until: 27, text: 'b5' }],
		},
	},
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: skip,
			range: [49.2, 56],
			overlays: [{ values: vwap(session(skip), first), label: 'vwap', tone: 'entry' }],
			ticks: [50, 51, 52, 53, 54, 55],
			marks: [
				{ type: 'ring', at: 20, price: 50.8, step: 2 },
			],
			steps: [{ until: 18, text: 'k1' }, { until: 20, text: 'k2' }, { until: 24, text: 'k3' }],
		},
	},
];
