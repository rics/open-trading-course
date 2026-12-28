import { series, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...series(100, [[99.6], [100.3], [99.9]]), ...series(96.2, [[95.0, 0.3], [94.1], [93.0], [91.6], [90.0, 0.1, 0]]), ...series(89.2, [[88.1, 0.4], [89.5], [90.8], [90.1], [91.7], [92.6]])],
			range: [83, 102.5],
			ticks: [85, 90, 95, 100],
			marks: [
				{ type: 'line', tone: 'level', price: 99.9, from: 0, label: 'ref', labelAt: 'above', step: 1 },
				{ type: 'line', tone: 'stop', price: 89.9, from: 3, label: 'l1', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'stop', price: 84.9, from: 3, label: 'l2', labelAt: 'below', step: 4 },
				{ type: 'ring', at: 8, price: 89.2, step: 3 },
			],
			steps: [{ until: 2, text: 's1' }, { until: 7, text: 's2' }, { until: 8, text: 's3' }, { until: 13, text: 's4' }],
		},
	},
];
