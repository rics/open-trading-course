import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(80, [[4, 82.6], [5, 80.2], [8, 85], [6, 83.6], [5, 84.4]], { seed: 4, wick: 0.3, noise: 0.5 }), ...walk(80.8, [[6, 78.8]], { seed: 3, wick: 0.3, noise: 0.5 })],
			range: [77.4, 87],
			ticks: [78, 80, 82, 84, 86],
			marks: [
				{ type: 'note', at: 0, price: 79.7, label: 'open', place: 'below', step: 1 },
				{ type: 'line', tone: 'entry', price: 81.0, from: 8, to: 17, label: 'entry', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'stop', price: 79.4, from: 8, to: 17, label: 'stop', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'target', price: 84.6, from: 8, to: 17, label: 'target', labelAt: 'above', step: 2 },
				{ type: 'note', at: 27, price: 84.7, label: 'close', place: 'above', step: 4 },
				{ type: 'note', at: 28, price: 80.3, label: 'next', place: 'below', step: 5 },
			],
			steps: [{ until: 3, text: 's1' }, { until: 9, text: 's2' }, { until: 16, text: 's3' }, { until: 27, text: 's4' }, { until: 33, text: 's5' }],
		},
	},
];
