import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'breakout',
		scene: {
			kind: 'candles',
			candles: [...walk(49, [[4, 52.2], [4, 49.8], [4, 52.4], [3, 50.8]], { seed: 4, wick: 0.4, noise: 0.5 }), ...series(50.8, [[51.8], [53.8, 0.2, 0.2], [54.6], [54.0], [53.2], [52.9, 0.2, 0.4], [53.5, 0.2, 0.2], [54.6], [55.4], [55.1], [56.3], [57.2]])],
			range: [48.2, 58.8],
			ticks: [50, 52, 54, 56, 58],
			marks: [
				{ type: 'zone', low: 52.0, high: 52.8, from: 3, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'entry', price: 53.8, from: 16, label: 'eb', step: 2 },
				{ type: 'line', tone: 'stop', price: 51.4, from: 16, label: 'sb', labelAt: 'below', step: 2 },
				{ type: 'box', tone: 'risk', from: 17, to: 26, p1: 53.8, p2: 51.4, step: 2 },
				{ type: 'box', tone: 'reward', from: 17, to: 26, p1: 53.8, p2: 57, step: 2 },
			],
			steps: [{ until: 15, text: 'a1' }, { until: 16, text: 'a2' }, { until: 20, text: 'a3' }, { until: 26, text: 'a4' }],
		},
	},
	{
		id: 'pullback',
		scene: {
			kind: 'candles',
			candles: [...walk(49, [[4, 52.2], [4, 49.8], [4, 52.4], [3, 50.8]], { seed: 4, wick: 0.4, noise: 0.5 }), ...series(50.8, [[51.8], [53.8, 0.2, 0.2], [54.6], [54.0], [53.2], [52.9, 0.2, 0.4], [53.5, 0.2, 0.2], [54.6], [55.4], [55.1], [56.3], [57.2]])],
			range: [48.2, 58.8],
			ticks: [50, 52, 54, 56, 58],
			marks: [
				{ type: 'zone', low: 52.0, high: 52.8, from: 3, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'entry', price: 53.2, from: 20, label: 'ep', step: 3 },
				{ type: 'line', tone: 'stop', price: 52.2, from: 20, label: 'sp', labelAt: 'below', step: 3 },
				{ type: 'box', tone: 'risk', from: 21, to: 26, p1: 53.2, p2: 52.2, step: 3 },
				{ type: 'box', tone: 'reward', from: 21, to: 26, p1: 53.2, p2: 57, step: 3 },
			],
			steps: [{ until: 16, text: 'b1' }, { until: 20, text: 'b2' }, { until: 21, text: 'b3' }, { until: 26, text: 'b4' }],
		},
	},
	{
		id: 'missed',
		scene: {
			kind: 'candles',
			candles: [...walk(49, [[4, 52.2], [4, 49.8], [4, 52.4], [3, 50.8]], { seed: 4, wick: 0.4, noise: 0.5 }), ...series(50.8, [[51.8], [53.8, 0.2, 0.2], [54.9], [55.6], [55.2], [56.4], [57.3], [57.0], [58.1]])],
			range: [48.2, 58.8],
			ticks: [50, 52, 54, 56, 58],
			marks: [
				{ type: 'zone', low: 52.0, high: 52.8, from: 3, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'level', price: 53.2, from: 16, label: 'wait', step: 2 },
			],
			steps: [{ until: 16, text: 'c1' }, { until: 18, text: 'c2' }, { until: 23, text: 'c3' }],
		},
	},
];
