import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 55,
			ticks: [0, 10, 20, 30, 40, 50],
			bars: [
				{ value: 0.1, label: 'a', tone: 'neutral', step: 1 },
				{ value: 1, label: 'b', tone: 'neutral', step: 2 },
				{ value: 10, label: 'c', tone: 'down', step: 3 },
				{ value: 50, label: 'd', tone: 'down', step: 4 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }, { text: 's4' }],
		},
	},
];
