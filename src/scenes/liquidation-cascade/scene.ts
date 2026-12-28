import { walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(52, [[8, 52.6], [5, 51.4]], { seed: 5, wick: 0.35, noise: 0.5 }), { o: 51.4, h: 51.5, l: 49.7, c: 49.9 }, { o: 49.9, h: 50.1, l: 47.6, c: 47.8 }, { o: 47.8, h: 47.9, l: 44.2, c: 45 }, { o: 45, h: 48.4, l: 44.8, c: 48.1 }, ...walk(48.1, [[8, 48.9]], { seed: 9, wick: 0.5, noise: 0.5 })],
			range: [42.5, 54.5],
			ticks: [44, 46, 48, 50, 52, 54],
			marks: [
				{ type: 'zone', low: 49.6, high: 50.2, from: 0, label: 'z25', step: 1 },
				{ type: 'zone', low: 47.4, high: 47.9, from: 0, label: 'z15', step: 1 },
				{ type: 'note', at: 15, price: 44.2, label: 'end', place: 'below', step: 3 },
				{ type: 'ring', at: 15, price: 44.2, step: 3 },
			],
			steps: [{ until: 12, text: 's1' }, { until: 14, text: 's2' }, { until: 15, text: 's3' }, { until: 24, text: 's4' }],
		},
	},
];
