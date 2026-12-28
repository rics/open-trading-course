import { series, type CandleScene, type Mark } from '../../lib/chart';

/** The price opens below the stop on candle 8: the gap that separates the two accounts. */
const before = series(100.6, [[101.2], [100.7], [101.5], [102.1, 0.2], [101.8], [102.4, 0.3], [101.6], [100.9, 0.2, 0.3]]);
const after = series(98.6, [[98.1, 0.3, 0.3], [98.9], [98.4], [97.9]]);
const candles = [...before, ...after];
const scene = (exit: number, prefix: string): CandleScene => {
	const marks: Mark[] = [
		{ type: 'line', tone: 'entry', price: 102, from: 3, label: 'entry', step: 1 },
		{ type: 'line', tone: 'stop', price: 100, from: 3, label: 'stop', labelAt: 'below', step: 1 },
		{ type: 'box', tone: 'risk', from: 3, to: 8, p1: 102, p2: exit, step: 3 },
		{ type: 'ring', at: 8, price: exit, step: 3 },
	];
	return {
		kind: 'candles',
		candles,
		range: [96.6, 103.8],
		ticks: [97, 99, 101, 103],
		marks,
		steps: [{ until: 7, text: 's1' }, { until: 8, text: 's2' }, { until: 11, text: `${prefix}3` }],
	};
};
export const views: { id: string; scene: CandleScene }[] = [
	{ id: 'demo', scene: scene(100, 'd') },
	{ id: 'real', scene: scene(98.6, 'r') },
];
