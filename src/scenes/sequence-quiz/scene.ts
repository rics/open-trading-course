import { series, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'a',
		scene: {
			kind: 'candles',
			candles: [...series(21, [[22.0, .2, .2], [22.9, .2, .2], [22.6, .2, .3], [23.9, .2, .2], [24.8, .2, .2], [24.5, .2, .2], [25.8, .2, .2], [26.9, .2, .2], [27.6], [27.3], [28.4]])],
			range: [19, 31],
			ticks: [20, 22, 24, 26, 28, 30],
			marks: [

			],
			steps: [{ until: 7, text: 'q' }, { until: 10, text: 'q' }],
		},
	},
	{
		id: 'b',
		scene: {
			kind: 'candles',
			candles: [...series(21, [[23.0, .2, .2], [24.8, .2, .2], [26.3, .3, .2], [27.3, .5, .2], [27.9, .8, .2], [28.1, 1.1, .3], [27.4], [26.4], [25.6]])],
			range: [19, 31],
			ticks: [20, 22, 24, 26, 28, 30],
			marks: [

			],
			steps: [{ until: 5, text: 'q' }, { until: 8, text: 'q' }],
		},
	},
	{
		id: 'c',
		scene: {
			kind: 'candles',
			candles: [...series(25, [[25.8, .7, .6], [25.1, .6, .7], [25.7, .8, .6], [25.2, .6, .8], [25.9, .7, .6], [25.3, .8, .7], [25.6, .6, .7], [25.0, .7, .6], [25.6], [25.2], [25.7]])],
			range: [19, 31],
			ticks: [20, 22, 24, 26, 28, 30],
			marks: [

			],
			steps: [{ until: 7, text: 'q' }, { until: 10, text: 'q' }],
		},
	},
	{
		id: 'd',
		scene: {
			kind: 'candles',
			candles: [...series(29, [[28.0, .2, .2], [28.4, .3, .2], [26.9, .2, .2], [27.2, .2, .2], [25.8, .2, .2], [26.0, .3, .2], [24.5, .2, .2], [23.4, .2, .2], [23.8], [22.6], [21.9]])],
			range: [19, 31],
			ticks: [20, 22, 24, 26, 28, 30],
			marks: [

			],
			steps: [{ until: 7, text: 'q' }, { until: 10, text: 'q' }],
		},
	},
];
/** Right option of each chart, from 0. */
export const answers = { a: 0, b: 2, c: 3, d: 1 };
