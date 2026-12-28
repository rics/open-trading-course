import { series, type CandleScene } from '../../lib/chart';

const calm = series(50, [[50.3], [50.1], [50.5], [50.4], [50.8], [50.6], [50.9], [51.2], [51.0], [51.3], [51.6], [51.4], [51.8], [52.0]].map(([c]) => [c, 0.15, 0.15] as [number, number, number]));
const wild = series(50, [
	[51.4, 0.5, 0.4], [49.6, 0.4, 0.6], [51.8, 0.7, 0.3], [50.2, 0.3, 0.9], [48.7, 0.5, 0.5], [50.9, 0.4, 0.8], [52.6, 0.8, 0.3],
	[50.7, 0.4, 0.5], [52.9, 0.6, 0.7], [51.1, 0.3, 0.6], [49.9, 0.9, 0.4], [52.3, 0.5, 0.5], [53.4, 0.7, 0.4], [52.0, 0.4, 0.6],
]);
const view = (candles: typeof calm, p: string): CandleScene => ({
	kind: 'candles',
	candles,
	range: [47, 55],
	ticks: [48, 50, 52, 54],
	marks: [
		{ type: 'ring', at: 0, price: 50, step: 1 },
		{ type: 'line', tone: 'stop', price: 49, label: 'stop', labelAt: 'below', step: 3 },
	],
	steps: [{ until: 5, text: `${p}1` }, { until: 13, text: `${p}2` }, { until: 13, text: `${p}3` }],
});
export const views: { id: string; scene: CandleScene }[] = [
	{ id: 'calm', scene: view(calm, 'c') },
	{ id: 'wild', scene: view(wild, 'w') },
];
