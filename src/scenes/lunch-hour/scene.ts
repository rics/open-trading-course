import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(166.4, [[8, 167.9], [3, 167.4], [5, 168.4]], { seed: 3, wick: 0.3, noise: 0.4 }), ...walk(168.4, [[4, 168.15], [4, 168.5], [4, 168.2], [4, 168.45]], { seed: 41, wick: 0.14, noise: 0.35 }), { o: 168.45, h: 168.95, l: 168.35, c: 168.75 }, { o: 168.75, h: 168.8, l: 168.2, c: 168.3 }, ...walk(168.3, [[3, 168.1], [7, 167.1]], { seed: 15, wick: 0.28, noise: 0.4 })],
			range: [166, 169.6],
			ticks: [166, 167, 168, 169],
			marks: [
				{ type: 'zone', low: 168.05, high: 168.65, from: 16, to: 31, label: 'lunch', step: 2 },
				{ type: 'note', at: 32, price: 169.0, label: 'fake', place: 'above', step: 3 },
				{ type: 'ring', at: 32, price: 168.95, step: 3 },
			],
			steps: [{ until: 15, text: 's1' }, { until: 31, text: 's2' }, { until: 33, text: 's3' }, { until: 43, text: 's4' }],
		},
	},
];
