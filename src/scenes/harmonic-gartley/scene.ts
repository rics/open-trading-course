import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(50, [[9, 60], [7, 53.8], [6, 57.6], [7, 52.1], [8, 57]], { seed: 26, wick: 0.35, noise: 0.4 }),
			range: [48, 62.5],
			ticks: [50, 53, 56, 59],
			marks: [
				{ type: 'trend', tone: 'level', from: [0, 50], to: [8, 60], step: 1 },
				{ type: 'trend', tone: 'level', from: [8, 60], to: [15, 53.8], step: 1 },
				{ type: 'trend', tone: 'level', from: [15, 53.8], to: [21, 57.6], step: 1 },
				{ type: 'trend', tone: 'level', from: [21, 57.6], to: [28, 52.1], step: 1 },
				{ type: 'note', at: 8, price: 60.8, label: 'A', place: 'above', step: 1 },
				{ type: 'note', at: 15, price: 53, label: 'B', place: 'below', step: 1 },
				{ type: 'note', at: 21, price: 58.4, label: 'C', place: 'above', step: 1 },
				{ type: 'note', at: 28, price: 51.3, label: 'D', place: 'below', step: 2 },
				{ type: 'line', tone: 'stop', price: 49.5, from: 28, to: 36, label: 'stop', labelAt: 'below', step: 2 },
			],
			steps: [{ until: 28, text: 's1' }, { until: 28, text: 's2' }, { until: 36, text: 's3' }],
		},
	},
];
