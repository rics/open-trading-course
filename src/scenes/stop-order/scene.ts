import { series, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'protect',
		scene: {
			kind: 'candles',
			candles: series(39.4, [[39.7], [39.5], [40.0], [40.3], [40.1], [39.6], [38.8, 0.2, 0.2], [38.3], [37.6], [37.2]]),
			range: [36.6, 41],
			ticks: [37, 38, 39, 40, 41],
			marks: [
				{ type: 'line', tone: 'entry', price: 40, from: 2, label: 'entry', step: 1 },
				{ type: 'line', tone: 'stop', price: 39, from: 2, label: 'stop', labelAt: 'below', step: 2 },
				{ type: 'ring', at: 6, price: 39, step: 3 },
				{ type: 'box', tone: 'risk', from: 6, to: 9, p1: 39, p2: 37.2, label: 'saved', step: 4 },
			],
			steps: [{ until: 2, text: 'a1' }, { until: 4, text: 'a2' }, { until: 6, text: 'a3' }, { until: 9, text: 'a4' }],
		},
	},
	{
		id: 'enter',
		scene: {
			kind: 'candles',
			candles: series(39.4, [[39.7], [39.5], [39.8, 0.2, 0.25], [39.6], [39.9, 0.1, 0.25], [39.7, 0.1, 0.25], [40.4, 0.2, 0.2], [40.9], [40.7], [41.3]]),
			range: [38.4, 41.8],
			ticks: [39, 40, 41],
			marks: [
				{ type: 'line', tone: 'level', price: 40, label: 'level', step: 1 },
				{ type: 'ring', at: 6, price: 40, step: 2 },
				{ type: 'note', at: 6, price: 40.6, label: 'buystop', place: 'above', step: 2 },
			],
			steps: [{ until: 5, text: 'b1' }, { until: 6, text: 'b2' }, { until: 9, text: 'b3' }],
		},
	},
];
