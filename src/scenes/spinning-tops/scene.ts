import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[6, 56]], { seed: 4, wick: 0.35, noise: 0.4 }), ...series(56, [[57.4, .2, .2], [57.2, .8, .7], [57.5, .9, .8], [57.1, .7, .9], [57.4, .8, .7], [56.0, .2, .3], [54.8], [53.9]])],
			range: [48.6, 59.6],
			ticks: [50, 52, 54, 56, 58],
			marks: [
				{ type: 'zone', low: 56.1, high: 58.4, from: 7, to: 10, label: 'pause', labelAt: 'above', step: 2 },
			],
			steps: [{ until: 6, text: 's1' }, { until: 10, text: 's2' }, { until: 13, text: 's3' }],
		},
	},
];
