import { series, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'filled',
		scene: {
			kind: 'candles',
			candles: series(26, [[26.2], [25.9], [25.6], [25.7], [25.3], [25.1, 0.2, 0.15], [25.5], [25.9], [26.3], [26.6]]),
			range: [24.2, 27.2],
			ticks: [24.5, 25, 25.5, 26, 26.5, 27],
			marks: [
				{ type: 'line', tone: 'entry', price: 25, label: 'limit', step: 1 },
				{ type: 'ring', at: 5, price: 25, step: 3 },
			],
			steps: [{ until: 0, text: 'f1' }, { until: 3, text: 'f2' }, { until: 5, text: 'f3' }, { until: 9, text: 'f4' }],
		},
	},
	{
		id: 'missed',
		scene: {
			kind: 'candles',
			candles: series(26, [[26.2], [25.9], [25.6], [25.7], [25.4], [25.3, 0.2, 0.15], [25.6, 0.25, 0.1], [26.0], [26.5], [26.9]]),
			range: [24.2, 27.2],
			ticks: [24.5, 25, 25.5, 26, 26.5, 27],
			marks: [
				{ type: 'line', tone: 'entry', price: 25, label: 'limit', step: 1 },
				{ type: 'note', at: 5, price: 25.1, label: 'miss', place: 'below', step: 3 },
			],
			steps: [{ until: 0, text: 'm1' }, { until: 3, text: 'm2' }, { until: 5, text: 'm3' }, { until: 9, text: 'm4' }],
		},
	},
];
