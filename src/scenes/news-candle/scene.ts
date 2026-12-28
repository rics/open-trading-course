import { series, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: series(40, [[40.1, .15, .15], [40.0, .12, .15], [40.2, .15, .1], [40.1, .1, .15], [40.15, .1, .1], [40.05, .1, .1], [40.1, .08, .08], [40.1, .06, .06], [38.7, 1.6, 0.5], [40.4, 0.4, 0.4], [41.0, 0.5, 0.3], [40.7, 0.3, 0.3], [41.1, 0.3, 0.2]]),
			range: [37.4, 42.4],
			ticks: [38, 39, 40, 41, 42],
			marks: [
				{ type: 'line', tone: 'entry', price: 40.1, from: 4, label: 'entry', labelAt: 'above', step: 1 },
				{ type: 'line', tone: 'stop', price: 39.6, from: 4, label: 'stop', labelAt: 'below', step: 1 },
				{ type: 'note', at: 8, price: 41.7, label: 'news', place: 'above', step: 2 },
			],
			steps: [{ until: 7, text: 's1' }, { until: 8, text: 's2' }, { until: 12, text: 's3' }],
		},
	},
];
