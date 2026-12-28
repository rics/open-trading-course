import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'turn',
		scene: {
			kind: 'candles',
			candles: [...walk(167, [[7, 168.1], [6, 167.6], [5, 168.0]], { seed: 23, wick: 0.2, noise: 0.4 }), ...walk(168, [[2, 168.6], [4, 167.2], [6, 166.4], [5, 166.7]], { seed: 6, wick: 0.4, noise: 0.5 })],
			range: [165.6, 169.4],
			ticks: [166, 167, 168, 169],
			marks: [
				{ type: 'zone', low: 165.8, high: 169.2, from: 18, to: 20, label: 'ny', step: 2 },
				{ type: 'note', at: 20, price: 168.9, label: 'up', place: 'above', step: 2 },
			],
			steps: [{ until: 17, text: 'a1' }, { until: 20, text: 'a2' }, { until: 34, text: 'a3' }],
		},
	},
	{
		id: 'go',
		scene: {
			kind: 'candles',
			candles: [...walk(167, [[7, 168.1], [6, 167.6], [5, 168.0]], { seed: 23, wick: 0.2, noise: 0.4 }), ...walk(168, [[2, 167.7], [5, 168.8], [4, 168.5], [6, 169.1]], { seed: 9, wick: 0.3, noise: 0.45 })],
			range: [165.6, 169.8],
			ticks: [166, 167, 168, 169],
			marks: [
				{ type: 'zone', low: 165.8, high: 169.4, from: 18, to: 20, label: 'ny', step: 2 },
			],
			steps: [{ until: 17, text: 'b1' }, { until: 20, text: 'b2' }, { until: 34, text: 'b3' }],
		},
	},
];
