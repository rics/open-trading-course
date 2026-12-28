import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'close',
		scene: {
			kind: 'candles',
			candles: [...walk(60, [[6, 54.6]], { seed: 8, wick: 0.35, noise: 0.4 }), ...series(54.6, [[54.2, .4, .3], [56.4, .3, 1.3], [57.3], [56.8], [58.0], [58.9]])],
			range: [51.4, 61.6],
			ticks: [52, 54, 56, 58, 60],
			marks: [
				{ type: 'ring', at: 7, price: 52.9, step: 1 },
				{ type: 'line', tone: 'level', price: 55.0, from: 6, label: 'phigh', labelAt: 'above', step: 1 },
				{ type: 'line', tone: 'level', price: 53.9, from: 6, label: 'plow', labelAt: 'below', step: 1 },
			],
			steps: [{ until: 7, text: 's1' }, { until: 11, text: 's2' }],
		},
	},
	{
		id: 'middle',
		scene: {
			kind: 'candles',
			candles: [...walk(60, [[6, 54.6]], { seed: 8, wick: 0.35, noise: 0.4 }), ...series(54.6, [[54.2, .4, .3], [54.5, 1.5, 1.4], [54.1], [54.7], [54.0], [54.4]])],
			range: [51.4, 61.6],
			ticks: [52, 54, 56, 58, 60],
			marks: [
				{ type: 'line', tone: 'level', price: 55.0, from: 6, label: 'phigh', labelAt: 'above', step: 1 },
				{ type: 'line', tone: 'level', price: 53.9, from: 6, label: 'plow', labelAt: 'below', step: 1 },
			],
			steps: [{ until: 7, text: 'm1' }, { until: 11, text: 'm2' }],
		},
	},
];
