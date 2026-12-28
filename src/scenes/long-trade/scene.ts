import { series, type CandleScene } from '../../lib/chart';

const candles = series(20, [[20.3], [20.1], [20.4], [20.2], [20.8], [21.3], [21.1], [21.7], [22.4], [23.0], [22.6], [22.9], [22.1], [21.4], [20.7], [19.8]]);
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles,
			range: [18.6, 24.4],
			ticks: [19, 20, 21, 22, 23, 24],
			marks: [
				{ type: 'line', tone: 'entry', price: 20.8, from: 4, label: 'entry', labelAt: 'below', step: 2 },
				{ type: 'box', tone: 'reward', from: 4, to: 9, p1: 20.8, p2: 23, label: 'gain', step: 3, hide: 4 },
				{ type: 'box', tone: 'risk', from: 4, to: 15, p1: 20.8, p2: 19.8, label: 'loss', step: 4 },
			],
			steps: [{ until: 3, text: 's1' }, { until: 4, text: 's2' }, { until: 9, text: 's3' }, { until: 15, text: 's4' }],
		},
	},
];
