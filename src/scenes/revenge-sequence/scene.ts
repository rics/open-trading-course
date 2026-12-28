import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			min: -4.8,
			max: 0.6,
			ticks: [-4, -3, -2, -1, 0],
			format: 'signedR',
			bars: [
				{ value: -1, label: 't1', tone: 'neutral', step: 1, note: 'n1' },
				{ value: -1, label: 't2', tone: 'neutral', step: 1, note: 'n1' },
				{ value: -2, label: 't3', tone: 'down', step: 2, note: 'n2' },
				{ value: -4, label: 't4', tone: 'down', step: 3, note: 'n4' },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
