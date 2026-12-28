import { series, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: series(50.4, [[50.8,.3,.3], [50.3,.2,.3], [50.9,.3,.2], [50.2,.2,.4], [52.6,.3,.1], [54.4,.3,.2], [55.8,.4,.2], [55,.2,.3], [53.8,.2,.3], [52.4,.2,.3], [51,.2,.4], [52,.3,.2], [53.4,.3,.2], [54.8,.3,.2]]),
			range: [48.8, 57.5],
			ticks: [50, 52, 54, 56],
			marks: [
				{ type: 'ring', at: 3, price: 50.55, step: 1 },
				{ type: 'zone', low: 49.8, high: 51.1, from: 3, to: 13, label: 'ob', labelAt: 'below', step: 2 },
				{ type: 'ring', at: 10, price: 51, step: 3 },
			],
			steps: [{ until: 6, text: 's1' }, { until: 6, text: 's2' }, { until: 10, text: 's3' }, { until: 13, text: 's4' }],
		},
	},
];
