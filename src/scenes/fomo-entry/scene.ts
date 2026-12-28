import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(30, [[5, 32], [4, 30.8]], { seed: 4, wick: 0.25, noise: 0.5 }), ...series(30.8, [[31.8, 0.2, 0.3], [32.9], [33.7], [33.4], [34.8], [36.1], [37.4, 0.2, 0.2], [38.6, 0.6, 0.2], [37.7, 0.3, 0.4], [36.6], [35.9], [36.4], [35.0], [34.2], [34.9], [35.6]])],
			range: [29, 40.4],
			ticks: [30, 32, 34, 36, 38],
			marks: [
				{ type: 'note', at: 9, price: 31.5, label: 'plan', place: 'below', step: 1 },
				{ type: 'line', tone: 'entry', price: 38.4, from: 16, label: 'fomo', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 34.4, from: 16, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 17, to: 24, p1: 38.4, p2: 34.4, step: 4 },
			],
			steps: [{ until: 9, text: 's1' }, { until: 14, text: 's2' }, { until: 16, text: 's3' }, { until: 18, text: 's4' }, { until: 24, text: 's5' }],
		},
	},
];
