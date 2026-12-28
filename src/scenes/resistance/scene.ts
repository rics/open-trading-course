import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(62, [[6, 68], [5, 64.6], [6, 67.7], [5, 65], [5, 68.1], [4, 66.4], [5, 71]], { seed: 4, wick: 0.4, noise: 0.5 }),
			range: [60.4, 72.6],
			ticks: [62, 64, 66, 68, 70],
			marks: [
				{ type: 'ring', at: 5, price: 68.4, step: 1 },
				{ type: 'zone', low: 67.6, high: 68.6, from: 5, label: 'zone', labelAt: 'above', step: 2 },
				{ type: 'ring', at: 16, price: 68.1, step: 2 },
				{ type: 'ring', at: 26, price: 68.5, step: 3 },
				{ type: 'note', at: 35, price: 71.4, label: 'broke', place: 'above', step: 4 },
			],
			steps: [{ until: 10, text: 's1' }, { until: 21, text: 's2' }, { until: 30, text: 's3' }, { until: 35, text: 's4' }],
		},
	},
];
