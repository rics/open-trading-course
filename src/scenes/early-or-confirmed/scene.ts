import { series, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'early',
		scene: {
			kind: 'candles',
			candles: series(50, [[51.2,.3,.2], [52.5,.3,.2], [53.8,.3,.2], [55,.4,.2], [54,.2,.3], [53,.2,.3], [52.2,.2,.3], [52.5,.2,.5], [53.3,.2,.2], [54.2,.3,.2], [55.4,.3,.2], [56.4,.3,.2]]),
			range: [49, 58.5],
			ticks: [50, 52, 54, 56, 58],
			marks: [
				{ type: 'zone', low: 51.4, high: 52.2, from: 1, to: 11, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'box', tone: 'reward', from: 6, to: 11, p1: 52.2, p2: 56.2, step: 1 },
				{ type: 'box', tone: 'risk', from: 6, to: 11, p1: 52.2, p2: 51, step: 1 },
			],
			steps: [{ until: 6, text: 'a0' }, { until: 11, text: 'a1' }],
		},
	},
	{
		id: 'late',
		scene: {
			kind: 'candles',
			candles: series(50, [[51.2,.3,.2], [52.5,.3,.2], [53.8,.3,.2], [55,.4,.2], [54,.2,.3], [53,.2,.3], [52.2,.2,.3], [52.5,.2,.5], [53.3,.2,.2], [54.2,.3,.2], [55.4,.3,.2], [56.4,.3,.2]]),
			range: [49, 58.5],
			ticks: [50, 52, 54, 56, 58],
			marks: [
				{ type: 'zone', low: 51.4, high: 52.2, from: 1, to: 11, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'box', tone: 'reward', from: 9, to: 11, p1: 53.6, p2: 56.2, step: 2 },
				{ type: 'box', tone: 'risk', from: 9, to: 11, p1: 53.6, p2: 51, step: 2 },
			],
			steps: [{ until: 8, text: 'c0' }, { until: 11, text: 'c1' }],
		},
	},
];
