import { series, type CandleScene } from '../../lib/chart';

const candles = series(23, [[22.7], [22.9], [22.6], [22.8], [22.2], [21.7], [21.9], [21.2], [20.6], [20.0], [20.4], [20.9], [21.6], [22.3], [23.0], [23.6]]);
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'candles',
			candles,
			range: [18.6, 24.6],
			ticks: [19, 20, 21, 22, 23, 24],
			marks: [
				{ type: 'line', tone: 'entry', price: 22.2, from: 4, label: 'entry', step: 2 },
				{ type: 'box', tone: 'reward', from: 4, to: 9, p1: 22.2, p2: 20, label: 'gain', step: 3, hide: 4 },
				{ type: 'box', tone: 'risk', from: 4, to: 15, p1: 22.2, p2: 23.6, label: 'loss', step: 4 },
			],
			steps: [{ until: 3, text: 's1' }, { until: 4, text: 's2' }, { until: 9, text: 's3' }, { until: 15, text: 's4' }],
		},
	},
];
