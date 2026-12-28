import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[4, 51], [4, 49.8], [5, 50.8]], { seed: 61, wick: 0.35, noise: 0.35 }), ...walk(52.8, [[4, 54.4], [4, 56.8]], { seed: 62, wick: 0.35, noise: 0.35 }), ...walk(58.6, [[5, 60.2], [4, 62]], { seed: 63, wick: 0.35, noise: 0.35 }), ...walk(63.9, [[3, 64.6], [8, 58.6]], { seed: 64, wick: 0.35, noise: 0.35 })],
			range: [48, 67],
			ticks: [50, 54, 58, 62, 66],
			marks: [
				{ type: 'zone', low: 51.2, high: 52.5, from: 12, to: 17, label: 'b', labelAt: 'below', step: 1 },
				{ type: 'zone', low: 57.2, high: 58.3, from: 20, to: 25, label: 'c', labelAt: 'below', step: 2 },
				{ type: 'zone', low: 62.4, high: 63.6, from: 29, to: 37, label: 'e', step: 3 },
			],
			steps: [{ until: 16, text: 's1' }, { until: 25, text: 's2' }, { until: 32, text: 's3' }, { until: 40, text: 's4' }],
		},
	},
];
