import { series, walk, type CandleScene } from '../../lib/chart';

export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles: [...walk(100, [[5, 110], [4, 103], [4, 111], [5, 104]], { seed: 4, wick: 1, noise: 0.5 }), ...series(104, [[106.5, 0.6, 1.4], [109], [108], [112], [114.5, 0.6, 0.5], [111], [112.5], [109]])],
			range: [97, 118],
			ticks: [100, 105, 110, 115],
			marks: [
				{ type: 'zone', low: 101.8, high: 104, from: 8, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'line', tone: 'entry', price: 106, from: 18, label: 'entry', labelAt: 'above', step: 2 },
				{ type: 'line', tone: 'stop', price: 101, from: 18, label: 'stop', labelAt: 'below', step: 2 },
				{ type: 'line', tone: 'target', price: 114, from: 18, label: 'target', labelAt: 'above', step: 2 },
			],
			steps: [{ until: 17, text: 's1' }, { until: 18, text: 's2' }, { until: 22, text: 's3' }, { until: 25, text: 's4' }],
		},
	},
];
