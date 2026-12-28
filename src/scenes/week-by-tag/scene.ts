import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			min: -4.4,
			max: 4.2,
			ticks: [-3, 0, 3],
			format: 'signedR',
			bars: [
				{ value: 3.2, label: 't1', tone: 'up', step: 1, note: 'n1' },
				{ value: -1.1, label: 't2', tone: 'down', step: 2, note: 'n2' },
				{ value: -3.4, label: 't3', tone: 'down', step: 3, note: 'n3' },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
