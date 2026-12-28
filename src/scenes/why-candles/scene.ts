import { series, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: series(50, [[50.6,.3,.2], [51.4,.2,.3], [52.6,.2,.1], [53.6,.3,.2], [53.4,1.4,.3], [52.2,.3,.3], [51.0,.2,.2], [50.6,.3,1.3], [51.6,.2,.2], [52.8,.2,.2]]),
			range: [48.6, 55.6],
			ticks: [49, 50, 51, 52, 53, 54, 55],
			marks: [
				{ type: 'box', tone: 'reward', from: 0, to: 3, p1: 50, p2: 53.6, step: 1, hide: 2 },
				{ type: 'box', tone: 'risk', from: 4, to: 6, p1: 53.6, p2: 51.0, step: 1, hide: 2 },
				{ type: 'note', at: 4, price: 54.8, label: 'top', place: 'above', step: 2, hide: 3 },
				{ type: 'note', at: 7, price: 49.3, label: 'low', place: 'below', step: 2, hide: 3 },
				{ type: 'ring', at: 5, price: 52.8, step: 3 },
				{ type: 'ring', at: 8, price: 51.1, step: 3 },
			],
			steps: [{ until: 9, text: 's1' }, { until: 9, text: 's2' }, { until: 9, text: 's3' }],
		},
	},
];
