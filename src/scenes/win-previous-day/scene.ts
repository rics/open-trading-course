import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'break',
		scene: {
			kind: 'candles',
			candles: [...walk(166.8, [[6, 168.2], [6, 166.4], [6, 167.3]], { seed: 13, wick: 0.3, noise: 0.45 }), ...walk(167.5, [[7, 168.15], [2, 168.5], [4, 168.2], [8, 169.6]], { seed: 24, wick: 0.22, noise: 0.35 })],
			range: [165.6, 170.2],
			ticks: [166, 167, 168, 169, 170],
			marks: [
				{ type: 'line', tone: 'level', price: 168.4, from: 6, label: 'pdh', step: 1 },
				{ type: 'line', tone: 'level', price: 166.2, from: 12, label: 'pdl', step: 1 },
				{ type: 'ring', at: 30, price: 168.2, step: 3 },
			],
			steps: [{ until: 17, text: 'a1' }, { until: 25, text: 'a2' }, { until: 31, text: 'a3' }, { until: 38, text: 'a4' }],
		},
	},
	{
		id: 'fail',
		scene: {
			kind: 'candles',
			candles: [...walk(166.8, [[6, 168.2], [6, 166.4], [6, 167.3]], { seed: 13, wick: 0.3, noise: 0.45 }), ...walk(167.5, [[7, 168.15], [2, 168.6], [3, 168.0], [9, 166.7]], { seed: 24, wick: 0.25, noise: 0.4 })],
			range: [165.6, 170.2],
			ticks: [166, 167, 168, 169, 170],
			marks: [
				{ type: 'line', tone: 'level', price: 168.4, from: 6, label: 'pdh', step: 1 },
				{ type: 'line', tone: 'level', price: 166.2, from: 12, label: 'pdl', step: 1 },
				{ type: 'note', at: 26, price: 169.0, label: 'trap', place: 'above', step: 2 },
			],
			steps: [{ until: 17, text: 'b1' }, { until: 27, text: 'b2' }, { until: 38, text: 'b3' }],
		},
	},
];
