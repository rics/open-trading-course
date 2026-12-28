import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 80,
			ticks: [0, 20, 40, 60],
			bars: [
				{ value: 10, label: 'a', tone: 'down', step: 1 },
				{ value: 33, label: 'b', tone: 'neutral', step: 2 },
				{ value: 67, label: 'c', tone: 'up', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
