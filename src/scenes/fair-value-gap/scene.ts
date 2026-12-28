import { series, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: series(50, [[50.6,.3,.3], [50.2,.2,.3], [50.8,.3,.2], [53.4,.3,.1], [54.6,.3,.2], [55.4,.3,.3], [54.6,.2,.3], [53.4,.2,.3], [52.2,.2,.5], [53.2,.2,.2], [54.4,.3,.2], [55.8,.3,.2]]),
			range: [48.8, 57.5],
			ticks: [50, 52, 54, 56],
			marks: [
				{ type: 'ring', at: 2, price: 51.1, step: 1 },
				{ type: 'ring', at: 4, price: 53.2, step: 1 },
				{ type: 'zone', low: 51.1, high: 53.2, from: 2, to: 11, label: 'gap', labelAt: 'below', step: 2 },
				{ type: 'ring', at: 8, price: 52, step: 3 },
			],
			steps: [{ until: 4, text: 's1' }, { until: 4, text: 's2' }, { until: 8, text: 's3' }, { until: 11, text: 's4' }],
		},
	},
];
