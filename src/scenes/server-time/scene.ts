import { walk, type CandleScene } from '../../lib/chart';

const week = walk(1.1, [[5, 1.106], [5, 1.103], [5, 1.111]], { seed: 6, wick: 0.0012, noise: 0.5 });
/** A Sunday candle holds one or two quiet hours before Asia opens. */
const sunday = (at: number) => ({ o: week[at].o, h: week[at].o + 0.0006, l: week[at].o - 0.0004, c: week[at].o + 0.0002 });
const withSundays = week.flatMap((k, i) => (i % 5 === 0 ? [sunday(i), k] : [k]));
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'ny',
		scene: {
			kind: 'candles',
			candles: week,
			range: [1.096, 1.115],
			ticks: [1.1, 1.104, 1.108, 1.112],
			marks: [

			],
			steps: [{ until: 14, text: 'a1' }],
		},
	},
	{
		id: 'gmt',
		scene: {
			kind: 'candles',
			candles: withSundays,
			range: [1.096, 1.115],
			ticks: [1.1, 1.104, 1.108, 1.112],
			marks: [
				{ type: 'note', at: 6, price: 1.1072, label: 'sun', place: 'above', step: 1 },
				{ type: 'ring', at: 6, price: 1.106, step: 1 },
				{ type: 'note', at: 12, price: 1.1045, label: 'sun', place: 'above', step: 1 },
				{ type: 'ring', at: 12, price: 1.103, step: 1 },
			],
			steps: [{ until: 17, text: 'b1' }],
		},
	},
];
