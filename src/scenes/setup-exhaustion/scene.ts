import { series, walk, type CandleScene } from '../../lib/chart';

const good = [...walk(44, [[4, 46.8], [3, 46.0], [6, 51.0]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(51.0, [[51.5, .3, .2], [51.6, .4, .2], [50.9, .2, .1], [50.2, .2, .2], [50.4], [49.7], [49.1], [48.5, .1, .2]])];
const bad = [...walk(44, [[4, 46.8], [3, 46.0], [6, 51.0]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(51.0, [[51.5, .3, .2], [51.6, .4, .2], [50.9, .2, .1], [50.4, .2, .2], [50.8], [51.3], [51.8], [52.4]])];
const skip = [...walk(44, [[4, 46.8], [3, 46.0], [6, 51.0]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(51.0, [[51.9], [52.6], [52.4], [53.4], [54.0]])];
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: good,
			range: [43, 55.2],
			panel: { min: -120, max: 120, label: 'delta', bars: [30,42,38,46,-28,-22,-15,58,66,72,80,70,55,28,12,-46,-52,14,-44,-48,-50] },
			ticks: [44, 46, 48, 50, 52, 54],
			marks: [
				{ type: 'ring', at: 14, price: 51.8, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 50.7, from: 15, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 52.1, from: 15, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 16, to: 20, p1: 50.7, p2: 52.1, step: 4 },
				{ type: 'line', tone: 'target', price: 48.6, from: 11, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 16, to: 20, p1: 50.7, p2: 48.6, step: 4 },
			],
			steps: [{ until: 13, text: 's1' }, { until: 15, text: 's2' }, { until: 16, text: 's3' }, { until: 16, text: 's4' }, { until: 20, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: bad,
			range: [43, 55.2],
			panel: { min: -120, max: 120, label: 'delta', bars: [30,42,38,46,-28,-22,-15,58,66,72,80,70,55,28,12,-46,-30,38,52,60,64] },
			ticks: [44, 46, 48, 50, 52, 54],
			marks: [
				{ type: 'ring', at: 14, price: 51.8, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 50.7, from: 15, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 52.1, from: 15, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 16, to: 20, p1: 50.7, p2: 52.1, step: 4 },
				{ type: 'line', tone: 'target', price: 48.6, from: 11, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 16, to: 20, p1: 50.7, p2: 48.6, step: 4 },
			],
			steps: [{ until: 13, text: 's1' }, { until: 15, text: 's2' }, { until: 16, text: 's3' }, { until: 16, text: 's4' }, { until: 20, text: 'b5' }],
		},
	},
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: skip,
			range: [43, 55.2],
			panel: { min: -120, max: 120, label: 'delta', bars: [30,42,38,46,-28,-22,-15,58,66,72,80,70,55,84,96,-20,102,88] },
			ticks: [44, 46, 48, 50, 52, 54],
			marks: [
				{ type: 'ring', at: 14, price: 52.4, step: 2 },
			],
			steps: [{ until: 12, text: 'k1' }, { until: 14, text: 'k2' }, { until: 17, text: 'k3' }],
		},
	},
];
