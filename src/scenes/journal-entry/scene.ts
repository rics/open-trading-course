import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(60, [[5, 64], [4, 61.8], [5, 66]], { seed: 4, wick: 0.35, noise: 0.5 }), ...series(66, [[65.0], [64.2], [63.7, 0.2, 0.2], [64.1, 0.2, 0.9], [64.9, 0.2, 0.2], [65.4], [64.8], [65.9, 0.3, 0.2], [65.2], [64.6], [65.6], [66.8]])],
			range: [58.8, 68.4],
			ticks: [60, 62, 64, 66, 68],
			marks: [
				{ type: 'line', tone: 'entry', price: 64.4, from: 17, to: 22, label: 'entry', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'stop', price: 62.9, from: 17, to: 22, label: 'stop', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'target', price: 66.8, from: 17, label: 'target', labelAt: 'above', step: 1 },
				{ type: 'note', at: 23, price: 64.4, label: 'exit', place: 'below', step: 2 },
			],
			steps: [{ until: 18, text: 's1' }, { until: 23, text: 's2' }, { until: 25, text: 's3' }],
		},
	},
];
