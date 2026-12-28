import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'shallow',
		scene: {
			kind: 'candles',
			candles: [...walk(70, [[4, 72], [8, 80], [6, 77.5]], { seed: 3, wick: 0.4, noise: 0.5 }), ...walk(77.5, [[7, 82.5]], { seed: 4, wick: 0.4, noise: 0.5 })],
			range: [67.6, 84.6],
			ticks: [70, 74, 78, 82],
			marks: [
				{ type: 'trend', tone: 'target', from: [3, 72], to: [11, 80], label: 'up', step: 1 },
				{ type: 'trend', tone: 'entry', from: [12, 80], to: [17, 77.5], label: 'shallow', labelAt: 'below', step: 2 },
			],
			steps: [{ until: 11, text: 'a1' }, { until: 17, text: 'a2' }, { until: 24, text: 'a3' }],
		},
	},
	{
		id: 'deep',
		scene: {
			kind: 'candles',
			candles: [...walk(70, [[4, 72], [8, 80], [6, 75.4]], { seed: 5, wick: 0.4, noise: 0.5 }), ...walk(75.4, [[9, 81]], { seed: 6, wick: 0.4, noise: 0.5 })],
			range: [67.6, 84.6],
			ticks: [70, 74, 78, 82],
			marks: [
				{ type: 'trend', tone: 'target', from: [3, 72], to: [11, 80], label: 'up', step: 1 },
				{ type: 'trend', tone: 'entry', from: [12, 80], to: [17, 75.4], label: 'deep', labelAt: 'below', step: 2 },
			],
			steps: [{ until: 11, text: 'b1' }, { until: 17, text: 'b2' }, { until: 26, text: 'b3' }],
		},
	},
	{
		id: 'broken',
		scene: {
			kind: 'candles',
			candles: [...walk(70, [[4, 72], [8, 80], [6, 73.4]], { seed: 7, wick: 0.4, noise: 0.5 }), ...walk(73.4, [[3, 75], [6, 69.4]], { seed: 8, wick: 0.4, noise: 0.5 })],
			range: [67.6, 84.6],
			ticks: [70, 74, 78, 82],
			marks: [
				{ type: 'trend', tone: 'target', from: [3, 72], to: [11, 80], label: 'up', step: 1 },
				{ type: 'trend', tone: 'entry', from: [12, 80], to: [17, 73.4], label: 'gone', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'stop', price: 71.6, from: 3, label: 'low', labelAt: 'below', step: 2 },
			],
			steps: [{ until: 11, text: 'c1' }, { until: 17, text: 'c2' }, { until: 26, text: 'c3' }],
		},
	},
];
