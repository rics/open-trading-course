import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'turned',
		scene: {
			kind: 'candles',
			candles: walk(50, [[8, 57], [5, 54], [7, 59], [9, 52.5]], { seed: 71, wick: 0.4, noise: 0.4 }),
			range: [48.5, 63],
			panel: { min: 0, max: 100, label: 'cvd', lines: [{ values: [26.2, 35.5, 42.5, 48.3, 56.2, 63.3, 71.2, 78, 75.3, 69.6, 65.8, 64.6, 60, 60.1, 61.4, 59.4, 61.0, 62.1, 60.9, 62, 58.4, 53.4, 45.9, 41.0, 37.7, 34.0, 27.4, 22.0, 18], tone: 'entry' }] },
			ticks: [50, 54, 58, 62],
			marks: [
				{ type: 'trend', tone: 'stop', from: [7, 57.4], to: [19, 59.4], label: 'price', step: 2 },
			],
			steps: [{ until: 7, text: 's1' }, { until: 19, text: 's2' }, { until: 28, text: 'a3' }],
		},
	},
	{
		id: 'kept',
		scene: {
			kind: 'candles',
			candles: walk(50, [[8, 57], [5, 54], [7, 59], [3, 57.6], [8, 62]], { seed: 71, wick: 0.4, noise: 0.4 }),
			range: [48.5, 64],
			panel: { min: 0, max: 100, label: 'cvd', lines: [{ values: [26.2, 35.5, 42.5, 48.3, 56.2, 63.3, 71.2, 78, 75.3, 69.6, 65.8, 64.6, 60, 60.1, 61.4, 59.4, 61.0, 62.1, 60.9, 62, 59.3, 55.2, 50, 53.3, 58.1, 64.4, 70.3, 73.4, 77.6, 83.0, 88], tone: 'entry' }] },
			ticks: [50, 54, 58, 62],
			marks: [
				{ type: 'trend', tone: 'stop', from: [7, 57.4], to: [19, 59.4], label: 'price', step: 2 },
			],
			steps: [{ until: 7, text: 's1' }, { until: 19, text: 's2' }, { until: 30, text: 'b3' }],
		},
	},
];
