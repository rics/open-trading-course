import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'with',
		scene: {
			kind: 'candles',
			candles: [...walk(70, [[5, 75], [4, 72.4], [6, 79]], { seed: 4, wick: 0.4, noise: 0.5 }), ...series(79, [[77.8], [76.6], [75.6], [75.1, 0.2, 0.3], [75.6, 0.2, 1.2], [76.6], [77.6], [77.2], [78.6], [79.8]])],
			range: [68.8, 81.2],
			ticks: [70, 73, 76, 79],
			marks: [
				{ type: 'zone', low: 74.4, high: 75.4, from: 4, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 19, price: 74.6, step: 2 },
			],
			steps: [{ until: 18, text: 'a1' }, { until: 19, text: 'a2' }, { until: 24, text: 'a3' }],
		},
	},
	{
		id: 'without',
		scene: {
			kind: 'candles',
			candles: [...walk(75, [[4, 78.6], [5, 71.4], [5, 78.2], [5, 71.8]], { seed: 7, wick: 0.4, noise: 0.5 }), ...series(71.8, [[73.2], [74.6], [75.9], [75.1, 0.2, 0.3], [75.6, 0.2, 1.2], [76.1], [75.0], [73.6], [74.4], [73.0], [72.0]])],
			range: [68.8, 81.2],
			ticks: [70, 73, 76, 79],
			marks: [
				{ type: 'zone', low: 78.0, high: 79.0, from: 3, label: 'top', labelAt: 'above', step: 1 },
				{ type: 'zone', low: 71.0, high: 72.0, from: 8, label: 'bottom', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 23, price: 74.6, step: 2 },
			],
			steps: [{ until: 22, text: 'b1' }, { until: 23, text: 'b2' }, { until: 29, text: 'b3' }],
		},
	},
];
