import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'near',
		scene: {
			kind: 'candles',
			candles: [...walk(48, [[8, 50.2], [8, 49]], { seed: 14, wick: 0.4, noise: 0.5 }), { o: 49, h: 49.2, l: 43.2, c: 48.4 }, ...walk(48.4, [[10, 50.8]], { seed: 19, wick: 0.4, noise: 0.5 })],
			range: [41.5, 53],
			ticks: [42, 44, 46, 48, 50, 52],
			marks: [
				{ type: 'line', tone: 'stop', price: 47.6, from: 8, label: 'tight', step: 1 },
				{ type: 'note', at: 16, price: 43.2, label: 'low', place: 'below', step: 2 },
				{ type: 'ring', at: 16, price: 43.2, step: 2 },
			],
			steps: [{ until: 15, text: 'a1' }, { until: 17, text: 'a2' }, { until: 27, text: 'a3' }],
		},
	},
	{
		id: 'other',
		scene: {
			kind: 'candles',
			candles: [...walk(48, [[8, 50.2], [8, 49]], { seed: 14, wick: 0.4, noise: 0.5 }), { o: 49, h: 49.2, l: 47.4, c: 48.5 }, ...walk(48.5, [[10, 50.8]], { seed: 19, wick: 0.4, noise: 0.5 })],
			range: [41.5, 53],
			ticks: [42, 44, 46, 48, 50, 52],
			marks: [
				{ type: 'line', tone: 'stop', price: 47.6, from: 8, label: 'tight', step: 1 },
				{ type: 'note', at: 16, price: 47.4, label: 'low2', place: 'below', step: 2 },
			],
			steps: [{ until: 15, text: 'b1' }, { until: 17, text: 'b2' }, { until: 27, text: 'b3' }],
		},
	},
];
