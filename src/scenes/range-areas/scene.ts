import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'edge',
		scene: {
			kind: 'candles',
			candles: [...walk(44, [[5, 48], [5, 44.2], [6, 47.8], [6, 44.1], [4, 46]], { seed: 6, wick: 0.35 }), ...walk(46, [[4, 44.4], [6, 47.2]], { seed: 3, wick: 0.3 })],
			range: [41.4, 50.6],
			ticks: [42, 44, 46, 48, 50],
			marks: [
				{ type: 'zone', low: 47.4, high: 48.4, from: 3, label: 'top', labelAt: 'above', step: 1 },
				{ type: 'zone', low: 43.7, high: 44.7, from: 3, label: 'bottom', labelAt: 'below', step: 1 },
				{ type: 'box', tone: 'risk', from: 30, to: 35, p1: 44.8, p2: 43.4, label: 'r1', step: 2 },
				{ type: 'box', tone: 'reward', from: 30, to: 35, p1: 44.8, p2: 47.2, label: 'g1', step: 2 },
			],
			steps: [{ until: 25, text: 'a1' }, { until: 30, text: 'a2' }, { until: 35, text: 'a3' }],
		},
	},
	{
		id: 'middle',
		scene: {
			kind: 'candles',
			candles: [...walk(44, [[5, 48], [5, 44.2], [6, 47.8], [6, 44.1], [4, 46]], { seed: 6, wick: 0.35 }), ...walk(46, [[3, 46.8], [4, 45.2], [3, 46.1]], { seed: 4, wick: 0.3 })],
			range: [41.4, 50.6],
			ticks: [42, 44, 46, 48, 50],
			marks: [
				{ type: 'zone', low: 47.4, high: 48.4, from: 3, label: 'top', labelAt: 'above', step: 1 },
				{ type: 'zone', low: 43.7, high: 44.7, from: 3, label: 'bottom', labelAt: 'below', step: 1 },
				{ type: 'box', tone: 'risk', from: 25, to: 35, p1: 46, p2: 43.4, label: 'r2', step: 2 },
				{ type: 'box', tone: 'reward', from: 25, to: 35, p1: 46, p2: 47.2, label: 'g2', step: 2 },
			],
			steps: [{ until: 25, text: 'b1' }, { until: 25, text: 'b2' }, { until: 35, text: 'b3' }],
		},
	},
];
