import { series, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: series(50, [[51,.3,.3], [52.2,.2,.3], [53.4,.3,.2], [54.2,.3,.2], [53.9,1.9,.2], [52.8,.2,.3], [51.9,.3,.3], [52.6,.2,.3], [53.8,.3,.2], [54.8,.3,.2], [55.9,.3,.2], [56.3,.4,.3], [55.6,.2,.3], [56.4,.3,.2], [55.8,.3,.3], [56.5,.3,.2], [55.9,.2,.3], [56.6,.3,.2], [57.4,.3,.2], [58.4,.3,.2]]),
			range: [49, 60],
			ticks: [50, 52, 54, 56, 58, 60],
			marks: [
				{ type: 'line', tone: 'level', price: 55, from: 0, to: 19, label: 'lvl', labelAt: 'below', step: 1 },
				{ type: 'note', at: 4, price: 56.1, label: 'rej', place: 'above', step: 1 },
				{ type: 'zone', low: 55.2, high: 56.9, from: 10, to: 17, label: 'acc', labelAt: 'below', step: 2 },
			],
			steps: [{ until: 6, text: 's1' }, { until: 17, text: 's2' }, { until: 19, text: 's3' }],
		},
	},
];
