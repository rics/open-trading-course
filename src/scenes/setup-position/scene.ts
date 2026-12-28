import { closes, series, sma, walk, type CandleScene } from '../../lib/chart';

const good = walk(15, [[14, 19], [9, 24], [5, 22.2], [3, 24.2], [1, 24.6], [9, 31], [4, 29.4], [10, 39], [4, 36.9], [5, 41], [7, 34.5]], { seed: 4, wick: 0.35, noise: 0.45 });
const bad = [...walk(15, [[14, 19], [9, 24], [5, 22.2], [3, 24.2], [1, 24.6]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(24.6, [[25.2], [25.0], [24.3], [23.6], [23.1], [22.6], [22.3]])];
const skip = [...walk(36, [[10, 32], [6, 33.5], [10, 28], [4, 29.6]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(29.6, [[29.9], [29.2], [28.1], [28.4], [27.0], [26.2]])];
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: good.slice(14),
			range: [17, 43],
			overlays: [{ values: sma(closes(good), 15).slice(14), label: 'avg', tone: 'level' }],
			ticks: [20, 25, 30, 35, 40],
			marks: [
				{ type: 'ring', at: 17, price: 24.6, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 25.0, from: 17, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 21.7, from: 17, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 18, to: 56, p1: 25.0, p2: 21.7, step: 4 },
				{ type: 'box', tone: 'reward', from: 18, to: 53, p1: 25.0, p2: 38.5, step: 5 },
				{ type: 'note', at: 53, price: 38.5, label: 'exit', place: 'above', step: 5 },
			],
			steps: [{ until: 16, text: 's1' }, { until: 17, text: 's2' }, { until: 18, text: 's3' }, { until: 18, text: 's4' }, { until: 56, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: bad.slice(14),
			range: [17, 43],
			overlays: [{ values: sma(closes(bad), 15).slice(14), label: 'avg', tone: 'level' }],
			ticks: [20, 25, 30, 35, 40],
			marks: [
				{ type: 'ring', at: 17, price: 24.6, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 25.0, from: 17, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 21.7, from: 17, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 18, to: 24, p1: 25.0, p2: 21.7, step: 4 },
				{ type: 'note', at: 22, price: 23.6, label: 'exit', place: 'below', step: 5 },
			],
			steps: [{ until: 16, text: 's1' }, { until: 17, text: 's2' }, { until: 18, text: 's3' }, { until: 18, text: 's4' }, { until: 24, text: 'b5' }],
		},
	},
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: skip.slice(14),
			range: [17, 43],
			overlays: [{ values: sma(closes(skip), 15).slice(14), label: 'avg', tone: 'level' }],
			ticks: [20, 25, 30, 35, 40],
			marks: [
				{ type: 'ring', at: 15, price: 29.6, step: 2 },
			],
			steps: [{ until: 14, text: 'k1' }, { until: 16, text: 'k2' }, { until: 21, text: 'k3' }],
		},
	},
];
