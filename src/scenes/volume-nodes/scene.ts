import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(50, [[5, 51], [6, 49.4], [5, 50.9], [5, 49.8], [3, 56.5], [6, 58.2], [5, 56.8], [5, 58], [4, 56.9], [3, 51], [5, 50.1], [5, 51.2], [3, 56.6]], { seed: 74, wick: 0.4, noise: 0.4 }),
			range: [47.5, 60.5],
			ticks: [50, 53, 56, 59],
			marks: [
				{ type: 'zone', low: 49.2, high: 51.4, from: 0, to: 59, label: 'hvn1', labelAt: 'below', step: 1 },
				{ type: 'zone', low: 52.4, high: 55.6, from: 21, to: 59, label: 'lvn', step: 2 },
				{ type: 'zone', low: 56.4, high: 58.6, from: 24, to: 59, label: 'hvn2', step: 1 },
			],
			steps: [{ until: 20, text: 's1' }, { until: 43, text: 's2' }, { until: 46, text: 's3' }, { until: 59, text: 's4' }],
		},
	},
];
