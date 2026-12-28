import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 20,
			ticks: [0, 5, 10, 15, 20],
			bars: [
				{ value: 12, label: 'a', tone: 'neutral', step: 1 },
				{ value: 18, label: 'b', tone: 'up', step: 2 },
				{ value: 9, label: 'c', tone: 'down', step: 3 },
				{ value: 14, label: 'd', tone: 'neutral', step: 4 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }, { text: 's4' }],
		},
	},
];
