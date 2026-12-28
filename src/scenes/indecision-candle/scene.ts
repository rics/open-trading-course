import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'middle',
		scene: {
			kind: 'candles',
			candles: [...walk(60, [[4, 61.4], [4, 60.2]], { seed: 3, wick: 0.4 }), ...series(60.2, [[60.3, 0.8, 0.8], [60.9], [60.4], [61.0], [60.6]])],
			range: [58, 66],
			ticks: [59, 61, 63, 65],
			marks: [
				{ type: 'note', at: 8, price: 61.1, label: 'doubt', place: 'above', step: 2 },
			],
			steps: [{ until: 7, text: 'a1' }, { until: 8, text: 'a2' }, { until: 12, text: 'a3' }],
		},
	},
	{
		id: 'top',
		scene: {
			kind: 'candles',
			candles: [...walk(58.6, [[8, 64]], { seed: 7, wick: 0.3 }), ...series(64, [[63.95, 0.8, 0.8], [63.0], [62.2], [62.6], [61.8]])],
			range: [58, 66],
			ticks: [59, 61, 63, 65],
			marks: [
				{ type: 'note', at: 8, price: 64.8, label: 'doubt', place: 'above', step: 2 },
			],
			steps: [{ until: 7, text: 'b1' }, { until: 8, text: 'b2' }, { until: 12, text: 'b3' }],
		},
	},
	{
		id: 'go',
		scene: {
			kind: 'candles',
			candles: [...walk(58.6, [[8, 62.6]], { seed: 7, wick: 0.3 }), ...series(62.6, [[62.65, 0.8, 0.8], [63.4], [63.9], [63.7], [64.8]])],
			range: [58, 66],
			ticks: [59, 61, 63, 65],
			marks: [
				{ type: 'note', at: 8, price: 63.45, label: 'doubt', place: 'above', step: 2 },
			],
			steps: [{ until: 7, text: 'c1' }, { until: 8, text: 'c2' }, { until: 12, text: 'c3' }],
		},
	},
];
