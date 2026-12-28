import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(167.6, [[2, 168.3], [3, 167.1], [2, 168.0], [3, 166.8], [2, 167.5]], { seed: 31, wick: 0.45, noise: 0.5 }), ...walk(167.5, [[6, 168.9], [4, 168.5], [6, 169.9]], { seed: 8, wick: 0.22, noise: 0.35 })],
			range: [166, 170.6],
			ticks: [166, 167, 168, 169, 170],
			marks: [
				{ type: 'zone', low: 166.6, high: 168.6, from: 0, to: 12, label: 'range', step: 2 },
				{ type: 'note', at: 2, price: 168.5, label: 't1', place: 'above', step: 1 },
				{ type: 'note', at: 9, price: 166.7, label: 't2', place: 'below', step: 1 },
			],
			steps: [{ until: 11, text: 's1' }, { until: 12, text: 's2' }, { until: 27, text: 's3' }],
		},
	},
];
