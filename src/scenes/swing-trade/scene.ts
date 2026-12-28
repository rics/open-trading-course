import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(60, [[6, 66], [5, 62.6]], { seed: 4, wick: 0.3, noise: 0.5 }), ...series(62.6, [[63.6, 0.2, 0.3], [64.6], [64.0], [65.4]]), ...series(63.0, [[63.8, 0.3, 0.5], [65.2], [66.4], [66.0], [67.5], [68.8]])],
			range: [58.6, 70.4],
			ticks: [60, 63, 66, 69],
			marks: [
				{ type: 'line', tone: 'entry', price: 63.4, from: 11, label: 'entry', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'stop', price: 61.4, from: 11, label: 'stop', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'target', price: 68.6, from: 11, label: 'target', labelAt: 'above', step: 1 },
				{ type: 'note', at: 15, price: 64.2, label: 'gap', place: 'above', step: 3, hide: 4 },
			],
			steps: [{ until: 11, text: 's1' }, { until: 14, text: 's2' }, { until: 15, text: 's3' }, { until: 20, text: 's4' }],
		},
	},
];
