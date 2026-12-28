import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			min: -15,
			max: 30,
			ticks: [-10, 0, 10, 20],
			bars: [
				{ value: 20, label: 'a', tone: 'up', step: 1 },
				{ value: 20, label: 'b', tone: 'up', step: 2 },
				{ value: -10, label: 'c', tone: 'down', step: 3 },
				{ value: 0, label: 'd', tone: 'neutral', step: 4 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }, { text: 's4' }],
		},
	},
];
