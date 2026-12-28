import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'day',
		scene: {
			kind: 'candles',
			candles: walk(30.2, [[7, 30.42], [7, 30.18], [8, 30.5], [6, 30.36]], { seed: 7, wick: 0.05, noise: 0.5 }),
			range: [30, 30.7],
			ticks: [30.1, 30.3, 30.5],
			marks: [
				{ type: 'box', tone: 'reward', from: 14, to: 27, p1: 30.22, p2: 30.46, label: 'gd', step: 2 },
			],
			steps: [{ until: 13, text: 'a1' }, { until: 27, text: 'a2' }],
		},
	},
	{
		id: 'swing',
		scene: {
			kind: 'candles',
			candles: walk(29, [[7, 30.6], [6, 29.9], [8, 32.2], [7, 33]], { seed: 5, wick: 0.3, noise: 0.45 }),
			range: [28, 34],
			ticks: [29, 30, 31, 32, 33],
			marks: [
				{ type: 'box', tone: 'reward', from: 13, to: 27, p1: 30.0, p2: 32.7, label: 'gs', step: 2 },
			],
			steps: [{ until: 12, text: 'b1' }, { until: 27, text: 'b2' }],
		},
	},
];
