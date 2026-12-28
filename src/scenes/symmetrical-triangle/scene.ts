import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'up',
		scene: {
			kind: 'candles',
			candles: walk(48, [[7, 58], [5, 51.5], [5, 56.5], [4, 53], [4, 55.4], [3, 54], [4, 57], [2, 56], [7, 61]], { seed: 49, wick: 0.4, noise: 0.35 }),
			range: [46, 63],
			ticks: [48, 52, 56, 60],
			marks: [
				{ type: 'trend', tone: 'level', from: [6, 58.4], to: [27, 55.3], step: 1 },
				{ type: 'trend', tone: 'level', from: [11, 51.1], to: [27, 53.8], step: 1 },
				{ type: 'ring', at: 31, price: 57, step: 2 },
			],
			steps: [{ until: 27, text: 's1' }, { until: 31, text: 'u2' }, { until: 40, text: 'u3' }],
		},
	},
	{
		id: 'down',
		scene: {
			kind: 'candles',
			candles: walk(48, [[7, 58], [5, 51.5], [5, 56.5], [4, 53], [4, 55.4], [3, 54], [4, 51.8], [2, 52.9], [7, 47.8]], { seed: 49, wick: 0.4, noise: 0.35 }),
			range: [46, 63],
			ticks: [48, 52, 56, 60],
			marks: [
				{ type: 'trend', tone: 'level', from: [6, 58.4], to: [27, 55.3], step: 1 },
				{ type: 'trend', tone: 'level', from: [11, 51.1], to: [27, 53.8], step: 1 },
				{ type: 'ring', at: 31, price: 51.8, step: 2 },
			],
			steps: [{ until: 27, text: 's1' }, { until: 31, text: 'd2' }, { until: 40, text: 'd3' }],
		},
	},
	{
		id: 'false',
		scene: {
			kind: 'candles',
			candles: walk(48, [[7, 58], [5, 51.5], [5, 56.5], [4, 53], [4, 55.4], [3, 54], [4, 57], [8, 49]], { seed: 49, wick: 0.4, noise: 0.35 }),
			range: [46, 63],
			ticks: [48, 52, 56, 60],
			marks: [
				{ type: 'trend', tone: 'level', from: [6, 58.4], to: [27, 55.3], step: 1 },
				{ type: 'trend', tone: 'level', from: [11, 51.1], to: [27, 53.8], step: 1 },
				{ type: 'ring', at: 31, price: 57, step: 2 },
			],
			steps: [{ until: 27, text: 's1' }, { until: 31, text: 'u2' }, { until: 39, text: 'f3' }],
		},
	},
];
