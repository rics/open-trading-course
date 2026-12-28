import { series, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'hit',
		scene: {
			kind: 'candles',
			candles: series(30.0, [[30.3], [30.1], [30.6], [31.0], [30.7], [31.3], [31.9, 0.3, 0.2], [31.4], [30.8], [30.2]]),
			range: [28.6, 33],
			ticks: [29, 30, 31, 32, 33],
			marks: [
				{ type: 'line', tone: 'entry', price: 30.3, from: 0, label: 'entry', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'target', price: 32, from: 0, label: 'target', step: 1 },
				{ type: 'line', tone: 'stop', price: 29.3, from: 0, label: 'stop', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 6, price: 32, step: 2 },
				{ type: 'box', tone: 'reward', from: 0, to: 6, p1: 30.3, p2: 32, label: 'gain', step: 2 },
			],
			steps: [{ until: 5, text: 'h1' }, { until: 6, text: 'h2' }, { until: 9, text: 'h3' }],
		},
	},
	{
		id: 'short',
		scene: {
			kind: 'candles',
			candles: series(30.0, [[30.3], [30.1], [30.6], [31.0], [30.7], [31.3], [31.6, 0.25, 0.2], [31.1], [30.4], [29.8], [29.1, 0.2, 0.2]]),
			range: [28.6, 33],
			ticks: [29, 30, 31, 32, 33],
			marks: [
				{ type: 'line', tone: 'entry', price: 30.3, from: 0, label: 'entry', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'target', price: 32, from: 0, label: 'target', step: 1 },
				{ type: 'line', tone: 'stop', price: 29.3, from: 0, label: 'stop', labelAt: 'below', step: 1 },
				{ type: 'note', at: 6, price: 31.85, label: 'near', place: 'above', step: 2 },
				{ type: 'ring', at: 10, price: 29.3, step: 3 },
			],
			steps: [{ until: 5, text: 'n1' }, { until: 6, text: 'n2' }, { until: 10, text: 'n3' }],
		},
	},
	{
		id: 'beyond',
		scene: {
			kind: 'candles',
			candles: series(30.0, [[30.3], [30.1], [30.6], [31.0], [30.7], [31.3], [31.9, 0.3, 0.2], [32.2], [32.5], [32.7]]),
			range: [28.6, 33],
			ticks: [29, 30, 31, 32, 33],
			marks: [
				{ type: 'line', tone: 'entry', price: 30.3, from: 0, label: 'entry', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'target', price: 32, from: 0, label: 'target', step: 1 },
				{ type: 'line', tone: 'stop', price: 29.3, from: 0, label: 'stop', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 6, price: 32, step: 2 },
				{ type: 'box', tone: 'reward', from: 0, to: 6, p1: 30.3, p2: 32, label: 'gain', step: 2 },
			],
			steps: [{ until: 5, text: 'b1' }, { until: 6, text: 'b2' }, { until: 9, text: 'b3' }],
		},
	},
];
