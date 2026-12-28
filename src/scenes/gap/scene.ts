import { series, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...series(51.2, [[51.5], [51.3], [51.9], [52.2], [52.0], [52.4]]), ...series(49.6, [[49.2], [49.5], [49.1], [49.4]])],
			range: [48.4, 53.2],
			ticks: [49, 50, 51, 52, 53],
			marks: [
				{ type: 'line', tone: 'stop', price: 51, from: 0, label: 'stop', labelAt: 'below', step: 1 },
				{ type: 'zone', low: 49.85, high: 51.75, from: 5, to: 6, label: 'gap', step: 2 },
				{ type: 'ring', at: 6, price: 49.6, step: 3 },
			],
			steps: [{ until: 5, text: 's1' }, { until: 6, text: 's2' }, { until: 6, text: 's3' }, { until: 9, text: 's4' }],
		},
	},
];
