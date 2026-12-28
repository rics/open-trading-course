import { aggregate, walk, type CandleScene } from '../../lib/chart';

/** 144 small candles; the larger charts group them. */
const base = [...walk(40, [[30, 50], [18, 45.5], [40, 60], [20, 54.5], [36, 66]], { seed: 7, wick: 0.35, noise: 0.6 })];
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'long',
		scene: {
			kind: 'candles',
			candles: aggregate(base, 12),
			range: [37, 69],
			ticks: [40, 48, 56, 64],
			marks: [

			],
			steps: [{ until: 11, text: 'long' }],
		},
	},
	{
		id: 'mid',
		scene: {
			kind: 'candles',
			candles: aggregate(base, 4),
			range: [37, 69],
			ticks: [40, 48, 56, 64],
			marks: [

			],
			steps: [{ until: 35, text: 'mid' }],
		},
	},
	{
		id: 'short',
		scene: {
			kind: 'candles',
			candles: base.slice(-36),
			range: [53, 68],
			ticks: [54, 58, 62, 66],
			marks: [

			],
			steps: [{ until: 35, text: 'short' }],
		},
	},
];
