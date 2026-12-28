import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(50, [[6, 51], [6, 50.3], [8, 52], [6, 51.2], [12, 53.9], [8, 52.9]], { seed: 104, wick: 0.35, noise: 0.35 }),
			range: [49.2, 55],
			ticks: [50, 51, 52, 53, 54],
			marks: [
				{ type: 'zone', low: 51.9, high: 52.25, label: 'top', step: 1 },
				{ type: 'zone', low: 50, high: 50.35, label: 'low', step: 1 },
				{ type: 'note', at: 25, price: 51, label: 'entry1', place: 'below', step: 2 },
				{ type: 'line', tone: 'entry', price: 51.3, from: 25, to: 45, label: 'in', step: 2 },
				{ type: 'line', tone: 'stop', price: 50.6, from: 25, to: 45, label: 'stop', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'target', price: 53, from: 25, to: 45, label: 'out', step: 3 },
				{ type: 'note', at: 38, price: 54.1, label: 'after', place: 'above', step: 4 },
			],
			steps: [{ until: 19, text: 's1' }, { until: 25, text: 's2' }, { until: 33, text: 's3' }, { until: 45, text: 's4' }],
		},
	},
];
