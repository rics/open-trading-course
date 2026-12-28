import { series, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'stop',
		scene: {
			kind: 'candles',
			candles: [...series(52.6, [[53.1], [52.8], [53.4], [53.0], [52.4], [52.0], [51.4]]), ...series(48.9, [[48.4], [48.8, 0.2], [47.9], [47.2], [46.8], [46.1]])],
			range: [43.6, 54.4],
			ticks: [44, 46, 48, 50, 52, 54],
			marks: [
				{ type: 'line', tone: 'stop', price: 50.8, from: 0, label: 'trig', labelAt: 'above', step: 1 },
				{ type: 'ring', at: 7, price: 48.9, step: 2 },
				{ type: 'note', at: 7, price: 48.9, label: 'fill', place: 'above', step: 3 },
			],
			steps: [{ until: 6, text: 'a1' }, { until: 7, text: 'a2' }, { until: 9, text: 'a3' }],
		},
	},
	{
		id: 'limit',
		scene: {
			kind: 'candles',
			candles: [...series(52.6, [[53.1], [52.8], [53.4], [53.0], [52.4], [52.0], [51.4]]), ...series(48.9, [[48.4], [48.8, 0.2], [47.9], [47.2], [46.8], [46.1]])],
			range: [43.6, 54.4],
			ticks: [44, 46, 48, 50, 52, 54],
			marks: [
				{ type: 'line', tone: 'stop', price: 50.8, from: 0, label: 'trig', labelAt: 'above', step: 1 },
				{ type: 'line', tone: 'level', price: 50.2, from: 0, label: 'limit', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 7, price: 48.9, step: 2 },
				{ type: 'note', at: 12, price: 45.9, label: 'open', place: 'below', step: 3 },
			],
			steps: [{ until: 6, text: 'b1' }, { until: 7, text: 'b2' }, { until: 12, text: 'b3' }],
		},
	},
];
