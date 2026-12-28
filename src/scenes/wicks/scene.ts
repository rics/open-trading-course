import { series, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: series(42, [[41.2], [40.6], [40.9], [40.2], [40.5, 0.2, 2.1], [41.3], [42.0], [42.6], [42.3, 2.0, 0.2], [41.6], [41.9]]),
			range: [36.8, 45.4],
			ticks: [38, 40, 42, 44],
			marks: [
				{ type: 'note', at: 4, price: 38.1, label: 'low', place: 'below', step: 2 },
				{ type: 'note', at: 8, price: 44.6, label: 'high', place: 'above', step: 3 },
			],
			steps: [{ until: 3, text: 's1' }, { until: 4, text: 's2' }, { until: 8, text: 's3' }, { until: 10, text: 's4' }],
		},
	},
];
