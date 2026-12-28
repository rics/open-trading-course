import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'gain',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[5, 54], [4, 51.4]], { seed: 4, wick: 0.3, noise: 0.5 }), ...series(51.4, [[52.4, 0.2, 0.4], [53.3], [52.9], [54.2], [55.1], [54.8], [56.2], [57.4], [58.2]])],
			range: [46, 60],
			ticks: [48, 51, 54, 57],
			marks: [
				{ type: 'line', tone: 'entry', price: 52.0, from: 9, label: 'entry', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'stop', price: 50.4, from: 9, label: 'stop', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'target', price: 57.2, from: 9, label: 'target', labelAt: 'above', step: 1 },
				{ type: 'note', at: 11, price: 52.7, label: 'cut', place: 'below', step: 2 },
			],
			steps: [{ until: 9, text: 'a1' }, { until: 11, text: 'a2' }, { until: 17, text: 'a3' }],
		},
	},
	{
		id: 'loss',
		scene: {
			kind: 'candles',
			candles: [...walk(50, [[5, 54], [4, 51.4]], { seed: 4, wick: 0.3, noise: 0.5 }), ...series(51.4, [[52.4, 0.2, 0.4], [51.6], [50.9], [50.1, 0.2, 0.2], [49.4], [49.9], [48.8], [48.2], [47.2]])],
			range: [46, 60],
			ticks: [48, 51, 54, 57],
			marks: [
				{ type: 'line', tone: 'entry', price: 52.0, from: 9, label: 'entry', labelAt: 'above', step: 1 },
				{ type: 'line', tone: 'stop', price: 50.4, from: 9, label: 'moved', labelAt: 'below', step: 1 },
				{ type: 'note', at: 17, price: 47.0, label: 'exit', place: 'below', step: 3 },
			],
			steps: [{ until: 9, text: 'b1' }, { until: 13, text: 'b2' }, { until: 17, text: 'b3' }],
		},
	},
];
