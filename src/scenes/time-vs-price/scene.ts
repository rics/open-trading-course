import { closes, walk, type CandleScene } from '../../lib/chart';

import { renko } from '../../lib/chartTypes';

/** A busy morning, a quiet lunch and a busy afternoon, in 40 candles. */
const day = [...walk(50, [[10, 56], [18, 55.6], [12, 49]], { seed: 5, wick: 0.5, noise: 0.5 })];
const bricks = renko(closes(day), 1);
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'time',
		scene: {
			kind: 'candles',
			candles: day,
			range: [47.5, 58],
			ticks: [48, 50, 52, 54, 56, 58],
			marks: [
				{ type: 'zone', low: 54.4, high: 57.2, from: 10, to: 27, label: 'lunch', step: 2, hide: 3 },
				{ type: 'box', tone: 'risk', from: 28, to: 39, p1: 55.8, p2: 49, step: 3 },
			],
			steps: [{ until: 9, text: 't1' }, { until: 27, text: 't2' }, { until: 39, text: 't3' }],
		},
	},
	{
		id: 'price',
		scene: {
			kind: 'candles',
			candles: bricks,
			range: [47.5, 58],
			ticks: [48, 50, 52, 54, 56, 58],
			marks: [

			],
			steps: [{ until: 99, text: 'p1' }],
		},
	},
];
