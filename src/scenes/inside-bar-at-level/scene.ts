import { series, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: series(50, [[51.2,.3,.2], [52.4,.3,.2], [53.6,.3,.2], [54.8,.4,.2], [54,.2,.3], [53,.2,.3], [52.2,.2,.7], [52.7,.1,.1], [53.7,.2,.1], [54.6,.3,.2], [55.6,.3,.2]]),
			range: [49, 57],
			ticks: [50, 52, 54, 56],
			marks: [
				{ type: 'zone', low: 51.4, high: 52.2, from: 1, to: 10, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 7, price: 52.45, step: 2 },
				{ type: 'line', tone: 'entry', price: 53.3, from: 7, to: 10, label: 'in', step: 3 },
				{ type: 'line', tone: 'stop', price: 51.2, from: 7, to: 10, label: 'out', labelAt: 'below', step: 3 },
			],
			steps: [{ until: 6, text: 's1' }, { until: 7, text: 's2' }, { until: 10, text: 's3' }],
		},
	},
];
