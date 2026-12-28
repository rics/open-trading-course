import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(40, [[6, 44], [4, 42], [6, 47], [4, 44.6], [6, 49.5], [5, 46.8], [4, 49], [6, 45]], { seed: 5, wick: 0.4, noise: 0.5 }),
			range: [38.6, 52],
			ticks: [40, 42, 44, 46, 48, 50],
			marks: [
				{ type: 'note', at: 5, price: 44.4, label: 'h1', place: 'above', step: 1 },
				{ type: 'note', at: 9, price: 41.6, label: 'l1', place: 'below', step: 2 },
				{ type: 'note', at: 15, price: 47.4, label: 'h2', place: 'above', step: 2 },
				{ type: 'note', at: 19, price: 44.2, label: 'l2', place: 'below', step: 3 },
				{ type: 'note', at: 25, price: 49.9, label: 'h3', place: 'above', step: 3 },
				{ type: 'note', at: 30, price: 46.4, label: 'l3', place: 'below', step: 4, hide: 5 },
				{ type: 'line', tone: 'stop', price: 46.4, from: 30, label: 'break', labelAt: 'below', step: 5 },
				{ type: 'note', at: 34, price: 49.4, label: 'h4', place: 'above', step: 5 },
			],
			steps: [{ until: 5, text: 's1' }, { until: 15, text: 's2' }, { until: 25, text: 's3' }, { until: 30, text: 's4' }, { until: 40, text: 's5' }],
		},
	},
];
