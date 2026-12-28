import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(60, [[4, 55], [3, 57.5], [5, 50]], { seed: 4, wick: 0.35, noise: 0.5 }), ...series(50, [[51.0], [51.9], [53.0], [53.8], [54.5], [54.0, 0.8, 0.2], [53.2], [52.4], [52.9], [51.6], [50.7], [49.9]])],
			range: [48.4, 61],
			ticks: [50, 53, 56, 59],
			marks: [
				{ type: 'zone', low: 54.6, high: 55.5, from: 2, label: 'zone', labelAt: 'above', step: 1 },
				{ type: 'ring', at: 17, price: 54.9, step: 2 },
				{ type: 'line', tone: 'entry', price: 53.7, from: 17, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 55.8, from: 17, label: 'stop', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'risk', from: 18, to: 23, p1: 53.7, p2: 55.8, step: 4 },
				{ type: 'line', tone: 'target', price: 50.3, from: 12, label: 'target', labelAt: 'below', step: 5 },
				{ type: 'box', tone: 'reward', from: 18, to: 23, p1: 53.7, p2: 50.3, step: 5 },
			],
			steps: [{ until: 16, text: 's1' }, { until: 17, text: 's2' }, { until: 18, text: 's3' }, { until: 18, text: 's4' }, { until: 23, text: 's5' }],
		},
	},
];
