import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'bottom',
		scene: {
			kind: 'candles',
			candles: [...walk(62, [[7, 55.6]], { seed: 6, wick: 0.35, noise: 0.4 }), ...series(55.6, [[54.0, .3, 1.0], [54.9, .3, 1.0], [55.8], [55.3], [56.9], [57.6]])],
			range: [51.6, 63.4],
			ticks: [52, 54, 56, 58, 60, 62],
			marks: [
				{ type: 'line', tone: 'level', price: 53.0, from: 7, label: 'low', labelAt: 'below', step: 1 },
			],
			steps: [{ until: 8, text: 's1' }, { until: 12, text: 's2' }],
		},
	},
	{
		id: 'top',
		scene: {
			kind: 'candles',
			candles: [...walk(52, [[7, 58.4]], { seed: 6, wick: 0.35, noise: 0.4 }), ...series(58.4, [[60.0, 1.0, .3], [59.1, 1.0, .3], [58.0], [58.5], [57.1], [56.2]])],
			range: [50.6, 62.4],
			ticks: [52, 54, 56, 58, 60],
			marks: [
				{ type: 'line', tone: 'level', price: 61.0, from: 7, label: 'high', labelAt: 'above', step: 1 },
			],
			steps: [{ until: 8, text: 't1' }, { until: 12, text: 't2' }],
		},
	},
];
