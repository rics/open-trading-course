import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(51, [[8, 55], [8, 51], [8, 53]], { seed: 4, wick: 0.4, noise: 0.4 }), ...walk(53.6, [[6, 55], [5, 53.4], [7, 51.1], [6, 54]], { seed: 7, wick: 0.4, noise: 0.4 })],
			range: [49.5, 57],
			ticks: [50, 52, 54, 56],
			marks: [
				{ type: 'line', tone: 'level', price: 55.4, from: 7, to: 47, label: 'pdh', step: 1 },
				{ type: 'line', tone: 'level', price: 50.6, from: 15, to: 47, label: 'pdl', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 29, price: 55.4, step: 2 },
				{ type: 'ring', at: 41, price: 50.7, step: 3 },
			],
			steps: [{ until: 23, text: 's1' }, { until: 34, text: 's2' }, { until: 47, text: 's3' }],
		},
	},
];
