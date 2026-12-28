import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(110, [[5, 104.4], [5, 108.6], [5, 104.2], [4, 107.2], [6, 100.6], [5, 103.8], [6, 98.6]], { seed: 3, wick: 0.4, noise: 0.5 }),
			range: [97, 111.6],
			ticks: [98, 102, 106, 110],
			marks: [
				{ type: 'zone', low: 103.6, high: 104.8, from: 4, to: 18, label: 'support', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 4, price: 104.0, step: 1 },
				{ type: 'ring', at: 14, price: 103.8, step: 1 },
				{ type: 'note', at: 24, price: 100.2, label: 'lost', place: 'below', step: 2 },
				{ type: 'zone', low: 103.6, high: 104.8, from: 19, label: 'resistance', labelAt: 'above', step: 3 },
				{ type: 'ring', at: 29, price: 104.2, step: 3 },
			],
			steps: [{ until: 18, text: 's1' }, { until: 24, text: 's2' }, { until: 29, text: 's3' }, { until: 35, text: 's4' }],
		},
	},
];
