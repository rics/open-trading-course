import { series, type CandleScene } from '../../lib/chart';

const candles = series(50, [
	[50.6], [49.9], [50.4], [51.2], [50.8], [51.9], [53.0], [52.6], [53.8], [54.6, 0.4],
	[54.0], [54.3], [53.1], [52.2], [52.6], [51.4], [50.3],
]);
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles,
			range: [48, 57],
			ticks: [49, 51, 53, 55],
			marks: [
				{ type: 'note', at: 2, price: 50.1, label: 'buy', place: 'below', step: 2 },
				{ type: 'note', at: 8, price: 54.1, label: 'sell', place: 'above', step: 3 },
				{ type: 'box', tone: 'reward', from: 2, to: 8, p1: 50.4, p2: 53.8, step: 3 },
				{ type: 'note', at: 11, price: 54.6, label: 'buy2', place: 'above', step: 4 },
				{ type: 'note', at: 15, price: 51.1, label: 'sell2', place: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 11, to: 15, p1: 54.3, p2: 51.4, step: 4 },
			],
			steps: [{ until: 2, text: 's1' }, { until: 2, text: 's2' }, { until: 8, text: 's3' }, { until: 16, text: 's4' }],
		},
	},
];
