import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 3000,
			ticks: [0, 1000, 2000, 3000],
			bars: [
				{ value: 1000, label: 'a', tone: 'neutral', step: 1 },
				{ value: 2600, label: 'b', tone: 'up', step: 2 },
				{ value: 1100, label: 'c', tone: 'up', step: 3 },
				{ value: 0, label: 'd', tone: 'down', step: 4 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }, { text: 's4' }],
		},
	},
];
