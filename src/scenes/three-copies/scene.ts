import { closes, walk, type CandleScene } from '../../lib/chart';

const price = walk(60, [[8, 66], [6, 61.4], [7, 67.4], [6, 62.4], [7, 68]], { seed: 5, wick: 0.4, noise: 0.45 });
const c = closes(price);
const N = 7;
const from = (f: (i: number) => number) => c.map((_, i) => (i < N ? null : f(i)));
/** Three classic calculations on the same prices, all from 0 to 100. */
const rsi = from((i) => {
	const moves = Array.from({ length: N }, (_, k) => c[i - k] - c[i - k - 1]);
	const up = moves.reduce((a, m) => a + Math.max(m, 0), 0);
	return (100 * up) / moves.reduce((a, m) => a + Math.abs(m), 0);
});
const stochastic = from((i) => {
	const w = price.slice(i - N, i + 1);
	const [low, high] = [Math.min(...w.map((k) => k.l)), Math.max(...w.map((k) => k.h))];
	return (100 * (c[i] - low)) / (high - low);
});
const momentum = from((i) => Math.max(0, Math.min(100, 50 + (c[i] - c[i - N]) * 9)));
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: price,
			range: [58.6, 69.4],
			panel: { min: 0, max: 100, label: 'osc', levels: [30, 70], lines: [{ values: rsi, tone: 'entry' }, { values: stochastic, tone: 'down' }, { values: momentum, tone: 'level' }] },
			ticks: [60, 63, 66, 69],
			marks: [

			],
			steps: [{ until: 14, text: 's1' }, { until: 26, text: 's2' }, { until: 33, text: 's3' }],
		},
	},
];
