import { series, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'oco',
		scene: {
			kind: 'candles',
			candles: series(30, [[30.3], [30.1], [30.7], [31.2], [30.9], [31.6], [32.0], [32.6], [32.1], [31.3], [30.4], [29.6], [28.9], [28.6]]),
			range: [27.4, 33.6],
			ticks: [28, 29, 30, 31, 32],
			marks: [
				{ type: 'line', tone: 'entry', price: 30.0, from: 0, label: 'entry', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'stop', price: 28.8, from: 0, to: 7, label: 'stop', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'target', price: 32.4, from: 0, to: 7, label: 'target', labelAt: 'above', step: 1 },
				{ type: 'ring', at: 7, price: 32.4, step: 2 },
				{ type: 'note', at: 7, price: 32.7, label: 'done', place: 'above', step: 2 },
			],
			steps: [{ until: 6, text: 's1' }, { until: 7, text: 'a2' }, { until: 13, text: 'a3' }],
		},
	},
	{
		id: 'loose',
		scene: {
			kind: 'candles',
			candles: series(30, [[30.3], [30.1], [30.7], [31.2], [30.9], [31.6], [32.0], [32.6], [32.1], [31.3], [30.4], [29.6], [28.9], [28.6], [29.3], [30.2], [31.1]]),
			range: [27.4, 33.6],
			ticks: [28, 29, 30, 31, 32],
			marks: [
				{ type: 'line', tone: 'entry', price: 30.0, from: 0, label: 'entry', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'stop', price: 28.8, from: 0, label: 'stop', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'target', price: 32.4, from: 0, to: 7, label: 'target', labelAt: 'above', step: 1 },
				{ type: 'ring', at: 7, price: 32.4, step: 2 },
				{ type: 'ring', at: 13, price: 28.8, step: 3 },
				{ type: 'note', at: 16, price: 31.3, label: 'short', place: 'above', step: 4 },
			],
			steps: [{ until: 6, text: 's1' }, { until: 7, text: 'b2' }, { until: 13, text: 'b3' }, { until: 16, text: 'b4' }],
		},
	},
];
