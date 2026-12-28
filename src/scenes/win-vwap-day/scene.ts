import { walk, type CandleScene } from '../../lib/chart';

import { vwap } from '../../lib/indicators';

const first = (i: number) => i === 0;
const vol = (p: { o: number; h: number; l: number; c: number }[]) => p.map((k, i) => ({ ...k, v: 100 / (1 + i * 0.1) }));
const go = [...walk(166.4, [[8, 168.0], [5, 167.35], [7, 168.7], [5, 168.15], [7, 169.3]], { seed: 4, wick: 0.25, noise: 0.4 })];
const flat = [...walk(167, [[5, 167.6], [5, 166.7], [5, 167.4], [5, 166.6], [5, 167.5], [7, 166.9]], { seed: 17, wick: 0.25, noise: 0.45 })];
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'trend',
		scene: {
			kind: 'candles',
			candles: go,
			range: [166, 169.8],
			overlays: [{ values: vwap(vol(go), first), label: 'vwap', tone: 'entry' }],
			ticks: [166, 167, 168, 169],
			marks: [
				{ type: 'ring', at: 13, price: 167.35, step: 2 },
				{ type: 'ring', at: 25, price: 168.15, step: 3 },
				{ type: 'note', at: 13, price: 167.1, label: 't1', place: 'below', step: 2 },
				{ type: 'note', at: 25, price: 167.9, label: 't2', place: 'below', step: 3 },
			],
			steps: [{ until: 12, text: 'a1' }, { until: 16, text: 'a2' }, { until: 28, text: 'a3' }, { until: 32, text: 'a4' }],
		},
	},
	{
		id: 'range',
		scene: {
			kind: 'candles',
			candles: flat,
			range: [166, 168.4],
			overlays: [{ values: vwap(vol(flat), first), label: 'vwap', tone: 'entry' }],
			ticks: [166, 167, 168],
			marks: [

			],
			steps: [{ until: 15, text: 'b1' }, { until: 32, text: 'b2' }],
		},
	},
];
