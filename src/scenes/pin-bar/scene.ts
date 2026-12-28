import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(82, [[5, 78.2], [6, 82], [5, 78.7]], { seed: 8, wick: 0.4 }), ...series(78.7, [[79.0, 0.25, 1.6], [79.8], [80.6], [80.3], [81.4]])],
			range: [76, 83.4],
			ticks: [77, 79, 81, 83],
			marks: [
				{ type: 'zone', low: 77.6, high: 78.6, from: 0, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'note', at: 16, price: 77.1, label: 'pin', place: 'below', step: 2 },
				{ type: 'line', tone: 'entry', price: 79.25, from: 16, label: 'entry', step: 3 },
				{ type: 'line', tone: 'stop', price: 76.9, from: 16, label: 'stop', labelAt: 'below', step: 3 },
			],
			steps: [{ until: 15, text: 's1' }, { until: 16, text: 's2' }, { until: 16, text: 's3' }, { until: 20, text: 's4' }],
		},
	},
];
