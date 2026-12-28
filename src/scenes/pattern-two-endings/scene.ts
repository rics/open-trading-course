import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'works',
		scene: {
			kind: 'candles',
			candles: [...walk(40, [[6, 48], [4, 44.6], [5, 48.2]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(48.2, [[47.2], [46.0], [45.0], [43.4, 0.2, 0.3], [43.9], [42.8], [41.9], [42.3], [41.0], [40.2]])],
			range: [38.2, 52.4],
			ticks: [40, 43, 46, 49],
			marks: [
				{ type: 'note', at: 5, price: 48.35, label: 't1', place: 'above', step: 1 },
				{ type: 'note', at: 14, price: 48.55, label: 't2', place: 'above', step: 1 },
				{ type: 'line', tone: 'level', price: 44.2, from: 9, label: 'neck', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 18, price: 43.3, step: 2, hide: 3 },
			],
			steps: [{ until: 14, text: 's1' }, { until: 18, text: 's2' }, { until: 24, text: 'w3' }],
		},
	},
	{
		id: 'fails',
		scene: {
			kind: 'candles',
			candles: [...walk(40, [[6, 48], [4, 44.6], [5, 48.2]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(48.2, [[47.2], [46.0], [45.0], [43.4, 0.2, 0.3], [44.0], [45.2], [46.3], [46.0], [47.6], [49.0], [50.2]])],
			range: [38.2, 52.4],
			ticks: [40, 43, 46, 49],
			marks: [
				{ type: 'note', at: 5, price: 48.35, label: 't1', place: 'above', step: 1 },
				{ type: 'note', at: 14, price: 48.55, label: 't2', place: 'above', step: 1 },
				{ type: 'line', tone: 'level', price: 44.2, from: 9, label: 'neck', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 18, price: 43.3, step: 2, hide: 3 },
			],
			steps: [{ until: 14, text: 's1' }, { until: 18, text: 's2' }, { until: 25, text: 'f3' }],
		},
	},
];
