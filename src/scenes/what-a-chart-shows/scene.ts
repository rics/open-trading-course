import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: walk(60, [[7, 66], [5, 62.5], [6, 68], [5, 63]], { seed: 3 }),
			range: [60, 69.5],
			ticks: [60, 62, 64, 66, 68],
			marks: [
				{ type: 'ring', at: 6, price: 66, step: 2, hide: 3 },
				{ type: 'ring', at: 17, price: 68, step: 2, hide: 3 },
				{ type: 'zone', low: 62, high: 63, from: 8, label: 'zone', step: 3 },
				{ type: 'note', at: 22, price: 62.8, label: 'now', place: 'below', step: 4 },
			],
			steps: [{ until: 6, text: 's1' }, { until: 17, text: 's2' }, { until: 22, text: 's3' }, { until: 22, text: 's4' }],
		},
	},
];
