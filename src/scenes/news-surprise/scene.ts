import { series, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'expected',
		scene: {
			kind: 'candles',
			candles: series(60, [[60.2], [60.0], [60.3], [60.1], [60.2], [60.1], [60.4, .6, .7], [60.2, .4, .3], [60.3], [60.0], [60.2], [60.1]]),
			range: [56.4, 62],
			ticks: [57, 58, 59, 60, 61],
			marks: [
				{ type: 'note', at: 6, price: 61.0, label: 'data', place: 'above', step: 2 },
			],
			steps: [{ until: 5, text: 's1' }, { until: 6, text: 'a2' }, { until: 11, text: 'a3' }],
		},
	},
	{
		id: 'surprise',
		scene: {
			kind: 'candles',
			candles: series(60, [[60.2], [60.0], [60.3], [60.1], [60.2], [60.1], [58.6, .3, .5], [58.0, .3, .3], [58.4], [57.7], [57.4], [57.6]]),
			range: [56.4, 62],
			ticks: [57, 58, 59, 60, 61],
			marks: [
				{ type: 'note', at: 6, price: 60.4, label: 'data', place: 'above', step: 2 },
			],
			steps: [{ until: 5, text: 's1' }, { until: 6, text: 'b2' }, { until: 11, text: 'b3' }],
		},
	},
];
