import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'high',
		scene: {
			kind: 'candles',
			candles: walk(48, [[7, 56], [5, 51], [5, 55.9], [4, 53], [4, 56], [3, 54.4], [4, 57.6], [2, 56.9], [7, 62.2]], { seed: 48, wick: 0.4, noise: 0.35 }),
			range: [44, 64],
			panel: { min: 0, max: 100, label: 'vol', bars: [62, 70, 58, 75, 66, 60, 72, 48, 44, 50, 46, 42, 40, 45, 48, 42, 44, 36, 34, 32, 35, 33, 36, 34, 30, 26, 24, 25, 58, 82, 92, 88, 40, 38, 60, 66, 58, 70, 62, 55, 60] },
			ticks: [48, 52, 56, 60],
			marks: [
				{ type: 'line', tone: 'entry', price: 56.4, from: 6, to: 40, label: 'line', step: 1 },
				{ type: 'ring', at: 30, price: 57.2, step: 2 },
			],
			steps: [{ until: 27, text: 's1' }, { until: 31, text: 's2' }, { until: 40, text: 's3' }],
		},
	},
	{
		id: 'low',
		scene: {
			kind: 'candles',
			candles: walk(48, [[7, 56], [5, 51], [5, 55.9], [4, 53], [4, 56], [3, 54.4], [4, 57.6], [9, 51]], { seed: 48, wick: 0.4, noise: 0.35 }),
			range: [44, 64],
			panel: { min: 0, max: 100, label: 'vol', bars: [62, 70, 58, 75, 66, 60, 72, 48, 44, 50, 46, 42, 40, 45, 48, 42, 44, 36, 34, 32, 35, 33, 36, 34, 30, 26, 24, 25, 30, 28, 32, 26, 30, 48, 56, 62, 58, 60, 52, 55, 50] },
			ticks: [48, 52, 56, 60],
			marks: [
				{ type: 'line', tone: 'entry', price: 56.4, from: 6, to: 40, label: 'line', step: 1 },
				{ type: 'ring', at: 30, price: 57.2, step: 2 },
			],
			steps: [{ until: 27, text: 's1' }, { until: 31, text: 'l2' }, { until: 40, text: 'l3' }],
		},
	},
];
