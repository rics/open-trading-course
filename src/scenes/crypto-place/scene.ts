import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 1000,
			ticks: [0, 250, 500, 750, 1000],
			bars: [
				{ value: 0, label: 'a', tone: 'up', step: 1 },
				{ value: 750, label: 'b', tone: 'down', step: 2 },
				{ value: 600, label: 'c', tone: 'down', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
