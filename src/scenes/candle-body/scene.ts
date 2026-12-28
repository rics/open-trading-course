import { series, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: series(100, [[104, 0.4, 0.3], [106.5, 0.4, 0.3], [107.8, 0.4, 0.3], [108.2, 0.5, 0.4], [107.6, 0.5, 0.4], [105.2, 0.3, 0.4], [106.1, 0.4, 0.3]]),
			range: [98.5, 110],
			ticks: [100, 102, 104, 106, 108],
			marks: [
				{ type: 'note', at: 0, price: 100, label: 'b1', place: 'below', step: 1 },
				{ type: 'note', at: 1, price: 103.7, label: 'b2', place: 'below', step: 2 },
				{ type: 'note', at: 2, price: 106.2, label: 'b3', place: 'below', step: 2 },
				{ type: 'note', at: 3, price: 107.4, label: 'b4', place: 'below', step: 2 },
			],
			steps: [{ until: 0, text: 's1' }, { until: 3, text: 's2' }, { until: 6, text: 's3' }],
		},
	},
];
