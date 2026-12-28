import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(1.1, [[14, 1.1003]], { seed: 3, wick: 0.0002, noise: 0.5 }), { o: 1.1003, h: 1.1058, l: 1.0986, c: 1.1041 }, ...walk(1.1041, [[4, 1.1012], [5, 1.0962], [7, 1.0948]], { seed: 8, wick: 0.0004, noise: 0.5 })],
			range: [1.092, 1.107],
			ticks: [1.094, 1.098, 1.102, 1.106],
			marks: [
				{ type: 'note', at: 14, price: 1.1058, label: 'n1', place: 'above', step: 2 },
				{ type: 'note', at: 23, price: 1.0956, label: 'n2', place: 'below', step: 3 },
			],
			steps: [{ until: 13, text: 's1' }, { until: 14, text: 's2' }, { until: 30, text: 's3' }],
		},
	},
];
