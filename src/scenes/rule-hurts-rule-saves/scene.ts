import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'hurts',
		scene: {
			kind: 'candles',
			candles: [...walk(70, [[5, 75], [4, 72.2]], { seed: 4, wick: 0.35, noise: 0.5 }), ...series(72.2, [[73.4, 0.2, 0.5], [73.0], [72.2], [71.5, 0.2, 0.5], [72.6], [73.8], [75.2], [76.6], [78.0]])],
			range: [62, 80],
			ticks: [64, 68, 72, 76],
			marks: [
				{ type: 'line', tone: 'entry', price: 73.2, from: 9, label: 'entry', labelAt: 'above', step: 1 },
				{ type: 'line', tone: 'stop', price: 71.2, from: 9, label: 'stop', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 12, price: 71.1, step: 2 },
			],
			steps: [{ until: 9, text: 'a1' }, { until: 12, text: 'a2' }, { until: 17, text: 'a3' }],
		},
	},
	{
		id: 'saves',
		scene: {
			kind: 'candles',
			candles: [...walk(70, [[5, 75], [4, 72.2]], { seed: 4, wick: 0.35, noise: 0.5 }), ...series(72.2, [[73.4, 0.2, 0.5], [73.0], [72.2], [70.9, 0.2, 0.3], [69.8], [70.3], [68.2], [66.0], [64.2]])],
			range: [62, 80],
			ticks: [64, 68, 72, 76],
			marks: [
				{ type: 'line', tone: 'entry', price: 73.2, from: 9, label: 'entry', labelAt: 'above', step: 1 },
				{ type: 'line', tone: 'stop', price: 71.2, from: 9, label: 'stop', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 12, price: 71.2, step: 2 },
			],
			steps: [{ until: 9, text: 'a1' }, { until: 12, text: 'a2' }, { until: 17, text: 'b3' }],
		},
	},
];
