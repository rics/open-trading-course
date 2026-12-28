import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(52, [[6, 55], [7, 50.4], [7, 55], [7, 50.3], [6, 54.8], [6, 50.5]], { seed: 19, wick: 0.4, noise: 0.4 }),
			range: [48.5, 57],
			ticks: [50, 52, 54, 56],
			marks: [
				{ type: 'zone', low: 54.6, high: 55.6, from: 0, to: 38, label: 'top', step: 1 },
				{ type: 'zone', low: 49.8, high: 50.8, from: 0, to: 38, label: 'bottom', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 19, price: 55.3, step: 2 },
				{ type: 'ring', at: 26, price: 50, step: 2 },
				{ type: 'box', tone: 'risk', from: 0, to: 38, p1: 51.9, p2: 53.5, label: 'mid', step: 3 },
			],
			steps: [{ until: 26, text: 's1' }, { until: 32, text: 's2' }, { until: 38, text: 's3' }],
		},
	},
];
