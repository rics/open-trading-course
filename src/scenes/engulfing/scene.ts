import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'bull',
		scene: {
			kind: 'candles',
			candles: [...walk(48, [[5, 45.2]], { seed: 2, wick: 0.25 }), ...series(45.2, [[44.6, 0.25, 0.3]]), { o: 44.4, h: 46.1, l: 44.2, c: 45.9 }, ...series(45.9, [[46.6], [46.3], [47.2]])],
			range: [43.2, 49],
			ticks: [44, 45, 46, 47, 48],
			marks: [
				{ type: 'box', tone: 'risk', from: 4.55, to: 5.45, p1: 44.6, p2: 45.2, step: 2 },
				{ type: 'note', at: 6, price: 46.1, label: 'cover', place: 'above', step: 2 },
			],
			steps: [{ until: 5, text: 'a1' }, { until: 6, text: 'a2' }, { until: 9, text: 'a3' }],
		},
	},
	{
		id: 'bear',
		scene: {
			kind: 'candles',
			candles: [...walk(44.4, [[5, 47.2]], { seed: 2, wick: 0.25 }), ...series(47.2, [[47.8, 0.3, 0.25]]), { o: 48, h: 48.2, l: 46.3, c: 46.5 }, ...series(46.5, [[45.9], [46.2], [45.1]])],
			range: [43.2, 49.4],
			ticks: [44, 45, 46, 47, 48],
			marks: [
				{ type: 'box', tone: 'risk', from: 4.55, to: 5.45, p1: 47.2, p2: 47.8, step: 2 },
				{ type: 'note', at: 6, price: 46.3, label: 'cover', place: 'below', step: 2 },
			],
			steps: [{ until: 5, text: 'b1' }, { until: 6, text: 'b2' }, { until: 9, text: 'b3' }],
		},
	},
];
