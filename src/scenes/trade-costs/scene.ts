import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 14,
			ticks: [0, 4, 8, 12],
			bars: [
				{ value: 2, label: 'l1', tone: 'neutral', step: 1 },
				{ value: 1, label: 'l2', tone: 'neutral', step: 1 },
				{ value: 5, label: 'l3', tone: 'down', step: 2 },
				{ value: 4, label: 'l4', tone: 'down', step: 2 },
				{ value: 12, label: 'l5', tone: 'down', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
