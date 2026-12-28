import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 250,
			ticks: [0, 50, 100, 150, 200],
			bars: [
				{ value: 0, label: 'a', tone: 'up', step: 1 },
				{ value: 150, label: 'b', tone: 'neutral', step: 2 },
				{ value: 200, label: 'c', tone: 'down', step: 3 },
				{ value: 150, label: 'd', tone: 'neutral', step: 4 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }, { text: 's4' }],
		},
	},
];
