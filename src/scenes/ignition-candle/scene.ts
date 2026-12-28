import { series, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'works',
		scene: {
			kind: 'candles',
			candles: series(50, [[50.3, .3, .2], [50.1, .2, .3], [50.4, .2, .2], [50.2, .3, .2], [50.5, .2, .2], [50.3, .2, .3], [50.4, .2, .2], [50.2, .2, .2], [50.4, .2, .2], [53.0, .2, .1], [53.6], [53.2], [54.4], [55.3]]),
			range: [48.6, 56.4],
			ticks: [49, 51, 53, 55],
			marks: [
				{ type: 'zone', low: 49.8, high: 50.7, from: 0, to: 9, label: 'base', labelAt: 'below', step: 1 },
				{ type: 'note', at: 9, price: 53.3, label: 'go', place: 'above', step: 2 },
			],
			steps: [{ until: 8, text: 's1' }, { until: 9, text: 's2' }, { until: 13, text: 's3' }],
		},
	},
	{
		id: 'fails',
		scene: {
			kind: 'candles',
			candles: series(50, [[50.3, .3, .2], [50.1, .2, .3], [50.4, .2, .2], [50.2, .3, .2], [50.5, .2, .2], [50.3, .2, .3], [50.4, .2, .2], [50.2, .2, .2], [50.4, .2, .2], [53.0, .2, .1], [52.4], [51.2], [50.3], [49.6], [48.9]]),
			range: [47.8, 55.6],
			ticks: [48, 50, 52, 54],
			marks: [
				{ type: 'zone', low: 49.8, high: 50.7, from: 0, to: 9, label: 'base', labelAt: 'below', step: 1 },
				{ type: 'note', at: 9, price: 53.3, label: 'go', place: 'above', step: 2 },
			],
			steps: [{ until: 8, text: 's1' }, { until: 9, text: 's2' }, { until: 14, text: 'f3' }],
		},
	},
];
