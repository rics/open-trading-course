import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(50, [[6, 46], [4, 48], [6, 43.4], [4, 45.4], [6, 40.6], [5, 43], [4, 41], [6, 45]], { seed: 6, wick: 0.4, noise: 0.5 }),
			range: [38.4, 52],
			ticks: [40, 42, 44, 46, 48, 50],
			marks: [
				{ type: 'note', at: 5, price: 45.6, label: 'l1', place: 'below', step: 1 },
				{ type: 'note', at: 9, price: 48.4, label: 'h1', place: 'above', step: 2 },
				{ type: 'note', at: 15, price: 43.0, label: 'l2', place: 'below', step: 2 },
				{ type: 'note', at: 19, price: 45.8, label: 'h2', place: 'above', step: 3 },
				{ type: 'note', at: 25, price: 40.2, label: 'l3', place: 'below', step: 3 },
				{ type: 'note', at: 30, price: 43.4, label: 'h3', place: 'above', step: 4, hide: 5 },
				{ type: 'line', tone: 'level', price: 43.4, from: 30, label: 'break', step: 5 },
				{ type: 'note', at: 34, price: 40.6, label: 'l4', place: 'below', step: 5 },
			],
			steps: [{ until: 5, text: 's1' }, { until: 15, text: 's2' }, { until: 25, text: 's3' }, { until: 30, text: 's4' }, { until: 40, text: 's5' }],
		},
	},
];
