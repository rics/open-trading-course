import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(30, [[5, 34], [4, 31.8], [6, 38]], { seed: 4, wick: 0.35, noise: 0.5 }), ...series(38, [[37.1], [36.0], [35.0], [34.3, 0.2, 0.2], [34.7, 0.2, 1.0], [35.3, 0.2, 0.2]])],
			range: [29, 40],
			ticks: [30, 32, 34, 36, 38],
			marks: [
				{ type: 'note', at: 14, price: 38.35, label: 'c1', place: 'above', step: 1 },
				{ type: 'zone', low: 33.5, high: 34.4, from: 4, label: 'zone', labelAt: 'below', step: 2 },
				{ type: 'ring', at: 19, price: 33.8, step: 3 },
				{ type: 'line', tone: 'entry', price: 35.0, from: 19, label: 'entry', labelAt: 'above', step: 4 },
				{ type: 'line', tone: 'stop', price: 33.2, from: 19, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'line', tone: 'target', price: 37.9, from: 12, label: 'target', labelAt: 'above', step: 4 },
			],
			steps: [{ until: 18, text: 's1' }, { until: 18, text: 's2' }, { until: 19, text: 's3' }, { until: 19, text: 's4' }, { until: 20, text: 's5' }],
		},
	},
];
