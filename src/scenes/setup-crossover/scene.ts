import { closes, series, sma, walk, type CandleScene } from '../../lib/chart';

const good = walk(44, [[10, 40], [6, 42.5], [6, 40.6], [14, 48], [5, 46], [4, 48.6], [14, 57], [4, 55.6], [4, 58], [9, 53]], { seed: 4, wick: 0.35, noise: 0.45 });
const bad = [...walk(44, [[10, 40], [6, 42.5], [6, 40.6], [14, 48], [5, 46], [4, 48.6]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(48.6, [[48.9], [48.4], [48.6], [47.8], [47.1], [46.9], [46.2], [45.9]])];
const skip = [...walk(60, [[14, 54], [6, 56.5], [14, 47.5], [7, 49.8], [9, 44]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(44, [])];
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: good.slice(29),
			range: [41, 60],
			overlays: [{ values: sma(closes(good), 5).slice(29), label: 'fast', tone: 'entry' }, { values: sma(closes(good), 12).slice(29), label: 'slow', tone: 'down' }, { values: sma(closes(good), 30).slice(29), label: 'filter', tone: 'level' }],
			ticks: [42, 46, 50, 54, 58],
			marks: [
				{ type: 'ring', at: 15, price: 48.6, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 48.6, from: 15, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 45.4, from: 15, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 16, to: 46, p1: 48.6, p2: 45.4, step: 4 },
				{ type: 'box', tone: 'reward', from: 16, to: 43, p1: 48.6, p2: 55.0, step: 5 },
				{ type: 'note', at: 43, price: 55.0, label: 'exit', place: 'above', step: 5 },
			],
			steps: [{ until: 13, text: 's1' }, { until: 15, text: 's2' }, { until: 16, text: 's3' }, { until: 16, text: 's4' }, { until: 46, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: bad.slice(29),
			range: [41, 60],
			overlays: [{ values: sma(closes(bad), 5).slice(29), label: 'fast', tone: 'entry' }, { values: sma(closes(bad), 12).slice(29), label: 'slow', tone: 'down' }, { values: sma(closes(bad), 30).slice(29), label: 'filter', tone: 'level' }],
			ticks: [42, 46, 50, 54, 58],
			marks: [
				{ type: 'ring', at: 15, price: 48.6, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 48.6, from: 15, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 45.4, from: 15, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 16, to: 23, p1: 48.6, p2: 45.4, step: 4 },
				{ type: 'note', at: 23, price: 46.2, label: 'exit', place: 'below', step: 5 },
			],
			steps: [{ until: 13, text: 's1' }, { until: 15, text: 's2' }, { until: 16, text: 's3' }, { until: 16, text: 's4' }, { until: 23, text: 'b5' }],
		},
	},
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: skip.slice(29),
			range: [41, 60],
			overlays: [{ values: sma(closes(skip), 5).slice(29), label: 'fast', tone: 'entry' }, { values: sma(closes(skip), 12).slice(29), label: 'slow', tone: 'down' }, { values: sma(closes(skip), 30).slice(29), label: 'filter', tone: 'level' }],
			ticks: [42, 46, 50, 54, 58],
			marks: [
				{ type: 'ring', at: 11, price: 49.8, step: 2 },
			],
			steps: [{ until: 9, text: 'k1' }, { until: 12, text: 'k2' }, { until: 20, text: 'k3' }],
		},
	},
];
