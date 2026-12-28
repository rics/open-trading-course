import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'strong',
		scene: {
			kind: 'candles',
			candles: [...walk(30, [[5, 34], [4, 31.6], [5, 34.2], [4, 32], [3, 33.4]], { seed: 4, wick: 0.3, noise: 0.5 }), ...series(33.4, [[35.8, 0.2, 0.2], [35.5], [36.2], [37.0], [36.7], [37.6], [38.3]])],
			range: [29, 39.4],
			panel: { min: 0, max: 100, label: 'vol', bars: [40, 36, 44, 38, 52, 34, 30, 28, 36, 40, 38, 46, 42, 50, 33, 30, 27, 34, 35, 38, 44, 96, 58, 55, 62, 40, 52, 56] },
			ticks: [30, 32, 34, 36, 38],
			marks: [
				{ type: 'zone', low: 33.8, high: 34.6, from: 4, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 21, price: 35.8, step: 2 },
			],
			steps: [{ until: 20, text: 's1' }, { until: 21, text: 'a2' }, { until: 27, text: 'a3' }],
		},
	},
	{
		id: 'weak',
		scene: {
			kind: 'candles',
			candles: [...walk(30, [[5, 34], [4, 31.6], [5, 34.2], [4, 32], [3, 33.4]], { seed: 4, wick: 0.3, noise: 0.5 }), ...series(33.4, [[35.2, 0.3, 0.2], [35.0, 0.3, 0.2], [34.2], [33.3], [32.7], [33.0], [32.0]])],
			range: [29, 39.4],
			panel: { min: 0, max: 100, label: 'vol', bars: [40, 36, 44, 38, 52, 34, 30, 28, 36, 40, 38, 46, 42, 50, 33, 30, 27, 34, 35, 38, 44, 31, 27, 45, 60, 52, 36, 48] },
			ticks: [30, 32, 34, 36, 38],
			marks: [
				{ type: 'zone', low: 33.8, high: 34.6, from: 4, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 21, price: 35.2, step: 2 },
			],
			steps: [{ until: 20, text: 's1' }, { until: 21, text: 'b2' }, { until: 27, text: 'b3' }],
		},
	},
];
