import { series, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'sweep',
		scene: {
			kind: 'candles',
			candles: series(50, [[51.2,.3,.3], [52.4,.3,.2], [53.6,.3,.2], [54.6,.4,.2], [53.8,.2,.3], [52.8,.2,.3], [53.6,.3,.2], [54.4,.5,.2], [53.6,.2,.3], [54.3,.3,.2], [54.4,1.6,.2], [53.2,.2,.3], [52.1,.2,.3], [51,.2,.3], [50.2,.2,.3]]),
			range: [49, 59],
			ticks: [50, 52, 54, 56, 58],
			marks: [
				{ type: 'line', tone: 'level', price: 55, from: 3, to: 14, label: 'high', step: 1 },
				{ type: 'note', at: 10, price: 56.2, label: 'sweep', place: 'above', step: 2 },
				{ type: 'line', tone: 'stop', price: 56.4, from: 12, to: 14, label: 'stop', labelAt: 'above', step: 3 },
			],
			steps: [{ until: 9, text: 'a1' }, { until: 10, text: 'a2' }, { until: 14, text: 'a3' }],
		},
	},
	{
		id: 'break',
		scene: {
			kind: 'candles',
			candles: series(50, [[51.2,.3,.3], [52.4,.3,.2], [53.6,.3,.2], [54.6,.4,.2], [53.8,.2,.3], [52.8,.2,.3], [53.6,.3,.2], [54.4,.5,.2], [53.6,.2,.3], [54.3,.3,.2], [55.8,.3,.2], [55.5,.3,.3], [56.2,.3,.3], [57.2,.3,.2], [58,.3,.2]]),
			range: [49, 59],
			ticks: [50, 52, 54, 56, 58],
			marks: [
				{ type: 'line', tone: 'level', price: 55, from: 3, to: 14, label: 'high', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 10, price: 55.8, step: 1 },
			],
			steps: [{ until: 10, text: 'b1' }, { until: 14, text: 'b2' }],
		},
	},
];
