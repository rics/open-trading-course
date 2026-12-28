import { aggregate, walk, type CandleScene } from '../../lib/chart';

const minor = walk(50, [[20, 58], [12, 54], [20, 63], [6, 60.2], [4, 61.6], [6, 58.6]], { seed: 9, wick: 0.4 });
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'small',
		scene: {
			kind: 'candles',
			candles: minor.slice(44),
			range: [56, 65],
			ticks: [58, 60, 62, 64],
			marks: [
				{ type: 'trend', tone: 'stop', from: [7, 63.4], to: [23, 59.8], label: 'fall', step: 2 },
			],
			steps: [{ until: 9, text: 'a1' }, { until: 23, text: 'a2' }],
		},
	},
	{
		id: 'large',
		scene: {
			kind: 'candles',
			candles: aggregate(minor, 4),
			range: [48, 65],
			ticks: [50, 54, 58, 62],
			marks: [
				{ type: 'note', at: 4, price: 58.4, label: 'h1', place: 'above', step: 1 },
				{ type: 'note', at: 7, price: 53.6, label: 'l1', place: 'below', step: 1 },
				{ type: 'note', at: 12, price: 63.4, label: 'h2', place: 'above', step: 1 },
				{ type: 'zone', low: 57.6, high: 58.8, from: 4, label: 'zone', labelAt: 'below', step: 2 },
			],
			steps: [{ until: 12, text: 'b1' }, { until: 16, text: 'b2' }],
		},
	},
];
