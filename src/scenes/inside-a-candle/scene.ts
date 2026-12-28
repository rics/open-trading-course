import { aggregate, walk, type CandleScene } from '../../lib/chart';

const minutes = walk(50, [[4, 48.6], [5, 52.4], [3, 51.6]], { seed: 2, wick: 0.15 });
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'path',
		scene: {
			kind: 'candles',
			candles: minutes,
			range: [47.8, 53.2],
			ticks: [48, 49, 50, 51, 52, 53],
			marks: [
				{ type: 'line', tone: 'level', price: 50, label: 'o', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'level', price: 48.45, label: 'l', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'level', price: 52.55, label: 'h', step: 3 },
				{ type: 'line', tone: 'level', price: 51.6, label: 'c', labelAt: 'below', step: 4 },
			],
			steps: [{ until: 0, text: 'p1' }, { until: 3, text: 'p2' }, { until: 8, text: 'p3' }, { until: 11, text: 'p4' }],
		},
	},
	{
		id: 'whole',
		scene: {
			kind: 'candles',
			candles: aggregate(minutes, 12),
			range: [47.8, 53.2],
			ticks: [48, 49, 50, 51, 52, 53],
			marks: [
				{ type: 'line', tone: 'level', price: 50, label: 'o', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'level', price: 52.55, label: 'h', step: 1 },
				{ type: 'line', tone: 'level', price: 48.45, label: 'l', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'level', price: 51.6, label: 'c', step: 1 },
			],
			steps: [{ until: 0, text: 'w1' }],
		},
	},
];
