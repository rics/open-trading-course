import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'ok',
		scene: {
			kind: 'candles',
			candles: walk(50, [[6, 60], [4, 57.4], [5, 54], [7, 52.4], [7, 53.5], [5, 57], [4, 59.8], [5, 57.6], [5, 61.3], [2, 60.8], [8, 67]], { seed: 55, wick: 0.4, noise: 0.35 }),
			range: [48.5, 70],
			ticks: [50, 55, 60, 65],
			marks: [
				{ type: 'note', at: 21, price: 51.3, label: 'cup', place: 'below', step: 1 },
				{ type: 'note', at: 42, price: 56.8, label: 'handle', place: 'below', step: 1 },
				{ type: 'line', tone: 'entry', price: 60.4, from: 5, to: 57, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 57, from: 13, to: 57, label: 'stop', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'target', price: 68.4, from: 13, to: 57, label: 'target', labelAt: 'above', step: 2 },
			],
			steps: [{ until: 42, text: 's1' }, { until: 47, text: 's2' }, { until: 57, text: 'e.ok' }],
		},
	},
	{
		id: 'fail',
		scene: {
			kind: 'candles',
			candles: walk(50, [[6, 60], [4, 57.4], [5, 54], [7, 52.4], [7, 53.5], [5, 57], [4, 59.8], [5, 57.6], [5, 61.3], [10, 53]], { seed: 55, wick: 0.4, noise: 0.35 }),
			range: [48.5, 70],
			ticks: [50, 55, 60, 65],
			marks: [
				{ type: 'note', at: 21, price: 51.3, label: 'cup', place: 'below', step: 1 },
				{ type: 'note', at: 42, price: 56.8, label: 'handle', place: 'below', step: 1 },
				{ type: 'line', tone: 'entry', price: 60.4, from: 5, to: 57, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 57, from: 13, to: 57, label: 'stop', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'target', price: 68.4, from: 13, to: 57, label: 'target', labelAt: 'above', step: 2 },
			],
			steps: [{ until: 42, text: 's1' }, { until: 47, text: 's2' }, { until: 57, text: 'e.fail' }],
		},
	},
];
