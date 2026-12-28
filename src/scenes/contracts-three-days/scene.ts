import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 5,
			ticks: [0, 1, 2, 3, 4],
			bars: [
				{ value: 4, label: 'a', tone: 'up', step: 1 },
				{ value: 2, label: 'b', tone: 'neutral', step: 2 },
				{ value: 1, label: 'c', tone: 'down', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
