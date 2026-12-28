import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(103, [[9, 107.2], [7, 104.4], [4, 105.3], [8, 110.4], [4, 109.2]], { seed: 6, wick: 0.35, noise: 0.5 }),
			range: [101.5, 112],
			ticks: [102, 104, 106, 108, 110, 112],
			marks: [
				{ type: 'zone', low: 103.7, high: 104.6, label: 'zone', step: 1 },
				{ type: 'line', tone: 'entry', price: 105.3, from: 19, label: 'entry', step: 2 },
				{ type: 'line', tone: 'stop', price: 103.3, from: 19, label: 'stop', step: 3 },
				{ type: 'line', tone: 'target', price: 109.3, from: 19, label: 'target', step: 4 },
				{ type: 'box', tone: 'risk', from: 19, to: 31, p1: 105.3, p2: 103.3, label: 'risk', step: 3 },
				{ type: 'box', tone: 'reward', from: 19, to: 31, p1: 105.3, p2: 109.3, label: 'reward', step: 4 },
			],
			steps: [{ until: 17, text: 's1' }, { until: 19, text: 's2' }, { until: 21, text: 's3' }, { until: 24, text: 's4' }, { until: 32, text: 's5' }],
		},
	},
];
