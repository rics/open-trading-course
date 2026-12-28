import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[6, 52], [5, 51], [3, 52.6]], { seed: 8, wick: 0.35, noise: 0.45 }), ...walk(57, [[5, 58.4], [6, 57.2]], { seed: 5, wick: 0.45, noise: 0.5 }), ...walk(52.5, [[3, 51.6], [4, 52.2]], { seed: 3, wick: 0.5, noise: 0.5 })],
			range: [47, 62],
			ticks: [48, 51, 54, 57, 60],
			marks: [
				{ type: 'note', at: 14, price: 58, label: 'e1', place: 'above', step: 2 },
				{ type: 'note', at: 20, price: 59.2, label: 'e2', place: 'above', step: 3 },
				{ type: 'note', at: 25, price: 53.4, label: 'e3', place: 'above', step: 4 },
				{ type: 'ring', at: 25, price: 52.4, step: 4 },
			],
			steps: [{ until: 13, text: 's1' }, { until: 18, text: 's2' }, { until: 24, text: 's3' }, { until: 31, text: 's4' }],
		},
	},
];
