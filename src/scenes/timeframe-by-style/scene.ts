import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'scalp',
		scene: {
			kind: 'candles',
			candles: walk(50, [[8, 50.3], [6, 49.9], [6, 50.35], [4, 50.1], [8, 50.72]], { seed: 91, wick: 0.05, noise: 0.08 }),
			range: [49.6, 50.9],
			ticks: [49.8, 50.2, 50.6],
			marks: [
				{ type: 'box', tone: 'risk', from: 23, to: 31, p1: 50.1, p2: 49.95, label: 'risk', step: 2 },
				{ type: 'box', tone: 'reward', from: 23, to: 31, p1: 50.1, p2: 50.7, label: 'reward', step: 2 },
			],
			steps: [{ until: 23, text: 'scalp1' }, { until: 31, text: 'scalp2' }],
		},
	},
	{
		id: 'day',
		scene: {
			kind: 'candles',
			candles: walk(50, [[10, 51.6], [8, 50.6], [6, 51.3], [4, 50.9], [12, 53]], { seed: 92, wick: 0.15, noise: 0.2 }),
			range: [49.3, 53.8],
			ticks: [50, 51, 52, 53],
			marks: [
				{ type: 'box', tone: 'risk', from: 27, to: 39, p1: 50.9, p2: 50.3, label: 'risk', step: 2 },
				{ type: 'box', tone: 'reward', from: 27, to: 39, p1: 50.9, p2: 52.9, label: 'reward', step: 2 },
			],
			steps: [{ until: 27, text: 'day1' }, { until: 39, text: 'day2' }],
		},
	},
	{
		id: 'swing',
		scene: {
			kind: 'candles',
			candles: walk(50, [[10, 54], [8, 51.2], [6, 53.2], [4, 52], [12, 58]], { seed: 93, wick: 0.45, noise: 0.5 }),
			range: [48.2, 60],
			ticks: [50, 53, 56, 59],
			marks: [
				{ type: 'box', tone: 'risk', from: 27, to: 39, p1: 52, p2: 50.3, label: 'risk', step: 2 },
				{ type: 'box', tone: 'reward', from: 27, to: 39, p1: 52, p2: 57.5, label: 'reward', step: 2 },
			],
			steps: [{ until: 27, text: 'swing1' }, { until: 39, text: 'swing2' }],
		},
	},
	{
		id: 'position',
		scene: {
			kind: 'candles',
			candles: walk(48, [[10, 58], [8, 51], [6, 56], [4, 53], [14, 76]], { seed: 94, wick: 1, noise: 1.2 }),
			range: [44, 80],
			ticks: [48, 56, 64, 72],
			marks: [
				{ type: 'box', tone: 'risk', from: 27, to: 41, p1: 53, p2: 48.5, label: 'risk', step: 2 },
				{ type: 'box', tone: 'reward', from: 27, to: 41, p1: 53, p2: 75, label: 'reward', step: 2 },
			],
			steps: [{ until: 27, text: 'position1' }, { until: 41, text: 'position2' }],
		},
	},
];
