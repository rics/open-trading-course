import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'real',
		scene: {
			kind: 'candles',
			candles: walk(52, [[6, 56], [6, 53.5], [6, 56.1], [5, 54.6], [4, 58], [3, 57.2], [7, 61]], { seed: 75, wick: 0.35, noise: 0.35 }),
			range: [51, 63],
			panel: { min: -100, max: 100, label: 'delta', bars: [-3, 10, 32, -32, 24, -4, -29, -15, -21, 12, 25, -4, 13, 34, -22, -4, -34, -8, 17, 0, -12, 14, -15, 60, 85, 95, 70, -20, -28, 18, 40, 45, 30, 52, 38, 44, 50] },
			ticks: [52, 55, 58, 61],
			marks: [
				{ type: 'line', tone: 'entry', price: 56.5, from: 5, to: 36, label: 'line', step: 1 },
			],
			steps: [{ until: 22, text: 's1' }, { until: 26, text: 'a2' }, { until: 36, text: 'a3' }],
		},
	},
	{
		id: 'trap',
		scene: {
			kind: 'candles',
			candles: walk(52, [[6, 56], [6, 53.5], [6, 56.1], [5, 54.6], [4, 57.3], [3, 56.9], [8, 52.6]], { seed: 75, wick: 0.35, noise: 0.35 }),
			range: [51, 63],
			panel: { min: -100, max: 100, label: 'delta', bars: [-3, 10, 32, -32, 24, -4, -29, -15, -21, 12, 25, -4, 13, 34, -22, -4, -34, -8, 17, 0, -12, 14, -15, 55, 80, 90, 45, 88, 92, 75, -60, -85, -70, -90, -55, -62, -48, -40] },
			ticks: [52, 55, 58, 61],
			marks: [
				{ type: 'line', tone: 'entry', price: 56.5, from: 5, to: 37, label: 'line', step: 1 },
			],
			steps: [{ until: 22, text: 's1' }, { until: 26, text: 'b2' }, { until: 29, text: 'b3' }, { until: 37, text: 'b4' }],
		},
	},
];
