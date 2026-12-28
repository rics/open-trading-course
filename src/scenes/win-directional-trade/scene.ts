import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(166.6, [[8, 168.0], [6, 167.35]], { seed: 18, wick: 0.22, noise: 0.35 }), { o: 167.35, h: 167.75, l: 167.25, c: 167.7 }, ...walk(167.7, [[4, 168.2], [3, 167.95], [6, 168.9], [2, 168.75]], { seed: 21, wick: 0.2, noise: 0.35 })],
			range: [166.2, 169.4],
			ticks: [166, 167, 168, 169],
			marks: [
				{ type: 'line', tone: 'level', price: 167.3, from: 3, label: 'lvl', step: 1 },
				{ type: 'line', tone: 'entry', price: 167.75, from: 14, label: 'entry', labelAt: 'above', step: 2 },
				{ type: 'line', tone: 'stop', price: 167.2, from: 14, label: 'stop', labelAt: 'below', step: 3 },
				{ type: 'box', tone: 'risk', from: 15, to: 29, p1: 167.75, p2: 167.2, step: 3 },
				{ type: 'line', tone: 'target', price: 168.85, from: 14, label: 'target', labelAt: 'above', step: 3 },
				{ type: 'box', tone: 'reward', from: 15, to: 29, p1: 167.75, p2: 168.85, step: 3 },
			],
			steps: [{ until: 13, text: 's1' }, { until: 15, text: 's2' }, { until: 15, text: 's3' }, { until: 22, text: 's4' }, { until: 29, text: 's5' }],
		},
	},
];
