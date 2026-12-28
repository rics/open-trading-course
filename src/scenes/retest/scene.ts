import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'holds',
		scene: {
			kind: 'candles',
			candles: [...walk(80, [[5, 86], [4, 82.4], [5, 86.2], [4, 83.2]], { seed: 7, wick: 0.35, noise: 0.5 }), ...series(83.2, [[85.4], [88.4, 0.3, 0.2], [89.2]]), ...series(89.2, [[88.3], [87.4], [86.9, 0.3, 0.7], [87.9, 0.3, 0.3], [89.0], [90.2], [91.0]])],
			range: [78.6, 93],
			ticks: [80, 84, 88, 92],
			marks: [
				{ type: 'zone', low: 85.6, high: 86.6, from: 4, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'note', at: 19, price: 88.7, label: 'out', place: 'above', step: 1 },
				{ type: 'ring', at: 23, price: 86.2, step: 2 },
				{ type: 'note', at: 23, price: 86.2, label: 'test', place: 'below', step: 2 },
			],
			steps: [{ until: 20, text: 'a1' }, { until: 23, text: 'a2' }, { until: 24, text: 'a3' }, { until: 27, text: 'a4' }],
		},
	},
	{
		id: 'fails',
		scene: {
			kind: 'candles',
			candles: [...walk(80, [[5, 86], [4, 82.4], [5, 86.2], [4, 83.2]], { seed: 7, wick: 0.35, noise: 0.5 }), ...series(83.2, [[85.4], [88.4, 0.3, 0.2], [89.2]]), ...series(89.2, [[88.0], [86.8], [86.3, 0.3, 0.5], [84.9, 0.2, 0.3], [84.2], [84.6], [83.0]])],
			range: [78.6, 93],
			ticks: [80, 84, 88, 92],
			marks: [
				{ type: 'zone', low: 85.6, high: 86.6, from: 4, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'note', at: 19, price: 88.7, label: 'out', place: 'above', step: 1 },
				{ type: 'note', at: 24, price: 84.6, label: 'fail', place: 'below', step: 3 },
			],
			steps: [{ until: 20, text: 'b1' }, { until: 23, text: 'b2' }, { until: 24, text: 'b3' }, { until: 27, text: 'b4' }],
		},
	},
	{
		id: 'never',
		scene: {
			kind: 'candles',
			candles: [...walk(80, [[5, 86], [4, 82.4], [5, 86.2], [4, 83.2]], { seed: 7, wick: 0.35, noise: 0.5 }), ...series(83.2, [[85.4], [88.4, 0.3, 0.2], [89.2]]), ...series(89.2, [[88.6], [89.4], [90.3], [90.0], [91.1], [91.6], [92.0]])],
			range: [78.6, 93.4],
			ticks: [80, 84, 88, 92],
			marks: [
				{ type: 'zone', low: 85.6, high: 86.6, from: 4, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'note', at: 19, price: 88.7, label: 'out', place: 'above', step: 1 },
				{ type: 'note', at: 21, price: 88.35, label: 'far', place: 'below', step: 2 },
			],
			steps: [{ until: 20, text: 'c1' }, { until: 22, text: 'c2' }, { until: 27, text: 'c3' }],
		},
	},
];
