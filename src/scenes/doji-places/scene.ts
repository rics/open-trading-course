import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(20, [[5, 24], [1, 24.02], [4, 28]], { seed: 3, wick: 0.35, noise: 0.4 }), ...series(28, [[28.6, .3, .3], [28.62, .6, .7], [27.6], [26.4], [26.9], [25.4]])],
			range: [18.8, 30.4],
			ticks: [20, 22, 24, 26, 28],
			marks: [
				{ type: 'ring', at: 5, price: 24.0, step: 1, hide: 2 },
				{ type: 'note', at: 11, price: 29.4, label: 'top', place: 'above', step: 2 },
			],
			steps: [{ until: 5, text: 's1' }, { until: 9, text: 's2' }, { until: 11, text: 's3' }, { until: 15, text: 's4' }],
		},
	},
];
