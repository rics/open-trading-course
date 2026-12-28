import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'liquid',
		scene: {
			kind: 'candles',
			candles: walk(24, [[8, 25.2], [8, 24.6], [8, 25.8]], { seed: 3, wick: 0.18, noise: 0.4 }),
			range: [23, 27],
			ticks: [23, 24, 25, 26, 27],
			marks: [
				{ type: 'note', at: 15, price: 24.5, label: 'n1', place: 'below', step: 2 },
				{ type: 'ring', at: 15, price: 24.6, step: 2 },
			],
			steps: [{ until: 11, text: 'a1' }, { until: 23, text: 'a2' }],
		},
	},
	{
		id: 'thin',
		scene: {
			kind: 'candles',
			candles: [{ o: 24.7, h: 24.7, l: 24.7, c: 24.7 }, { o: 24.7, h: 24.7, l: 24.1, c: 24.1 }, { o: 24.1, h: 24.1, l: 24.1, c: 24.1 }, { o: 24.9, h: 24.9, l: 24.9, c: 24.9 }, { o: 24.9, h: 25.6, l: 24.9, c: 25.6 }, { o: 25.6, h: 25.6, l: 25.6, c: 25.6 }, { o: 24.8, h: 24.8, l: 24.8, c: 24.8 }, { o: 24.8, h: 24.8, l: 24.2, c: 24.2 }, { o: 24.2, h: 24.2, l: 24.2, c: 24.2 }, { o: 25, h: 25, l: 25, c: 25 }, { o: 25, h: 25, l: 25, c: 25 }, { o: 24.4, h: 24.4, l: 24.4, c: 24.4 }, { o: 24.4, h: 25.3, l: 24.4, c: 25.3 }, { o: 25.3, h: 25.3, l: 25.3, c: 25.3 }, { o: 24.6, h: 24.6, l: 24.6, c: 24.6 }, { o: 24.6, h: 24.6, l: 24.6, c: 24.6 }, { o: 23.9, h: 23.9, l: 23.9, c: 23.9 }, { o: 25.1, h: 25.1, l: 25.1, c: 25.1 }, { o: 25.1, h: 25.1, l: 25.1, c: 25.1 }, { o: 24.5, h: 24.5, l: 24.5, c: 24.5 }, { o: 24.5, h: 25.7, l: 24.5, c: 25.7 }, { o: 25.7, h: 25.7, l: 25.7, c: 25.7 }, { o: 24.9, h: 24.9, l: 24.9, c: 24.9 }, { o: 25.8, h: 25.8, l: 25.8, c: 25.8 }],
			range: [23, 27],
			ticks: [23, 24, 25, 26, 27],
			marks: [
				{ type: 'note', at: 16, price: 23.8, label: 'n2', place: 'below', step: 2 },
				{ type: 'ring', at: 16, price: 23.9, step: 2 },
			],
			steps: [{ until: 11, text: 'b1' }, { until: 23, text: 'b2' }],
		},
	},
];
