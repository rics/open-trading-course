import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'holder',
		scene: {
			kind: 'candles',
			candles: walk(54, [[6, 56.2], [8, 52.6], [5, 54], [9, 50.2], [6, 51.8], [8, 48.8]], { seed: 102, wick: 0.4, noise: 0.4 }),
			range: [47, 58],
			ticks: [48, 50, 52, 54, 56],
			marks: [
				{ type: 'line', tone: 'entry', price: 56, from: 5, to: 41, label: 'in', step: 1 },
				{ type: 'note', at: 41, price: 48.4, label: 'wait', place: 'below', step: 3 },
			],
			steps: [{ until: 5, text: 'holder1' }, { until: 27, text: 'holder2' }, { until: 41, text: 'holder3' }],
		},
	},
	{
		id: 'free',
		scene: {
			kind: 'candles',
			candles: walk(54, [[6, 56.2], [8, 52.6], [5, 54], [9, 50.2], [6, 51.8], [8, 48.8]], { seed: 102, wick: 0.4, noise: 0.4 }),
			range: [47, 58],
			ticks: [48, 50, 52, 54, 56],
			marks: [
				{ type: 'trend', tone: 'level', from: [5, 56.8], to: [33, 52], label: 'down', step: 2 },
			],
			steps: [{ until: 5, text: 'free1' }, { until: 27, text: 'free2' }, { until: 41, text: 'free3' }],
		},
	},
];
