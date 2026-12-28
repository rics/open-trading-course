import { walk, type CandleScene } from '../../lib/chart';

const rows = walk(1.103, [[5, 1.1042], [6, 1.1026], [8, 1.1046], [5, 1.1052]], { seed: 9, wick: 0.0004, noise: 0.45 });
const spiked = rows.map((k, i) => (i === 13 ? { ...k, l: 1.0998 } : k));
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'others',
		scene: {
			kind: 'candles',
			candles: rows,
			range: [1.099, 1.106],
			ticks: [1.1, 1.102, 1.104],
			marks: [
				{ type: 'line', tone: 'stop', price: 1.1008, label: 'stop', step: 1 },
			],
			steps: [{ until: 12, text: 'a1' }, { until: 23, text: 'a2' }],
		},
	},
	{
		id: 'yours',
		scene: {
			kind: 'candles',
			candles: spiked,
			range: [1.099, 1.106],
			ticks: [1.1, 1.102, 1.104],
			marks: [
				{ type: 'line', tone: 'stop', price: 1.1008, label: 'stop', step: 1 },
				{ type: 'ring', at: 13, price: 1.0998, step: 2 },
				{ type: 'note', at: 13, price: 1.0998, label: 'spike', place: 'right', step: 2 },
			],
			steps: [{ until: 12, text: 'b1' }, { until: 13, text: 'b2' }, { until: 23, text: 'b3' }],
		},
	},
];
