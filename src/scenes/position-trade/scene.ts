import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(40, [[6, 47], [4, 43.6], [7, 55], [5, 50.6], [8, 64], [4, 59.5], [5, 70], [6, 58]], { seed: 4, wick: 0.5, noise: 0.5 })],
			range: [37.6, 73.6],
			ticks: [40, 48, 56, 64, 72],
			marks: [
				{ type: 'line', tone: 'entry', price: 47.8, from: 10, label: 'entry', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'stop', price: 42.9, from: 10, to: 24, label: 'st1', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'stop', price: 49.9, from: 24, to: 35, label: 'st2', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'stop', price: 58.9, from: 35, to: 44, label: 'st3', labelAt: 'below', step: 3 },
			],
			steps: [{ until: 12, text: 's1' }, { until: 26, text: 's2' }, { until: 38, text: 's3' }, { until: 44, text: 's4' }],
		},
	},
];
