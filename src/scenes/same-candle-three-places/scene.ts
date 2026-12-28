import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'support',
		scene: {
			kind: 'candles',
			candles: [...walk(97, [[5, 101.2], [4, 98.8], [6, 104], [6, 100]], { seed: 9, wick: 0.4 }), { o: 100, h: 100.6, l: 98.2, c: 100.4 }, ...walk(100.4, [[6, 103.6]], { seed: 2 })],
			range: [95, 105.6],
			ticks: [96, 98, 100, 102, 104],
			marks: [
				{ type: 'zone', low: 98, high: 99.2, from: 5, label: 'support', labelAt: 'below', step: 1 },
				{ type: 'note', at: 21, price: 98.2, label: 'pin', place: 'below', step: 2 },
			],
			steps: [{ until: 20, text: 'a1' }, { until: 21, text: 'a2' }, { until: 27, text: 'a3' }],
		},
	},
	{
		id: 'middle',
		scene: {
			kind: 'candles',
			candles: [...walk(103, [[5, 98], [6, 103], [5, 98.2], [4, 100]], { seed: 9, wick: 0.4 }), { o: 100, h: 100.6, l: 98.2, c: 100.4 }, ...walk(100.4, [[3, 101.2], [3, 99.6]], { seed: 2 })],
			range: [95, 105.6],
			ticks: [96, 98, 100, 102, 104],
			marks: [
				{ type: 'line', tone: 'level', price: 103.4, label: 'top', step: 1 },
				{ type: 'line', tone: 'level', price: 97.6, label: 'bottom', labelAt: 'below', step: 1 },
				{ type: 'note', at: 20, price: 100.6, label: 'pin', place: 'above', step: 2 },
			],
			steps: [{ until: 19, text: 'b1' }, { until: 20, text: 'b2' }, { until: 26, text: 'b3' }],
		},
	},
	{
		id: 'resistance',
		scene: {
			kind: 'candles',
			candles: [...walk(95.8, [[5, 101], [5, 96.8], [6, 101], [5, 97.4], [4, 100]], { seed: 9, wick: 0.4 }), { o: 100, h: 100.6, l: 98.2, c: 100.4 }, ...walk(100.4, [[2, 101], [5, 97.6]], { seed: 2 })],
			range: [95, 105.6],
			ticks: [96, 98, 100, 102, 104],
			marks: [
				{ type: 'zone', low: 100.8, high: 101.6, from: 4, label: 'resistance', labelAt: 'above', step: 1 },
				{ type: 'note', at: 25, price: 98.2, label: 'pin', place: 'below', step: 2 },
			],
			steps: [{ until: 24, text: 'c1' }, { until: 25, text: 'c2' }, { until: 32, text: 'c3' }],
		},
	},
];
