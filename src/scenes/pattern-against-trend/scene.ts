import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'against',
		scene: {
			kind: 'candles',
			candles: walk(40, [[6, 45.5], [3, 43.8], [6, 50.5], [3, 48.8], [6, 54], [4, 51.4], [4, 54.1], [4, 50.9], [3, 52], [9, 60]], { seed: 68, wick: 0.4, noise: 0.35 }),
			range: [38, 62],
			ticks: [40, 45, 50, 55, 60],
			marks: [
				{ type: 'note', at: 23, price: 54.9, label: 'a', place: 'above', step: 1 },
				{ type: 'note', at: 31, price: 55, label: 'b', place: 'above', step: 1 },
				{ type: 'line', tone: 'entry', price: 51, from: 25, to: 47, label: 'line', step: 1 },
			],
			steps: [{ until: 31, text: 's1' }, { until: 35, text: 's2' }, { until: 47, text: 'c3' }],
		},
	},
	{
		id: 'with',
		scene: {
			kind: 'candles',
			candles: walk(66, [[6, 60.5], [3, 62.2], [6, 56], [5, 59], [4, 56.4], [4, 59.1], [4, 55.6], [3, 55.9], [9, 49]], { seed: 69, wick: 0.4, noise: 0.35 }),
			range: [47, 68],
			ticks: [48, 52, 56, 60, 64],
			marks: [
				{ type: 'note', at: 19, price: 59.9, label: 'a', place: 'above', step: 1 },
				{ type: 'note', at: 27, price: 60, label: 'b', place: 'above', step: 1 },
				{ type: 'line', tone: 'entry', price: 56, from: 21, to: 43, label: 'line', step: 1 },
			],
			steps: [{ until: 27, text: 's1' }, { until: 31, text: 's2' }, { until: 43, text: 'w3' }],
		},
	},
];
