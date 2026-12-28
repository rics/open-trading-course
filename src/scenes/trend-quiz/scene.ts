import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'a',
		scene: {
			kind: 'candles',
			candles: walk(40, [[5, 44], [4, 42], [6, 47], [4, 45], [5, 49.5]], { seed: 2, wick: 0.4, noise: 0.5 }),
			range: [38, 52],
			ticks: [40, 42, 44, 46, 48, 50],
			marks: [

			],
			steps: [{ until: 23, text: 'q' }],
		},
	},
	{
		id: 'b',
		scene: {
			kind: 'candles',
			candles: walk(45, [[5, 48], [5, 44.4], [5, 47.8], [5, 44.2], [5, 47.9], [3, 46]], { seed: 5, wick: 0.4, noise: 0.5 }),
			range: [38, 52],
			ticks: [40, 42, 44, 46, 48, 50],
			marks: [

			],
			steps: [{ until: 27, text: 'q' }],
		},
	},
	{
		id: 'c',
		scene: {
			kind: 'candles',
			candles: walk(50.5, [[6, 45], [4, 47.4], [6, 42.6], [4, 44.6], [5, 40.5]], { seed: 8, wick: 0.4, noise: 0.5 }),
			range: [38, 52],
			ticks: [40, 42, 44, 46, 48, 50],
			marks: [

			],
			steps: [{ until: 24, text: 'q' }],
		},
	},
	{
		id: 'd',
		scene: {
			kind: 'candles',
			candles: walk(41, [[5, 45], [4, 43], [5, 48], [6, 42.2], [5, 45]], { seed: 9, wick: 0.4, noise: 0.5 }),
			range: [38, 52],
			ticks: [40, 42, 44, 46, 48, 50],
			marks: [

			],
			steps: [{ until: 24, text: 'q' }],
		},
	},
];
/** Right option of each chart, from 0. */
export const answers = { a: 0, b: 2, c: 1, d: 2 };
