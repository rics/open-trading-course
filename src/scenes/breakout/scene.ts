import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'close',
		scene: {
			kind: 'candles',
			candles: [...walk(20, [[5, 24], [4, 21], [5, 24.1], [4, 21.6], [4, 23.6]], { seed: 5, wick: 0.3, noise: 0.5 }), ...series(23.6, [[25.6, 0.2, 0.2], [25.2], [26.0], [26.8], [26.5], [27.4]])],
			range: [19, 28.6],
			ticks: [20, 22, 24, 26, 28],
			marks: [
				{ type: 'zone', low: 23.8, high: 24.5, from: 4, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'note', at: 22, price: 25.8, label: 'close', place: 'above', step: 2 },
			],
			steps: [{ until: 21, text: 'a1' }, { until: 22, text: 'a2' }, { until: 27, text: 'a3' }],
		},
	},
	{
		id: 'wick',
		scene: {
			kind: 'candles',
			candles: [...walk(20, [[5, 24], [4, 21], [5, 24.1], [4, 21.6], [4, 23.6]], { seed: 5, wick: 0.3, noise: 0.5 }), ...series(23.6, [[23.9, 1.5, 0.2], [23.2], [22.6], [22.9], [22.1], [21.5]])],
			range: [19, 28.6],
			ticks: [20, 22, 24, 26, 28],
			marks: [
				{ type: 'zone', low: 23.8, high: 24.5, from: 4, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'note', at: 22, price: 25.4, label: 'wick', place: 'above', step: 2 },
			],
			steps: [{ until: 21, text: 'b1' }, { until: 22, text: 'b2' }, { until: 27, text: 'b3' }],
		},
	},
];
