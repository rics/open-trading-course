import { aggregate, walk, type CandleScene } from '../../lib/chart';

/** 120 candles of 5 minutes; the other views group them. */
const base = [...walk(40, [[40, 52], [20, 47], [30, 58], [30, 54]], { seed: 7, wick: 0.35, noise: 0.6 })];
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'short',
		scene: {
			kind: 'candles',
			candles: base.slice(-30),
			range: [52.6, 59],
			ticks: [53, 54, 55, 56, 57, 58],
			marks: [

			],
			steps: [{ until: 29, text: 'short' }],
		},
	},
	{
		id: 'mid',
		scene: {
			kind: 'candles',
			candles: aggregate(base, 4),
			range: [37, 61],
			ticks: [40, 45, 50, 55, 60],
			marks: [

			],
			steps: [{ until: 29, text: 'mid' }],
		},
	},
	{
		id: 'long',
		scene: {
			kind: 'candles',
			candles: aggregate(base, 12),
			range: [37, 61],
			ticks: [40, 45, 50, 55, 60],
			marks: [

			],
			steps: [{ until: 9, text: 'long' }],
		},
	},
];
