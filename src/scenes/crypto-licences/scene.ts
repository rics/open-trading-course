import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 130,
			ticks: [0, 40, 80, 120],
			bars: [
				{ value: 118, label: 'a', tone: 'neutral', step: 1 },
				{ value: 25, label: 'b', tone: 'up', step: 2 },
				{ value: 0, label: 'c', tone: 'down', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
