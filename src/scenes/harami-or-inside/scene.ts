import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'harami',
		scene: {
			kind: 'candles',
			candles: [...walk(70, [[6, 63.4]], { seed: 5, wick: 0.35, noise: 0.4 }), ...series(63.4, [[60.6, .4, .4]]), ...series(61.4, [[62.3, 2.0, .2], [63.0], [64.1], [63.7], [64.9]])],
			range: [58.4, 72],
			ticks: [60, 63, 66, 69],
			marks: [
				{ type: 'zone', low: 60.6, high: 63.4, from: 6, to: 7, label: 'body', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 7, price: 61.9, step: 1 },
			],
			steps: [{ until: 7, text: 'h1' }, { until: 11, text: 'h2' }],
		},
	},
	{
		id: 'inside',
		scene: {
			kind: 'candles',
			candles: [...walk(70, [[6, 63.4]], { seed: 5, wick: 0.35, noise: 0.4 }), ...series(63.4, [[60.6, .4, .4], [61.8, .3, .3], [61.2], [62.0], [63.3], [64.2]])],
			range: [58.4, 72],
			ticks: [60, 63, 66, 69],
			marks: [
				{ type: 'line', tone: 'level', price: 63.8, from: 6, label: 'mh', labelAt: 'above', step: 1 },
				{ type: 'line', tone: 'level', price: 60.2, from: 6, label: 'ml', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 7, price: 61.2, step: 1 },
			],
			steps: [{ until: 7, text: 'i1' }, { until: 11, text: 'i2' }],
		},
	},
];
