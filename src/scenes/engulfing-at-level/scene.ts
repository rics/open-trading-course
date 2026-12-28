import { series, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'level',
		scene: {
			kind: 'candles',
			candles: series(50, [[51,.3,.2], [52.2,.3,.2], [53.4,.3,.2], [54.6,.4,.2], [53.8,.2,.3], [52.9,.2,.3], [52.2,.2,.3], [51.7,.2,.4], [52.9,.3,.5], [53.9,.3,.2], [54.8,.3,.2], [55.8,.3,.2]]),
			range: [49, 57],
			ticks: [50, 52, 54, 56],
			marks: [
				{ type: 'zone', low: 51.2, high: 52.2, from: 1, to: 11, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 8, price: 52.3, step: 2 },
				{ type: 'line', tone: 'entry', price: 53.3, from: 8, to: 11, label: 'in', step: 3 },
				{ type: 'line', tone: 'stop', price: 50.9, from: 8, to: 11, label: 'out', labelAt: 'below', step: 3 },
			],
			steps: [{ until: 7, text: 'a1' }, { until: 8, text: 'a2' }, { until: 11, text: 'a3' }],
		},
	},
	{
		id: 'middle',
		scene: {
			kind: 'candles',
			candles: series(50.5, [[51,.4,.4], [50.2,.3,.4], [51.2,.4,.3], [50.6,.3,.4], [51.4,.4,.3], [50.7,.3,.3], [51.7,.4,.4], [50.9,.3,.4], [50.3,.3,.4], [51.1,.4,.3], [50.4,.3,.4], [50.9,.3,.3]]),
			range: [48.5, 53.5],
			ticks: [49, 50, 51, 52, 53],
			marks: [
				{ type: 'ring', at: 4, price: 51, step: 1 },
				{ type: 'ring', at: 6, price: 51.2, step: 1 },
				{ type: 'ring', at: 9, price: 50.7, step: 1 },
			],
			steps: [{ until: 9, text: 'b1' }, { until: 11, text: 'b2' }],
		},
	},
];
