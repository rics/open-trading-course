import { aggregate, walk, type CandleScene } from '../../lib/chart';

const base = [...walk(50, [[24, 62], [24, 53], [24, 61]], { seed: 9, wick: 0.4, noise: 0.5 })];
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'small',
		scene: {
			kind: 'candles',
			candles: base.slice(-24),
			range: [51.5, 63],
			ticks: [52, 54, 56, 58, 60, 62],
			marks: [
				{ type: 'note', at: 20, price: 61.6, label: 'buy', place: 'above', step: 2 },
			],
			steps: [{ until: 12, text: 'a1' }, { until: 23, text: 'a2' }],
		},
	},
	{
		id: 'large',
		scene: {
			kind: 'candles',
			candles: aggregate(base, 4),
			range: [48.5, 65],
			ticks: [50, 53, 56, 59, 62],
			marks: [
				{ type: 'zone', low: 61.2, high: 62.8, from: 4, label: 'wall', step: 1 },
				{ type: 'box', tone: 'reward', from: 14, to: 17, p1: 61, p2: 61.8, step: 2 },
				{ type: 'box', tone: 'risk', from: 14, to: 17, p1: 61, p2: 58, label: 'room', step: 2 },
			],
			steps: [{ until: 17, text: 'b1' }, { until: 17, text: 'b2' }],
		},
	},
];
