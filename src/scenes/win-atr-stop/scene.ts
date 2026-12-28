import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(167, [[8, 168.1], [5, 167.5]], { seed: 27, wick: 0.32, noise: 0.45 }), { o: 167.5, h: 167.95, l: 167.4, c: 167.9 }, { o: 167.9, h: 168.0, l: 167.45, c: 167.55 }, { o: 167.55, h: 167.85, l: 167.42, c: 167.8 }, ...walk(167.8, [[9, 169.1]], { seed: 11, wick: 0.3, noise: 0.4 })],
			range: [166.4, 169.6],
			ticks: [167, 168, 169],
			marks: [
				{ type: 'note', at: 5, price: 168.5, label: 'atr', place: 'above', step: 1 },
				{ type: 'line', tone: 'entry', price: 167.9, from: 13, label: 'entry', labelAt: 'above', step: 2 },
				{ type: 'line', tone: 'stop', price: 167.65, from: 13, to: 17, label: 'tight', labelAt: 'below', step: 2 },
				{ type: 'ring', at: 14, price: 167.45, step: 3 },
				{ type: 'line', tone: 'stop', price: 167.05, from: 13, label: 'wide', labelAt: 'below', step: 4 },
			],
			steps: [{ until: 12, text: 's1' }, { until: 13, text: 's2' }, { until: 15, text: 's3' }, { until: 24, text: 's4' }],
		},
	},
];
