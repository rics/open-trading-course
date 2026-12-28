import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'ok',
		scene: {
			kind: 'candles',
			candles: walk(60, [[4, 59], [9, 50], [4, 54.4], [3, 56], [7, 60.5]], { seed: 57, wick: 0.4, noise: 0.35 }),
			range: [44.5, 63],
			ticks: [46, 50, 54, 58, 62],
			marks: [
				{ type: 'ring', at: 12, price: 50, step: 1 },
				{ type: 'line', tone: 'level', price: 54.8, from: 3, to: 28, label: 'half', step: 2 },
			],
			steps: [{ until: 12, text: 's1' }, { until: 16, text: 's2' }, { until: 26, text: 'e.ok' }],
		},
	},
	{
		id: 'fail',
		scene: {
			kind: 'candles',
			candles: walk(60, [[4, 59], [9, 50], [4, 54.4], [4, 53], [8, 46.4]], { seed: 57, wick: 0.4, noise: 0.35 }),
			range: [44.5, 63],
			ticks: [46, 50, 54, 58, 62],
			marks: [
				{ type: 'ring', at: 12, price: 50, step: 1 },
				{ type: 'line', tone: 'level', price: 54.8, from: 3, to: 28, label: 'half', step: 2 },
			],
			steps: [{ until: 12, text: 's1' }, { until: 16, text: 's2' }, { until: 28, text: 'e.fail' }],
		},
	},
];
