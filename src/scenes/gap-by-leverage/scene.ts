import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 65,
			ticks: [0, 20, 40, 60],
			bars: [
				{ value: 3, label: 'a', tone: 'neutral', step: 1 },
				{ value: 9, label: 'b', tone: 'down', step: 2 },
				{ value: 30, label: 'c', tone: 'down', step: 3 },
				{ value: 60, label: 'd', tone: 'down', step: 4 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }, { text: 's4' }],
		},
	},
];
