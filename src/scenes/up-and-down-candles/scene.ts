import { series, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'basic',
		scene: {
			kind: 'candles',
			candles: series(20, [[21.2, 0.3, 0.3], [20.4, 0.3, 0.3]]),
			range: [18.6, 22.4],
			ticks: [19, 20, 21, 22],
			marks: [
				{ type: 'note', at: 0, price: 21.5, label: 'up', place: 'above', step: 1 },
				{ type: 'note', at: 1, price: 20.1, label: 'down', place: 'below', step: 2 },
			],
			steps: [{ until: 0, text: 'a1' }, { until: 1, text: 'a2' }],
		},
	},
	{
		id: 'trap',
		scene: {
			kind: 'candles',
			candles: [...series(22, [[21.6], [21.9]]), ...series(19.6, [[20.6]])],
			range: [18.6, 22.8],
			ticks: [19, 20, 21, 22],
			marks: [
				{ type: 'line', tone: 'level', price: 21.9, from: 1, label: 'prev', step: 1 },
				{ type: 'note', at: 2, price: 20.85, label: 'trap', place: 'above', step: 2 },
			],
			steps: [{ until: 1, text: 'b1' }, { until: 2, text: 'b2' }],
		},
	},
];
