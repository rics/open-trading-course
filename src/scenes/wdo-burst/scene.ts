import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(5652, [[7, 5649], [6, 5650.5]], { seed: 5, wick: 1.4, noise: 1 }), { o: 5650.5, h: 5658.5, l: 5650, c: 5658 }, { o: 5658, h: 5665, l: 5657, c: 5664 }, ...walk(5664, [[5, 5660.5], [2, 5663], [6, 5670], [3, 5668]], { seed: 10, wick: 1.2, noise: 0.9 })],
			range: [5642, 5676],
			ticks: [5645, 5650, 5655, 5660, 5665, 5670],
			marks: [
				{ type: 'zone', low: 5647.5, high: 5653, from: 0, to: 12, label: 'calm', step: 1 },
				{ type: 'note', at: 14, price: 5666, label: 'burst', place: 'above', step: 2 },
				{ type: 'zone', low: 5659, high: 5661.5, from: 14, to: 22, label: 'rest', step: 3 },
			],
			steps: [{ until: 12, text: 's1' }, { until: 14, text: 's2' }, { until: 20, text: 's3' }, { until: 30, text: 's4' }],
		},
	},
];
