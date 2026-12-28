import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'start',
		scene: {
			kind: 'candles',
			candles: [...walk(30, [[3, 31], [3, 30.2], [3, 31], [3, 30.3]], { seed: 4, wick: 0.3 }), ...series(30.3, [[33.2, 0.15, 0.15], [32.8], [33.5], [34.4], [34.9]])],
			range: [29.2, 36],
			ticks: [30, 31, 32, 33, 34, 35],
			marks: [
				{ type: 'zone', low: 29.9, high: 31.3, from: 0, to: 11, label: 'range', labelAt: 'below', step: 1 },
				{ type: 'note', at: 12, price: 33.35, label: 'force', place: 'above', step: 2 },
			],
			steps: [{ until: 11, text: 'a1' }, { until: 12, text: 'a2' }, { until: 16, text: 'a3' }],
		},
	},
	{
		id: 'late',
		scene: {
			kind: 'candles',
			candles: [...walk(30, [[7, 32.6], [2, 32.2]], { seed: 6, wick: 0.25 }), ...series(32.2, [[34.9, 0.15, 0.15], [34.5], [33.6], [32.7], [32.9], [32.1]])],
			range: [29.2, 36],
			ticks: [30, 31, 32, 33, 34, 35],
			marks: [
				{ type: 'trend', tone: 'level', from: [0, 30], to: [8, 32.2], label: 'rise', step: 1 },
				{ type: 'note', at: 9, price: 35.05, label: 'force', place: 'above', step: 2 },
			],
			steps: [{ until: 8, text: 'b1' }, { until: 9, text: 'b2' }, { until: 14, text: 'b3' }],
		},
	},
];
