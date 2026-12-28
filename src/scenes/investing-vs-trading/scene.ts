import { series, type CandleScene } from '../../lib/chart';

const candles = series(20, [
	[20.8], [21.6], [21.1], [22.4], [23.5], [22.9], [21.8], [21.2], [22.3], [23.8], [25.0], [24.4],
	[23.1], [22.5], [23.7], [25.2], [26.6], [26.0], [27.1], [25.9], [24.6], [25.4], [26.9], [28.3],
]);
const base = { kind: 'candles' as const, candles, range: [18, 30] as [number, number], ticks: [20, 23, 26, 29] };
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'invest',
		scene: {
			...base,
			marks: [
				{ type: 'note', at: 0, price: 19.9, label: 'buy', place: 'below', step: 1 },
				{ type: 'box', tone: 'reward', from: 0, to: 23, p1: 20.5, p2: 28.3, step: 3 },
			],
			steps: [{ until: 0, text: 'i1' }, { until: 13, text: 'i2' }, { until: 23, text: 'i3' }],
		},
	},
	{
		id: 'trade',
		scene: {
			...base,
			marks: [
				{ type: 'box', tone: 'reward', from: 2, to: 4, p1: 21.1, p2: 23.5, label: 'win', step: 1 },
				{ type: 'box', tone: 'risk', from: 10, to: 12, p1: 25, p2: 23.1, label: 'loss', step: 2 },
				{ type: 'box', tone: 'reward', from: 14, to: 16, p1: 23.7, p2: 26.6, label: 'win', step: 3 },
				{ type: 'box', tone: 'risk', from: 18, to: 20, p1: 27.1, p2: 24.6, label: 'loss', step: 3 },
			],
			steps: [{ until: 5, text: 't1' }, { until: 13, text: 't2' }, { until: 23, text: 't3' }],
		},
	},
];
