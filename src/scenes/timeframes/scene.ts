import { aggregate, walk, type CandleScene } from '../../lib/chart';

const m5 = walk(100, [[10, 103], [8, 101.5], [10, 105], [8, 102], [12, 106.5]], { seed: 5, wick: 0.35 });
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'm5',
		scene: {
			kind: 'candles',
			candles: m5,
			range: [98.5, 108],
			ticks: [100, 102, 104, 106],
			marks: [

			],
			steps: [{ until: 47, text: 'a' }],
		},
	},
	{
		id: 'm15',
		scene: {
			kind: 'candles',
			candles: aggregate(m5, 3),
			range: [98.5, 108],
			ticks: [100, 102, 104, 106],
			marks: [

			],
			steps: [{ until: 15, text: 'b' }],
		},
	},
	{
		id: 'h1',
		scene: {
			kind: 'candles',
			candles: aggregate(m5, 12),
			range: [98.5, 108],
			ticks: [100, 102, 104, 106],
			marks: [

			],
			steps: [{ until: 3, text: 'c' }],
		},
	},
];
