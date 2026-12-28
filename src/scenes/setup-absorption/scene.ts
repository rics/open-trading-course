import { series, walk, type CandleScene } from '../../lib/chart';

const good = [...walk(52, [[4, 48.4], [3, 49.6], [5, 44.5]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(44.5, [[44.0, .2, .6], [44.3, .3, .8], [44.1, .3, .6], [45.2, .1, .3], [46.2, .2, .2], [46.0], [47.0], [47.9], [47.6], [48.7]])];
const bad = [...walk(52, [[4, 48.4], [3, 49.6], [5, 44.5]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(44.5, [[44.0, .2, .6], [44.3, .3, .8], [44.1, .3, .6], [45.2, .1, .3], [45.7, .2, .2], [45.0], [44.3], [43.8], [42.7]])];
const skip = [...walk(52, [[4, 48.4], [3, 49.6], [5, 44.5]], { seed: 4, wick: 0.35, noise: 0.45 }), ...series(44.5, [[43.4], [42.6], [42.8], [41.7], [41.0]])];
export const views: { id: string; scene: CandleScene }[] = [
	{
		id: 'good',
		scene: {
			kind: 'candles',
			candles: good,
			range: [39.8, 53],
			panel: { min: -120, max: 120, label: 'delta', bars: [-25,-40,15,-30,20,28,12,-45,-38,-52,-60,-48,-88,-105,-96,34,58,-15,46,52,-18,40] },
			ticks: [40, 43, 46, 49, 52],
			marks: [
				{ type: 'zone', low: 43.2, high: 44.2, from: 9, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 14, price: 43.8, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 45.4, from: 15, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 43.2, from: 15, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 16, to: 21, p1: 45.4, p2: 43.2, step: 4 },
				{ type: 'line', tone: 'target', price: 48.7, from: 11, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 16, to: 21, p1: 45.4, p2: 48.7, step: 4 },
			],
			steps: [{ until: 13, text: 's1' }, { until: 15, text: 's2' }, { until: 16, text: 's3' }, { until: 16, text: 's4' }, { until: 21, text: 'g5' }],
		},
	},
	{
		id: 'bad',
		scene: {
			kind: 'candles',
			candles: bad,
			range: [39.8, 53],
			panel: { min: -120, max: 120, label: 'delta', bars: [-25,-40,15,-30,20,28,12,-45,-38,-52,-60,-48,-88,-105,-96,34,30,-42,-65,-58,-98] },
			ticks: [40, 43, 46, 49, 52],
			marks: [
				{ type: 'zone', low: 43.2, high: 44.2, from: 9, label: 'zone', labelAt: 'below', step: 1 },
				{ type: 'ring', at: 14, price: 43.8, step: 2, hide: 3 },
				{ type: 'line', tone: 'entry', price: 45.4, from: 15, label: 'entry', labelAt: 'above', step: 3 },
				{ type: 'line', tone: 'stop', price: 43.2, from: 15, label: 'stop', labelAt: 'below', step: 4 },
				{ type: 'box', tone: 'risk', from: 16, to: 20, p1: 45.4, p2: 43.2, step: 4 },
				{ type: 'line', tone: 'target', price: 48.7, from: 11, label: 'target', labelAt: 'above', step: 4 },
				{ type: 'box', tone: 'reward', from: 16, to: 20, p1: 45.4, p2: 48.7, step: 4 },
			],
			steps: [{ until: 13, text: 's1' }, { until: 15, text: 's2' }, { until: 16, text: 's3' }, { until: 16, text: 's4' }, { until: 20, text: 'b5' }],
		},
	},
	{
		id: 'skip',
		scene: {
			kind: 'candles',
			candles: skip,
			range: [39.8, 53],
			panel: { min: -120, max: 120, label: 'delta', bars: [-25,-40,15,-30,20,28,12,-45,-38,-52,-60,-48,-88,-105,30,-96,-80] },
			ticks: [40, 43, 46, 49, 52],
			marks: [
				{ type: 'ring', at: 13, price: 43.0, step: 2 },
			],
			steps: [{ until: 11, text: 'k1' }, { until: 13, text: 'k2' }, { until: 16, text: 'k3' }],
		},
	},
];
