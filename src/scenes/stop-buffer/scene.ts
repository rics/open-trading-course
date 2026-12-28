import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(74, [[4, 70.6], [4, 73.4], [5, 70.8]], { seed: 4, wick: 0.4, noise: 0.5 }), ...series(70.8, [[71.2, 0.2, 1.1], [71.9], [71.4], [70.8], [70.3, 0.2, 0.2], [70.6, 0.2, 0.8], [71.6], [72.5], [72.2], [73.4], [74.1]])],
			range: [67.8, 75.4],
			ticks: [69, 71, 73, 75],
			marks: [
				{ type: 'zone', low: 69.9, high: 70.9, from: 3, label: 'zone', labelAt: 'above', step: 1 },
				{ type: 'line', tone: 'entry', price: 71.5, from: 13, label: 'entry', labelAt: 'above', step: 1 },
				{ type: 'line', tone: 'stop', price: 69.7, from: 13, label: 'tight', labelAt: 'below', step: 2, hide: 4 },
				{ type: 'ring', at: 18, price: 69.6, step: 3 },
				{ type: 'line', tone: 'stop', price: 69.2, from: 13, label: 'buffer', labelAt: 'below', step: 4 },
			],
			steps: [{ until: 14, text: 's1' }, { until: 14, text: 's2' }, { until: 18, text: 's3' }, { until: 18, text: 's4' }, { until: 23, text: 's5' }],
		},
	},
];
