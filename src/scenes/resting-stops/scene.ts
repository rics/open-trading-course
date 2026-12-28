import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(50, [[7, 55], [6, 52.4], [6, 55], [6, 52.5], [5, 54.4]], { seed: 15, wick: 0.3, noise: 0.4 }),
			range: [50, 57.5],
			ticks: [50, 52, 54, 56],
			marks: [
				{ type: 'line', tone: 'level', price: 55.3, from: 6, to: 29, label: 'highs', step: 1 },
				{ type: 'note', at: 18, price: 56.4, label: 'buys', place: 'above', step: 2 },
				{ type: 'line', tone: 'level', price: 52.05, from: 12, to: 29, label: 'lows', labelAt: 'below', step: 1 },
				{ type: 'note', at: 24, price: 51.2, label: 'sells', place: 'below', step: 3 },
			],
			steps: [{ until: 24, text: 's1' }, { until: 26, text: 's2' }, { until: 29, text: 's3' }],
		},
	},
];
