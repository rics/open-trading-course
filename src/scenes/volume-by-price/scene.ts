import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[8, 53], [5, 51.6], [6, 53.4], [5, 52], [6, 53.2], [6, 57]], { seed: 8, wick: 0.4, noise: 0.5 })],
			range: [48.6, 58.6],
			ticks: [50, 52, 54, 56, 58],
			marks: [
				{ type: 'zone', low: 51.6, high: 53.6, from: 0, to: 35, label: 'area', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'level', price: 52.6, from: 0, to: 35, label: 'poc', step: 3 },
			],
			steps: [{ until: 35, text: 's1' }, { until: 35, text: 's2' }, { until: 35, text: 's3' }],
		},
	},
];
