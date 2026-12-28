import { atr, walk, type CandleScene } from '../../lib/chart';

const price = [
	...walk(60, [[4, 61], [3, 60.2], [4, 61.3], [3, 60.4], [4, 61.4], [3, 60.6]], { seed: 3, wick: 0.35, noise: 0.6 }),
	...walk(60.6, [[3, 64.5], [3, 60.9], [4, 66], [3, 62.4], [4, 67.5]], { seed: 5, wick: 0.8, noise: 0.5 }),
];
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: price,
			range: [57.6, 69.4],
			panel: { min: 0, max: 3, label: 'atr', lines: [{ values: atr(price, 10), tone: 'entry' }] },
			ticks: [58, 61, 64, 67],
			marks: [
				{ type: 'box', tone: 'risk', from: 21, to: 26, p1: 60.6, p2: 59.5, label: 'calm', step: 2, hide: 3 },
				{ type: 'box', tone: 'risk', from: 34, to: 37, p1: 67.5, p2: 63.8, label: 'wild', step: 4 },
			],
			steps: [{ until: 9, text: 's1' }, { until: 20, text: 's2' }, { until: 32, text: 's3' }, { until: 37, text: 's4' }],
		},
	},
];
