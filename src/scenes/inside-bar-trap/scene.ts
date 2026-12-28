import { series, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: series(50, [[49.2,.2,.3], [48.3,.2,.3], [47.4,.2,.3], [48.4,.2,.2], [49.4,.3,.2], [50.6,.6,.2], [50.1,.2,.2], [50.5,.9,.3], [49.2,.2,.3], [48.1,.2,.3], [47,.2,.3], [46.2,.2,.3]]),
			range: [45, 53],
			ticks: [46, 48, 50, 52],
			marks: [
				{ type: 'zone', low: 50.6, high: 51.4, from: 0, to: 11, label: 'zone', step: 1 },
				{ type: 'ring', at: 6, price: 50.35, step: 1 },
				{ type: 'note', at: 7, price: 51.5, label: 'trap', place: 'above', step: 2 },
				{ type: 'line', tone: 'level', price: 49, from: 5, to: 11, label: 'low', labelAt: 'below', step: 3 },
			],
			steps: [{ until: 6, text: 's1' }, { until: 7, text: 's2' }, { until: 11, text: 's3' }],
		},
	},
];
