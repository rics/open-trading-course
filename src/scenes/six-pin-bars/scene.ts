import { series, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: series(50, [[49.2], [49.4, 0.15, 1.6], [50.1], [50.8], [51.4], [50.9], [51.0, 0.15, 1.6], [50.3], [49.6], [49.0], [48.7], [48.9, 0.15, 1.6], [49.6], [50.4], [50.9], [50.6], [50.8, 0.15, 1.6], [50.2], [49.5], [48.9], [49.2], [49.3, 0.15, 1.6], [48.8], [48.0], [47.5], [47.2], [47.4, 0.15, 1.6], [48.1], [48.9], [49.5]]),
			range: [43.8, 52.6],
			ticks: [45, 47, 49, 51],
			marks: [
				{ type: 'ring', at: 1, price: 48.4, step: 1 },
				{ type: 'ring', at: 6, price: 50.099999999999994, step: 1 },
				{ type: 'ring', at: 11, price: 47.9, step: 1 },
				{ type: 'ring', at: 16, price: 49.8, step: 1 },
				{ type: 'ring', at: 21, price: 48.4, step: 1 },
				{ type: 'ring', at: 26, price: 46.4, step: 1 },
				{ type: 'note', at: 1, price: 47.6, label: 'up', place: 'below', step: 2 },
				{ type: 'note', at: 6, price: 49.3, label: 'down', place: 'below', step: 2 },
				{ type: 'note', at: 11, price: 47.1, label: 'up', place: 'below', step: 2 },
				{ type: 'note', at: 16, price: 49.0, label: 'down', place: 'below', step: 2 },
				{ type: 'note', at: 21, price: 47.6, label: 'down', place: 'below', step: 2 },
				{ type: 'note', at: 26, price: 45.6, label: 'up', place: 'below', step: 2 },
			],
			steps: [{ until: 29, text: 's1' }, { until: 29, text: 's2' }, { until: 29, text: 's3' }],
		},
	},
];
