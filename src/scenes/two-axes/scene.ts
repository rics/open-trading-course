import { series, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: series(20, [[21.0], [22.2], [23.0], [22.6], [21.8], [21.0], [20.6], [21.4], [22.4], [23.0], [24.1], [25.3]]),
			range: [19.4, 26.4],
			ticks: [20, 21, 22, 23, 24, 25],
			marks: [
				{ type: 'note', at: 2, price: 23.3, label: 'mon', place: 'above', step: 1 },
				{ type: 'note', at: 9, price: 23.3, label: 'wed', place: 'above', step: 2 },
				{ type: 'line', tone: 'level', price: 23.0, from: 2, to: 9, label: 'same', labelAt: 'below', step: 2 },
				{ type: 'box', tone: 'reward', from: 10, to: 11, p1: 23.0, p2: 25.3, step: 3 },
			],
			steps: [{ until: 2, text: 's1' }, { until: 9, text: 's2' }, { until: 11, text: 's3' }],
		},
	},
];
