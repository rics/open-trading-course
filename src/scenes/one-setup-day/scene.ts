import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(50, [[7, 51], [7, 50.1], [7, 51.1], [8, 50.2], [6, 51], [6, 50.05], [7, 51.6], [4, 51.1], [12, 53.8]], { seed: 103, wick: 0.3, noise: 0.35 }),
			range: [49.2, 54.6],
			ticks: [50, 51, 52, 53, 54],
			marks: [
				{ type: 'zone', low: 50.8, high: 51.25, label: 'edge', step: 1 },
				{ type: 'zone', low: 49.8, high: 50.15, label: 'floor', step: 1 },
				{ type: 'note', at: 24, price: 50.4, label: 'middle', place: 'below', step: 2 },
				{ type: 'ring', at: 50, price: 51.1, step: 3 },
				{ type: 'box', tone: 'risk', from: 51, to: 63, p1: 51.2, p2: 50.4, label: 'risk', step: 4 },
				{ type: 'box', tone: 'reward', from: 51, to: 63, p1: 51.2, p2: 53.6, label: 'reward', step: 4 },
			],
			steps: [{ until: 20, text: 's1' }, { until: 38, text: 's2' }, { until: 50, text: 's3' }, { until: 63, text: 's4' }],
		},
	},
];
