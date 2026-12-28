import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(56, [[5, 52], [5, 55.4], [5, 51.8], [5, 55.2], [4, 52.4]], { seed: 8, wick: 0.3, noise: 0.5 }), ...series(52.4, [[50.8, 0.2, 0.3], [50.5, 0.4, 0.4], [51.9, 0.2, 0.5], [53.0], [52.7], [54.1], [55.0]])],
			range: [48.6, 57.4],
			ticks: [50, 52, 54, 56],
			marks: [
				{ type: 'zone', low: 51.4, high: 52.2, from: 4, label: 'zone', labelAt: 'above', step: 1 },
				{ type: 'note', at: 24, price: 50.5, label: 'out', place: 'below', step: 2 },
				{ type: 'note', at: 26, price: 52.1, label: 'back', place: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 50.0, from: 25, label: 'low', labelAt: 'below', step: 4 },
			],
			steps: [{ until: 23, text: 's1' }, { until: 25, text: 's2' }, { until: 26, text: 's3' }, { until: 30, text: 's4' }],
		},
	},
];
