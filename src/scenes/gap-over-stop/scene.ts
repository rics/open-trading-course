import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[10, 53], [6, 51.8], [6, 53.4]], { seed: 97, wick: 0.35, noise: 0.35 }), ...walk(47.6, [[5, 46.9], [6, 48.2]], { seed: 98, wick: 0.35, noise: 0.35 })],
			range: [45.5, 55],
			ticks: [46, 48, 50, 52, 54],
			marks: [
				{ type: 'line', tone: 'entry', price: 52.2, from: 15, to: 22, label: 'in', step: 1 },
				{ type: 'line', tone: 'stop', price: 51, from: 15, to: 22, label: 'stop', labelAt: 'below', step: 1 },
				{ type: 'box', tone: 'risk', from: 16, to: 22, p1: 52.2, p2: 51, label: 'plan', step: 1 },
				{ type: 'ring', at: 22, price: 47.6, step: 2 },
				{ type: 'zone', low: 47.8, high: 51, from: 21, to: 32, label: 'jump', step: 2 },
			],
			steps: [{ until: 21, text: 's1' }, { until: 22, text: 's2' }, { until: 32, text: 's3' }],
		},
	},
];
