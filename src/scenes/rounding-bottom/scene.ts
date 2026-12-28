import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'ok',
		scene: {
			kind: 'candles',
			candles: walk(60, [[6, 55.4], [6, 52.4], [8, 50.6], [8, 50.7], [7, 52.6], [6, 56], [5, 61.2], [9, 65]], { seed: 56, wick: 0.4, noise: 0.35 }),
			range: [48.5, 67],
			ticks: [50, 54, 58, 62, 66],
			marks: [
				{ type: 'note', at: 23, price: 49.6, label: 'base', place: 'below', step: 1 },
				{ type: 'line', tone: 'entry', price: 60, from: 0, to: 54, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 55.4, from: 8, to: 54, label: 'stop', labelAt: 'below', step: 2 },
			],
			steps: [{ until: 40, text: 's1' }, { until: 45, text: 's2' }, { until: 54, text: 'e.ok' }],
		},
	},
	{
		id: 'fail',
		scene: {
			kind: 'candles',
			candles: walk(60, [[6, 55.4], [6, 52.4], [8, 50.6], [8, 50.7], [7, 52.6], [6, 56], [5, 61.2], [9, 53]], { seed: 56, wick: 0.4, noise: 0.35 }),
			range: [48.5, 67],
			ticks: [50, 54, 58, 62, 66],
			marks: [
				{ type: 'note', at: 23, price: 49.6, label: 'base', place: 'below', step: 1 },
				{ type: 'line', tone: 'entry', price: 60, from: 0, to: 54, label: 'line', step: 2 },
				{ type: 'line', tone: 'stop', price: 55.4, from: 8, to: 54, label: 'stop', labelAt: 'below', step: 2 },
			],
			steps: [{ until: 40, text: 's1' }, { until: 45, text: 's2' }, { until: 54, text: 'e.fail' }],
		},
	},
];
