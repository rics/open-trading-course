import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 310,
			ticks: [0, 100, 200, 300],
			bars: [
				{ value: 33.4, label: 'a', tone: 'neutral', step: 1 },
				{ value: 56.5, label: 'b', tone: 'neutral', step: 1 },
				{ value: 167, label: 'c', tone: 'down', step: 2 },
				{ value: 282.5, label: 'd', tone: 'down', step: 2 },
			],
			steps: [{ text: 's1' }, { text: 's2' }],
		},
	},
];
