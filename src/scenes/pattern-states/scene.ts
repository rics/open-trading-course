import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'ok',
		scene: {
			kind: 'candles',
			candles: walk(60, [[8, 52], [6, 55.5], [6, 52.3], [5, 54.9], [3, 56.7], [6, 59.6]], { seed: 31, wick: 0.4, noise: 0.35 }),
			range: [47.5, 61.5],
			ticks: [48, 52, 56, 60],
			marks: [
				{ type: 'note', at: 7, price: 51.4, label: 'a', place: 'below', step: 1 },
				{ type: 'note', at: 19, price: 51.7, label: 'b', place: 'below', step: 1 },
				{ type: 'line', tone: 'entry', price: 55.9, from: 13, label: 'line', step: 1 },
			],
			steps: [{ until: 19, text: 's1' }, { until: 24, text: 's2' }, { until: 33, text: 'e.ok' }],
		},
	},
	{
		id: 'never',
		scene: {
			kind: 'candles',
			candles: walk(60, [[8, 52], [6, 55.5], [6, 52.3], [5, 54.9], [8, 49]], { seed: 31, wick: 0.4, noise: 0.35 }),
			range: [47.5, 61.5],
			ticks: [48, 52, 56, 60],
			marks: [
				{ type: 'note', at: 7, price: 51.4, label: 'a', place: 'below', step: 1 },
				{ type: 'note', at: 19, price: 51.7, label: 'b', place: 'below', step: 1 },
				{ type: 'line', tone: 'entry', price: 55.9, from: 13, label: 'line', step: 1 },
			],
			steps: [{ until: 19, text: 's1' }, { until: 24, text: 's2' }, { until: 32, text: 'e.never' }],
		},
	},
];
