import { closes, sma, walk, type CandleScene } from '../../lib/chart';

const price = walk(50, [[13, 62], [11, 52], [8, 56.5]], { seed: 4, wick: 0.4, noise: 0.4 });
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: price,
			range: [49, 65],
			overlays: [{ values: sma(closes(price), 9), label: 'avg', tone: 'entry' }],
			ticks: [50, 54, 58, 62],
			marks: [
				{ type: 'note', at: 12, price: 62.4, label: 'top', place: 'above', step: 2 },
				{ type: 'ring', at: 16, price: 60.0, step: 3 },
				{ type: 'note', at: 23, price: 51.6, label: 'low', place: 'below', step: 4 },
				{ type: 'ring', at: 28, price: 53.5, step: 5 },
			],
			steps: [{ until: 12, text: 's1' }, { until: 13, text: 's2' }, { until: 17, text: 's3' }, { until: 24, text: 's4' }, { until: 29, text: 's5' }, { until: 31, text: 's6' }],
		},
	},
];
