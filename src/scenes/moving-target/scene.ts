import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(50, [[8, 52], [6, 50.6], [10, 56.4], [5, 55.2], [6, 56.8], [12, 50.4]], { seed: 101, wick: 0.35, noise: 0.35 }),
			range: [48.6, 59.6],
			ticks: [50, 52, 54, 56, 58],
			marks: [
				{ type: 'line', tone: 'entry', price: 50.8, from: 14, to: 46, label: 'in', step: 1 },
				{ type: 'line', tone: 'stop', price: 49.6, from: 14, to: 46, label: 'stop', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'target', price: 56, from: 14, to: 24, label: 'plan', step: 1 },
				{ type: 'line', tone: 'target', price: 58.6, from: 24, to: 46, label: 'new', step: 3 },
			],
			steps: [{ until: 14, text: 's1' }, { until: 23, text: 's2' }, { until: 34, text: 's3' }, { until: 46, text: 's4' }],
		},
	},
];
