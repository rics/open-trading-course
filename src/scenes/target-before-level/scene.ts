import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(24, [[4, 25.2], [5, 20.6]], { seed: 4, wick: 0.3, noise: 0.5 }), ...series(20.6, [[21.2, 0.2, 0.6], [21.9, 0.2, 0.2], [22.6], [22.3], [23.4], [24.1], [23.8], [24.7, 0.2, 0.2], [24.4, 0.5, 0.2], [23.7], [22.9], [22.4]])],
			range: [19, 27.2],
			ticks: [20, 22, 24, 26],
			marks: [
				{ type: 'zone', low: 25.0, high: 25.7, from: 2, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'entry', price: 21.5, from: 9, label: 'entry', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'stop', price: 19.7, from: 9, label: 'stop', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'level', price: 26.3, from: 9, label: 'far', labelAt: 'above', step: 2 },
				{ type: 'line', tone: 'target', price: 24.8, from: 9, label: 'near', labelAt: 'below', step: 3 },
				{ type: 'ring', at: 17, price: 25.2, step: 4 },
			],
			steps: [{ until: 10, text: 's1' }, { until: 10, text: 's2' }, { until: 16, text: 's3' }, { until: 20, text: 's4' }],
		},
	},
];
