import { series, type CandleScene } from '../../lib/chart';

const candles = series(30, [
	[30.5], [30.2], [31.0], [31.6], [31.2], [30.7], [31.4], [32.0], [31.7], [32.5], [33.1], [32.8], [33.6], [34.3, 0.3],
]);
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles,
			range: [28.6, 35.4],
			ticks: [29, 31, 33, 35],
			marks: [
				{ type: 'line', tone: 'entry', price: 31.4, from: 6, label: 'entry', step: 2 },
				{ type: 'line', tone: 'stop', price: 30.2, from: 6, label: 'stop', labelAt: 'below', step: 3 },
				{ type: 'line', tone: 'target', price: 34.2, from: 6, label: 'target', step: 3 },
				{ type: 'ring', at: 13, price: 34.3, step: 4 },
			],
			steps: [{ until: 5, text: 's1' }, { until: 6, text: 's2' }, { until: 6, text: 's3' }, { until: 13, text: 's4' }, { until: 13, text: 's5' }],
		},
	},
];
