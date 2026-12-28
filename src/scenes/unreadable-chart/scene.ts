import { series, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: series(50, [[50.4, 1.0, 0.9], [49.7, 0.9, 1.2], [50.6, 1.3, 0.6], [50.1, 0.8, 1.1], [49.4, 0.9, 0.7], [50.3, 1.1, 1.3], [50.0, 1.4, 0.8], [50.9, 0.6, 1.0], [50.2, 1.2, 1.1], [49.6, 0.7, 1.4], [50.5, 1.2, 0.8], [49.9, 1.0, 0.9], [50.7, 0.9, 1.2], [50.1, 1.5, 0.7], [49.5, 0.8, 1.1], [50.2, 1.0, 1.3], [50.8, 1.1, 0.7], [50.0, 0.9, 1.2], [50.4, 1.3, 0.9], [49.8, 0.8, 1.0], [50.3, 1.1, 0.8]]),
			range: [46.6, 53.4],
			ticks: [48, 50, 52],
			marks: [
				{ type: 'zone', low: 51.4, high: 52.2, from: 2, label: 'top', labelAt: 'above', step: 2 },
				{ type: 'zone', low: 47.9, high: 48.7, from: 1, label: 'bottom', labelAt: 'below', step: 2 },
				{ type: 'box', tone: 'risk', from: 14, to: 20, p1: 50.3, p2: 48.2, label: 'risk', step: 3 },
				{ type: 'box', tone: 'reward', from: 14, to: 20, p1: 50.3, p2: 51.4, label: 'room', step: 3 },
			],
			steps: [{ until: 9, text: 's1' }, { until: 15, text: 's2' }, { until: 20, text: 's3' }, { until: 20, text: 's4' }],
		},
	},
];
