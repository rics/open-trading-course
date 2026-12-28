import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 12,
			ticks: [0, 4, 8, 12],
			bars: [
				{ value: 10, label: 'a', tone: 'down', step: 1 },
				{ value: 1, label: 'b', tone: 'neutral', step: 2 },
				{ value: 0.1, label: 'c', tone: 'up', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
