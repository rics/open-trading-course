import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(70, [[10, 71.2], [7, 70.4]], { seed: 21, wick: 0.5, noise: 0.6 }), ...walk(70.4, [[7, 69.8], [6, 65.4], [6, 66.6]], { seed: 33, wick: 0.45, noise: 0.45 }), ...walk(66.6, [[10, 68]], { seed: 8, wick: 0.5, noise: 0.6 })],
			range: [64, 73],
			ticks: [64, 66, 68, 70, 72],
			marks: [
				{ type: 'zone', low: 64.4, high: 72.6, from: 18, to: 36, label: 'we', step: 1 },
				{ type: 'line', tone: 'level', price: 70.4, from: 17, label: 'fri', step: 2 },
				{ type: 'line', tone: 'stop', price: 69, from: 10, label: 'stop', step: 2 },
			],
			steps: [{ until: 18, text: 's1' }, { until: 31, text: 's2' }, { until: 47, text: 's3' }],
		},
	},
];
