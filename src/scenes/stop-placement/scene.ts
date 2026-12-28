import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'money',
		scene: {
			kind: 'candles',
			candles: [...walk(60, [[5, 55.4], [5, 58.6], [4, 55.2]], { seed: 4, wick: 0.35 }), ...series(55.2, [[56.4, 0.2, 0.8], [56.0, 0.3, 0.3], [55.5, 0.3, 0.45], [56.6], [57.5], [58.4], [59.4]])],
			range: [52.6, 61],
			ticks: [54, 56, 58, 60],
			marks: [
				{ type: 'zone', low: 54.5, high: 55.7, from: 4, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'entry', price: 56.4, from: 14, label: 'entry', step: 1 },
				{ type: 'line', tone: 'stop', price: 55.8, from: 14, label: 'tight', labelAt: 'below', step: 2 },
				{ type: 'ring', at: 16, price: 55.5, step: 3 },
			],
			steps: [{ until: 14, text: 'a1' }, { until: 14, text: 'a2' }, { until: 16, text: 'a3' }, { until: 20, text: 'a4' }],
		},
	},
	{
		id: 'chart',
		scene: {
			kind: 'candles',
			candles: [...walk(60, [[5, 55.4], [5, 58.6], [4, 55.2]], { seed: 4, wick: 0.35 }), ...series(55.2, [[56.4, 0.2, 0.8], [56.0, 0.3, 0.3], [55.5, 0.3, 0.45], [56.6], [57.5], [58.4], [59.4]])],
			range: [52.6, 61],
			ticks: [54, 56, 58, 60],
			marks: [
				{ type: 'zone', low: 54.5, high: 55.7, from: 4, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'entry', price: 56.4, from: 14, label: 'entry', step: 1 },
				{ type: 'line', tone: 'stop', price: 54.2, from: 14, label: 'tech', labelAt: 'below', step: 2 },
			],
			steps: [{ until: 14, text: 'b1' }, { until: 14, text: 'b2' }, { until: 16, text: 'b3' }, { until: 20, text: 'b4' }],
		},
	},
];
