import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'piercing',
		scene: {
			kind: 'candles',
			candles: [...walk(58, [[6, 51.6]], { seed: 5, wick: 0.35, noise: 0.4 }), ...series(51.6, [[48.6, .3, .4]]), ...series(47.6, [[50.6, .3, .4], [51.4], [51.0], [52.3], [53.0]])],
			range: [45.6, 59.4],
			ticks: [46, 50, 54, 58],
			marks: [
				{ type: 'line', tone: 'level', price: 50.1, from: 6, label: 'half', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 7, price: 50.6, step: 1 },
			],
			steps: [{ until: 7, text: 'p1' }, { until: 11, text: 'p2' }],
		},
	},
	{
		id: 'cloud',
		scene: {
			kind: 'candles',
			candles: [...walk(46, [[6, 52.4]], { seed: 5, wick: 0.35, noise: 0.4 }), ...series(52.4, [[55.4, .4, .3]]), ...series(56.4, [[53.4, .4, .3], [52.6], [53.1], [51.8], [51.0]])],
			range: [44.6, 58.4],
			ticks: [46, 50, 54, 58],
			marks: [
				{ type: 'line', tone: 'level', price: 53.9, from: 6, label: 'half', labelAt: 'above', step: 1 },
				{ type: 'ring', at: 7, price: 53.4, step: 1 },
			],
			steps: [{ until: 7, text: 'c1' }, { until: 11, text: 'c2' }],
		},
	},
];
