import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'held',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[5, 45.6], [4, 48.4], [6, 43.4]], { seed: 4, wick: 0.4, noise: 0.5 }), ...series(43.4, [[44.3], [45.0], [45.3, 0.2, 0.3], [44.8, 1.3, 0.2], [43.9, 0.2, 0.2], [43.2], [43.5], [42.3], [41.4], [41.8], [40.9]])],
			range: [39.8, 51.2],
			ticks: [41, 44, 47, 50],
			marks: [
				{ type: 'zone', low: 45.1, high: 46.2, from: 4, label: 'zone', labelAt: 'above', step: 1 },
				{ type: 'ring', at: 18, price: 46.1, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 44.5, from: 18, label: 'entry', labelAt: 'below', step: 3 },
				{ type: 'line', tone: 'stop', price: 46.8, from: 18, label: 'stop', labelAt: 'above', step: 3 },
				{ type: 'box', tone: 'risk', from: 19, to: 25, p1: 44.5, p2: 46.8, step: 3 },
			],
			steps: [{ until: 17, text: 's1' }, { until: 18, text: 's2' }, { until: 19, text: 's3' }, { until: 25, text: 'h4' }],
		},
	},
	{
		id: 'failed',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[5, 45.6], [4, 48.4], [6, 43.4]], { seed: 4, wick: 0.4, noise: 0.5 }), ...series(43.4, [[44.3], [45.0], [45.3, 0.2, 0.3], [44.8, 1.3, 0.2], [44.2, 0.2, 0.3], [44.7], [45.6], [46.5], [47.4, 0.2, 0.2]])],
			range: [39.8, 51.2],
			ticks: [41, 44, 47, 50],
			marks: [
				{ type: 'zone', low: 45.1, high: 46.2, from: 4, label: 'zone', labelAt: 'above', step: 1 },
				{ type: 'ring', at: 18, price: 46.1, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 44.5, from: 18, label: 'entry', labelAt: 'below', step: 3 },
				{ type: 'line', tone: 'stop', price: 46.8, from: 18, label: 'stop', labelAt: 'above', step: 3 },
				{ type: 'box', tone: 'risk', from: 19, to: 23, p1: 44.5, p2: 46.8, step: 3 },
			],
			steps: [{ until: 17, text: 's1' }, { until: 18, text: 's2' }, { until: 19, text: 's3' }, { until: 23, text: 'f4' }],
		},
	},
];
