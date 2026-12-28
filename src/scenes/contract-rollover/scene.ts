import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'raw',
		scene: {
			kind: 'candles',
			candles: [...walk(165, [[8, 167.2], [6, 166.4]], { seed: 6, wick: 0.4, noise: 0.5 }), ...walk(168.9, [[6, 169.8], [6, 169]], { seed: 12, wick: 0.4, noise: 0.5 })],
			range: [164, 171],
			ticks: [165, 166, 167, 168, 169, 170],
			marks: [
				{ type: 'note', at: 13, price: 170.4, label: 'jump', place: 'above', step: 2 },
				{ type: 'zone', low: 166.5, high: 168.6, from: 13, to: 16, label: 'hole', step: 2 },
			],
			steps: [{ until: 13, text: 'a1' }, { until: 16, text: 'a2' }, { until: 25, text: 'a3' }],
		},
	},
	{
		id: 'adj',
		scene: {
			kind: 'candles',
			candles: [...walk(167.5, [[8, 169.7], [6, 168.9]], { seed: 6, wick: 0.4, noise: 0.5 }), ...walk(168.9, [[6, 169.8], [6, 169]], { seed: 12, wick: 0.4, noise: 0.5 })],
			range: [164, 171],
			ticks: [165, 166, 167, 168, 169, 170],
			marks: [

			],
			steps: [{ until: 13, text: 'b1' }, { until: 25, text: 'b2' }],
		},
	},
];
