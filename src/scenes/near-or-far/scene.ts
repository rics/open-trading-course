import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'turns',
		scene: {
			kind: 'candles',
			candles: [...walk(42, [[4, 39.4], [4, 41.2], [4, 39.2]], { seed: 4, wick: 0.3, noise: 0.5 }), ...series(39.2, [[39.6, 0.2, 0.5], [40.3, 0.2, 0.2], [41.0, 0.2, 0.2], [41.6, 0.2, 0.2], [41.2], [40.4], [39.6], [38.9, 0.2, 0.2], [38.2, 0.2, 0.2]])],
			range: [37.4, 45.8],
			ticks: [38, 40, 42, 44],
			marks: [
				{ type: 'line', tone: 'entry', price: 40.0, from: 12, label: 'entry', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'stop', price: 38.5, from: 12, label: 'stop', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'target', price: 41.5, from: 12, label: 'near', labelAt: 'above', step: 1 },
				{ type: 'line', tone: 'target', price: 44.5, from: 12, label: 'far', labelAt: 'above', step: 1 },
			],
			steps: [{ until: 13, text: 's1' }, { until: 15, text: 's2' }, { until: 20, text: 't3' }],
		},
	},
	{
		id: 'runs',
		scene: {
			kind: 'candles',
			candles: [...walk(42, [[4, 39.4], [4, 41.2], [4, 39.2]], { seed: 4, wick: 0.3, noise: 0.5 }), ...series(39.2, [[39.6, 0.2, 0.5], [40.3, 0.2, 0.2], [41.0, 0.2, 0.2], [41.6, 0.2, 0.2], [41.2], [42.1], [43.0], [42.7], [44.0], [44.8, 0.2, 0.2]])],
			range: [37.4, 45.8],
			ticks: [38, 40, 42, 44],
			marks: [
				{ type: 'line', tone: 'entry', price: 40.0, from: 12, label: 'entry', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'stop', price: 38.5, from: 12, label: 'stop', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'target', price: 41.5, from: 12, label: 'near', labelAt: 'above', step: 1 },
				{ type: 'line', tone: 'target', price: 44.5, from: 12, label: 'far', labelAt: 'above', step: 1 },
			],
			steps: [{ until: 13, text: 's1' }, { until: 15, text: 's2' }, { until: 21, text: 'r3' }],
		},
	},
];
