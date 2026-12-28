import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(66, [[5, 61], [4, 65], [6, 61.2]], { seed: 4, wick: 0.4, noise: 0.5 }), ...series(61.2, [[61.7, 0.2, 1.2], [62.1, 0.3, 0.3], [63.3, 0.2, 0.2], [62.9], [64.1], [64.8], [65.4]])],
			range: [58.8, 67.4],
			ticks: [60, 62, 64, 66],
			marks: [
				{ type: 'zone', low: 60.2, high: 61.3, from: 4, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 15, price: 60.8, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 62.0, from: 15, label: 'trigger', step: 3 },
				{ type: 'note', at: 17, price: 63.5, label: 'conf', place: 'above', step: 4 },
			],
			steps: [{ until: 14, text: 's1' }, { until: 15, text: 's2' }, { until: 16, text: 's3' }, { until: 17, text: 's4' }, { until: 21, text: 's5' }],
		},
	},
];
