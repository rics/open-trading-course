import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(32, [[4, 34.2], [4, 30.2], [8, 38]], { seed: 4, wick: 0.4, noise: 0.5 }), ...series(38, [[37.3], [36.5], [36.8], [35.6], [34.7, 0.2, 0.3], [34.3, 0.3, 0.5], [35.2, 0.2, 0.5], [36.2], [36.0], [37.2], [38.3], [39.1]])],
			range: [28.4, 40.6],
			ticks: [30, 32, 34, 36, 38],
			marks: [
				{ type: 'note', at: 7, price: 29.8, label: 'from', place: 'below', step: 1 },
				{ type: 'note', at: 15, price: 38.4, label: 'to', place: 'above', step: 1 },
				{ type: 'zone', low: 33.7, high: 34.8, from: 3, label: 'zone', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'level', price: 34.1, from: 8, label: 'half', labelAt: 'below', step: 3, hide: 5 },
				{ type: 'ring', at: 21, price: 34.0, step: 4 },
			],
			steps: [{ until: 15, text: 's1' }, { until: 15, text: 's2' }, { until: 15, text: 's3' }, { until: 21, text: 's4' }, { until: 27, text: 's5' }],
		},
	},
];
