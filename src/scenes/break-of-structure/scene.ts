import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(50, [[7, 55], [5, 52.6], [8, 57.6], [5, 55], [8, 60]], { seed: 16, wick: 0.4, noise: 0.4 }),
			range: [48.5, 62],
			ticks: [50, 52, 54, 56, 58, 60],
			marks: [
				{ type: 'line', tone: 'level', price: 55.4, from: 6, to: 19, label: 't1', step: 1 },
				{ type: 'note', at: 17, price: 58, label: 'bos', place: 'above', step: 2 },
				{ type: 'line', tone: 'level', price: 58, from: 19, to: 32, label: 't2', step: 3 },
				{ type: 'note', at: 31, price: 61, label: 'bos', place: 'above', step: 3 },
			],
			steps: [{ until: 14, text: 's1' }, { until: 19, text: 's2' }, { until: 32, text: 's3' }],
		},
	},
];
