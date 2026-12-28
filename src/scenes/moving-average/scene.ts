import { closes, sma, walk, type CandleScene } from '../../lib/chart';

const price = walk(43, [[5, 46], [4, 44], [8, 52], [5, 48.4], [7, 56.5], [5, 53]], { seed: 4, wick: 0.4, noise: 0.5 });
const c = closes(price);
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: price,
			range: [41, 59.6],
			overlays: [{ values: sma(c, 5), label: 'fast', tone: 'entry' }, { values: sma(c, 15), label: 'slow', tone: 'level', step: 3 }],
			ticks: [42, 46, 50, 54, 58],
			marks: [
				{ type: 'box', tone: 'reward', from: 0, to: 4, p1: 41.4, p2: 46.6, label: 'five', step: 1, hide: 2 },
			],
			steps: [{ until: 4, text: 's1' }, { until: 5, text: 's2' }, { until: 16, text: 's3' }, { until: 33, text: 's4' }],
		},
	},
];
