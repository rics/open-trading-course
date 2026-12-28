import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(60, [[7, 54], [3, 55], [4, 51.2], [5, 51.4], [4, 53.4], [3, 52.6], [7, 57.5]], { seed: 77, wick: 0.4, noise: 0.3 }),
			range: [49, 62],
			panel: { min: -100, max: 100, label: 'delta', bars: [-40, -52, -35, -60, -44, -38, -50, 25, 30, 12, -55, -62, -70, -66, -92, -95, -85, -60, -22, 45, 70, 82, 66, -14, -18, -10, 38, 46, 52, 40, 35, 48, 42] },
			ticks: [50, 53, 56, 59],
			marks: [
				{ type: 'zone', low: 50.4, high: 51.6, from: 0, to: 32, label: 'support', labelAt: 'below', step: 1 },
			],
			steps: [{ until: 10, text: 's1' }, { until: 18, text: 's2' }, { until: 22, text: 's3' }, { until: 25, text: 's4' }, { until: 32, text: 's5' }],
		},
	},
];
