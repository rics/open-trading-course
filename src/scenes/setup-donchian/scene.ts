import { series, walk, type CandleScene } from '../../lib/chart';

import { highest, lowest } from '../../lib/indicators';

const hole = (v: number) => (Number.isNaN(v) ? null : v);
const good = walk(50, [[5, 52], [5, 49], [5, 51.8], [5, 49.2], [4, 51.3], [2, 51.8], [6, 55.5], [4, 54.2], [9, 60], [8, 55]], { seed: 4, wick: 0.35, noise: 0.45 });
const bad = [...walk(50, [[5, 52], [5, 49], [5, 51.8], [5, 49.2], [4, 51.3], [2, 51.8]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(51.8, [[52.8], [52.5], [53.0], [52.2], [51.6], [51.9], [50.7], [49.6]])];
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: good,
			range: [47.6, 62],
			overlays: [{ values: [NaN, ...highest(good.map((k) => k.h), 20)].slice(0, -1).map(hole), label: 'top', tone: 'entry' }, { values: [NaN, ...lowest(good.map((k) => k.l), 10)].slice(0, -1).map(hole), label: 'low', tone: 'down' }],
			ticks: [48, 51, 54, 57, 60],
			marks: [
				{ type: 'line', tone: 'entry', price: 52.3, from: 25, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 49.9, from: 25, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 26, to: 52, p1: 52.3, p2: 49.9, step: 4 },
				{ type: 'box', tone: 'reward', from: 26, to: 50, p1: 52.3, p2: 56.2, step: 5 },
				{ type: 'note', at: 50, price: 57.4, label: 'exit', place: 'above', step: 5 },
			],
			steps: [{ until: 24, text: 's1' }, { until: 25, text: 's2' }, { until: 26, text: 's3' }, { until: 26, text: 's4' }, { until: 52, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: bad,
			range: [47.6, 62],
			overlays: [{ values: [NaN, ...highest(bad.map((k) => k.h), 20)].slice(0, -1).map(hole), label: 'top', tone: 'entry' }, { values: [NaN, ...lowest(bad.map((k) => k.l), 10)].slice(0, -1).map(hole), label: 'low', tone: 'down' }],
			ticks: [48, 51, 54, 57, 60],
			marks: [
				{ type: 'line', tone: 'entry', price: 52.3, from: 25, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 49.9, from: 25, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 26, to: 33, p1: 52.3, p2: 49.9, step: 4 },
			],
			steps: [{ until: 24, text: 's1' }, { until: 25, text: 's2' }, { until: 26, text: 's3' }, { until: 26, text: 's4' }, { until: 33, text: 'b5' }],
		},
	},
];
