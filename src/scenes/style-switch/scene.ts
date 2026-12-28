import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(50, [[6, 51.5], [4, 50.8], [4, 49.9], [6, 48.8], [5, 49.6], [7, 47.2], [5, 48], [7, 45.8]], { seed: 96, wick: 0.3, noise: 0.3 }),
			range: [44.5, 52.5],
			ticks: [45, 47, 49, 51],
			marks: [
				{ type: 'line', tone: 'entry', price: 50.8, from: 9, to: 18, label: 'in', step: 1 },
				{ type: 'line', tone: 'stop', price: 50.2, from: 9, to: 16, label: 'stop', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 13, price: 49.9, step: 2 },
				{ type: 'note', at: 24, price: 50.1, label: 'swing', place: 'above', step: 3 },
				{ type: 'note', at: 43, price: 45, label: 'invest', place: 'below', step: 4 },
			],
			steps: [{ until: 9, text: 's1' }, { until: 13, text: 's2' }, { until: 24, text: 's3' }, { until: 43, text: 's4' }],
		},
	},
];
