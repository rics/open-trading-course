import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(50, [[6, 54], [4, 52], [9, 60], [5, 57], [6, 62], [5, 58.5], [4, 60.4], [6, 55.5]], { seed: 25, wick: 0.35, noise: 0.4 }),
			range: [48, 65],
			ticks: [50, 54, 58, 62],
			marks: [
				{ type: 'note', at: 5, price: 54.9, label: '1', place: 'above', step: 1 },
				{ type: 'note', at: 9, price: 51.2, label: '2', place: 'below', step: 1 },
				{ type: 'note', at: 18, price: 60.9, label: '3', place: 'above', step: 1 },
				{ type: 'note', at: 23, price: 56.2, label: '4', place: 'below', step: 1 },
				{ type: 'note', at: 29, price: 62.9, label: '5', place: 'above', step: 1 },
				{ type: 'note', at: 34, price: 57.7, label: 'A', place: 'below', step: 2 },
				{ type: 'note', at: 38, price: 61.3, label: 'B', place: 'above', step: 2 },
				{ type: 'note', at: 44, price: 54.7, label: 'C', place: 'below', step: 2 },
			],
			steps: [{ until: 29, text: 's1' }, { until: 44, text: 's2' }],
		},
	},
];
