import { series, type CandleScene } from '../../lib/chart';

const candles = series(104.2, [
	[103.2], [103.6], [102.1], [100.9], [101.4], [99.6], [98.3], [98.7], [96.9], [95.6],
	[95.9, 0.4, 1.2], [97.4], [98.8], [98.4], [100.1], [101.3], [102.2, 0.5], [101.6], [100.2], [100.6],
	[98.9], [97.3], [96.2], [95.8, 0.3, 1.2], [96.9], [98.5], [99.4], [99.0], [100.6, 0.4], [99.8],
	[98.3], [98.6], [97.0], [95.9], [95.4, 0.3, 1.1], [96.4], [97.9, 0.4], [97.2], [95.8], [95.3],
	[93.5, 0.2, 0.3], [92.4], [92.9], [91.4],
]);

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles,
			range: [90, 105],
			ticks: [92, 95, 98, 101, 104],
			marks: [
				{ type: 'ring', at: 10, price: 94.6, step: 2 },
				{ type: 'zone', from: 10, low: 94.2, high: 95.5, label: 'support', step: 3 },
				{ type: 'ring', at: 23, price: 94.7, step: 3 },
				{ type: 'ring', at: 34, price: 94.4, step: 4 },
				{ type: 'note', at: 40, price: 95.4, label: 'broken', place: 'above', step: 5 },
			],
			steps: [
				{ until: 9, text: 's1' },
				{ until: 16, text: 's2' },
				{ until: 28, text: 's3' },
				{ until: 36, text: 's4' },
				{ until: 43, text: 's5' },
			],
		},
	},
];
