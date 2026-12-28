import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'ok',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[5, 53], [5, 56]], { seed: 65, wick: 0.35, noise: 0.3 }), ...series(58.1, [[59, .3, .3], [58.4, .3, .3], [59.1, .3, .3], [58.6, .3, .3], [58.2, .3, .2]]), ...walk(55.9, [[4, 54], [6, 50.6]], { seed: 66, wick: 0.35, noise: 0.3 })],
			range: [48.5, 63],
			ticks: [50, 54, 58, 62],
			marks: [
				{ type: 'zone', low: 56.5, high: 57.7, from: 9, to: 14, step: 1 },
				{ type: 'box', tone: 'reward', from: 10, to: 14, p1: 57.8, p2: 59.6, label: 'island', step: 2 },
			],
			steps: [{ until: 12, text: 's1' }, { until: 15, text: 's2' }, { until: 24, text: 'a3' }],
		},
	},
	{
		id: 'fail',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[5, 53], [5, 56]], { seed: 65, wick: 0.35, noise: 0.3 }), ...series(58.1, [[59, .3, .3], [58.4, .3, .3], [59.1, .3, .3], [58.6, .3, .3], [58.2, .3, .2]]), ...walk(55.9, [[2, 55.2], [3, 58.4], [5, 62]], { seed: 66, wick: 0.35, noise: 0.3 })],
			range: [48.5, 63],
			ticks: [50, 54, 58, 62],
			marks: [
				{ type: 'zone', low: 56.5, high: 57.7, from: 9, to: 14, step: 1 },
				{ type: 'box', tone: 'reward', from: 10, to: 14, p1: 57.8, p2: 59.6, label: 'island', step: 2 },
			],
			steps: [{ until: 12, text: 's1' }, { until: 15, text: 's2' }, { until: 24, text: 'f3' }],
		},
	},
];
