import { closes, sma, walk, type CandleScene } from '../../lib/chart';

const trend = walk(40, [[6, 45], [4, 43.4], [7, 50], [4, 47.8], [7, 54.5], [4, 52.4], [5, 57]], { seed: 4, wick: 0.35, noise: 0.45 });
const range = walk(48, [[5, 52], [6, 46], [6, 52.2], [6, 46.2], [6, 52], [6, 46.4], [3, 49]], { seed: 6, wick: 0.35, noise: 0.45 });
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'trend',
		scene: {
			kind: 'candles',
			candles: trend,
			range: [38.6, 58.4],
			overlays: [{ values: sma(closes(trend), 12), label: 'avg', tone: 'entry' }],
			ticks: [40, 44, 48, 52, 56],
			marks: [
				{ type: 'note', at: 20, price: 47.4, label: 'pull', place: 'below', step: 2 },
				{ type: 'note', at: 31, price: 52.0, label: 'pull2', place: 'below', step: 2 },
			],
			steps: [{ until: 12, text: 'a1' }, { until: 32, text: 'a2' }, { until: 36, text: 'a3' }],
		},
	},
	{
		id: 'range',
		scene: {
			kind: 'candles',
			candles: range,
			range: [44.6, 53.6],
			overlays: [{ values: sma(closes(range), 12), label: 'avg', tone: 'entry' }],
			ticks: [46, 48, 50, 52],
			marks: [
				{ type: 'ring', at: 14, price: 50.96, step: 2 },
				{ type: 'ring', at: 19, price: 48.62, step: 2 },
				{ type: 'ring', at: 25, price: 49.89, step: 3 },
				{ type: 'ring', at: 32, price: 48.67, step: 3 },
			],
			steps: [{ until: 13, text: 'b1' }, { until: 20, text: 'b2' }, { until: 33, text: 'b3' }, { until: 37, text: 'b4' }],
		},
	},
];
