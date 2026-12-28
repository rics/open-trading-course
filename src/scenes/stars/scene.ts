import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'morning',
		scene: {
			kind: 'candles',
			candles: [...walk(60, [[6, 54]], { seed: 5, wick: 0.35, noise: 0.4 }), ...series(54, [[51.0, .3, .4]]), ...series(50.4, [[50.6, .5, .6]]), ...series(51.0, [[53.6, .3, .2], [54.4], [54.0], [55.4]])],
			range: [48.4, 61.4],
			ticks: [50, 52, 54, 56, 58, 60],
			marks: [
				{ type: 'zone', low: 49.8, high: 51.1, from: 7, to: 7, label: 'star', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'level', price: 52.5, from: 6, label: 'half', labelAt: 'above', step: 3 },
			],
			steps: [{ until: 6, text: 'm1' }, { until: 7, text: 'm2' }, { until: 8, text: 'm3' }, { until: 11, text: 'm4' }],
		},
	},
	{
		id: 'evening',
		scene: {
			kind: 'candles',
			candles: [...walk(46, [[6, 52]], { seed: 5, wick: 0.35, noise: 0.4 }), ...series(52, [[55.0, .4, .3]]), ...series(55.6, [[55.4, .6, .5]]), ...series(55.0, [[52.4, .2, .3], [51.6], [52.1], [50.5]])],
			range: [44.6, 57.6],
			ticks: [46, 48, 50, 52, 54, 56],
			marks: [
				{ type: 'zone', low: 54.9, high: 56.2, from: 7, to: 7, label: 'star', labelAt: 'above', step: 2 },
				{ type: 'line', tone: 'level', price: 53.5, from: 6, label: 'half', labelAt: 'below', step: 3 },
			],
			steps: [{ until: 6, text: 'e1' }, { until: 7, text: 'e2' }, { until: 8, text: 'e3' }, { until: 11, text: 'e4' }],
		},
	},
];
