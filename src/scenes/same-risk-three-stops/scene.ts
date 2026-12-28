import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 56,
			ticks: [0, 10, 20, 30, 40, 50],
			bars: [
				{ value: 50, label: 'l1', tone: 'neutral', step: 1, note: 'n1' },
				{ value: 25, label: 'l2', tone: 'neutral', step: 2, note: 'n2' },
				{ value: 10, label: 'l3', tone: 'neutral', step: 3, note: 'n3' },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
