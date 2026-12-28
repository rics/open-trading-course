import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'one',
		scene: {
			kind: 'candles',
			candles: [...walk(30, [[5, 34], [6, 30.6]], { seed: 5, wick: 0.3 }), ...series(30.6, [[31.6, 0.2, 0.3], [32.1], [31.8], [32.7], [33.4], [33.1], [34.4], [35.0], [34.7], [35.4]])],
			range: [29, 36.8],
			ticks: [30, 32, 34, 36],
			marks: [
				{ type: 'line', tone: 'entry', price: 31.6, from: 11, label: 'entry', labelAt: 'below', step: 1 },
				{ type: 'box', tone: 'risk', from: 11, to: 21, p1: 31.6, p2: 30.2, label: 'risk', step: 1 },
				{ type: 'box', tone: 'reward', from: 11, to: 21, p1: 31.6, p2: 33, label: 'gone', step: 1 },
			],
			steps: [{ until: 11, text: 'a1' }, { until: 21, text: 'a2' }],
		},
	},
	{
		id: 'two',
		scene: {
			kind: 'candles',
			candles: [...walk(30, [[5, 34], [6, 30.6]], { seed: 5, wick: 0.3 }), ...series(30.6, [[31.6, 0.2, 0.3], [32.1], [31.8], [32.7], [33.4], [33.1], [34.4], [35.0], [34.7], [35.4]])],
			range: [29, 36.8],
			ticks: [30, 32, 34, 36],
			marks: [
				{ type: 'line', tone: 'entry', price: 31.6, from: 11, label: 'entry', labelAt: 'below', step: 1 },
				{ type: 'box', tone: 'risk', from: 11, to: 21, p1: 31.6, p2: 30.2, label: 'risk', step: 1 },
				{ type: 'box', tone: 'reward', from: 11, to: 21, p1: 31.6, p2: 34.4, label: 'gtwo', step: 1 },
			],
			steps: [{ until: 11, text: 'b1' }, { until: 21, text: 'b2' }],
		},
	},
	{
		id: 'half',
		scene: {
			kind: 'candles',
			candles: [...walk(30, [[5, 34], [6, 30.6]], { seed: 5, wick: 0.3 }), ...series(30.6, [[31.6, 0.2, 0.3], [32.1], [31.8], [32.7], [33.4], [33.1], [34.4], [35.0], [34.7], [35.4]])],
			range: [29, 36.8],
			ticks: [30, 32, 34, 36],
			marks: [
				{ type: 'line', tone: 'entry', price: 31.6, from: 11, label: 'entry', labelAt: 'below', step: 1 },
				{ type: 'box', tone: 'risk', from: 11, to: 21, p1: 31.6, p2: 30.2, label: 'risk', step: 1 },
				{ type: 'box', tone: 'reward', from: 11, to: 21, p1: 31.6, p2: 32.3, label: 'ghalf', step: 1 },
			],
			steps: [{ until: 11, text: 'c1' }, { until: 21, text: 'c2' }],
		},
	},
];
