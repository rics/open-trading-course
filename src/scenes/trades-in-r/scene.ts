import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			min: -1.9,
			max: 2.6,
			ticks: [-1, 0, 1, 2],
			format: 'signedR',
			bars: [
				{ value: 2, label: 't1', tone: 'up', step: 1, note: 'm1' },
				{ value: -1, label: 't2', tone: 'down', step: 2, note: 'm2' },
				{ value: 1.5, label: 't3', tone: 'up', step: 3, note: 'm3' },
				{ value: -1.4, label: 't4', tone: 'down', step: 4, note: 'm4' },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }, { text: 's4' }],
		},
	},
];
