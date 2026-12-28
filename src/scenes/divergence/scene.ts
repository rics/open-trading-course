import { closes, walk, type CandleScene } from '../../lib/chart';

import { rsi } from '../../lib/indicators';

/** Twenty hidden candles give the RSI its history. */
const chart = (last: [number, number][]) => {
	const all = walk(50, [[10, 52], [10, 50], [10, 58], [6, 54.6], [14, 59.6], ...last], { seed: 8, wick: 0.35, noise: 0.4 });
	return { candles: all.slice(20), line: rsi(closes(all), 14).slice(20) };
};
const [turned, kept] = [chart([[12, 53]]), chart([[4, 58], [12, 65]])];
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'turned',
		scene: {
			kind: 'candles',
			candles: turned.candles,
			range: [48.8, 66],
			panel: { min: 0, max: 100, label: 'rsi', levels: [30, 70], lines: [{ values: turned.line, tone: 'entry' }] },
			ticks: [50, 54, 58, 62],
			marks: [
				{ type: 'trend', tone: 'stop', from: [9, 58.35], to: [29, 59.95], label: 'price', step: 2 },
				{ type: 'note', at: 29, price: 61, label: 'weak', place: 'above', step: 2 },
			],
			steps: [{ until: 9, text: 's1' }, { until: 29, text: 's2' }, { until: 41, text: 'a3' }],
		},
	},
	{
		id: 'kept',
		scene: {
			kind: 'candles',
			candles: kept.candles,
			range: [48.8, 67],
			panel: { min: 0, max: 100, label: 'rsi', levels: [30, 70], lines: [{ values: kept.line, tone: 'entry' }] },
			ticks: [50, 54, 58, 62, 66],
			marks: [
				{ type: 'trend', tone: 'stop', from: [9, 58.35], to: [29, 59.95], label: 'price', step: 1 },
			],
			steps: [{ until: 29, text: 'b1' }, { until: 45, text: 'b2' }],
		},
	},
];
